export const globalRecaptchaSiteKey = '6LdtIowmAAAAADcERHzdBTljzgOn3LnXGhzhbV7I'
export async function getRecaptchaToken(action) {
  if (window.grecaptcha?.enterprise?.execute) {
    return await window.grecaptcha.enterprise.execute(globalRecaptchaSiteKey, { action })
    // window.grecaptcha.enterprise.ready(async () => {
    //   const token = await window.grecaptcha.enterprise.execute(globalRecaptchaSiteKey, {action: 'LOGIN'});
    //   // IMPORTANT: The 'token' that results from execute is an encrypted response sent by
    //   // reCAPTCHA Enterprise to the end user's browser.
    //   // This token must be validated by creating an assessment.
    //   // See https://cloud.google.com/recaptcha-enterprise/docs/create-assessment
    //   resolve(token);
    // });
  } else {
    return ''
  }
}
