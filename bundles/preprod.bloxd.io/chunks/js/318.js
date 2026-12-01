/*! For license information please see pvr3rl.318.b0641507.chunk.js.LICENSE.txt */
export const id = 318;
export const ids = [318];
export const modules = {
    43310: (FF, jF, pF) => {
        pF.r(jF), pF.d(jF, {
          ActionCodeOperation: () => gF,
          ActionCodeURL: () => kj,
          AuthCredential: () => dj,
          AuthErrorCodes: () => yF,
          EmailAuthCredential: () => Sj,
          EmailAuthProvider: () => Nj,
          FacebookAuthProvider: () => Hp,
          FactorId: () => KF,
          GithubAuthProvider: () => vp,
          GoogleAuthProvider: () => op,
          OAuthCredential: () => cj,
          OAuthProvider: () => pp,
          OperationType: () => qF,
          PhoneAuthCredential: () => rj,
          PhoneAuthProvider: () => po,
          PhoneMultiFactorGenerator: () => Hv,
          ProviderId: () => zF,
          RecaptchaVerifier: () => uH,
          SAMLAuthProvider: () => tp,
          SignInMethod: () => CF,
          TotpMultiFactorGenerator: () => ov,
          TotpSecret: () => Wv,
          TwitterAuthProvider: () => Kp,
          applyActionCode: () => Lp,
          beforeAuthStateChanged: () => vH,
          browserLocalPersistence: () => DH,
          browserPopupRedirectResolver: () => Fv,
          browserSessionPersistence: () => bH,
          checkActionCode: () => xp,
          confirmPasswordReset: () => Tp,
          connectAuthEmulator: () => aj,
          createUserWithEmailAndPassword: () => ap,
          debugErrorMap: () => lF,
          deleteUser: () => CH,
          fetchSignInMethodsForEmail: () => Bp,
          getAdditionalUserInfo: () => jH,
          getAuth: () => lv,
          getIdToken: () => SF,
          getIdTokenResult: () => wF,
          getMultiFactorResolver: () => iH,
          getRedirectResult: () => Xo,
          inMemoryPersistence: () => tj,
          indexedDBLocalPersistence: () => dH,
          initializeAuth: () => fj,
          initializeRecaptchaConfig: () => HH,
          isSignInWithEmailLink: () => dp,
          linkWithCredential: () => bp,
          linkWithPhoneNumber: () => PH,
          linkWithPopup: () => go,
          linkWithRedirect: () => Yo,
          multiFactor: () => ZH,
          onAuthStateChanged: () => WH,
          onIdTokenChanged: () => oH,
          parseActionCodeURL: () => Pj,
          prodErrorMap: () => sF,
          reauthenticateWithCredential: () => Op,
          reauthenticateWithPhoneNumber: () => NH,
          reauthenticateWithPopup: () => qo,
          reauthenticateWithRedirect: () => Oo,
          reload: () => Fj,
          sendEmailVerification: () => Ap,
          sendPasswordResetEmail: () => Mp,
          sendSignInLinkToEmail: () => Ep,
          setPersistence: () => pH,
          signInAnonymously: () => gp,
          signInWithCredential: () => hp,
          signInWithCustomToken: () => Yp,
          signInWithEmailAndPassword: () => Vp,
          signInWithEmailLink: () => np,
          signInWithPhoneNumber: () => kH,
          signInWithPopup: () => Co,
          signInWithRedirect: () => bo,
          signOut: () => zH,
          unlink: () => Zp,
          updateCurrentUser: () => KH,
          updateEmail: () => Gp,
          updatePassword: () => Sp,
          updatePhoneNumber: () => jo,
          updateProfile: () => ep,
          useDeviceLanguage: () => tH,
          verifyBeforeUpdateEmail: () => Up,
          verifyPasswordResetCode: () => fp
        });
        var HF = pF(43296),
          oF = pF(43283);

        function vF(FF, jF) {
          var pF = {};
          for (var HF in FF) Object.prototype.hasOwnProperty.call(FF, HF) && jF.indexOf(HF) < 0 && (pF[HF] = FF[HF]);
          if (null != FF && "function" === typeof Object.getOwnPropertySymbols) {
            var oF = 0;
            for (HF = Object.getOwnPropertySymbols(FF); oF < HF.length; oF++) jF.indexOf(HF[oF]) < 0 && Object.prototype.propertyIsEnumerable.call(FF, HF[oF]) && (pF[HF[oF]] = FF[HF[oF]])
          }
          return pF
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var WF = pF(43305),
          tF = pF(43288);
        const KF = {
            PHONE: "phone",
            TOTP: "totp"
          },
          zF = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          CF = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          qF = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          gF = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function iF() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const lF = function() {
            return {
              "admin-restricted-operation": "This operation is restricted to administrators only.",
              "argument-error": "",
              "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
              "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
              "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
              "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
              "cordova-not-ready": "Cordova framework is not ready.",
              "cors-unsupported": "This browser is not supported.",
              "credential-already-in-use": "This credential is already associated with a different user account.",
              "custom-token-mismatch": "The custom token corresponds to a different audience.",
              "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
              "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
              "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
              "email-change-needs-verification": "Multi-factor users must always have a verified email.",
              "email-already-in-use": "The email address is already in use by another account.",
              "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',
              "expired-action-code": "The action code has expired.",
              "cancelled-popup-request": "This operation has been cancelled due to another conflicting popup being opened.",
              "internal-error": "An internal AuthError has occurred.",
              "invalid-app-credential": "The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.",
              "invalid-app-id": "The mobile app identifier is not registed for the current project.",
              "invalid-user-token": "This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.",
              "invalid-auth-event": "An internal AuthError has occurred.",
              "invalid-verification-code": "The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.",
              "invalid-continue-uri": "The continue URL provided in the request is invalid.",
              "invalid-cordova-configuration": "The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.",
              "invalid-custom-token": "The custom token format is incorrect. Please check the documentation.",
              "invalid-dynamic-link-domain": "The provided dynamic link domain is not configured or authorized for the current project.",
              "invalid-email": "The email address is badly formatted.",
              "invalid-emulator-scheme": "Emulator URL must start with a valid scheme (http:// or https://).",
              "invalid-api-key": "Your API key is invalid, please check you have copied it correctly.",
              "invalid-cert-hash": "The SHA-1 certificate hash provided is invalid.",
              "invalid-credential": "The supplied auth credential is malformed or has expired.",
              "invalid-message-payload": "The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-multi-factor-session": "The request does not contain a valid proof of first factor successful sign-in.",
              "invalid-oauth-provider": "EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.",
              "invalid-oauth-client-id": "The OAuth client ID provided is either invalid or does not match the specified API key.",
              "unauthorized-domain": "This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.",
              "invalid-action-code": "The action code is invalid. This can happen if the code is malformed, expired, or has already been used.",
              "wrong-password": "The password is invalid or the user does not have a password.",
              "invalid-persistence-type": "The specified persistence type is invalid. It can only be local, session or none.",
              "invalid-phone-number": "The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].",
              "invalid-provider-id": "The specified provider ID is invalid.",
              "invalid-recipient-email": "The email corresponding to this action failed to send as the provided recipient email address is invalid.",
              "invalid-sender": "The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-verification-id": "The verification ID used to create the phone auth credential is invalid.",
              "invalid-tenant-id": "The Auth instance's tenant ID is invalid.",
              "login-blocked": "Login blocked by user-provided method: {$originalMessage}",
              "missing-android-pkg-name": "An Android Package Name must be provided if the Android App is required to be installed.",
              "auth-domain-config-required": "Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.",
              "missing-app-credential": "The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.",
              "missing-verification-code": "The phone auth credential was created with an empty SMS verification code.",
              "missing-continue-uri": "A continue URL must be provided in the request.",
              "missing-iframe-start": "An internal AuthError has occurred.",
              "missing-ios-bundle-id": "An iOS Bundle ID must be provided if an App Store ID is provided.",
              "missing-or-invalid-nonce": "The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.",
              "missing-password": "A non-empty password must be provided",
              "missing-multi-factor-info": "No second factor identifier is provided.",
              "missing-multi-factor-session": "The request is missing proof of first factor successful sign-in.",
              "missing-phone-number": "To send verification codes, provide a phone number for the recipient.",
              "missing-verification-id": "The phone auth credential was created with an empty verification ID.",
              "app-deleted": "This instance of FirebaseApp has been deleted.",
              "multi-factor-info-not-found": "The user does not have a second factor matching the identifier provided.",
              "multi-factor-auth-required": "Proof of ownership of a second factor is required to complete sign-in.",
              "account-exists-with-different-credential": "An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.",
              "network-request-failed": "A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.",
              "no-auth-event": "An internal AuthError has occurred.",
              "no-such-provider": "User was not linked to an account with the given provider.",
              "null-user": "A null user object was provided as the argument for an operation which requires a non-null user object.",
              "operation-not-allowed": "The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.",
              "operation-not-supported-in-this-environment": 'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.',
              "popup-blocked": "Unable to establish a connection with the popup. It may have been blocked by the browser.",
              "popup-closed-by-user": "The popup has been closed by the user before finalizing the operation.",
              "provider-already-linked": "User can only be linked to one identity for the given provider.",
              "quota-exceeded": "The project's quota for this operation has been exceeded.",
              "redirect-cancelled-by-user": "The redirect operation has been cancelled by the user before finalizing.",
              "redirect-operation-pending": "A redirect sign-in operation is already pending.",
              "rejected-credential": "The request contains malformed or mismatching credentials.",
              "second-factor-already-in-use": "The second factor is already enrolled on this account.",
              "maximum-second-factor-count-exceeded": "The maximum allowed number of second factors on a user has been exceeded.",
              "tenant-id-mismatch": "The provided tenant ID does not match the Auth instance's tenant ID",
              timeout: "The operation has timed out.",
              "user-token-expired": "The user's credential is no longer valid. The user must sign in again.",
              "too-many-requests": "We have blocked all requests from this device due to unusual activity. Try again later.",
              "unauthorized-continue-uri": "The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.",
              "unsupported-first-factor": "Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.",
              "unsupported-persistence-type": "The current environment does not support the specified persistence type.",
              "unsupported-tenant-operation": "This operation is not supported in a multi-tenant context.",
              "unverified-email": "The operation requires a verified email.",
              "user-cancelled": "The user did not grant your application the permissions it requested.",
              "user-not-found": "There is no user record corresponding to this identifier. The user may have been deleted.",
              "user-disabled": "The user account has been disabled by an administrator.",
              "user-mismatch": "The supplied credentials do not correspond to the previously signed in user.",
              "user-signed-out": "",
              "weak-password": "The password must be 6 characters long or more.",
              "web-storage-unsupported": "This browser is not supported or 3rd party cookies and data may be disabled.",
              "already-initialized": "initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.",
              "missing-recaptcha-token": "The reCAPTCHA token is missing when sending request to the backend.",
              "invalid-recaptcha-token": "The reCAPTCHA token is invalid when sending request to the backend.",
              "invalid-recaptcha-action": "The reCAPTCHA action is invalid when sending request to the backend.",
              "recaptcha-not-enabled": "reCAPTCHA Enterprise integration is not enabled for this project.",
              "missing-client-type": "The reCAPTCHA client type is missing when sending request to the backend.",
              "missing-recaptcha-version": "The reCAPTCHA version is missing when sending request to the backend.",
              "invalid-req-type": "Invalid request parameters.",
              "invalid-recaptcha-version": "The reCAPTCHA version is invalid when sending request to the backend."
            }
          },
          sF = iF,
          ZF = new HF.e("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          yF = {
            ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
            ARGUMENT_ERROR: "auth/argument-error",
            APP_NOT_AUTHORIZED: "auth/app-not-authorized",
            APP_NOT_INSTALLED: "auth/app-not-installed",
            CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
            CODE_EXPIRED: "auth/code-expired",
            CORDOVA_NOT_READY: "auth/cordova-not-ready",
            CORS_UNSUPPORTED: "auth/cors-unsupported",
            CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
            CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
            DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
            DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
            EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
            EMAIL_EXISTS: "auth/email-already-in-use",
            EMULATOR_CONFIG_FAILED: "auth/emulator-config-failed",
            EXPIRED_OOB_CODE: "auth/expired-action-code",
            EXPIRED_POPUP_REQUEST: "auth/cancelled-popup-request",
            INTERNAL_ERROR: "auth/internal-error",
            INVALID_API_KEY: "auth/invalid-api-key",
            INVALID_APP_CREDENTIAL: "auth/invalid-app-credential",
            INVALID_APP_ID: "auth/invalid-app-id",
            INVALID_AUTH: "auth/invalid-user-token",
            INVALID_AUTH_EVENT: "auth/invalid-auth-event",
            INVALID_CERT_HASH: "auth/invalid-cert-hash",
            INVALID_CODE: "auth/invalid-verification-code",
            INVALID_CONTINUE_URI: "auth/invalid-continue-uri",
            INVALID_CORDOVA_CONFIGURATION: "auth/invalid-cordova-configuration",
            INVALID_CUSTOM_TOKEN: "auth/invalid-custom-token",
            INVALID_DYNAMIC_LINK_DOMAIN: "auth/invalid-dynamic-link-domain",
            INVALID_EMAIL: "auth/invalid-email",
            INVALID_EMULATOR_SCHEME: "auth/invalid-emulator-scheme",
            INVALID_IDP_RESPONSE: "auth/invalid-credential",
            INVALID_MESSAGE_PAYLOAD: "auth/invalid-message-payload",
            INVALID_MFA_SESSION: "auth/invalid-multi-factor-session",
            INVALID_OAUTH_CLIENT_ID: "auth/invalid-oauth-client-id",
            INVALID_OAUTH_PROVIDER: "auth/invalid-oauth-provider",
            INVALID_OOB_CODE: "auth/invalid-action-code",
            INVALID_ORIGIN: "auth/unauthorized-domain",
            INVALID_PASSWORD: "auth/wrong-password",
            INVALID_PERSISTENCE: "auth/invalid-persistence-type",
            INVALID_PHONE_NUMBER: "auth/invalid-phone-number",
            INVALID_PROVIDER_ID: "auth/invalid-provider-id",
            INVALID_RECIPIENT_EMAIL: "auth/invalid-recipient-email",
            INVALID_SENDER: "auth/invalid-sender",
            INVALID_SESSION_INFO: "auth/invalid-verification-id",
            INVALID_TENANT_ID: "auth/invalid-tenant-id",
            MFA_INFO_NOT_FOUND: "auth/multi-factor-info-not-found",
            MFA_REQUIRED: "auth/multi-factor-auth-required",
            MISSING_ANDROID_PACKAGE_NAME: "auth/missing-android-pkg-name",
            MISSING_APP_CREDENTIAL: "auth/missing-app-credential",
            MISSING_AUTH_DOMAIN: "auth/auth-domain-config-required",
            MISSING_CODE: "auth/missing-verification-code",
            MISSING_CONTINUE_URI: "auth/missing-continue-uri",
            MISSING_IFRAME_START: "auth/missing-iframe-start",
            MISSING_IOS_BUNDLE_ID: "auth/missing-ios-bundle-id",
            MISSING_OR_INVALID_NONCE: "auth/missing-or-invalid-nonce",
            MISSING_MFA_INFO: "auth/missing-multi-factor-info",
            MISSING_MFA_SESSION: "auth/missing-multi-factor-session",
            MISSING_PHONE_NUMBER: "auth/missing-phone-number",
            MISSING_SESSION_INFO: "auth/missing-verification-id",
            MODULE_DESTROYED: "auth/app-deleted",
            NEED_CONFIRMATION: "auth/account-exists-with-different-credential",
            NETWORK_REQUEST_FAILED: "auth/network-request-failed",
            NULL_USER: "auth/null-user",
            NO_AUTH_EVENT: "auth/no-auth-event",
            NO_SUCH_PROVIDER: "auth/no-such-provider",
            OPERATION_NOT_ALLOWED: "auth/operation-not-allowed",
            OPERATION_NOT_SUPPORTED: "auth/operation-not-supported-in-this-environment",
            POPUP_BLOCKED: "auth/popup-blocked",
            POPUP_CLOSED_BY_USER: "auth/popup-closed-by-user",
            PROVIDER_ALREADY_LINKED: "auth/provider-already-linked",
            QUOTA_EXCEEDED: "auth/quota-exceeded",
            REDIRECT_CANCELLED_BY_USER: "auth/redirect-cancelled-by-user",
            REDIRECT_OPERATION_PENDING: "auth/redirect-operation-pending",
            REJECTED_CREDENTIAL: "auth/rejected-credential",
            SECOND_FACTOR_ALREADY_ENROLLED: "auth/second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "auth/maximum-second-factor-count-exceeded",
            TENANT_ID_MISMATCH: "auth/tenant-id-mismatch",
            TIMEOUT: "auth/timeout",
            TOKEN_EXPIRED: "auth/user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "auth/too-many-requests",
            UNAUTHORIZED_DOMAIN: "auth/unauthorized-continue-uri",
            UNSUPPORTED_FIRST_FACTOR: "auth/unsupported-first-factor",
            UNSUPPORTED_PERSISTENCE: "auth/unsupported-persistence-type",
            UNSUPPORTED_TENANT_OPERATION: "auth/unsupported-tenant-operation",
            UNVERIFIED_EMAIL: "auth/unverified-email",
            USER_CANCELLED: "auth/user-cancelled",
            USER_DELETED: "auth/user-not-found",
            USER_DISABLED: "auth/user-disabled",
            USER_MISMATCH: "auth/user-mismatch",
            USER_SIGNED_OUT: "auth/user-signed-out",
            WEAK_PASSWORD: "auth/weak-password",
            WEB_STORAGE_UNSUPPORTED: "auth/web-storage-unsupported",
            ALREADY_INITIALIZED: "auth/already-initialized",
            RECAPTCHA_NOT_ENABLED: "auth/recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "auth/missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "auth/invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "auth/invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "auth/missing-client-type",
            MISSING_RECAPTCHA_VERSION: "auth/missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "auth/invalid-recaptcha-version",
            INVALID_REQ_TYPE: "auth/invalid-req-type"
          },
          JF = new WF.d("@firebase/auth");

        function RF(FF) {
          if (JF.logLevel <= WF.c.ERROR) {
            for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
            JF.error(`Auth (${oF.f}): ${FF}`, ...pF)
          }
        }

        function DF(FF) {
          for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
          throw YF(FF, ...pF)
        }

        function hF(FF) {
          for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
          return YF(FF, ...pF)
        }

        function bF(FF, jF, pF) {
          const oF = Object.assign(Object.assign({}, sF()), {
            [jF]: pF
          });
          return new HF.e("auth", "Firebase", oF).create(jF, {
            appName: FF.name
          })
        }

        function OF(FF, jF, pF) {
          if (!(jF instanceof pF)) throw pF.name !== jF.constructor.name && DF(FF, "argument-error"), bF(FF, "argument-error", `Type of ${jF.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function YF(FF) {
          for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
          if ("string" !== typeof FF) {
            const jF = pF[0],
              HF = [...pF.slice(1)];
            return HF[0] && (HF[0].appName = FF.name), FF._errorFactory.create(jF, ...HF)
          }
          return ZF.create(FF, ...pF)
        }

        function XF(FF, jF) {
          if (!FF) {
            for (var pF = arguments.length, HF = new Array(pF > 2 ? pF - 2 : 0), oF = 2; oF < pF; oF++) HF[oF - 2] = arguments[oF];
            throw YF(jF, ...HF)
          }
        }

        function QF(FF) {
          const jF = "INTERNAL ASSERTION FAILED: " + FF;
          throw RF(jF), new Error(jF)
        }

        function mF(FF, jF) {
          FF || QF(jF)
        }

        function IF() {
          var FF;
          return "undefined" !== typeof self && (null === (FF = self.location) || void 0 === FF ? void 0 : FF.href) || ""
        }

        function MF() {
          return "http:" === TF() || "https:" === TF()
        }

        function TF() {
          var FF;
          return "undefined" !== typeof self && (null === (FF = self.location) || void 0 === FF ? void 0 : FF.protocol) || null
        }
        class LF {
          constructor(FF, jF) {
            this.shortDelay = FF, this.longDelay = jF, mF(jF > FF, "Short delay should be less than long delay!"), this.isMobile = (0, HF.X)() || (0, HF.Z)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (MF() || (0, HF.M)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function xF(FF, jF) {
          mF(FF.emulator, "Emulator should always be set here");
          const {
            url: pF
          } = FF.emulator;
          return jF ? `${pF}${jF.startsWith("/")?jF.slice(1):jF}` : pF
        }
        class fF {
          static initialize(FF, jF, pF) {
            this.fetchImpl = FF, jF && (this.headersImpl = jF), pF && (this.responseImpl = pF)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void QF("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void QF("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void QF("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const aF = {
            CREDENTIAL_MISMATCH: "custom-token-mismatch",
            MISSING_CUSTOM_TOKEN: "internal-error",
            INVALID_IDENTIFIER: "invalid-email",
            MISSING_CONTINUE_URI: "internal-error",
            INVALID_PASSWORD: "wrong-password",
            MISSING_PASSWORD: "missing-password",
            EMAIL_EXISTS: "email-already-in-use",
            PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
            INVALID_IDP_RESPONSE: "invalid-credential",
            INVALID_PENDING_TOKEN: "invalid-credential",
            FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
            MISSING_REQ_TYPE: "internal-error",
            EMAIL_NOT_FOUND: "user-not-found",
            RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
            EXPIRED_OOB_CODE: "expired-action-code",
            INVALID_OOB_CODE: "invalid-action-code",
            MISSING_OOB_CODE: "internal-error",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
            INVALID_ID_TOKEN: "invalid-user-token",
            TOKEN_EXPIRED: "user-token-expired",
            USER_NOT_FOUND: "user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
            INVALID_CODE: "invalid-verification-code",
            INVALID_SESSION_INFO: "invalid-verification-id",
            INVALID_TEMPORARY_PROOF: "invalid-credential",
            MISSING_SESSION_INFO: "missing-verification-id",
            SESSION_EXPIRED: "code-expired",
            MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
            UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
            INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
            ADMIN_ONLY_OPERATION: "admin-restricted-operation",
            INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
            MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
            MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
            MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
            SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
            BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
            RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "missing-client-type",
            MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
            INVALID_REQ_TYPE: "invalid-req-type"
          },
          VF = new LF(3e4, 6e4);

        function EF(FF, jF) {
          return FF.tenantId && !jF.tenantId ? Object.assign(Object.assign({}, jF), {
            tenantId: FF.tenantId
          }) : jF
        }
        async function dF(FF, jF, pF, oF) {
          return nF(FF, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let vF = {},
              WF = {};
            oF && ("GET" === jF ? WF = oF : vF = {
              body: JSON.stringify(oF)
            });
            const tF = (0, HF.db)(Object.assign({
                key: FF.config.apiKey
              }, WF)).slice(1),
              KF = await FF._getAdditionalHeaders();
            return KF["Content-Type"] = "application/json", FF.languageCode && (KF["X-Firebase-Locale"] = FF.languageCode), fF.fetch()(AF(FF, FF.config.apiHost, pF, tF), Object.assign({
              method: jF,
              headers: KF,
              referrerPolicy: "no-referrer"
            }, vF))
          }))
        }
        async function nF(FF, jF, pF) {
          FF._canInitEmulator = !1;
          const oF = Object.assign(Object.assign({}, aF), jF);
          try {
            const jF = new UF(FF),
              HF = await Promise.race([pF(), jF.promise]);
            jF.clearNetworkTimeout();
            const vF = await HF.json();
            if ("needConfirmation" in vF) throw eF(FF, "account-exists-with-different-credential", vF);
            if (HF.ok && !("errorMessage" in vF)) return vF;
            {
              const jF = HF.ok ? vF.errorMessage : vF.error.message,
                [pF, WF] = jF.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === pF) throw eF(FF, "credential-already-in-use", vF);
              if ("EMAIL_EXISTS" === pF) throw eF(FF, "email-already-in-use", vF);
              if ("USER_DISABLED" === pF) throw eF(FF, "user-disabled", vF);
              const tF = oF[pF] || pF.toLowerCase().replace(/[_\s]+/g, "-");
              if (WF) throw bF(FF, tF, WF);
              DF(FF, tF)
            }
          } catch (vF) {
            if (vF instanceof HF.f) throw vF;
            DF(FF, "network-request-failed", {
              message: String(vF)
            })
          }
        }
        async function BF(FF, jF, pF, HF) {
          let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const vF = await dF(FF, jF, pF, HF, oF);
          return "mfaPendingCredential" in vF && DF(FF, "multi-factor-auth-required", {
            _serverResponse: vF
          }), vF
        }

        function AF(FF, jF, pF, HF) {
          const oF = `${jF}${pF}?${HF}`;
          return FF.config.emulator ? xF(FF.config, oF) : `${FF.config.apiScheme}://${oF}`
        }
        class UF {
          constructor(FF) {
            this.auth = FF, this.timer = null, this.promise = new Promise(((FF, jF) => {
              this.timer = setTimeout((() => jF(hF(this.auth, "network-request-failed"))), VF.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function eF(FF, jF, pF) {
          const HF = {
            appName: FF.name
          };
          pF.email && (HF.email = pF.email), pF.phoneNumber && (HF.phoneNumber = pF.phoneNumber);
          const oF = hF(FF, jF, HF);
          return oF.customData._tokenResponse = pF, oF
        }

        function GF(FF) {
          if (FF) try {
            const jF = new Date(Number(FF));
            if (!isNaN(jF.getTime())) return jF.toUTCString()
          } catch (jF) {}
        }

        function SF(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, HF.G)(FF).getIdToken(jF)
        }
        async function wF(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const pF = (0, HF.G)(FF),
            oF = await pF.getIdToken(jF),
            vF = uF(oF);
          XF(vF && vF.exp && vF.auth_time && vF.iat, pF.auth, "internal-error");
          const WF = "object" === typeof vF.firebase ? vF.firebase : void 0,
            tF = null === WF || void 0 === WF ? void 0 : WF.sign_in_provider;
          return {
            claims: vF,
            token: oF,
            authTime: GF(cF(vF.auth_time)),
            issuedAtTime: GF(cF(vF.iat)),
            expirationTime: GF(cF(vF.exp)),
            signInProvider: tF || null,
            signInSecondFactor: (null === WF || void 0 === WF ? void 0 : WF.sign_in_second_factor) || null
          }
        }

        function cF(FF) {
          return 1e3 * Number(FF)
        }

        function uF(FF) {
          const [jF, pF, oF] = FF.split(".");
          if (void 0 === jF || void 0 === pF || void 0 === oF) return RF("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const FF = (0, HF.i)(pF);
            return FF ? JSON.parse(FF) : (RF("Failed to decode base64 JWT payload"), null)
          } catch (vF) {
            return RF("Caught error parsing JWT payload as JSON", null === vF || void 0 === vF ? void 0 : vF.toString()), null
          }
        }
        async function rF(FF, jF) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return jF;
          try {
            return await jF
          } catch (pF) {
            throw pF instanceof HF.f && function(FF) {
              let {
                code: jF
              } = FF;
              return "auth/user-disabled" === jF || "auth/user-token-expired" === jF
            }(pF) && FF.auth.currentUser === FF && await FF.auth.signOut(), pF
          }
        }
        class kF {
          constructor(FF) {
            this.user = FF, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(FF) {
            var jF;
            if (FF) {
              const FF = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), FF
            } {
              this.errorBackoff = 3e4;
              const FF = (null !== (jF = this.user.stsTokenManager.expirationTime) && void 0 !== jF ? jF : 0) - Date.now() - 3e5;
              return Math.max(0, FF)
            }
          }
          schedule() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const jF = this.getInterval(FF);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), jF)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (FF) {
              return void("auth/network-request-failed" === (null === FF || void 0 === FF ? void 0 : FF.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class PF {
          constructor(FF, jF) {
            this.createdAt = FF, this.lastLoginAt = jF, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = GF(this.lastLoginAt), this.creationTime = GF(this.createdAt)
          }
          _copy(FF) {
            this.createdAt = FF.createdAt, this.lastLoginAt = FF.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function NF(FF) {
          var jF;
          const pF = FF.auth,
            HF = await FF.getIdToken(),
            oF = await rF(FF, async function(FF, jF) {
              return dF(FF, "POST", "/v1/accounts:lookup", jF)
            }(pF, {
              idToken: HF
            }));
          XF(null === oF || void 0 === oF ? void 0 : oF.users.length, pF, "internal-error");
          const WF = oF.users[0];
          FF._notifyReloadListener(WF);
          const tF = (null === (jF = WF.providerUserInfo) || void 0 === jF ? void 0 : jF.length) ? WF.providerUserInfo.map((FF => {
            var {
              providerId: jF
            } = FF, pF = vF(FF, ["providerId"]);
            return {
              providerId: jF,
              uid: pF.rawId || "",
              displayName: pF.displayName || null,
              email: pF.email || null,
              phoneNumber: pF.phoneNumber || null,
              photoURL: pF.photoUrl || null
            }
          })) : [];
          const KF = (zF = FF.providerData, CF = tF, [...zF.filter((FF => !CF.some((jF => jF.providerId === FF.providerId)))), ...CF]);
          var zF, CF;
          const qF = FF.isAnonymous,
            gF = !(FF.email && WF.passwordHash) && !(null === KF || void 0 === KF ? void 0 : KF.length),
            iF = !!qF && gF,
            lF = {
              uid: WF.localId,
              displayName: WF.displayName || null,
              photoURL: WF.photoUrl || null,
              email: WF.email || null,
              emailVerified: WF.emailVerified || !1,
              phoneNumber: WF.phoneNumber || null,
              tenantId: WF.tenantId || null,
              providerData: KF,
              metadata: new PF(WF.createdAt, WF.lastLoginAt),
              isAnonymous: iF
            };
          Object.assign(FF, lF)
        }
        async function Fj(FF) {
          const jF = (0, HF.G)(FF);
          await NF(jF), await jF.auth._persistUserIfCurrent(jF), jF.auth._notifyListenersIfCurrent(jF)
        }
        class jj {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(FF) {
            XF(FF.idToken, "internal-error"), XF("undefined" !== typeof FF.idToken, "internal-error"), XF("undefined" !== typeof FF.refreshToken, "internal-error");
            const jF = "expiresIn" in FF && "undefined" !== typeof FF.expiresIn ? Number(FF.expiresIn) : function(FF) {
              const jF = uF(FF);
              return XF(jF, "internal-error"), XF("undefined" !== typeof jF.exp, "internal-error"), XF("undefined" !== typeof jF.iat, "internal-error"), Number(jF.exp) - Number(jF.iat)
            }(FF.idToken);
            this.updateTokensAndExpiration(FF.idToken, FF.refreshToken, jF)
          }
          async getToken(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return XF(!this.accessToken || this.refreshToken, FF, "user-token-expired"), jF || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(FF, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(FF, jF) {
            const {
              accessToken: pF,
              refreshToken: oF,
              expiresIn: vF
            } = await async function(FF, jF) {
              const pF = await nF(FF, {}, (async () => {
                const pF = (0, HF.db)({
                    grant_type: "refresh_token",
                    refresh_token: jF
                  }).slice(1),
                  {
                    tokenApiHost: oF,
                    apiKey: vF
                  } = FF.config,
                  WF = AF(FF, oF, "/v1/token", `key=${vF}`),
                  tF = await FF._getAdditionalHeaders();
                return tF["Content-Type"] = "application/x-www-form-urlencoded", fF.fetch()(WF, {
                  method: "POST",
                  headers: tF,
                  body: pF
                })
              }));
              return {
                accessToken: pF.access_token,
                expiresIn: pF.expires_in,
                refreshToken: pF.refresh_token
              }
            }(FF, jF);
            this.updateTokensAndExpiration(pF, oF, Number(vF))
          }
          updateTokensAndExpiration(FF, jF, pF) {
            this.refreshToken = jF || null, this.accessToken = FF || null, this.expirationTime = Date.now() + 1e3 * pF
          }
          static fromJSON(FF, jF) {
            const {
              refreshToken: pF,
              accessToken: HF,
              expirationTime: oF
            } = jF, vF = new jj;
            return pF && (XF("string" === typeof pF, "internal-error", {
              appName: FF
            }), vF.refreshToken = pF), HF && (XF("string" === typeof HF, "internal-error", {
              appName: FF
            }), vF.accessToken = HF), oF && (XF("number" === typeof oF, "internal-error", {
              appName: FF
            }), vF.expirationTime = oF), vF
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(FF) {
            this.accessToken = FF.accessToken, this.refreshToken = FF.refreshToken, this.expirationTime = FF.expirationTime
          }
          _clone() {
            return Object.assign(new jj, this.toJSON())
          }
          _performRefresh() {
            return QF("not implemented")
          }
        }

        function pj(FF, jF) {
          XF("string" === typeof FF || "undefined" === typeof FF, "internal-error", {
            appName: jF
          })
        }
        class Hj {
          constructor(FF) {
            var {
              uid: jF,
              auth: pF,
              stsTokenManager: HF
            } = FF, oF = vF(FF, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new kF(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = jF, this.auth = pF, this.stsTokenManager = HF, this.accessToken = HF.accessToken, this.displayName = oF.displayName || null, this.email = oF.email || null, this.emailVerified = oF.emailVerified || !1, this.phoneNumber = oF.phoneNumber || null, this.photoURL = oF.photoURL || null, this.isAnonymous = oF.isAnonymous || !1, this.tenantId = oF.tenantId || null, this.providerData = oF.providerData ? [...oF.providerData] : [], this.metadata = new PF(oF.createdAt || void 0, oF.lastLoginAt || void 0)
          }
          async getIdToken(FF) {
            const jF = await rF(this, this.stsTokenManager.getToken(this.auth, FF));
            return XF(jF, this.auth, "internal-error"), this.accessToken !== jF && (this.accessToken = jF, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), jF
          }
          getIdTokenResult(FF) {
            return wF(this, FF)
          }
          reload() {
            return Fj(this)
          }
          _assign(FF) {
            this !== FF && (XF(this.uid === FF.uid, this.auth, "internal-error"), this.displayName = FF.displayName, this.photoURL = FF.photoURL, this.email = FF.email, this.emailVerified = FF.emailVerified, this.phoneNumber = FF.phoneNumber, this.isAnonymous = FF.isAnonymous, this.tenantId = FF.tenantId, this.providerData = FF.providerData.map((FF => Object.assign({}, FF))), this.metadata._copy(FF.metadata), this.stsTokenManager._assign(FF.stsTokenManager))
          }
          _clone(FF) {
            const jF = new Hj(Object.assign(Object.assign({}, this), {
              auth: FF,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return jF.metadata._copy(this.metadata), jF
          }
          _onReload(FF) {
            XF(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = FF, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(FF) {
            this.reloadListener ? this.reloadListener(FF) : this.reloadUserInfo = FF
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              pF = !1;
            FF.idToken && FF.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(FF), pF = !0), jF && await NF(this), await this.auth._persistUserIfCurrent(this), pF && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const FF = await this.getIdToken();
            return await rF(this, async function(FF, jF) {
              return dF(FF, "POST", "/v1/accounts:delete", jF)
            }(this.auth, {
              idToken: FF
            })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut()
          }
          toJSON() {
            return Object.assign(Object.assign({
              uid: this.uid,
              email: this.email || void 0,
              emailVerified: this.emailVerified,
              displayName: this.displayName || void 0,
              isAnonymous: this.isAnonymous,
              photoURL: this.photoURL || void 0,
              phoneNumber: this.phoneNumber || void 0,
              tenantId: this.tenantId || void 0,
              providerData: this.providerData.map((FF => Object.assign({}, FF))),
              stsTokenManager: this.stsTokenManager.toJSON(),
              _redirectEventId: this._redirectEventId
            }, this.metadata.toJSON()), {
              apiKey: this.auth.config.apiKey,
              appName: this.auth.name
            })
          }
          get refreshToken() {
            return this.stsTokenManager.refreshToken || ""
          }
          static _fromJSON(FF, jF) {
            var pF, HF, oF, vF, WF, tF, KF, zF;
            const CF = null !== (pF = jF.displayName) && void 0 !== pF ? pF : void 0,
              qF = null !== (HF = jF.email) && void 0 !== HF ? HF : void 0,
              gF = null !== (oF = jF.phoneNumber) && void 0 !== oF ? oF : void 0,
              iF = null !== (vF = jF.photoURL) && void 0 !== vF ? vF : void 0,
              lF = null !== (WF = jF.tenantId) && void 0 !== WF ? WF : void 0,
              sF = null !== (tF = jF._redirectEventId) && void 0 !== tF ? tF : void 0,
              ZF = null !== (KF = jF.createdAt) && void 0 !== KF ? KF : void 0,
              yF = null !== (zF = jF.lastLoginAt) && void 0 !== zF ? zF : void 0,
              {
                uid: JF,
                emailVerified: RF,
                isAnonymous: DF,
                providerData: hF,
                stsTokenManager: bF
              } = jF;
            XF(JF && bF, FF, "internal-error");
            const OF = jj.fromJSON(this.name, bF);
            XF("string" === typeof JF, FF, "internal-error"), pj(CF, FF.name), pj(qF, FF.name), XF("boolean" === typeof RF, FF, "internal-error"), XF("boolean" === typeof DF, FF, "internal-error"), pj(gF, FF.name), pj(iF, FF.name), pj(lF, FF.name), pj(sF, FF.name), pj(ZF, FF.name), pj(yF, FF.name);
            const YF = new Hj({
              uid: JF,
              auth: FF,
              email: qF,
              emailVerified: RF,
              displayName: CF,
              isAnonymous: DF,
              photoURL: iF,
              phoneNumber: gF,
              tenantId: lF,
              stsTokenManager: OF,
              createdAt: ZF,
              lastLoginAt: yF
            });
            return hF && Array.isArray(hF) && (YF.providerData = hF.map((FF => Object.assign({}, FF)))), sF && (YF._redirectEventId = sF), YF
          }
          static async _fromIdTokenResponse(FF, jF) {
            let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const HF = new jj;
            HF.updateFromServerResponse(jF);
            const oF = new Hj({
              uid: jF.localId,
              auth: FF,
              stsTokenManager: HF,
              isAnonymous: pF
            });
            return await NF(oF), oF
          }
        }
        const oj = new Map;

        function vj(FF) {
          mF(FF instanceof Function, "Expected a class definition");
          let jF = oj.get(FF);
          return jF ? (mF(jF instanceof FF, "Instance stored in cache mismatched with class"), jF) : (jF = new FF, oj.set(FF, jF), jF)
        }
        class Wj {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(FF, jF) {
            this.storage[FF] = jF
          }
          async _get(FF) {
            const jF = this.storage[FF];
            return void 0 === jF ? null : jF
          }
          async _remove(FF) {
            delete this.storage[FF]
          }
          _addListener(FF, jF) {}
          _removeListener(FF, jF) {}
        }
        Wj.type = "NONE";
        const tj = Wj;

        function Kj(FF, jF, pF) {
          return `firebase:${FF}:${jF}:${pF}`
        }
        class zj {
          constructor(FF, jF, pF) {
            this.persistence = FF, this.auth = jF, this.userKey = pF;
            const {
              config: HF,
              name: oF
            } = this.auth;
            this.fullUserKey = Kj(this.userKey, HF.apiKey, oF), this.fullPersistenceKey = Kj("persistence", HF.apiKey, oF), this.boundEventHandler = jF._onStorageEvent.bind(jF), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(FF) {
            return this.persistence._set(this.fullUserKey, FF.toJSON())
          }
          async getCurrentUser() {
            const FF = await this.persistence._get(this.fullUserKey);
            return FF ? Hj._fromJSON(this.auth, FF) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(FF) {
            if (this.persistence === FF) return;
            const jF = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = FF, jF ? this.setCurrentUser(jF) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(FF, jF) {
            let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!jF.length) return new zj(vj(tj), FF, pF);
            const HF = (await Promise.all(jF.map((async FF => {
              if (await FF._isAvailable()) return FF
            })))).filter((FF => FF));
            let oF = HF[0] || vj(tj);
            const vF = Kj(pF, FF.config.apiKey, FF.name);
            let WF = null;
            for (const zF of jF) try {
              const jF = await zF._get(vF);
              if (jF) {
                const pF = Hj._fromJSON(FF, jF);
                zF !== oF && (WF = pF), oF = zF;
                break
              }
            } catch (KF) {}
            const tF = HF.filter((FF => FF._shouldAllowMigration));
            return oF._shouldAllowMigration && tF.length ? (oF = tF[0], WF && await oF._set(vF, WF.toJSON()), await Promise.all(jF.map((async FF => {
              if (FF !== oF) try {
                await FF._remove(vF)
              } catch (KF) {}
            }))), new zj(oF, FF, pF)) : new zj(oF, FF, pF)
          }
        }

        function Cj(FF) {
          const jF = FF.toLowerCase();
          if (jF.includes("opera/") || jF.includes("opr/") || jF.includes("opios/")) return "Opera";
          if (lj(jF)) return "IEMobile";
          if (jF.includes("msie") || jF.includes("trident/")) return "IE";
          if (jF.includes("edge/")) return "Edge";
          if (qj(jF)) return "Firefox";
          if (jF.includes("silk/")) return "Silk";
          if (Zj(jF)) return "Blackberry";
          if (yj(jF)) return "Webos";
          if (gj(jF)) return "Safari";
          if ((jF.includes("chrome/") || ij(jF)) && !jF.includes("edge/")) return "Chrome";
          if (sj(jF)) return "Android";
          {
            const jF = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              pF = FF.match(jF);
            if (2 === (null === pF || void 0 === pF ? void 0 : pF.length)) return pF[1]
          }
          return "Other"
        }

        function qj() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.K)();
          return /firefox\//i.test(FF)
        }

        function gj() {
          const FF = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.K)()).toLowerCase();
          return FF.includes("safari/") && !FF.includes("chrome/") && !FF.includes("crios/") && !FF.includes("android")
        }

        function ij() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.K)();
          return /crios\//i.test(FF)
        }

        function lj() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.K)();
          return /iemobile/i.test(FF)
        }

        function sj() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.K)();
          return /android/i.test(FF)
        }

        function Zj() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.K)();
          return /blackberry/i.test(FF)
        }

        function yj() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.K)();
          return /webos/i.test(FF)
        }

        function Jj() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.K)();
          return /iphone|ipad|ipod/i.test(FF) || /macintosh/i.test(FF) && /mobile/i.test(FF)
        }

        function Rj() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.K)();
          return Jj(FF) || sj(FF) || yj(FF) || Zj(FF) || /windows phone/i.test(FF) || lj(FF)
        }

        function Dj(FF) {
          let jF, pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (FF) {
            case "Browser":
              jF = Cj((0, HF.K)());
              break;
            case "Worker":
              jF = `${Cj((0,HF.K)())}-${FF}`;
              break;
            default:
              jF = FF
          }
          const vF = pF.length ? pF.join(",") : "FirebaseCore-web";
          return `${jF}/JsCore/${oF.f}/${vF}`
        }
        async function hj(FF, jF) {
          return dF(FF, "GET", "/v2/recaptchaConfig", EF(FF, jF))
        }

        function bj(FF) {
          return void 0 !== FF && void 0 !== FF.getResponse
        }

        function Oj(FF) {
          return void 0 !== FF && void 0 !== FF.enterprise
        }
        class Yj {
          constructor(FF) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === FF.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = FF.recaptchaKey.split("/")[3], this.emailPasswordEnabled = FF.recaptchaEnforcementState.some((FF => "EMAIL_PASSWORD_PROVIDER" === FF.provider && "OFF" !== FF.enforcementState))
          }
        }

        function Xj(FF) {
          return new Promise(((jF, pF) => {
            const HF = document.createElement("script");
            HF.setAttribute("src", FF), HF.onload = jF, HF.onerror = FF => {
                const jF = hF("internal-error");
                jF.customData = FF, pF(jF)
              }, HF.type = "text/javascript", HF.charset = "UTF-8",
              function() {
                var FF, jF;
                return null !== (jF = null === (FF = document.getElementsByTagName("head")) || void 0 === FF ? void 0 : FF[0]) && void 0 !== jF ? jF : document
              }().appendChild(HF)
          }))
        }

        function Qj(FF) {
          return `__${FF}${Math.floor(1e6*Math.random())}`
        }
        class mj {
          constructor(FF) {
            this.type = "recaptcha-enterprise", this.auth = Lj(FF)
          }
          async verify() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function pF(jF, pF, HF) {
              const oF = window.grecaptcha;
              Oj(oF) ? oF.enterprise.ready((() => {
                oF.enterprise.execute(jF, {
                  action: FF
                }).then((FF => {
                  pF(FF)
                })).catch((() => {
                  pF("NO_RECAPTCHA")
                }))
              })) : HF(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((FF, HF) => {
              (async function(FF) {
                if (!jF) {
                  if (null == FF.tenantId && null != FF._agentRecaptchaConfig) return FF._agentRecaptchaConfig.siteKey;
                  if (null != FF.tenantId && void 0 !== FF._tenantRecaptchaConfigs[FF.tenantId]) return FF._tenantRecaptchaConfigs[FF.tenantId].siteKey
                }
                return new Promise((async (jF, pF) => {
                  hj(FF, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((HF => {
                    if (void 0 !== HF.recaptchaKey) {
                      const pF = new Yj(HF);
                      return null == FF.tenantId ? FF._agentRecaptchaConfig = pF : FF._tenantRecaptchaConfigs[FF.tenantId] = pF, jF(pF.siteKey)
                    }
                    pF(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((FF => {
                    pF(FF)
                  }))
                }))
              })(this.auth).then((oF => {
                if (!jF && Oj(window.grecaptcha)) pF(oF, FF, HF);
                else {
                  if ("undefined" === typeof window) return void HF(new Error("RecaptchaVerifier is only supported in browser"));
                  Xj("https://www.google.com/recaptcha/enterprise.js?render=" + oF).then((() => {
                    pF(oF, FF, HF)
                  })).catch((FF => {
                    HF(FF)
                  }))
                }
              })).catch((FF => {
                HF(FF)
              }))
            }))
          }
        }
        async function Ij(FF, jF, pF) {
          let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const oF = new mj(FF);
          let vF;
          try {
            vF = await oF.verify(pF)
          } catch (tF) {
            vF = await oF.verify(pF, !0)
          }
          const WF = Object.assign({}, jF);
          return HF ? Object.assign(WF, {
            captchaResp: vF
          }) : Object.assign(WF, {
            captchaResponse: vF
          }), Object.assign(WF, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(WF, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), WF
        }
        class Mj {
          constructor(FF) {
            this.auth = FF, this.queue = []
          }
          pushCallback(FF, jF) {
            const pF = jF => new Promise(((pF, HF) => {
              try {
                pF(FF(jF))
              } catch (oF) {
                HF(oF)
              }
            }));
            pF.onAbort = jF, this.queue.push(pF);
            const HF = this.queue.length - 1;
            return () => {
              this.queue[HF] = () => Promise.resolve()
            }
          }
          async runMiddleware(FF) {
            if (this.auth.currentUser === FF) return;
            const jF = [];
            try {
              for (const pF of this.queue) await pF(FF), pF.onAbort && jF.push(pF.onAbort)
            } catch (pF) {
              jF.reverse();
              for (const FF of jF) try {
                FF()
              } catch (HF) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === pF || void 0 === pF ? void 0 : pF.message
              })
            }
          }
        }
        class Tj {
          constructor(FF, jF, pF, HF) {
            this.app = FF, this.heartbeatServiceProvider = jF, this.appCheckServiceProvider = pF, this.config = HF, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new xj(this), this.idTokenSubscription = new xj(this), this.beforeStateQueue = new Mj(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = ZF, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = FF.name, this.clientVersion = HF.sdkClientVersion
          }
          _initializeWithPersistence(FF, jF) {
            return jF && (this._popupRedirectResolver = vj(jF)), this._initializationPromise = this.queue((async () => {
              var pF, HF;
              if (!this._deleted && (this.persistenceManager = await zj.create(this, FF), !this._deleted)) {
                if (null === (pF = this._popupRedirectResolver) || void 0 === pF ? void 0 : pF._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (oF) {}
                await this.initializeCurrentUser(jF), this.lastNotifiedUid = (null === (HF = this.currentUser) || void 0 === HF ? void 0 : HF.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const FF = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || FF ? this.currentUser && FF && this.currentUser.uid === FF.uid ? (this._currentUser._assign(FF), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(FF, !0) : void 0
          }
          async initializeCurrentUser(FF) {
            var jF;
            const pF = await this.assertedPersistence.getCurrentUser();
            let HF = pF,
              oF = !1;
            if (FF && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const pF = null === (jF = this.redirectUser) || void 0 === jF ? void 0 : jF._redirectEventId,
                vF = null === HF || void 0 === HF ? void 0 : HF._redirectEventId,
                WF = await this.tryRedirectSignIn(FF);
              pF && pF !== vF || !(null === WF || void 0 === WF ? void 0 : WF.user) || (HF = WF.user, oF = !0)
            }
            if (!HF) return this.directlySetCurrentUser(null);
            if (!HF._redirectEventId) {
              if (oF) try {
                await this.beforeStateQueue.runMiddleware(HF)
              } catch (vF) {
                HF = pF, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(vF)))
              }
              return HF ? this.reloadAndSetCurrentUserOrClear(HF) : this.directlySetCurrentUser(null)
            }
            return XF(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === HF._redirectEventId ? this.directlySetCurrentUser(HF) : this.reloadAndSetCurrentUserOrClear(HF)
          }
          async tryRedirectSignIn(FF) {
            let jF = null;
            try {
              jF = await this._popupRedirectResolver._completeRedirectFn(this, FF, !0)
            } catch (pF) {
              await this._setRedirectUser(null)
            }
            return jF
          }
          async reloadAndSetCurrentUserOrClear(FF) {
            try {
              await NF(FF)
            } catch (jF) {
              if ("auth/network-request-failed" !== (null === jF || void 0 === jF ? void 0 : jF.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(FF)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const FF = navigator;
              return FF.languages && FF.languages[0] || FF.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(FF) {
            const jF = FF ? (0, HF.G)(FF) : null;
            return jF && XF(jF.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(jF && jF._clone(this))
          }
          async _updateCurrentUser(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return FF && XF(this.tenantId === FF.tenantId, this, "tenant-id-mismatch"), jF || await this.beforeStateQueue.runMiddleware(FF), this.queue((async () => {
              await this.directlySetCurrentUser(FF), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(FF) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(vj(FF))
            }))
          }
          async initializeRecaptchaConfig() {
            const FF = await hj(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              jF = new Yj(FF);
            if (null == this.tenantId ? this._agentRecaptchaConfig = jF : this._tenantRecaptchaConfigs[this.tenantId] = jF, jF.emailPasswordEnabled) {
              new mj(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(FF) {
            this._errorFactory = new HF.e("auth", "Firebase", FF())
          }
          onAuthStateChanged(FF, jF, pF) {
            return this.registerStateListener(this.authStateSubscription, FF, jF, pF)
          }
          beforeAuthStateChanged(FF, jF) {
            return this.beforeStateQueue.pushCallback(FF, jF)
          }
          onIdTokenChanged(FF, jF, pF) {
            return this.registerStateListener(this.idTokenSubscription, FF, jF, pF)
          }
          toJSON() {
            var FF;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (FF = this._currentUser) || void 0 === FF ? void 0 : FF.toJSON()
            }
          }
          async _setRedirectUser(FF, jF) {
            const pF = await this.getOrInitRedirectPersistenceManager(jF);
            return null === FF ? pF.removeCurrentUser() : pF.setCurrentUser(FF)
          }
          async getOrInitRedirectPersistenceManager(FF) {
            if (!this.redirectPersistenceManager) {
              const jF = FF && vj(FF) || this._popupRedirectResolver;
              XF(jF, this, "argument-error"), this.redirectPersistenceManager = await zj.create(this, [vj(jF._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(FF) {
            var jF, pF;
            return this._isInitialized && await this.queue((async () => {})), (null === (jF = this._currentUser) || void 0 === jF ? void 0 : jF._redirectEventId) === FF ? this._currentUser : (null === (pF = this.redirectUser) || void 0 === pF ? void 0 : pF._redirectEventId) === FF ? this.redirectUser : null
          }
          async _persistUserIfCurrent(FF) {
            if (FF === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(FF)))
          }
          _notifyListenersIfCurrent(FF) {
            FF === this.currentUser && this.notifyAuthListeners()
          }
          _key() {
            return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
          }
          _startProactiveRefresh() {
            this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh()
          }
          _stopProactiveRefresh() {
            this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh()
          }
          get _currentUser() {
            return this.currentUser
          }
          notifyAuthListeners() {
            var FF, jF;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const pF = null !== (jF = null === (FF = this.currentUser) || void 0 === FF ? void 0 : FF.uid) && void 0 !== jF ? jF : null;
            this.lastNotifiedUid !== pF && (this.lastNotifiedUid = pF, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(FF, jF, pF, HF) {
            if (this._deleted) return () => {};
            const oF = "function" === typeof jF ? jF : jF.next.bind(jF),
              vF = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return XF(vF, this, "internal-error"), vF.then((() => oF(this.currentUser))), "function" === typeof jF ? FF.addObserver(jF, pF, HF) : FF.addObserver(jF)
          }
          async directlySetCurrentUser(FF) {
            this.currentUser && this.currentUser !== FF && this._currentUser._stopProactiveRefresh(), FF && this.isProactiveRefreshEnabled && FF._startProactiveRefresh(), this.currentUser = FF, FF ? await this.assertedPersistence.setCurrentUser(FF) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(FF) {
            return this.operations = this.operations.then(FF, FF), this.operations
          }
          get assertedPersistence() {
            return XF(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(FF) {
            FF && !this.frameworks.includes(FF) && (this.frameworks.push(FF), this.frameworks.sort(), this.clientVersion = Dj(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var FF;
            const jF = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (jF["X-Firebase-gmpid"] = this.app.options.appId);
            const pF = await (null === (FF = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === FF ? void 0 : FF.getHeartbeatsHeader());
            pF && (jF["X-Firebase-Client"] = pF);
            const HF = await this._getAppCheckToken();
            return HF && (jF["X-Firebase-AppCheck"] = HF), jF
          }
          async _getAppCheckToken() {
            var FF;
            const jF = await (null === (FF = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === FF ? void 0 : FF.getToken());
            return (null === jF || void 0 === jF ? void 0 : jF.error) && function(FF) {
              if (JF.logLevel <= WF.c.WARN) {
                for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
                JF.warn(`Auth (${oF.f}): ${FF}`, ...pF)
              }
            }(`Error while retrieving App Check token: ${jF.error}`), null === jF || void 0 === jF ? void 0 : jF.token
          }
        }

        function Lj(FF) {
          return (0, HF.G)(FF)
        }
        class xj {
          constructor(FF) {
            this.auth = FF, this.observer = null, this.addObserver = (0, HF.t)((FF => this.observer = FF))
          }
          get next() {
            return XF(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function fj(FF, jF) {
          const pF = (0, oF.u)(FF, "auth");
          if (pF.isInitialized()) {
            const FF = pF.getImmediate(),
              oF = pF.getOptions();
            if ((0, HF.w)(oF, null !== jF && void 0 !== jF ? jF : {})) return FF;
            DF(FF, "already-initialized")
          }
          return pF.initialize({
            options: jF
          })
        }

        function aj(FF, jF, pF) {
          const HF = Lj(FF);
          XF(HF._canInitEmulator, HF, "emulator-config-failed"), XF(/^https?:\/\//.test(jF), HF, "invalid-emulator-scheme");
          const oF = !!(null === pF || void 0 === pF ? void 0 : pF.disableWarnings),
            vF = Vj(jF),
            {
              host: WF,
              port: tF
            } = function(FF) {
              const jF = Vj(FF),
                pF = /(\/\/)?([^?#/]+)/.exec(FF.substr(jF.length));
              if (!pF) return {
                host: "",
                port: null
              };
              const HF = pF[2].split("@").pop() || "",
                oF = /^(\[[^\]]+\])(:|$)/.exec(HF);
              if (oF) {
                const FF = oF[1];
                return {
                  host: FF,
                  port: Ej(HF.substr(FF.length + 1))
                }
              } {
                const [FF, jF] = HF.split(":");
                return {
                  host: FF,
                  port: Ej(jF)
                }
              }
            }(jF),
            KF = null === tF ? "" : `:${tF}`;
          HF.config.emulator = {
            url: `${vF}//${WF}${KF}/`
          }, HF.settings.appVerificationDisabledForTesting = !0, HF.emulatorConfig = Object.freeze({
            host: WF,
            port: tF,
            protocol: vF.replace(":", ""),
            options: Object.freeze({
              disableWarnings: oF
            })
          }), oF || function() {
            function FF() {
              const FF = document.createElement("p"),
                jF = FF.style;
              FF.innerText = "Running in emulator mode. Do not use with production credentials.", jF.position = "fixed", jF.width = "100%", jF.backgroundColor = "#ffffff", jF.border = ".1em solid #000000", jF.color = "#b50000", jF.bottom = "0px", jF.left = "0px", jF.margin = "0px", jF.zIndex = "10000", jF.textAlign = "center", FF.classList.add("firebase-emulator-warning"), document.body.appendChild(FF)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", FF) : FF())
          }()
        }

        function Vj(FF) {
          const jF = FF.indexOf(":");
          return jF < 0 ? "" : FF.substr(0, jF + 1)
        }

        function Ej(FF) {
          if (!FF) return null;
          const jF = Number(FF);
          return isNaN(jF) ? null : jF
        }
        class dj {
          constructor(FF, jF) {
            this.providerId = FF, this.signInMethod = jF
          }
          toJSON() {
            return QF("not implemented")
          }
          _getIdTokenResponse(FF) {
            return QF("not implemented")
          }
          _linkToIdToken(FF, jF) {
            return QF("not implemented")
          }
          _getReauthenticationResolver(FF) {
            return QF("not implemented")
          }
        }
        async function nj(FF, jF) {
          return dF(FF, "POST", "/v1/accounts:resetPassword", EF(FF, jF))
        }
        async function Bj(FF, jF) {
          return dF(FF, "POST", "/v1/accounts:update", jF)
        }
        async function Aj(FF, jF) {
          return BF(FF, "POST", "/v1/accounts:signInWithPassword", EF(FF, jF))
        }
        async function Uj(FF, jF) {
          return dF(FF, "POST", "/v1/accounts:sendOobCode", EF(FF, jF))
        }
        async function ej(FF, jF) {
          return Uj(FF, jF)
        }
        async function Gj(FF, jF) {
          return Uj(FF, jF)
        }
        class Sj extends dj {
          constructor(FF, jF, pF) {
            let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", pF), this._email = FF, this._password = jF, this._tenantId = HF
          }
          static _fromEmailAndPassword(FF, jF) {
            return new Sj(FF, jF, "password")
          }
          static _fromEmailAndCode(FF, jF) {
            return new Sj(FF, jF, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(FF) {
            const jF = "string" === typeof FF ? JSON.parse(FF) : FF;
            if ((null === jF || void 0 === jF ? void 0 : jF.email) && (null === jF || void 0 === jF ? void 0 : jF.password)) {
              if ("password" === jF.signInMethod) return this._fromEmailAndPassword(jF.email, jF.password);
              if ("emailLink" === jF.signInMethod) return this._fromEmailAndCode(jF.email, jF.password, jF.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(FF) {
            var jF;
            switch (this.signInMethod) {
              case "password":
                const pF = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (jF = FF._getRecaptchaConfig()) || void 0 === jF ? void 0 : jF.emailPasswordEnabled) {
                  const jF = await Ij(FF, pF, "signInWithPassword");
                  return Aj(FF, jF)
                }
                return Aj(FF, pF).catch((async jF => {
                  if ("auth/missing-recaptcha-token" === jF.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const jF = await Ij(FF, pF, "signInWithPassword");
                    return Aj(FF, jF)
                  }
                  return Promise.reject(jF)
                }));
              case "emailLink":
                return async function(FF, jF) {
                  return BF(FF, "POST", "/v1/accounts:signInWithEmailLink", EF(FF, jF))
                }(FF, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                DF(FF, "internal-error")
            }
          }
          async _linkToIdToken(FF, jF) {
            switch (this.signInMethod) {
              case "password":
                return Bj(FF, {
                  idToken: jF,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(FF, jF) {
                  return BF(FF, "POST", "/v1/accounts:signInWithEmailLink", EF(FF, jF))
                }(FF, {
                  idToken: jF,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                DF(FF, "internal-error")
            }
          }
          _getReauthenticationResolver(FF) {
            return this._getIdTokenResponse(FF)
          }
        }
        async function wj(FF, jF) {
          return BF(FF, "POST", "/v1/accounts:signInWithIdp", EF(FF, jF))
        }
        class cj extends dj {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(FF) {
            const jF = new cj(FF.providerId, FF.signInMethod);
            return FF.idToken || FF.accessToken ? (FF.idToken && (jF.idToken = FF.idToken), FF.accessToken && (jF.accessToken = FF.accessToken), FF.nonce && !FF.pendingToken && (jF.nonce = FF.nonce), FF.pendingToken && (jF.pendingToken = FF.pendingToken)) : FF.oauthToken && FF.oauthTokenSecret ? (jF.accessToken = FF.oauthToken, jF.secret = FF.oauthTokenSecret) : DF("argument-error"), jF
          }
          toJSON() {
            return {
              idToken: this.idToken,
              accessToken: this.accessToken,
              secret: this.secret,
              nonce: this.nonce,
              pendingToken: this.pendingToken,
              providerId: this.providerId,
              signInMethod: this.signInMethod
            }
          }
          static fromJSON(FF) {
            const jF = "string" === typeof FF ? JSON.parse(FF) : FF,
              {
                providerId: pF,
                signInMethod: HF
              } = jF,
              oF = vF(jF, ["providerId", "signInMethod"]);
            if (!pF || !HF) return null;
            const WF = new cj(pF, HF);
            return WF.idToken = oF.idToken || void 0, WF.accessToken = oF.accessToken || void 0, WF.secret = oF.secret, WF.nonce = oF.nonce, WF.pendingToken = oF.pendingToken || null, WF
          }
          _getIdTokenResponse(FF) {
            return wj(FF, this.buildRequest())
          }
          _linkToIdToken(FF, jF) {
            const pF = this.buildRequest();
            return pF.idToken = jF, wj(FF, pF)
          }
          _getReauthenticationResolver(FF) {
            const jF = this.buildRequest();
            return jF.autoCreate = !1, wj(FF, jF)
          }
          buildRequest() {
            const FF = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) FF.pendingToken = this.pendingToken;
            else {
              const jF = {};
              this.idToken && (jF.id_token = this.idToken), this.accessToken && (jF.access_token = this.accessToken), this.secret && (jF.oauth_token_secret = this.secret), jF.providerId = this.providerId, this.nonce && !this.pendingToken && (jF.nonce = this.nonce), FF.postBody = (0, HF.db)(jF)
            }
            return FF
          }
        }
        const uj = {
          USER_NOT_FOUND: "user-not-found"
        };
        class rj extends dj {
          constructor(FF) {
            super("phone", "phone"), this.params = FF
          }
          static _fromVerification(FF, jF) {
            return new rj({
              verificationId: FF,
              verificationCode: jF
            })
          }
          static _fromTokenResponse(FF, jF) {
            return new rj({
              phoneNumber: FF,
              temporaryProof: jF
            })
          }
          _getIdTokenResponse(FF) {
            return async function(FF, jF) {
              return BF(FF, "POST", "/v1/accounts:signInWithPhoneNumber", EF(FF, jF))
            }(FF, this._makeVerificationRequest())
          }
          _linkToIdToken(FF, jF) {
            return async function(FF, jF) {
              const pF = await BF(FF, "POST", "/v1/accounts:signInWithPhoneNumber", EF(FF, jF));
              if (pF.temporaryProof) throw eF(FF, "account-exists-with-different-credential", pF);
              return pF
            }(FF, Object.assign({
              idToken: jF
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(FF) {
            return async function(FF, jF) {
              return BF(FF, "POST", "/v1/accounts:signInWithPhoneNumber", EF(FF, Object.assign(Object.assign({}, jF), {
                operation: "REAUTH"
              })), uj)
            }(FF, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: FF,
              phoneNumber: jF,
              verificationId: pF,
              verificationCode: HF
            } = this.params;
            return FF && jF ? {
              temporaryProof: FF,
              phoneNumber: jF
            } : {
              sessionInfo: pF,
              code: HF
            }
          }
          toJSON() {
            const FF = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (FF.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (FF.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (FF.verificationCode = this.params.verificationCode), this.params.verificationId && (FF.verificationId = this.params.verificationId), FF
          }
          static fromJSON(FF) {
            "string" === typeof FF && (FF = JSON.parse(FF));
            const {
              verificationId: jF,
              verificationCode: pF,
              phoneNumber: HF,
              temporaryProof: oF
            } = FF;
            return pF || jF || HF || oF ? new rj({
              verificationId: jF,
              verificationCode: pF,
              phoneNumber: HF,
              temporaryProof: oF
            }) : null
          }
        }
        class kj {
          constructor(FF) {
            var jF, pF, oF, vF, WF, tF;
            const KF = (0, HF.bb)((0, HF.A)(FF)),
              zF = null !== (jF = KF.apiKey) && void 0 !== jF ? jF : null,
              CF = null !== (pF = KF.oobCode) && void 0 !== pF ? pF : null,
              qF = function(FF) {
                switch (FF) {
                  case "recoverEmail":
                    return "RECOVER_EMAIL";
                  case "resetPassword":
                    return "PASSWORD_RESET";
                  case "signIn":
                    return "EMAIL_SIGNIN";
                  case "verifyEmail":
                    return "VERIFY_EMAIL";
                  case "verifyAndChangeEmail":
                    return "VERIFY_AND_CHANGE_EMAIL";
                  case "revertSecondFactorAddition":
                    return "REVERT_SECOND_FACTOR_ADDITION";
                  default:
                    return null
                }
              }(null !== (oF = KF.mode) && void 0 !== oF ? oF : null);
            XF(zF && CF && qF, "argument-error"), this.apiKey = zF, this.operation = qF, this.code = CF, this.continueUrl = null !== (vF = KF.continueUrl) && void 0 !== vF ? vF : null, this.languageCode = null !== (WF = KF.languageCode) && void 0 !== WF ? WF : null, this.tenantId = null !== (tF = KF.tenantId) && void 0 !== tF ? tF : null
          }
          static parseLink(FF) {
            const jF = function(FF) {
              const jF = (0, HF.bb)((0, HF.A)(FF)).link,
                pF = jF ? (0, HF.bb)((0, HF.A)(jF)).deep_link_id : null,
                oF = (0, HF.bb)((0, HF.A)(FF)).deep_link_id;
              return (oF ? (0, HF.bb)((0, HF.A)(oF)).link : null) || oF || pF || jF || FF
            }(FF);
            try {
              return new kj(jF)
            } catch (pF) {
              return null
            }
          }
        }

        function Pj(FF) {
          return kj.parseLink(FF)
        }
        class Nj {
          constructor() {
            this.providerId = Nj.PROVIDER_ID
          }
          static credential(FF, jF) {
            return Sj._fromEmailAndPassword(FF, jF)
          }
          static credentialWithLink(FF, jF) {
            const pF = kj.parseLink(jF);
            return XF(pF, "argument-error"), Sj._fromEmailAndCode(FF, pF.code, pF.tenantId)
          }
        }
        Nj.PROVIDER_ID = "password", Nj.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", Nj.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Fp {
          constructor(FF) {
            this.providerId = FF, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(FF) {
            this.defaultLanguageCode = FF
          }
          setCustomParameters(FF) {
            return this.customParameters = FF, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class jp extends Fp {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(FF) {
            return this.scopes.includes(FF) || this.scopes.push(FF), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class pp extends jp {
          static credentialFromJSON(FF) {
            const jF = "string" === typeof FF ? JSON.parse(FF) : FF;
            return XF("providerId" in jF && "signInMethod" in jF, "argument-error"), cj._fromParams(jF)
          }
          credential(FF) {
            return this._credential(Object.assign(Object.assign({}, FF), {
              nonce: FF.rawNonce
            }))
          }
          _credential(FF) {
            return XF(FF.idToken || FF.accessToken, "argument-error"), cj._fromParams(Object.assign(Object.assign({}, FF), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(FF) {
            return pp.oauthCredentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return pp.oauthCredentialFromTaggedObject(FF.customData || {})
          }
          static oauthCredentialFromTaggedObject(FF) {
            let {
              _tokenResponse: jF
            } = FF;
            if (!jF) return null;
            const {
              oauthIdToken: pF,
              oauthAccessToken: HF,
              oauthTokenSecret: oF,
              pendingToken: vF,
              nonce: WF,
              providerId: tF
            } = jF;
            if (!HF && !oF && !pF && !vF) return null;
            if (!tF) return null;
            try {
              return new pp(tF)._credential({
                idToken: pF,
                accessToken: HF,
                nonce: WF,
                pendingToken: vF
              })
            } catch (KF) {
              return null
            }
          }
        }
        class Hp extends jp {
          constructor() {
            super("facebook.com")
          }
          static credential(FF) {
            return cj._fromParams({
              providerId: Hp.PROVIDER_ID,
              signInMethod: Hp.FACEBOOK_SIGN_IN_METHOD,
              accessToken: FF
            })
          }
          static credentialFromResult(FF) {
            return Hp.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return Hp.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: jF
            } = FF;
            if (!jF || !("oauthAccessToken" in jF)) return null;
            if (!jF.oauthAccessToken) return null;
            try {
              return Hp.credential(jF.oauthAccessToken)
            } catch (pF) {
              return null
            }
          }
        }
        Hp.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Hp.PROVIDER_ID = "facebook.com";
        class op extends jp {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(FF, jF) {
            return cj._fromParams({
              providerId: op.PROVIDER_ID,
              signInMethod: op.GOOGLE_SIGN_IN_METHOD,
              idToken: FF,
              accessToken: jF
            })
          }
          static credentialFromResult(FF) {
            return op.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return op.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: jF
            } = FF;
            if (!jF) return null;
            const {
              oauthIdToken: pF,
              oauthAccessToken: HF
            } = jF;
            if (!pF && !HF) return null;
            try {
              return op.credential(pF, HF)
            } catch (oF) {
              return null
            }
          }
        }
        op.GOOGLE_SIGN_IN_METHOD = "google.com", op.PROVIDER_ID = "google.com";
        class vp extends jp {
          constructor() {
            super("github.com")
          }
          static credential(FF) {
            return cj._fromParams({
              providerId: vp.PROVIDER_ID,
              signInMethod: vp.GITHUB_SIGN_IN_METHOD,
              accessToken: FF
            })
          }
          static credentialFromResult(FF) {
            return vp.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return vp.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: jF
            } = FF;
            if (!jF || !("oauthAccessToken" in jF)) return null;
            if (!jF.oauthAccessToken) return null;
            try {
              return vp.credential(jF.oauthAccessToken)
            } catch (pF) {
              return null
            }
          }
        }
        vp.GITHUB_SIGN_IN_METHOD = "github.com", vp.PROVIDER_ID = "github.com";
        class Wp extends dj {
          constructor(FF, jF) {
            super(FF, FF), this.pendingToken = jF
          }
          _getIdTokenResponse(FF) {
            return wj(FF, this.buildRequest())
          }
          _linkToIdToken(FF, jF) {
            const pF = this.buildRequest();
            return pF.idToken = jF, wj(FF, pF)
          }
          _getReauthenticationResolver(FF) {
            const jF = this.buildRequest();
            return jF.autoCreate = !1, wj(FF, jF)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(FF) {
            const jF = "string" === typeof FF ? JSON.parse(FF) : FF,
              {
                providerId: pF,
                signInMethod: HF,
                pendingToken: oF
              } = jF;
            return pF && HF && oF && pF === HF ? new Wp(pF, oF) : null
          }
          static _create(FF, jF) {
            return new Wp(FF, jF)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class tp extends Fp {
          constructor(FF) {
            XF(FF.startsWith("saml."), "argument-error"), super(FF)
          }
          static credentialFromResult(FF) {
            return tp.samlCredentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return tp.samlCredentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromJSON(FF) {
            const jF = Wp.fromJSON(FF);
            return XF(jF, "argument-error"), jF
          }
          static samlCredentialFromTaggedObject(FF) {
            let {
              _tokenResponse: jF
            } = FF;
            if (!jF) return null;
            const {
              pendingToken: pF,
              providerId: HF
            } = jF;
            if (!pF || !HF) return null;
            try {
              return Wp._create(HF, pF)
            } catch (oF) {
              return null
            }
          }
        }
        class Kp extends jp {
          constructor() {
            super("twitter.com")
          }
          static credential(FF, jF) {
            return cj._fromParams({
              providerId: Kp.PROVIDER_ID,
              signInMethod: Kp.TWITTER_SIGN_IN_METHOD,
              oauthToken: FF,
              oauthTokenSecret: jF
            })
          }
          static credentialFromResult(FF) {
            return Kp.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return Kp.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: jF
            } = FF;
            if (!jF) return null;
            const {
              oauthAccessToken: pF,
              oauthTokenSecret: HF
            } = jF;
            if (!pF || !HF) return null;
            try {
              return Kp.credential(pF, HF)
            } catch (oF) {
              return null
            }
          }
        }
        async function zp(FF, jF) {
          return BF(FF, "POST", "/v1/accounts:signUp", EF(FF, jF))
        }
        Kp.TWITTER_SIGN_IN_METHOD = "twitter.com", Kp.PROVIDER_ID = "twitter.com";
        class Cp {
          constructor(FF) {
            this.user = FF.user, this.providerId = FF.providerId, this._tokenResponse = FF._tokenResponse, this.operationType = FF.operationType
          }
          static async _fromIdTokenResponse(FF, jF, pF) {
            let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const oF = await Hj._fromIdTokenResponse(FF, pF, HF),
              vF = qp(pF);
            return new Cp({
              user: oF,
              providerId: vF,
              _tokenResponse: pF,
              operationType: jF
            })
          }
          static async _forOperation(FF, jF, pF) {
            await FF._updateTokensIfNecessary(pF, !0);
            const HF = qp(pF);
            return new Cp({
              user: FF,
              providerId: HF,
              _tokenResponse: pF,
              operationType: jF
            })
          }
        }

        function qp(FF) {
          return FF.providerId ? FF.providerId : "phoneNumber" in FF ? "phone" : null
        }
        async function gp(FF) {
          var jF;
          const pF = Lj(FF);
          if (await pF._initializationPromise, null === (jF = pF.currentUser) || void 0 === jF ? void 0 : jF.isAnonymous) return new Cp({
            user: pF.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const HF = await zp(pF, {
              returnSecureToken: !0
            }),
            oF = await Cp._fromIdTokenResponse(pF, "signIn", HF, !0);
          return await pF._updateCurrentUser(oF.user), oF
        }
        class ip extends HF.f {
          constructor(FF, jF, pF, HF) {
            var oF;
            super(jF.code, jF.message), this.operationType = pF, this.user = HF, Object.setPrototypeOf(this, ip.prototype), this.customData = {
              appName: FF.name,
              tenantId: null !== (oF = FF.tenantId) && void 0 !== oF ? oF : void 0,
              _serverResponse: jF.customData._serverResponse,
              operationType: pF
            }
          }
          static _fromErrorAndOperation(FF, jF, pF, HF) {
            return new ip(FF, jF, pF, HF)
          }
        }

        function lp(FF, jF, pF, HF) {
          return ("reauthenticate" === jF ? pF._getReauthenticationResolver(FF) : pF._getIdTokenResponse(FF)).catch((pF => {
            if ("auth/multi-factor-auth-required" === pF.code) throw ip._fromErrorAndOperation(FF, pF, jF, HF);
            throw pF
          }))
        }

        function sp(FF) {
          return new Set(FF.map((FF => {
            let {
              providerId: jF
            } = FF;
            return jF
          })).filter((FF => !!FF)))
        }
        async function Zp(FF, jF) {
          const pF = (0, HF.G)(FF);
          await Jp(!0, pF, jF);
          const {
            providerUserInfo: oF
          } = await async function(FF, jF) {
            return dF(FF, "POST", "/v1/accounts:update", jF)
          }(pF.auth, {
            idToken: await pF.getIdToken(),
            deleteProvider: [jF]
          }), vF = sp(oF || []);
          return pF.providerData = pF.providerData.filter((FF => vF.has(FF.providerId))), vF.has("phone") || (pF.phoneNumber = null), await pF.auth._persistUserIfCurrent(pF), pF
        }
        async function yp(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const HF = await rF(FF, jF._linkToIdToken(FF.auth, await FF.getIdToken()), pF);
          return Cp._forOperation(FF, "link", HF)
        }
        async function Jp(FF, jF, pF) {
          await NF(jF);
          const HF = !1 === FF ? "provider-already-linked" : "no-such-provider";
          XF(sp(jF.providerData).has(pF) === FF, jF.auth, HF)
        }
        async function Rp(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: HF
          } = FF, oF = "reauthenticate";
          try {
            const vF = await rF(FF, lp(HF, oF, jF, FF), pF);
            XF(vF.idToken, HF, "internal-error");
            const WF = uF(vF.idToken);
            XF(WF, HF, "internal-error");
            const {
              sub: tF
            } = WF;
            return XF(FF.uid === tF, HF, "user-mismatch"), Cp._forOperation(FF, oF, vF)
          } catch (vF) {
            throw "auth/user-not-found" === (null === vF || void 0 === vF ? void 0 : vF.code) && DF(HF, "user-mismatch"), vF
          }
        }
        async function Dp(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const HF = "signIn",
            oF = await lp(FF, HF, jF),
            vF = await Cp._fromIdTokenResponse(FF, HF, oF);
          return pF || await FF._updateCurrentUser(vF.user), vF
        }
        async function hp(FF, jF) {
          return Dp(Lj(FF), jF)
        }
        async function bp(FF, jF) {
          const pF = (0, HF.G)(FF);
          return await Jp(!1, pF, jF.providerId), yp(pF, jF)
        }
        async function Op(FF, jF) {
          return Rp((0, HF.G)(FF), jF)
        }
        async function Yp(FF, jF) {
          const pF = Lj(FF),
            HF = await async function(FF, jF) {
              return BF(FF, "POST", "/v1/accounts:signInWithCustomToken", EF(FF, jF))
            }(pF, {
              token: jF,
              returnSecureToken: !0
            }), oF = await Cp._fromIdTokenResponse(pF, "signIn", HF);
          return await pF._updateCurrentUser(oF.user), oF
        }
        class Xp {
          constructor(FF, jF) {
            this.factorId = FF, this.uid = jF.mfaEnrollmentId, this.enrollmentTime = new Date(jF.enrolledAt).toUTCString(), this.displayName = jF.displayName
          }
          static _fromServerResponse(FF, jF) {
            return "phoneInfo" in jF ? Qp._fromServerResponse(FF, jF) : "totpInfo" in jF ? mp._fromServerResponse(FF, jF) : DF(FF, "internal-error")
          }
        }
        class Qp extends Xp {
          constructor(FF) {
            super("phone", FF), this.phoneNumber = FF.phoneInfo
          }
          static _fromServerResponse(FF, jF) {
            return new Qp(jF)
          }
        }
        class mp extends Xp {
          constructor(FF) {
            super("totp", FF)
          }
          static _fromServerResponse(FF, jF) {
            return new mp(jF)
          }
        }

        function Ip(FF, jF, pF) {
          var HF;
          XF((null === (HF = pF.url) || void 0 === HF ? void 0 : HF.length) > 0, FF, "invalid-continue-uri"), XF("undefined" === typeof pF.dynamicLinkDomain || pF.dynamicLinkDomain.length > 0, FF, "invalid-dynamic-link-domain"), jF.continueUrl = pF.url, jF.dynamicLinkDomain = pF.dynamicLinkDomain, jF.canHandleCodeInApp = pF.handleCodeInApp, pF.iOS && (XF(pF.iOS.bundleId.length > 0, FF, "missing-ios-bundle-id"), jF.iOSBundleId = pF.iOS.bundleId), pF.android && (XF(pF.android.packageName.length > 0, FF, "missing-android-pkg-name"), jF.androidInstallApp = pF.android.installApp, jF.androidMinimumVersionCode = pF.android.minimumVersion, jF.androidPackageName = pF.android.packageName)
        }
        async function Mp(FF, jF, pF) {
          var HF;
          const oF = Lj(FF),
            vF = {
              requestType: "PASSWORD_RESET",
              email: jF,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (HF = oF._getRecaptchaConfig()) || void 0 === HF ? void 0 : HF.emailPasswordEnabled) {
            const FF = await Ij(oF, vF, "getOobCode", !0);
            pF && Ip(oF, FF, pF), await ej(oF, FF)
          } else pF && Ip(oF, vF, pF), await ej(oF, vF).catch((async FF => {
            if ("auth/missing-recaptcha-token" !== FF.code) return Promise.reject(FF);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const FF = await Ij(oF, vF, "getOobCode", !0);
              pF && Ip(oF, FF, pF), await ej(oF, FF)
            }
          }))
        }
        async function Tp(FF, jF, pF) {
          await nj((0, HF.G)(FF), {
            oobCode: jF,
            newPassword: pF
          })
        }
        async function Lp(FF, jF) {
          await async function(FF, jF) {
            return dF(FF, "POST", "/v1/accounts:update", EF(FF, jF))
          }((0, HF.G)(FF), {
            oobCode: jF
          })
        }
        async function xp(FF, jF) {
          const pF = (0, HF.G)(FF),
            oF = await nj(pF, {
              oobCode: jF
            }),
            vF = oF.requestType;
          switch (XF(vF, pF, "internal-error"), vF) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              XF(oF.newEmail, pF, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              XF(oF.mfaInfo, pF, "internal-error");
            default:
              XF(oF.email, pF, "internal-error")
          }
          let WF = null;
          return oF.mfaInfo && (WF = Xp._fromServerResponse(Lj(pF), oF.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === oF.requestType ? oF.newEmail : oF.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === oF.requestType ? oF.email : oF.newEmail) || null,
              multiFactorInfo: WF
            },
            operation: vF
          }
        }
        async function fp(FF, jF) {
          const {
            data: pF
          } = await xp((0, HF.G)(FF), jF);
          return pF.email
        }
        async function ap(FF, jF, pF) {
          var HF;
          const oF = Lj(FF),
            vF = {
              returnSecureToken: !0,
              email: jF,
              password: pF,
              clientType: "CLIENT_TYPE_WEB"
            };
          let WF;
          if (null === (HF = oF._getRecaptchaConfig()) || void 0 === HF ? void 0 : HF.emailPasswordEnabled) {
            const FF = await Ij(oF, vF, "signUpPassword");
            WF = zp(oF, FF)
          } else WF = zp(oF, vF).catch((async FF => {
            if ("auth/missing-recaptcha-token" === FF.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const FF = await Ij(oF, vF, "signUpPassword");
              return zp(oF, FF)
            }
            return Promise.reject(FF)
          }));
          const tF = await WF.catch((FF => Promise.reject(FF))),
            KF = await Cp._fromIdTokenResponse(oF, "signIn", tF);
          return await oF._updateCurrentUser(KF.user), KF
        }

        function Vp(FF, jF, pF) {
          return hp((0, HF.G)(FF), Nj.credential(jF, pF))
        }
        async function Ep(FF, jF, pF) {
          var HF;
          const oF = Lj(FF),
            vF = {
              requestType: "EMAIL_SIGNIN",
              email: jF,
              clientType: "CLIENT_TYPE_WEB"
            };

          function WF(FF, jF) {
            XF(jF.handleCodeInApp, oF, "argument-error"), jF && Ip(oF, FF, jF)
          }
          if (null === (HF = oF._getRecaptchaConfig()) || void 0 === HF ? void 0 : HF.emailPasswordEnabled) {
            const FF = await Ij(oF, vF, "getOobCode", !0);
            WF(FF, pF), await Gj(oF, FF)
          } else WF(vF, pF), await Gj(oF, vF).catch((async FF => {
            if ("auth/missing-recaptcha-token" !== FF.code) return Promise.reject(FF);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const FF = await Ij(oF, vF, "getOobCode", !0);
              WF(FF, pF), await Gj(oF, FF)
            }
          }))
        }

        function dp(FF, jF) {
          const pF = kj.parseLink(jF);
          return "EMAIL_SIGNIN" === (null === pF || void 0 === pF ? void 0 : pF.operation)
        }
        async function np(FF, jF, pF) {
          const oF = (0, HF.G)(FF),
            vF = Nj.credentialWithLink(jF, pF || IF());
          return XF(vF._tenantId === (oF.tenantId || null), oF, "tenant-id-mismatch"), hp(oF, vF)
        }
        async function Bp(FF, jF) {
          const pF = {
              identifier: jF,
              continueUri: MF() ? IF() : "http://localhost"
            },
            {
              signinMethods: oF
            } = await async function(FF, jF) {
              return dF(FF, "POST", "/v1/accounts:createAuthUri", EF(FF, jF))
            }((0, HF.G)(FF), pF);
          return oF || []
        }
        async function Ap(FF, jF) {
          const pF = (0, HF.G)(FF),
            oF = {
              requestType: "VERIFY_EMAIL",
              idToken: await FF.getIdToken()
            };
          jF && Ip(pF.auth, oF, jF);
          const {
            email: vF
          } = await async function(FF, jF) {
            return Uj(FF, jF)
          }(pF.auth, oF);
          vF !== FF.email && await FF.reload()
        }
        async function Up(FF, jF, pF) {
          const oF = (0, HF.G)(FF),
            vF = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await FF.getIdToken(),
              newEmail: jF
            };
          pF && Ip(oF.auth, vF, pF);
          const {
            email: WF
          } = await async function(FF, jF) {
            return Uj(FF, jF)
          }(oF.auth, vF);
          WF !== FF.email && await FF.reload()
        }
        async function ep(FF, jF) {
          let {
            displayName: pF,
            photoURL: oF
          } = jF;
          if (void 0 === pF && void 0 === oF) return;
          const vF = (0, HF.G)(FF),
            WF = {
              idToken: await vF.getIdToken(),
              displayName: pF,
              photoUrl: oF,
              returnSecureToken: !0
            },
            tF = await rF(vF, async function(FF, jF) {
              return dF(FF, "POST", "/v1/accounts:update", jF)
            }(vF.auth, WF));
          vF.displayName = tF.displayName || null, vF.photoURL = tF.photoUrl || null;
          const KF = vF.providerData.find((FF => {
            let {
              providerId: jF
            } = FF;
            return "password" === jF
          }));
          KF && (KF.displayName = vF.displayName, KF.photoURL = vF.photoURL), await vF._updateTokensIfNecessary(tF)
        }

        function Gp(FF, jF) {
          return wp((0, HF.G)(FF), jF, null)
        }

        function Sp(FF, jF) {
          return wp((0, HF.G)(FF), null, jF)
        }
        async function wp(FF, jF, pF) {
          const {
            auth: HF
          } = FF, oF = {
            idToken: await FF.getIdToken(),
            returnSecureToken: !0
          };
          jF && (oF.email = jF), pF && (oF.password = pF);
          const vF = await rF(FF, Bj(HF, oF));
          await FF._updateTokensIfNecessary(vF, !0)
        }
        class cp {
          constructor(FF, jF) {
            let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = FF, this.providerId = jF, this.profile = pF
          }
        }
        class rp extends cp {
          constructor(FF, jF, pF, HF) {
            super(FF, jF, pF), this.username = HF
          }
        }
        class kp extends cp {
          constructor(FF, jF) {
            super(FF, "facebook.com", jF)
          }
        }
        class Pp extends rp {
          constructor(FF, jF) {
            super(FF, "github.com", jF, "string" === typeof(null === jF || void 0 === jF ? void 0 : jF.login) ? null === jF || void 0 === jF ? void 0 : jF.login : null)
          }
        }
        class Np extends cp {
          constructor(FF, jF) {
            super(FF, "google.com", jF)
          }
        }
        class FH extends rp {
          constructor(FF, jF, pF) {
            super(FF, "twitter.com", jF, pF)
          }
        }

        function jH(FF) {
          const {
            user: jF,
            _tokenResponse: pF
          } = FF;
          return jF.isAnonymous && !pF ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(FF) {
            var jF, pF;
            if (!FF) return null;
            const {
              providerId: HF
            } = FF, oF = FF.rawUserInfo ? JSON.parse(FF.rawUserInfo) : {}, vF = FF.isNewUser || "identitytoolkit#SignupNewUserResponse" === FF.kind;
            if (!HF && (null === FF || void 0 === FF ? void 0 : FF.idToken)) {
              const HF = null === (pF = null === (jF = uF(FF.idToken)) || void 0 === jF ? void 0 : jF.firebase) || void 0 === pF ? void 0 : pF.sign_in_provider;
              if (HF) return new cp(vF, "anonymous" !== HF && "custom" !== HF ? HF : null)
            }
            if (!HF) return null;
            switch (HF) {
              case "facebook.com":
                return new kp(vF, oF);
              case "github.com":
                return new Pp(vF, oF);
              case "google.com":
                return new Np(vF, oF);
              case "twitter.com":
                return new FH(vF, oF, FF.screenName || null);
              case "custom":
              case "anonymous":
                return new cp(vF, null);
              default:
                return new cp(vF, HF, oF)
            }
          }(pF)
        }

        function pH(FF, jF) {
          return (0, HF.G)(FF).setPersistence(jF)
        }

        function HH(FF) {
          return Lj(FF).initializeRecaptchaConfig()
        }

        function oH(FF, jF, pF, oF) {
          return (0, HF.G)(FF).onIdTokenChanged(jF, pF, oF)
        }

        function vH(FF, jF, pF) {
          return (0, HF.G)(FF).beforeAuthStateChanged(jF, pF)
        }

        function WH(FF, jF, pF, oF) {
          return (0, HF.G)(FF).onAuthStateChanged(jF, pF, oF)
        }

        function tH(FF) {
          (0, HF.G)(FF).useDeviceLanguage()
        }

        function KH(FF, jF) {
          return (0, HF.G)(FF).updateCurrentUser(jF)
        }

        function zH(FF) {
          return (0, HF.G)(FF).signOut()
        }
        async function CH(FF) {
          return (0, HF.G)(FF).delete()
        }
        class qH {
          constructor(FF, jF, pF) {
            this.type = FF, this.credential = jF, this.auth = pF
          }
          static _fromIdtoken(FF, jF) {
            return new qH("enroll", FF, jF)
          }
          static _fromMfaPendingCredential(FF) {
            return new qH("signin", FF)
          }
          toJSON() {
            const FF = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [FF]: this.credential
              }
            }
          }
          static fromJSON(FF) {
            var jF, pF;
            if (null === FF || void 0 === FF ? void 0 : FF.multiFactorSession) {
              if (null === (jF = FF.multiFactorSession) || void 0 === jF ? void 0 : jF.pendingCredential) return qH._fromMfaPendingCredential(FF.multiFactorSession.pendingCredential);
              if (null === (pF = FF.multiFactorSession) || void 0 === pF ? void 0 : pF.idToken) return qH._fromIdtoken(FF.multiFactorSession.idToken)
            }
            return null
          }
        }
        class gH {
          constructor(FF, jF, pF) {
            this.session = FF, this.hints = jF, this.signInResolver = pF
          }
          static _fromError(FF, jF) {
            const pF = Lj(FF),
              HF = jF.customData._serverResponse,
              oF = (HF.mfaInfo || []).map((FF => Xp._fromServerResponse(pF, FF)));
            XF(HF.mfaPendingCredential, pF, "internal-error");
            const vF = qH._fromMfaPendingCredential(HF.mfaPendingCredential);
            return new gH(vF, oF, (async FF => {
              const oF = await FF._process(pF, vF);
              delete HF.mfaInfo, delete HF.mfaPendingCredential;
              const WF = Object.assign(Object.assign({}, HF), {
                idToken: oF.idToken,
                refreshToken: oF.refreshToken
              });
              switch (jF.operationType) {
                case "signIn":
                  const FF = await Cp._fromIdTokenResponse(pF, jF.operationType, WF);
                  return await pF._updateCurrentUser(FF.user), FF;
                case "reauthenticate":
                  return XF(jF.user, pF, "internal-error"), Cp._forOperation(jF.user, jF.operationType, WF);
                default:
                  DF(pF, "internal-error")
              }
            }))
          }
          async resolveSignIn(FF) {
            const jF = FF;
            return this.signInResolver(jF)
          }
        }

        function iH(FF, jF) {
          var pF;
          const oF = (0, HF.G)(FF),
            vF = jF;
          return XF(jF.customData.operationType, oF, "argument-error"), XF(null === (pF = vF.customData._serverResponse) || void 0 === pF ? void 0 : pF.mfaPendingCredential, oF, "argument-error"), gH._fromError(oF, vF)
        }
        class lH {
          constructor(FF) {
            this.user = FF, this.enrolledFactors = [], FF._onReload((jF => {
              jF.mfaInfo && (this.enrolledFactors = jF.mfaInfo.map((jF => Xp._fromServerResponse(FF.auth, jF))))
            }))
          }
          static _fromUser(FF) {
            return new lH(FF)
          }
          async getSession() {
            return qH._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(FF, jF) {
            const pF = FF,
              HF = await this.getSession(),
              oF = await rF(this.user, pF._process(this.user.auth, HF, jF));
            return await this.user._updateTokensIfNecessary(oF), this.user.reload()
          }
          async unenroll(FF) {
            const jF = "string" === typeof FF ? FF : FF.uid,
              pF = await this.user.getIdToken();
            try {
              const FF = await rF(this.user, (HF = this.user.auth, oF = {
                idToken: pF,
                mfaEnrollmentId: jF
              }, dF(HF, "POST", "/v2/accounts/mfaEnrollment:withdraw", EF(HF, oF))));
              this.enrolledFactors = this.enrolledFactors.filter((FF => {
                let {
                  uid: pF
                } = FF;
                return pF !== jF
              })), await this.user._updateTokensIfNecessary(FF), await this.user.reload()
            } catch (vF) {
              throw vF
            }
            var HF, oF
          }
        }
        const sH = new WeakMap;

        function ZH(FF) {
          const jF = (0, HF.G)(FF);
          return sH.has(jF) || sH.set(jF, lH._fromUser(jF)), sH.get(jF)
        }
        const yH = "__sak";
        class JH {
          constructor(FF, jF) {
            this.storageRetriever = FF, this.type = jF
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(yH, "1"), this.storage.removeItem(yH), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (FF) {
              return Promise.resolve(!1)
            }
          }
          _set(FF, jF) {
            return this.storage.setItem(FF, JSON.stringify(jF)), Promise.resolve()
          }
          _get(FF) {
            const jF = this.storage.getItem(FF);
            return Promise.resolve(jF ? JSON.parse(jF) : null)
          }
          _remove(FF) {
            return this.storage.removeItem(FF), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class RH extends JH {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (FF, jF) => this.onStorageEvent(FF, jF), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const FF = (0, HF.K)();
              return gj(FF) || Jj(FF)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (FF) {
                return !1
              }
            }(), this.fallbackToPolling = Rj(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(FF) {
            for (const jF of Object.keys(this.listeners)) {
              const pF = this.storage.getItem(jF),
                HF = this.localCache[jF];
              pF !== HF && FF(jF, HF, pF)
            }
          }
          onStorageEvent(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!FF.key) return void this.forAllChangedKeys(((FF, jF, pF) => {
              this.notifyListeners(FF, pF)
            }));
            const pF = FF.key;
            if (jF ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const HF = this.storage.getItem(pF);
              if (FF.newValue !== HF) null !== FF.newValue ? this.storage.setItem(pF, FF.newValue) : this.storage.removeItem(pF);
              else if (this.localCache[pF] === FF.newValue && !jF) return
            }
            const oF = () => {
                const FF = this.storage.getItem(pF);
                (jF || this.localCache[pF] !== FF) && this.notifyListeners(pF, FF)
              },
              vF = this.storage.getItem(pF);
            (0, HF.R)() && 10 === document.documentMode && vF !== FF.newValue && FF.newValue !== FF.oldValue ? setTimeout(oF, 10) : oF()
          }
          notifyListeners(FF, jF) {
            this.localCache[FF] = jF;
            const pF = this.listeners[FF];
            if (pF)
              for (const HF of Array.from(pF)) HF(jF ? JSON.parse(jF) : jF)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((FF, jF, pF) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: FF,
                  oldValue: jF,
                  newValue: pF
                }), !0)
              }))
            }), 1e3)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          attachListener() {
            window.addEventListener("storage", this.boundEventHandler)
          }
          detachListener() {
            window.removeEventListener("storage", this.boundEventHandler)
          }
          _addListener(FF, jF) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[FF] || (this.listeners[FF] = new Set, this.localCache[FF] = this.storage.getItem(FF)), this.listeners[FF].add(jF)
          }
          _removeListener(FF, jF) {
            this.listeners[FF] && (this.listeners[FF].delete(jF), 0 === this.listeners[FF].size && delete this.listeners[FF]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(FF, jF) {
            await super._set(FF, jF), this.localCache[FF] = JSON.stringify(jF)
          }
          async _get(FF) {
            const jF = await super._get(FF);
            return this.localCache[FF] = JSON.stringify(jF), jF
          }
          async _remove(FF) {
            await super._remove(FF), delete this.localCache[FF]
          }
        }
        RH.type = "LOCAL";
        const DH = RH;
        class hH extends JH {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(FF, jF) {}
          _removeListener(FF, jF) {}
        }
        hH.type = "SESSION";
        const bH = hH;
        class OH {
          constructor(FF) {
            this.eventTarget = FF, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(FF) {
            const jF = this.receivers.find((jF => jF.isListeningto(FF)));
            if (jF) return jF;
            const pF = new OH(FF);
            return this.receivers.push(pF), pF
          }
          isListeningto(FF) {
            return this.eventTarget === FF
          }
          async handleEvent(FF) {
            const jF = FF,
              {
                eventId: pF,
                eventType: HF,
                data: oF
              } = jF.data,
              vF = this.handlersMap[HF];
            if (!(null === vF || void 0 === vF ? void 0 : vF.size)) return;
            jF.ports[0].postMessage({
              status: "ack",
              eventId: pF,
              eventType: HF
            });
            const WF = Array.from(vF).map((async FF => FF(jF.origin, oF))),
              tF = await
            function(FF) {
              return Promise.all(FF.map((async FF => {
                try {
                  return {
                    fulfilled: !0,
                    value: await FF
                  }
                } catch (jF) {
                  return {
                    fulfilled: !1,
                    reason: jF
                  }
                }
              })))
            }(WF);
            jF.ports[0].postMessage({
              status: "done",
              eventId: pF,
              eventType: HF,
              response: tF
            })
          }
          _subscribe(FF, jF) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[FF] || (this.handlersMap[FF] = new Set), this.handlersMap[FF].add(jF)
          }
          _unsubscribe(FF, jF) {
            this.handlersMap[FF] && jF && this.handlersMap[FF].delete(jF), jF && 0 !== this.handlersMap[FF].size || delete this.handlersMap[FF], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function YH() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            pF = "";
          for (let HF = 0; HF < jF; HF++) pF += Math.floor(10 * Math.random());
          return FF + pF
        }
        OH.receivers = [];
        class XH {
          constructor(FF) {
            this.target = FF, this.handlers = new Set
          }
          removeMessageHandler(FF) {
            FF.messageChannel && (FF.messageChannel.port1.removeEventListener("message", FF.uZ), FF.messageChannel.port1.close()), this.handlers.delete(FF)
          }
          async _send(FF, jF) {
            let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const HF = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!HF) throw new Error("connection_unavailable");
            let oF, vF;
            return new Promise(((WF, tF) => {
              const KF = YH("", 20);
              HF.port1.start();
              const zF = setTimeout((() => {
                tF(new Error("unsupported_event"))
              }), pF);
              vF = {
                messageChannel: HF,
                uZ(FF) {
                  const jF = FF;
                  if (jF.data.eventId === KF) switch (jF.data.status) {
                    case "ack":
                      clearTimeout(zF), oF = setTimeout((() => {
                        tF(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(oF), WF(jF.data.response);
                      break;
                    default:
                      clearTimeout(zF), clearTimeout(oF), tF(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(vF), HF.port1.addEventListener("message", vF.uZ), this.target.postMessage({
                eventType: FF,
                eventId: KF,
                data: jF
              }, [HF.port2])
            })).finally((() => {
              vF && this.removeMessageHandler(vF)
            }))
          }
        }

        function QH() {
          return window
        }

        function mH() {
          return "undefined" !== typeof QH().WorkerGlobalScope && "function" === typeof QH().importScripts
        }
        const IH = "firebaseLocalStorageDb",
          MH = "firebaseLocalStorage",
          TH = "fbase_key";
        class LH {
          constructor(FF) {
            this.request = FF
          }
          toPromise() {
            return new Promise(((FF, jF) => {
              this.request.addEventListener("success", (() => {
                FF(this.request.result)
              })), this.request.addEventListener("error", (() => {
                jF(this.request.error)
              }))
            }))
          }
        }

        function xH(FF, jF) {
          return FF.transaction([MH], jF ? "readwrite" : "readonly").objectStore(MH)
        }

        function fH() {
          const FF = indexedDB.open(IH, 1);
          return new Promise(((jF, pF) => {
            FF.addEventListener("error", (() => {
              pF(FF.error)
            })), FF.addEventListener("upgradeneeded", (() => {
              const jF = FF.result;
              try {
                jF.createObjectStore(MH, {
                  keyPath: TH
                })
              } catch (HF) {
                pF(HF)
              }
            })), FF.addEventListener("success", (async () => {
              const pF = FF.result;
              pF.objectStoreNames.contains(MH) ? jF(pF) : (pF.close(), await
                function() {
                  const FF = indexedDB.deleteDatabase(IH);
                  return new LH(FF).toPromise()
                }(), jF(await fH()))
            }))
          }))
        }
        async function aH(FF, jF, pF) {
          const HF = xH(FF, !0).put({
            [TH]: jF,
            value: pF
          });
          return new LH(HF).toPromise()
        }

        function VH(FF, jF) {
          const pF = xH(FF, !0).delete(jF);
          return new LH(pF).toPromise()
        }
        class EH {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await fH()), this.db
          }
          async _withRetries(FF) {
            let jF = 0;
            for (;;) try {
              const jF = await this._openDb();
              return await FF(jF)
            } catch (pF) {
              if (jF++ > 3) throw pF;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return mH() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = OH._getInstance(mH() ? self : null), this.receiver._subscribe("keyChanged", (async (FF, jF) => ({
              keyProcessed: (await this._poll()).includes(jF.key)
            }))), this.receiver._subscribe("ping", (async (FF, jF) => ["keyChanged"]))
          }
          async initializeSender() {
            var FF, jF;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (FF) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new XH(this.activeServiceWorker);
            const pF = await this.sender._send("ping", {}, 800);
            pF && (null === (FF = pF[0]) || void 0 === FF ? void 0 : FF.fulfilled) && (null === (jF = pF[0]) || void 0 === jF ? void 0 : jF.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(FF) {
            if (this.sender && this.activeServiceWorker && function() {
                var FF;
                return (null === (FF = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === FF ? void 0 : FF.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: FF
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (jF) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const FF = await fH();
              return await aH(FF, yH, "1"), await VH(FF, yH), !0
            } catch (FF) {}
            return !1
          }
          async _withPendingWrite(FF) {
            this.pendingWrites++;
            try {
              await FF()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(FF, jF) {
            return this._withPendingWrite((async () => (await this._withRetries((pF => aH(pF, FF, jF))), this.localCache[FF] = jF, this.notifyServiceWorker(FF))))
          }
          async _get(FF) {
            const jF = await this._withRetries((jF => async function(FF, jF) {
              const pF = xH(FF, !1).get(jF),
                HF = await new LH(pF).toPromise();
              return void 0 === HF ? null : HF.value
            }(jF, FF)));
            return this.localCache[FF] = jF, jF
          }
          async _remove(FF) {
            return this._withPendingWrite((async () => (await this._withRetries((jF => VH(jF, FF))), delete this.localCache[FF], this.notifyServiceWorker(FF))))
          }
          async _poll() {
            const FF = await this._withRetries((FF => {
              const jF = xH(FF, !1).getAll();
              return new LH(jF).toPromise()
            }));
            if (!FF) return [];
            if (0 !== this.pendingWrites) return [];
            const jF = [],
              pF = new Set;
            for (const {
                fbase_key: HF,
                value: oF
              }
              of FF) pF.add(HF), JSON.stringify(this.localCache[HF]) !== JSON.stringify(oF) && (this.notifyListeners(HF, oF), jF.push(HF));
            for (const HF of Object.keys(this.localCache)) this.localCache[HF] && !pF.has(HF) && (this.notifyListeners(HF, null), jF.push(HF));
            return jF
          }
          notifyListeners(FF, jF) {
            this.localCache[FF] = jF;
            const pF = this.listeners[FF];
            if (pF)
              for (const HF of Array.from(pF)) HF(jF)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(FF, jF) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[FF] || (this.listeners[FF] = new Set, this._get(FF)), this.listeners[FF].add(jF)
          }
          _removeListener(FF, jF) {
            this.listeners[FF] && (this.listeners[FF].delete(jF), 0 === this.listeners[FF].size && delete this.listeners[FF]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        EH.type = "LOCAL";
        const dH = EH;
        const nH = 1e12;
        class BH {
          constructor(FF) {
            this.auth = FF, this.counter = nH, this._widgets = new Map
          }
          render(FF, jF) {
            const pF = this.counter;
            return this._widgets.set(pF, new AH(FF, this.auth.name, jF || {})), this.counter++, pF
          }
          reset(FF) {
            var jF;
            const pF = FF || nH;
            null === (jF = this._widgets.get(pF)) || void 0 === jF || jF.delete(), this._widgets.delete(pF)
          }
          getResponse(FF) {
            var jF;
            const pF = FF || nH;
            return (null === (jF = this._widgets.get(pF)) || void 0 === jF ? void 0 : jF.getResponse()) || ""
          }
          async execute(FF) {
            var jF;
            const pF = FF || nH;
            return null === (jF = this._widgets.get(pF)) || void 0 === jF || jF.execute(), ""
          }
        }
        class AH {
          constructor(FF, jF, pF) {
            this.params = pF, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const HF = "string" === typeof FF ? document.getElementById(FF) : FF;
            XF(HF, "argument-error", {
              appName: jF
            }), this.container = HF, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(FF) {
                const jF = [],
                  pF = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let HF = 0; HF < FF; HF++) jF.push(pF.charAt(Math.floor(Math.random() * pF.length)));
                return jF.join("")
              }(50);
              const {
                callback: FF,
                "expired-callback": jF
              } = this.params;
              if (FF) try {
                FF(this.responseToken)
              } catch (pF) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, jF) try {
                  jF()
                } catch (pF) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const UH = Qj("rcb"),
          eH = new LF(3e4, 6e4);
        class GH {
          constructor() {
            var FF;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (FF = QH().grecaptcha) || void 0 === FF ? void 0 : FF.render)
          }
          load(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return XF(function(FF) {
              return FF.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(FF)
            }(jF), FF, "argument-error"), this.shouldResolveImmediately(jF) && bj(QH().grecaptcha) ? Promise.resolve(QH().grecaptcha) : new Promise(((pF, oF) => {
              const vF = QH().setTimeout((() => {
                oF(hF(FF, "network-request-failed"))
              }), eH.get());
              QH()[UH] = () => {
                QH().clearTimeout(vF), delete QH()[UH];
                const HF = QH().grecaptcha;
                if (!HF || !bj(HF)) return void oF(hF(FF, "internal-error"));
                const WF = HF.render;
                HF.render = (FF, jF) => {
                  const pF = WF(FF, jF);
                  return this.counter++, pF
                }, this.hostLanguage = jF, pF(HF)
              };
              Xj(`https://www.google.com/recaptcha/api.js??${(0,HF.db)({onload:UH,render:"explicit",hl:jF})}`).catch((() => {
                clearTimeout(vF), oF(hF(FF, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(FF) {
            var jF;
            return !!(null === (jF = QH().grecaptcha) || void 0 === jF ? void 0 : jF.render) && (FF === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class SH {
          async load(FF) {
            return new BH(FF)
          }
          clearedOneInstance() {}
        }
        const wH = "recaptcha",
          cH = {
            theme: "light",
            type: "image"
          };
        class uH {
          constructor(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, cH),
              pF = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = jF, this.type = wH, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Lj(pF), this.isInvisible = "invisible" === this.parameters.size, XF("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const HF = "string" === typeof FF ? document.getElementById(FF) : FF;
            XF(HF, this.auth, "argument-error"), this.container = HF, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new SH : new GH, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const FF = await this.render(),
              jF = this.getAssertedRecaptcha(),
              pF = jF.getResponse(FF);
            return pF || new Promise((pF => {
              const HF = FF => {
                FF && (this.tokenChangeListeners.delete(HF), pF(FF))
              };
              this.tokenChangeListeners.add(HF), this.isInvisible && jF.execute(FF)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (FF) {
              return Promise.reject(FF)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((FF => {
              throw this.renderPromise = null, FF
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((FF => {
              this.container.removeChild(FF)
            }))
          }
          validateStartingState() {
            XF(!this.parameters.sitekey, this.auth, "argument-error"), XF(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), XF("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(FF) {
            return jF => {
              if (this.tokenChangeListeners.forEach((FF => FF(jF))), "function" === typeof FF) FF(jF);
              else if ("string" === typeof FF) {
                const pF = QH()[FF];
                "function" === typeof pF && pF(jF)
              }
            }
          }
          assertNotDestroyed() {
            XF(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let FF = this.container;
              if (!this.isInvisible) {
                const jF = document.createElement("div");
                FF.appendChild(jF), FF = jF
              }
              this.widgetId = this.getAssertedRecaptcha().render(FF, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            XF(MF() && !mH(), this.auth, "internal-error"), await
            function() {
              let FF = null;
              return new Promise((jF => {
                "complete" !== document.readyState ? (FF = () => jF(), window.addEventListener("load", FF)) : jF()
              })).catch((jF => {
                throw FF && window.removeEventListener("load", FF), jF
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const FF = await async function(FF) {
              return (await dF(FF, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            XF(FF, this.auth, "internal-error"), this.parameters.sitekey = FF
          }
          getAssertedRecaptcha() {
            return XF(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class rH {
          constructor(FF, jF) {
            this.verificationId = FF, this.onConfirmation = jF
          }
          confirm(FF) {
            const jF = rj._fromVerification(this.verificationId, FF);
            return this.onConfirmation(jF)
          }
        }
        async function kH(FF, jF, pF) {
          const oF = Lj(FF),
            vF = await Fo(oF, jF, (0, HF.G)(pF));
          return new rH(vF, (FF => hp(oF, FF)))
        }
        async function PH(FF, jF, pF) {
          const oF = (0, HF.G)(FF);
          await Jp(!1, oF, "phone");
          const vF = await Fo(oF.auth, jF, (0, HF.G)(pF));
          return new rH(vF, (FF => bp(oF, FF)))
        }
        async function NH(FF, jF, pF) {
          const oF = (0, HF.G)(FF),
            vF = await Fo(oF.auth, jF, (0, HF.G)(pF));
          return new rH(vF, (FF => Op(oF, FF)))
        }
        async function Fo(FF, jF, pF) {
          var HF;
          const oF = await pF.verify();
          try {
            let vF;
            if (XF("string" === typeof oF, FF, "argument-error"), XF(pF.type === wH, FF, "argument-error"), vF = "string" === typeof jF ? {
                phoneNumber: jF
              } : jF, "session" in vF) {
              const jF = vF.session;
              if ("phoneNumber" in vF) {
                XF("enroll" === jF.type, FF, "internal-error");
                const pF = await
                function(FF, jF) {
                  return dF(FF, "POST", "/v2/accounts/mfaEnrollment:start", EF(FF, jF))
                }(FF, {
                  idToken: jF.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: vF.phoneNumber,
                    recaptchaToken: oF
                  }
                });
                return pF.phoneSessionInfo.sessionInfo
              } {
                XF("signin" === jF.type, FF, "internal-error");
                const pF = (null === (HF = vF.multiFactorHint) || void 0 === HF ? void 0 : HF.uid) || vF.multiFactorUid;
                XF(pF, FF, "missing-multi-factor-info");
                const WF = await
                function(FF, jF) {
                  return dF(FF, "POST", "/v2/accounts/mfaSignIn:start", EF(FF, jF))
                }(FF, {
                  mfaPendingCredential: jF.credential,
                  mfaEnrollmentId: pF,
                  phoneSignInInfo: {
                    recaptchaToken: oF
                  }
                });
                return WF.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: jF
              } = await async function(FF, jF) {
                return dF(FF, "POST", "/v1/accounts:sendVerificationCode", EF(FF, jF))
              }(FF, {
                phoneNumber: vF.phoneNumber,
                recaptchaToken: oF
              });
              return jF
            }
          } finally {
            pF._reset()
          }
        }
        async function jo(FF, jF) {
          await yp((0, HF.G)(FF), jF)
        }
        class po {
          constructor(FF) {
            this.providerId = po.PROVIDER_ID, this.auth = Lj(FF)
          }
          verifyPhoneNumber(FF, jF) {
            return Fo(this.auth, FF, (0, HF.G)(jF))
          }
          static credential(FF, jF) {
            return rj._fromVerification(FF, jF)
          }
          static credentialFromResult(FF) {
            const jF = FF;
            return po.credentialFromTaggedObject(jF)
          }
          static credentialFromError(FF) {
            return po.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: jF
            } = FF;
            if (!jF) return null;
            const {
              phoneNumber: pF,
              temporaryProof: HF
            } = jF;
            return pF && HF ? rj._fromTokenResponse(pF, HF) : null
          }
        }

        function Ho(FF, jF) {
          return jF ? vj(jF) : (XF(FF._popupRedirectResolver, FF, "argument-error"), FF._popupRedirectResolver)
        }
        po.PROVIDER_ID = "phone", po.PHONE_SIGN_IN_METHOD = "phone";
        class oo extends dj {
          constructor(FF) {
            super("custom", "custom"), this.params = FF
          }
          _getIdTokenResponse(FF) {
            return wj(FF, this._buildIdpRequest())
          }
          _linkToIdToken(FF, jF) {
            return wj(FF, this._buildIdpRequest(jF))
          }
          _getReauthenticationResolver(FF) {
            return wj(FF, this._buildIdpRequest())
          }
          _buildIdpRequest(FF) {
            const jF = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return FF && (jF.idToken = FF), jF
          }
        }

        function vo(FF) {
          return Dp(FF.auth, new oo(FF), FF.bypassAuthState)
        }

        function Wo(FF) {
          const {
            auth: jF,
            user: pF
          } = FF;
          return XF(pF, jF, "internal-error"), Rp(pF, new oo(FF), FF.bypassAuthState)
        }
        async function to(FF) {
          const {
            auth: jF,
            user: pF
          } = FF;
          return XF(pF, jF, "internal-error"), yp(pF, new oo(FF), FF.bypassAuthState)
        }
        class Ko {
          constructor(FF, jF, pF, HF) {
            let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = FF, this.resolver = pF, this.user = HF, this.bypassAuthState = oF, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(jF) ? jF : [jF]
          }
          execute() {
            return new Promise((async (FF, jF) => {
              this.pendingPromise = {
                resolve: FF,
                reject: jF
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (pF) {
                this.reject(pF)
              }
            }))
          }
          async onAuthEvent(FF) {
            const {
              urlResponse: jF,
              sessionId: pF,
              postBody: HF,
              tenantId: oF,
              error: vF,
              type: WF
            } = FF;
            if (vF) return void this.reject(vF);
            const tF = {
              auth: this.auth,
              requestUri: jF,
              sessionId: pF,
              tenantId: oF || void 0,
              postBody: HF || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(WF)(tF))
            } catch (KF) {
              this.reject(KF)
            }
          }
          onError(FF) {
            this.reject(FF)
          }
          getIdpTask(FF) {
            switch (FF) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return vo;
              case "linkViaPopup":
              case "linkViaRedirect":
                return to;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Wo;
              default:
                DF(this.auth, "internal-error")
            }
          }
          resolve(FF) {
            mF(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(FF), this.unregisterAndCleanUp()
          }
          reject(FF) {
            mF(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(FF), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const zo = new LF(2e3, 1e4);
        async function Co(FF, jF, pF) {
          const HF = Lj(FF);
          OF(FF, jF, Fp);
          const oF = Ho(HF, pF);
          return new io(HF, "signInViaPopup", jF, oF).executeNotNull()
        }
        async function qo(FF, jF, pF) {
          const oF = (0, HF.G)(FF);
          OF(oF.auth, jF, Fp);
          const vF = Ho(oF.auth, pF);
          return new io(oF.auth, "reauthViaPopup", jF, vF, oF).executeNotNull()
        }
        async function go(FF, jF, pF) {
          const oF = (0, HF.G)(FF);
          OF(oF.auth, jF, Fp);
          const vF = Ho(oF.auth, pF);
          return new io(oF.auth, "linkViaPopup", jF, vF, oF).executeNotNull()
        }
        class io extends Ko {
          constructor(FF, jF, pF, HF, oF) {
            super(FF, jF, HF, oF), this.provider = pF, this.authWindow = null, this.pollId = null, io.currentPopupAction && io.currentPopupAction.cancel(), io.currentPopupAction = this
          }
          async executeNotNull() {
            const FF = await this.execute();
            return XF(FF, this.auth, "internal-error"), FF
          }
          async onExecution() {
            mF(1 === this.filter.length, "Popup operations only handle one event");
            const FF = YH();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], FF), this.authWindow.associatedEvent = FF, this.resolver._originValidation(this.auth).catch((FF => {
              this.reject(FF)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (FF => {
              FF || this.reject(hF(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var FF;
            return (null === (FF = this.authWindow) || void 0 === FF ? void 0 : FF.associatedEvent) || null
          }
          cancel() {
            this.reject(hF(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, io.currentPopupAction = null
          }
          pollUserCancellation() {
            const FF = () => {
              var jF, pF;
              (null === (pF = null === (jF = this.authWindow) || void 0 === jF ? void 0 : jF.window) || void 0 === pF ? void 0 : pF.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(hF(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(FF, zo.get())
            };
            FF()
          }
        }
        io.currentPopupAction = null;
        const so = "pendingRedirect",
          Zo = new Map;
        class yo extends Ko {
          constructor(FF, jF) {
            super(FF, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], jF, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let FF = Zo.get(this.auth._key());
            if (!FF) {
              try {
                const jF = await async function(FF, jF) {
                  const pF = ho(jF),
                    HF = Do(FF);
                  if (!await HF._isAvailable()) return !1;
                  const oF = "true" === await HF._get(pF);
                  return await HF._remove(pF), oF
                }(this.resolver, this.auth) ? await super.execute() : null;
                FF = () => Promise.resolve(jF)
              } catch (jF) {
                FF = () => Promise.reject(jF)
              }
              Zo.set(this.auth._key(), FF)
            }
            return this.bypassAuthState || Zo.set(this.auth._key(), (() => Promise.resolve(null))), FF()
          }
          async onAuthEvent(FF) {
            if ("signInViaRedirect" === FF.type) return super.onAuthEvent(FF);
            if ("unknown" !== FF.type) {
              if (FF.eventId) {
                const jF = await this.auth._redirectUserForId(FF.eventId);
                if (jF) return this.user = jF, super.onAuthEvent(FF);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Jo(FF, jF) {
          return Do(FF)._set(ho(jF), "true")
        }

        function Ro(FF, jF) {
          Zo.set(FF._key(), jF)
        }

        function Do(FF) {
          return vj(FF._redirectPersistence)
        }

        function ho(FF) {
          return Kj(so, FF.config.apiKey, FF.name)
        }

        function bo(FF, jF, pF) {
          return async function(FF, jF, pF) {
            const HF = Lj(FF);
            OF(FF, jF, Fp), await HF._initializationPromise;
            const oF = Ho(HF, pF);
            return await Jo(oF, HF), oF._openRedirect(HF, jF, "signInViaRedirect")
          }(FF, jF, pF)
        }

        function Oo(FF, jF, pF) {
          return async function(FF, jF, pF) {
            const oF = (0, HF.G)(FF);
            OF(oF.auth, jF, Fp), await oF.auth._initializationPromise;
            const vF = Ho(oF.auth, pF);
            await Jo(vF, oF.auth);
            const WF = await mo(oF);
            return vF._openRedirect(oF.auth, jF, "reauthViaRedirect", WF)
          }(FF, jF, pF)
        }

        function Yo(FF, jF, pF) {
          return async function(FF, jF, pF) {
            const oF = (0, HF.G)(FF);
            OF(oF.auth, jF, Fp), await oF.auth._initializationPromise;
            const vF = Ho(oF.auth, pF);
            await Jp(!1, oF, jF.providerId), await Jo(vF, oF.auth);
            const WF = await mo(oF);
            return vF._openRedirect(oF.auth, jF, "linkViaRedirect", WF)
          }(FF, jF, pF)
        }
        async function Xo(FF, jF) {
          return await Lj(FF)._initializationPromise, Qo(FF, jF, !1)
        }
        async function Qo(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const HF = Lj(FF),
            oF = Ho(HF, jF),
            vF = new yo(HF, oF, pF),
            WF = await vF.execute();
          return WF && !pF && (delete WF.user._redirectEventId, await HF._persistUserIfCurrent(WF.user), await HF._setRedirectUser(null, jF)), WF
        }
        async function mo(FF) {
          const jF = YH(`${FF.uid}:::`);
          return FF._redirectEventId = jF, await FF.auth._setRedirectUser(FF), await FF.auth._persistUserIfCurrent(FF), jF
        }
        class Io {
          constructor(FF) {
            this.auth = FF, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(FF) {
            this.consumers.add(FF), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, FF) && (this.sendToConsumer(this.queuedRedirectEvent, FF), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(FF) {
            this.consumers.delete(FF)
          }
          onEvent(FF) {
            if (this.hasEventBeenHandled(FF)) return !1;
            let jF = !1;
            return this.consumers.forEach((pF => {
              this.isEventForConsumer(FF, pF) && (jF = !0, this.sendToConsumer(FF, pF), this.saveEventToCache(FF))
            })), this.hasHandledPotentialRedirect || ! function(FF) {
              switch (FF.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return To(FF);
                default:
                  return !1
              }
            }(FF) || (this.hasHandledPotentialRedirect = !0, jF || (this.queuedRedirectEvent = FF, jF = !0)), jF
          }
          sendToConsumer(FF, jF) {
            var pF;
            if (FF.error && !To(FF)) {
              const HF = (null === (pF = FF.error.code) || void 0 === pF ? void 0 : pF.split("auth/")[1]) || "internal-error";
              jF.onError(hF(this.auth, HF))
            } else jF.onAuthEvent(FF)
          }
          isEventForConsumer(FF, jF) {
            const pF = null === jF.eventId || !!FF.eventId && FF.eventId === jF.eventId;
            return jF.filter.includes(FF.type) && pF
          }
          hasEventBeenHandled(FF) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Mo(FF))
          }
          saveEventToCache(FF) {
            this.cachedEventUids.add(Mo(FF)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Mo(FF) {
          return [FF.type, FF.eventId, FF.sessionId, FF.tenantId].filter((FF => FF)).join("-")
        }

        function To(FF) {
          let {
            type: jF,
            error: pF
          } = FF;
          return "unknown" === jF && "auth/no-auth-event" === (null === pF || void 0 === pF ? void 0 : pF.code)
        }
        const Lo = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          xo = /^https?/;
        async function fo(FF) {
          if (FF.config.emulator) return;
          const {
            authorizedDomains: jF
          } = await async function(FF) {
            return dF(FF, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(FF);
          for (const HF of jF) try {
            if (ao(HF)) return
          } catch (pF) {}
          DF(FF, "unauthorized-domain")
        }

        function ao(FF) {
          const jF = IF(),
            {
              protocol: pF,
              hostname: HF
            } = new URL(jF);
          if (FF.startsWith("chrome-extension://")) {
            const oF = new URL(FF);
            return "" === oF.hostname && "" === HF ? "chrome-extension:" === pF && FF.replace("chrome-extension://", "") === jF.replace("chrome-extension://", "") : "chrome-extension:" === pF && oF.hostname === HF
          }
          if (!xo.test(pF)) return !1;
          if (Lo.test(FF)) return HF === FF;
          const oF = FF.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + oF + "|" + oF + ")$", "i").test(HF)
        }
        const Vo = new LF(3e4, 6e4);

        function Eo() {
          const FF = QH().___jsl;
          if (null === FF || void 0 === FF ? void 0 : FF.H)
            for (const jF of Object.keys(FF.H))
              if (FF.H[jF].r = FF.H[jF].r || [], FF.H[jF].L = FF.H[jF].L || [], FF.H[jF].r = [...FF.H[jF].L], FF.CP)
                for (let pF = 0; pF < FF.CP.length; pF++) FF.CP[pF] = null
        }
        let no = null;

        function Bo(FF) {
          return no = no || function(FF) {
            return new Promise(((jF, pF) => {
              var HF, oF, vF;

              function WF() {
                Eo(), gapi.load("gapi.iframes", {
                  callback: () => {
                    jF(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Eo(), pF(hF(FF, "network-request-failed"))
                  },
                  timeout: Vo.get()
                })
              }
              if (null === (oF = null === (HF = QH().gapi) || void 0 === HF ? void 0 : HF.iframes) || void 0 === oF ? void 0 : oF.Iframe) jF(gapi.iframes.getContext());
              else {
                if (!(null === (vF = QH().gapi) || void 0 === vF ? void 0 : vF.load)) {
                  const jF = Qj("iframefcb");
                  return QH()[jF] = () => {
                    gapi.load ? WF() : pF(hF(FF, "network-request-failed"))
                  }, Xj(`https://apis.google.com/js/api.js?onload=${jF}`).catch((FF => pF(FF)))
                }
                WF()
              }
            })).catch((FF => {
              throw no = null, FF
            }))
          }(FF), no
        }
        const Ao = new LF(5e3, 15e3),
          Uo = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          eo = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Go(FF) {
          const jF = FF.config;
          XF(jF.authDomain, FF, "auth-domain-config-required");
          const pF = jF.emulator ? xF(jF, "emulator/auth/iframe") : `https://${FF.config.authDomain}/__/auth/iframe`,
            vF = {
              apiKey: jF.apiKey,
              appName: FF.name,
              v: oF.f
            },
            WF = eo.get(FF.config.apiHost);
          WF && (vF.eid = WF);
          const tF = FF._getFrameworks();
          return tF.length && (vF.fw = tF.join(",")), `${pF}?${(0,HF.db)(vF).slice(1)}`
        }
        const So = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class wo {
          constructor(FF) {
            this.window = FF, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (FF) {}
          }
        }

        function co(FF, jF, pF) {
          let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const WF = Math.max((window.screen.availHeight - vF) / 2, 0).toString(),
            tF = Math.max((window.screen.availWidth - oF) / 2, 0).toString();
          let KF = "";
          const zF = Object.assign(Object.assign({}, So), {
              width: oF.toString(),
              height: vF.toString(),
              top: WF,
              left: tF
            }),
            CF = (0, HF.K)().toLowerCase();
          pF && (KF = ij(CF) ? "_blank" : pF), qj(CF) && (jF = jF || "http://localhost", zF.scrollbars = "yes");
          const qF = Object.entries(zF).reduce(((FF, jF) => {
            let [pF, HF] = jF;
            return `${FF}${pF}=${HF},`
          }), "");
          if (function() {
              var FF;
              return Jj(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.K)()) && !!(null === (FF = window.navigator) || void 0 === FF ? void 0 : FF.standalone)
            }(CF) && "_self" !== KF) return function(FF, jF) {
            const pF = document.createElement("a");
            pF.href = FF, pF.target = jF;
            const HF = document.createEvent("MouseEvent");
            HF.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), pF.dispatchEvent(HF)
          }(jF || "", KF), new wo(null);
          const gF = window.open(jF || "", KF, qF);
          XF(gF, FF, "popup-blocked");
          try {
            gF.focus()
          } catch (iF) {}
          return new wo(gF)
        }
        const uo = "__/auth/handler",
          ro = "emulator/auth/handler",
          ko = encodeURIComponent("fac");
        async function Po(FF, jF, pF, vF, WF, tF) {
            XF(FF.config.authDomain, FF, "auth-domain-config-required"), XF(FF.config.apiKey, FF, "invalid-api-key");
            const KF = {
              apiKey: FF.config.apiKey,
              appName: FF.name,
              authType: pF,
              redirectUrl: vF,
              v: oF.f,
              eventId: WF
            };
            if (jF instanceof Fp) {
              jF.setDefaultLanguage(FF.languageCode), KF.providerId = jF.providerId || "", (0, HF.O)(jF.getCustomParameters()) || (KF.customParameters = JSON.stringify(jF.getCustomParameters()));
              for (const [FF, jF] of Object.entries(tF || {})) KF[FF] = jF
            }
            if (jF instanceof jp) {
              const FF = jF.getScopes().filter((FF => "" !== FF));
              FF.length > 0 && (KF.scopes = FF.join(","))
            }
            FF.tenantId && (KF.tid = FF.tenantId);
            const zF = KF;
            for (const HF of Object.keys(zF)) void 0 === zF[HF] && delete zF[HF];
            const CF = await FF._getAppCheckToken(),
              qF = CF ? `#${ko}=${encodeURIComponent(CF)}` : "";
            return `${function(FF){let{config:jF}=FF;if(!jF.emulator)return`
            https: //${jF.authDomain}/${uo}`;return xF(jF,ro)}(FF)}?${(0,HF.db)(zF).slice(1)}${qF}`}const No="webStorageSupport";const Fv=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=bH,this._completeRedirectFn=Qo,this._overrideRedirectResult=Ro}async _openPopup(FF,jF,pF,HF){var oF;mF(null===(oF=this.eventManagers[FF._key()])||void 0===oF?void 0:oF.manager,"_initialize() not called before _openPopup()");return co(FF,await Po(FF,jF,pF,IF(),HF),YH())}async _openRedirect(FF,jF,pF,HF){await this._originValidation(FF);return function(FF){QH().location.href=FF}(await Po(FF,jF,pF,IF(),HF)),new Promise((()=>{}))}_initialize(FF){const jF=FF._key();if(this.eventManagers[jF]){const{manager:FF,promise:pF}=this.eventManagers[jF];return FF?Promise.resolve(FF):(mF(pF,"If manager is not set, promise should be"),pF)}const pF=this.initAndGetManager(FF);return this.eventManagers[jF]={promise:pF},pF.catch((()=>{delete this.eventManagers[jF]})),pF}async initAndGetManager(FF){const jF=await async function(FF){const jF=await Bo(FF),pF=QH().gapi;return XF(pF,FF,"internal-error"),jF.open({where:document.body,url:Go(FF),messageHandlersFilter:pF.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Uo,dontclear:!0},(jF=>new Promise((async(pF,HF)=>{await jF.restyle({setHideOnLeave:!1});const oF=hF(FF,"network-request-failed"),vF=QH().setTimeout((()=>{HF(oF)}),Ao.get());function WF(){QH().clearTimeout(vF),pF(jF)}jF.ping(WF).then(WF,(()=>{HF(oF)}))}))))}(FF),pF=new Io(FF);return jF.register("authEvent",(jF=>{XF(null===jF||void 0===jF?void 0:jF.authEvent,FF,"invalid-auth-event");return{status:pF.onEvent(jF.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[FF._key()]={manager:pF},this.iframes[FF._key()]=jF,pF}_isIframeWebStorageSupported(FF,jF){this.iframes[FF._key()].send(No,{type:No},(pF=>{var HF;const oF=null===(HF=null===pF||void 0===pF?void 0:pF[0])||void 0===HF?void 0:HF[No];void 0!==oF&&jF(!!oF),DF(FF,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(FF){const jF=FF._key();return this.originValidationPromises[jF]||(this.originValidationPromises[jF]=fo(FF)),this.originValidationPromises[jF]}get _shouldInitProactively(){return Rj()||gj()||Jj()}};class jv{constructor(FF){this.factorId=FF}_process(FF,jF,pF){switch(jF.type){case"enroll":return this._finalizeEnroll(FF,jF.credential,pF);case"signin":return this._finalizeSignIn(FF,jF.credential);default:return QF("unexpected MultiFactorSessionType")}}}class pv extends jv{constructor(FF){super("phone"),this.credential=FF}static _fromCredential(FF){return new pv(FF)}_finalizeEnroll(FF,jF,pF){return function(FF,jF){return dF(FF,"POST","/v2/accounts/mfaEnrollment:finalize",EF(FF,jF))}(FF,{idToken:jF,displayName:pF,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(FF,jF){return function(FF,jF){return dF(FF,"POST","/v2/accounts/mfaSignIn:finalize",EF(FF,jF))}(FF,{mfaPendingCredential:jF,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Hv{constructor(){}static assertion(FF){return pv._fromCredential(FF)}}Hv.FACTOR_ID="phone";class ov{static assertionForEnrollment(FF,jF){return vv._fromSecret(FF,jF)}static assertionForSignIn(FF,jF){return vv._fromEnrollmentId(FF,jF)}static async generateSecret(FF){const jF=FF;XF("undefined"!==typeof jF.auth,"internal-error");const pF=await(HF=jF.auth,oF={idToken:jF.credential,totpEnrollmentInfo:{}},dF(HF,"POST","/v2/accounts/mfaEnrollment:start",EF(HF,oF)));var HF,oF;return Wv._fromStartTotpMfaEnrollmentResponse(pF,jF.auth)}}ov.FACTOR_ID="totp";class vv extends jv{constructor(FF,jF,pF){super("totp"),this.otp=FF,this.enrollmentId=jF,this.secret=pF}static _fromSecret(FF,jF){return new vv(jF,void 0,FF)}static _fromEnrollmentId(FF,jF){return new vv(jF,FF)}async _finalizeEnroll(FF,jF,pF){return XF("undefined"!==typeof this.secret,FF,"argument-error"),function(FF,jF){return dF(FF,"POST","/v2/accounts/mfaEnrollment:finalize",EF(FF,jF))}(FF,{idToken:jF,displayName:pF,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(FF,jF){XF(void 0!==this.enrollmentId&&void 0!==this.otp,FF,"argument-error");const pF={verificationCode:this.otp};return function(FF,jF){return dF(FF,"POST","/v2/accounts/mfaSignIn:finalize",EF(FF,jF))}(FF,{mfaPendingCredential:jF,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:pF})}}class Wv{constructor(FF,jF,pF,HF,oF,vF,WF){this.sessionInfo=vF,this.auth=WF,this.secretKey=FF,this.hashingAlgorithm=jF,this.codeLength=pF,this.codeIntervalSeconds=HF,this.enrollmentCompletionDeadline=oF}static _fromStartTotpMfaEnrollmentResponse(FF,jF){return new Wv(FF.totpSessionInfo.sharedSecretKey,FF.totpSessionInfo.hashingAlgorithm,FF.totpSessionInfo.verificationCodeLength,FF.totpSessionInfo.periodSec,new Date(FF.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),FF.totpSessionInfo.sessionInfo,jF)}_makeTotpVerificationInfo(FF){return{sessionInfo:this.sessionInfo,verificationCode:FF}}generateQrCodeUrl(FF,jF){var pF;let HF=!1;return(tv(FF)||tv(jF))&&(HF=!0),HF&&(tv(FF)&&(FF=(null===(pF=this.auth.currentUser)||void 0===pF?void 0:pF.email)||"unknownuser"),tv(jF)&&(jF=this.auth.name)),`otpauth://totp/${jF}:${FF}?secret=${this.secretKey}&issuer=${jF}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function tv(FF){return"undefined"===typeof FF||0===(null===FF||void 0===FF?void 0:FF.length)}var Kv="@firebase/auth",zv="0.23.2";class Cv{constructor(FF){this.auth=FF,this.internalListeners=new Map}getUid(){var FF;return this.assertAuthConfigured(),(null===(FF=this.auth.currentUser)||void 0===FF?void 0:FF.uid)||null}async getToken(FF){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(FF)}}addAuthTokenListener(FF){if(this.assertAuthConfigured(),this.internalListeners.has(FF))return;const jF=this.auth.onIdTokenChanged((jF=>{FF((null===jF||void 0===jF?void 0:jF.stsTokenManager.accessToken)||null)}));this.internalListeners.set(FF,jF),this.updateProactiveRefresh()}removeAuthTokenListener(FF){this.assertAuthConfigured();const jF=this.internalListeners.get(FF);jF&&(this.internalListeners.delete(FF),jF(),this.updateProactiveRefresh())}assertAuthConfigured(){XF(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const qv=(0,HF.F)("authIdTokenMaxAge")||300;let gv=null;const iv=FF=>async jF=>{const pF=jF&&await jF.getIdTokenResult(),HF=pF&&((new Date).getTime()-Date.parse(pF.issuedAtTime))/1e3;if(HF&&HF>qv)return;const oF=null===pF||void 0===pF?void 0:pF.token;gv!==oF&&(gv=oF,await fetch(FF,{method:oF?"POST":"DELETE",headers:oF?{Authorization:`Bearer ${oF}`}:{}}))};function lv(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,oF.D)();const jF=(0,oF.u)(FF,"auth");if(jF.isInitialized())return jF.getImmediate();const pF=fj(FF,{popupRedirectResolver:Fv,persistence:[dH,DH,bH]}),vF=(0,HF.F)("authTokenSyncURL");if(vF){const FF=iv(vF);vH(pF,FF,(()=>FF(pF.currentUser))),oH(pF,(jF=>FF(jF)))}const WF=(0,HF.E)("auth");return WF&&aj(pF,`http://${WF}`),pF}var sv;sv="Browser",(0,oF.v)(new tF.h("auth",((FF,jF)=>{let{options:pF}=jF;const HF=FF.getProvider("app").getImmediate(),oF=FF.getProvider("heartbeat"),vF=FF.getProvider("app-check-internal"),{apiKey:WF,authDomain:tF}=HF.options;XF(WF&&!WF.includes(":"),"invalid-api-key",{appName:HF.name});const KF={apiKey:WF,authDomain:tF,clientPlatform:sv,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Dj(sv)},zF=new Tj(HF,oF,vF,KF);return function(FF,jF){const pF=(null===jF||void 0===jF?void 0:jF.persistence)||[],HF=(Array.isArray(pF)?pF:[pF]).map(vj);(null===jF||void 0===jF?void 0:jF.errorMap)&&FF._updateErrorMap(jF.errorMap),FF._initializeWithPersistence(HF,null===jF||void 0===jF?void 0:jF.popupRedirectResolver)}(zF,pF),zF}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((FF,jF,pF)=>{FF.getProvider("auth-internal").initialize()}))),(0,oF.v)(new tF.h("auth-internal",(FF=>(FF=>new Cv(FF))(Lj(FF.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,oF.M)(Kv,zv,function(FF){switch(FF){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(sv)),(0,oF.M)(Kv,zv,"esm2017")}};Object.freeze(modules);for(const FF in modules)Object.freeze(modules[FF]);