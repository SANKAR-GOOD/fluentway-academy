const admin = require("firebase-admin");
const crypto = require("crypto");
const Razorpay = require("razorpay");
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");

admin.initializeApp();
const db = admin.firestore();
const razorpayKeyId = defineSecret("RAZORPAY_KEY_ID");
const razorpayKeySecret = defineSecret("RAZORPAY_KEY_SECRET");

const fees = {
  "Beginner English":150000,"Intermediate English":170000,"Fluent English":200000,
  "Interview Skills":150000,"English Talk Class":180000,"Monthly Basic Class":65000,"10 Days Grammar Class":80000
};

exports.createRazorpayOrder = onCall({ region:"asia-south2",secrets:[razorpayKeyId,razorpayKeySecret] }, async request => {
  if (!request.auth) throw new HttpsError("unauthenticated","Login required.");
  const courseName = request.data && request.data.courseName;
  const amount = fees[courseName];
  if (!amount) throw new HttpsError("invalid-argument","Invalid course.");
  const razorpay = new Razorpay({ key_id:razorpayKeyId.value(),key_secret:razorpayKeySecret.value() });
  const order = await razorpay.orders.create({ amount,currency:"INR",receipt:`fw_${request.auth.uid}_${Date.now()}` });
  await db.collection("orders").doc(order.id).set({
    uid:request.auth.uid,courseName,amount,currency:"INR",status:"created",
    createdAt:admin.firestore.FieldValue.serverTimestamp()
  });
  return { orderId:order.id,amount:order.amount,currency:order.currency,keyId:razorpayKeyId.value() };
});

exports.verifyRazorpayPayment = onCall({ region:"asia-south2",secrets:[razorpayKeyId,razorpayKeySecret] }, async request => {
  if (!request.auth) throw new HttpsError("unauthenticated","Login required.");
  const { razorpay_order_id:orderId,razorpay_payment_id:paymentId,razorpay_signature:signature } = request.data || {};
  if (!orderId || !paymentId || !signature) throw new HttpsError("invalid-argument","Payment verification details are incomplete.");
  const keySecret = razorpayKeySecret.value();
  const expected = crypto.createHmac("sha256",keySecret).update(`${orderId}|${paymentId}`).digest();
  const received = Buffer.from(signature,"hex");
  if (received.length !== expected.length || !crypto.timingSafeEqual(expected,received)) {
    throw new HttpsError("permission-denied","Invalid payment signature.");
  }
  const razorpay = new Razorpay({ key_id:razorpayKeyId.value(),key_secret:keySecret });
  const payment = await razorpay.payments.fetch(paymentId);
  await db.runTransaction(async transaction=>{
    const orderRef=db.collection("orders").doc(orderId);
    const order=await transaction.get(orderRef);
    if (!order.exists) throw new HttpsError("not-found","Payment order not found.");
    const orderData=order.data();
    if(orderData.uid!==request.auth.uid) throw new HttpsError("permission-denied","Order belongs to another student.");
    if(payment.order_id!==orderId || payment.amount!==orderData.amount || payment.currency!=="INR") {
      throw new HttpsError("failed-precondition","Payment details do not match this order.");
    }
    if(payment.status!=="captured") throw new HttpsError("failed-precondition","Payment is not captured yet. Please contact the academy if the amount was deducted.");
    if(orderData.status==="paid" && orderData.paymentId===paymentId) return;
    transaction.update(orderRef,{ status:"paid",paymentId,verifiedAt:admin.firestore.FieldValue.serverTimestamp() });
    transaction.set(db.collection("payments").doc(paymentId),{ uid:request.auth.uid,orderId,courseName:orderData.courseName,amount:orderData.amount,status:"paid",createdAt:admin.firestore.FieldValue.serverTimestamp() });
    transaction.set(db.collection("enrolments").doc(`${request.auth.uid}_${orderId}`),{ uid:request.auth.uid,courseName:orderData.courseName,status:"active",orderId,paymentId,createdAt:admin.firestore.FieldValue.serverTimestamp() });
  });
  return { verified:true,orderId,paymentId };
});

exports.submitEnquiry = onCall({ region:"asia-south2" }, async request => {
  const data = request.data || {};
  const required = ["name","phone","email","age","city","course","time"];
  if (required.some(key => typeof data[key] !== "string" || !data[key].trim())) {
    throw new HttpsError("invalid-argument","Complete all required enquiry fields.");
  }
  const enquiry = Object.fromEntries([...required,"message"].map(key => [key,typeof data[key]==="string"?data[key].trim().slice(0,2000):""]));
  await db.collection("enquiries").add({...enquiry,status:"new",createdAt:admin.firestore.FieldValue.serverTimestamp()});
  return { success:true };
});