const courseFeesPaise = {
  "Beginner English":150000,"Intermediate English":170000,"Fluent English":200000,
  "Interview Skills":150000,"English Talk Class":180000,"Monthly Basic Class":65000,"10 Days Grammar Class":80000
};

const upiPaymentDetails = {
  upiId:"smartsankarsmart760-4@okicici",
  gpayNumber:"7603906623"
};

function getCourseAmountRupees(courseName) {
  const amountPaise = courseFeesPaise[courseName];
  if (!amountPaise) throw new Error("Invalid course selection.");
  return amountPaise / 100;
}

function buildUpiPaymentLink(courseName) {
  const amount = getCourseAmountRupees(courseName);
  const query = new URLSearchParams({
    pa:upiPaymentDetails.upiId,
    am:amount.toFixed(2),
    cu:"INR",
    tn:`FluentWay Academy - ${courseName}`
  });
  return `upi://pay?${query.toString()}`;
}

window.fluentwayCourseFeesPaise = courseFeesPaise;
window.fluentwayUpiPaymentDetails = upiPaymentDetails;
window.buildFluentwayUpiPaymentLink = buildUpiPaymentLink;