/*! For license information please see a7xjci.348.fa6233fe.chunk.js.LICENSE.txt */
export const id = 348;
export const ids = [348];
export const modules = {
    44117: (UU, jU, eU) => {
        eU.r(jU), eU.d(jU, {
          ActionCodeOperation: () => AU,
          ActionCodeURL: () => vj,
          AuthCredential: () => Vj,
          AuthErrorCodes: () => zU,
          EmailAuthCredential: () => kj,
          EmailAuthProvider: () => dj,
          FacebookAuthProvider: () => ne,
          FactorId: () => TU,
          GithubAuthProvider: () => Oe,
          GoogleAuthProvider: () => Fe,
          OAuthCredential: () => bj,
          OAuthProvider: () => ee,
          OperationType: () => uU,
          PhoneAuthCredential: () => xj,
          PhoneAuthProvider: () => FF,
          PhoneMultiFactorGenerator: () => nO,
          ProviderId: () => wU,
          RecaptchaVerifier: () => vn,
          SAMLAuthProvider: () => Ke,
          SignInMethod: () => qU,
          TotpMultiFactorGenerator: () => FO,
          TotpSecret: () => pO,
          TwitterAuthProvider: () => Te,
          applyActionCode: () => Ze,
          beforeAuthStateChanged: () => Fn,
          browserLocalPersistence: () => Hn,
          browserPopupRedirectResolver: () => UO,
          browserSessionPersistence: () => Rn,
          checkActionCode: () => re,
          confirmPasswordReset: () => Be,
          connectAuthEmulator: () => Ij,
          createUserWithEmailAndPassword: () => Ie,
          debugErrorMap: () => JU,
          deleteUser: () => wn,
          fetchSignInMethodsForEmail: () => ie,
          getAdditionalUserInfo: () => Un,
          getAuth: () => JO,
          getIdToken: () => kU,
          getIdTokenResult: () => sU,
          getMultiFactorResolver: () => An,
          getRedirectResult: () => NF,
          inMemoryPersistence: () => Kj,
          indexedDBLocalPersistence: () => yn,
          initializeAuth: () => Yj,
          initializeRecaptchaConfig: () => en,
          isSignInWithEmailLink: () => Ve,
          linkWithCredential: () => Re,
          linkWithPhoneNumber: () => UF,
          linkWithPopup: () => JF,
          linkWithRedirect: () => cF,
          multiFactor: () => an,
          onAuthStateChanged: () => On,
          onIdTokenChanged: () => nn,
          parseActionCodeURL: () => Pj,
          prodErrorMap: () => WU,
          reauthenticateWithCredential: () => Le,
          reauthenticateWithPhoneNumber: () => jF,
          reauthenticateWithPopup: () => lF,
          reauthenticateWithRedirect: () => SF,
          reload: () => Uj,
          sendEmailVerification: () => ge,
          sendPasswordResetEmail: () => Ee,
          sendSignInLinkToEmail: () => he,
          setPersistence: () => jn,
          signInAnonymously: () => Ae,
          signInWithCredential: () => De,
          signInWithCustomToken: () => Se,
          signInWithEmailAndPassword: () => Ge,
          signInWithEmailLink: () => ye,
          signInWithPhoneNumber: () => dn,
          signInWithPopup: () => AF,
          signInWithRedirect: () => LF,
          signOut: () => Tn,
          unlink: () => ae,
          updateCurrentUser: () => Kn,
          updateEmail: () => me,
          updatePassword: () => ke,
          updatePhoneNumber: () => nF,
          updateProfile: () => Ce,
          useDeviceLanguage: () => pn,
          verifyBeforeUpdateEmail: () => Qe,
          verifyPasswordResetCode: () => Ye
        });
        var nU = eU(44098),
          FU = eU(44086);

        function OU(UU, jU) {
          var eU = {};
          for (var nU in UU) Object.prototype.hasOwnProperty.call(UU, nU) && jU.indexOf(nU) < 0 && (eU[nU] = UU[nU]);
          if (null != UU && "function" === typeof Object.getOwnPropertySymbols) {
            var FU = 0;
            for (nU = Object.getOwnPropertySymbols(UU); FU < nU.length; FU++) jU.indexOf(nU[FU]) < 0 && Object.prototype.propertyIsEnumerable.call(UU, nU[FU]) && (eU[nU[FU]] = UU[nU[FU]])
          }
          return eU
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var pU = eU(44102),
          KU = eU(44095);
        const TU = {
            PHONE: "phone",
            TOTP: "totp"
          },
          wU = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          qU = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          uU = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          AU = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function lU() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const JU = function() {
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
          WU = lU,
          aU = new nU.g("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          zU = {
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
          fU = new pU.i("@firebase/auth");

        function tU(UU) {
          if (fU.logLevel <= pU.e.ERROR) {
            for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
            fU.error(`Auth (${FU.e}): ${UU}`, ...eU)
          }
        }

        function HU(UU) {
          for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
          throw SU(UU, ...eU)
        }

        function DU(UU) {
          for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
          return SU(UU, ...eU)
        }

        function RU(UU, jU, eU) {
          const FU = Object.assign(Object.assign({}, WU()), {
            [jU]: eU
          });
          return new nU.g("auth", "Firebase", FU).create(jU, {
            appName: UU.name
          })
        }

        function LU(UU, jU, eU) {
          if (!(jU instanceof eU)) throw eU.name !== jU.constructor.name && HU(UU, "argument-error"), RU(UU, "argument-error", `Type of ${jU.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function SU(UU) {
          for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
          if ("string" !== typeof UU) {
            const jU = eU[0],
              nU = [...eU.slice(1)];
            return nU[0] && (nU[0].appName = UU.name), UU._errorFactory.create(jU, ...nU)
          }
          return aU.create(UU, ...eU)
        }

        function cU(UU, jU) {
          if (!UU) {
            for (var eU = arguments.length, nU = new Array(eU > 2 ? eU - 2 : 0), FU = 2; FU < eU; FU++) nU[FU - 2] = arguments[FU];
            throw SU(jU, ...nU)
          }
        }

        function NU(UU) {
          const jU = "INTERNAL ASSERTION FAILED: " + UU;
          throw tU(jU), new Error(jU)
        }

        function XU(UU, jU) {
          UU || NU(jU)
        }

        function oU() {
          var UU;
          return "undefined" !== typeof self && (null === (UU = self.location) || void 0 === UU ? void 0 : UU.href) || ""
        }

        function EU() {
          return "http:" === BU() || "https:" === BU()
        }

        function BU() {
          var UU;
          return "undefined" !== typeof self && (null === (UU = self.location) || void 0 === UU ? void 0 : UU.protocol) || null
        }
        class ZU {
          constructor(UU, jU) {
            this.shortDelay = UU, this.longDelay = jU, XU(jU > UU, "Short delay should be less than long delay!"), this.isMobile = (0, nU.db)() || (0, nU.fb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (EU() || (0, nU.S)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function rU(UU, jU) {
          XU(UU.emulator, "Emulator should always be set here");
          const {
            url: eU
          } = UU.emulator;
          return jU ? `${eU}${jU.startsWith("/")?jU.slice(1):jU}` : eU
        }
        class YU {
          static initialize(UU, jU, eU) {
            this.fetchImpl = UU, jU && (this.headersImpl = jU), eU && (this.responseImpl = eU)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void NU("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void NU("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void NU("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const IU = {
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
          GU = new ZU(3e4, 6e4);

        function hU(UU, jU) {
          return UU.tenantId && !jU.tenantId ? Object.assign(Object.assign({}, jU), {
            tenantId: UU.tenantId
          }) : jU
        }
        async function VU(UU, jU, eU, FU) {
          return yU(UU, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let OU = {},
              pU = {};
            FU && ("GET" === jU ? pU = FU : OU = {
              body: JSON.stringify(FU)
            });
            const KU = (0, nU.jb)(Object.assign({
                key: UU.config.apiKey
              }, pU)).slice(1),
              TU = await UU._getAdditionalHeaders();
            return TU["Content-Type"] = "application/json", UU.languageCode && (TU["X-Firebase-Locale"] = UU.languageCode), YU.fetch()(gU(UU, UU.config.apiHost, eU, KU), Object.assign({
              method: jU,
              headers: TU,
              referrerPolicy: "no-referrer"
            }, OU))
          }))
        }
        async function yU(UU, jU, eU) {
          UU._canInitEmulator = !1;
          const FU = Object.assign(Object.assign({}, IU), jU);
          try {
            const jU = new QU(UU),
              nU = await Promise.race([eU(), jU.promise]);
            jU.clearNetworkTimeout();
            const OU = await nU.json();
            if ("needConfirmation" in OU) throw CU(UU, "account-exists-with-different-credential", OU);
            if (nU.ok && !("errorMessage" in OU)) return OU;
            {
              const jU = nU.ok ? OU.errorMessage : OU.error.message,
                [eU, pU] = jU.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === eU) throw CU(UU, "credential-already-in-use", OU);
              if ("EMAIL_EXISTS" === eU) throw CU(UU, "email-already-in-use", OU);
              if ("USER_DISABLED" === eU) throw CU(UU, "user-disabled", OU);
              const KU = FU[eU] || eU.toLowerCase().replace(/[_\s]+/g, "-");
              if (pU) throw RU(UU, KU, pU);
              HU(UU, KU)
            }
          } catch (OU) {
            if (OU instanceof nU.j) throw OU;
            HU(UU, "network-request-failed", {
              message: String(OU)
            })
          }
        }
        async function iU(UU, jU, eU, nU) {
          let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const OU = await VU(UU, jU, eU, nU, FU);
          return "mfaPendingCredential" in OU && HU(UU, "multi-factor-auth-required", {
            _serverResponse: OU
          }), OU
        }

        function gU(UU, jU, eU, nU) {
          const FU = `${jU}${eU}?${nU}`;
          return UU.config.emulator ? rU(UU.config, FU) : `${UU.config.apiScheme}://${FU}`
        }
        class QU {
          constructor(UU) {
            this.auth = UU, this.timer = null, this.promise = new Promise(((UU, jU) => {
              this.timer = setTimeout((() => jU(DU(this.auth, "network-request-failed"))), GU.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function CU(UU, jU, eU) {
          const nU = {
            appName: UU.name
          };
          eU.email && (nU.email = eU.email), eU.phoneNumber && (nU.phoneNumber = eU.phoneNumber);
          const FU = DU(UU, jU, nU);
          return FU.customData._tokenResponse = eU, FU
        }

        function mU(UU) {
          if (UU) try {
            const jU = new Date(Number(UU));
            if (!isNaN(jU.getTime())) return jU.toUTCString()
          } catch (jU) {}
        }

        function kU(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, nU.M)(UU).getIdToken(jU)
        }
        async function sU(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const eU = (0, nU.M)(UU),
            FU = await eU.getIdToken(jU),
            OU = MU(FU);
          cU(OU && OU.exp && OU.auth_time && OU.iat, eU.auth, "internal-error");
          const pU = "object" === typeof OU.firebase ? OU.firebase : void 0,
            KU = null === pU || void 0 === pU ? void 0 : pU.sign_in_provider;
          return {
            claims: OU,
            token: FU,
            authTime: mU(bU(OU.auth_time)),
            issuedAtTime: mU(bU(OU.iat)),
            expirationTime: mU(bU(OU.exp)),
            signInProvider: KU || null,
            signInSecondFactor: (null === pU || void 0 === pU ? void 0 : pU.sign_in_second_factor) || null
          }
        }

        function bU(UU) {
          return 1e3 * Number(UU)
        }

        function MU(UU) {
          const [jU, eU, FU] = UU.split(".");
          if (void 0 === jU || void 0 === eU || void 0 === FU) return tU("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const UU = (0, nU.o)(eU);
            return UU ? JSON.parse(UU) : (tU("Failed to decode base64 JWT payload"), null)
          } catch (OU) {
            return tU("Caught error parsing JWT payload as JSON", null === OU || void 0 === OU ? void 0 : OU.toString()), null
          }
        }
        async function xU(UU, jU) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return jU;
          try {
            return await jU
          } catch (eU) {
            throw eU instanceof nU.j && function(UU) {
              let {
                code: jU
              } = UU;
              return "auth/user-disabled" === jU || "auth/user-token-expired" === jU
            }(eU) && UU.auth.currentUser === UU && await UU.auth.signOut(), eU
          }
        }
        class vU {
          constructor(UU) {
            this.user = UU, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(UU) {
            var jU;
            if (UU) {
              const UU = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), UU
            } {
              this.errorBackoff = 3e4;
              const UU = (null !== (jU = this.user.stsTokenManager.expirationTime) && void 0 !== jU ? jU : 0) - Date.now() - 3e5;
              return Math.max(0, UU)
            }
          }
          schedule() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const jU = this.getInterval(UU);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), jU)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (UU) {
              return void("auth/network-request-failed" === (null === UU || void 0 === UU ? void 0 : UU.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class PU {
          constructor(UU, jU) {
            this.createdAt = UU, this.lastLoginAt = jU, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = mU(this.lastLoginAt), this.creationTime = mU(this.createdAt)
          }
          _copy(UU) {
            this.createdAt = UU.createdAt, this.lastLoginAt = UU.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function dU(UU) {
          var jU;
          const eU = UU.auth,
            nU = await UU.getIdToken(),
            FU = await xU(UU, async function(UU, jU) {
              return VU(UU, "POST", "/v1/accounts:lookup", jU)
            }(eU, {
              idToken: nU
            }));
          cU(null === FU || void 0 === FU ? void 0 : FU.users.length, eU, "internal-error");
          const pU = FU.users[0];
          UU._notifyReloadListener(pU);
          const KU = (null === (jU = pU.providerUserInfo) || void 0 === jU ? void 0 : jU.length) ? pU.providerUserInfo.map((UU => {
            var {
              providerId: jU
            } = UU, eU = OU(UU, ["providerId"]);
            return {
              providerId: jU,
              uid: eU.rawId || "",
              displayName: eU.displayName || null,
              email: eU.email || null,
              phoneNumber: eU.phoneNumber || null,
              photoURL: eU.photoUrl || null
            }
          })) : [];
          const TU = (wU = UU.providerData, qU = KU, [...wU.filter((UU => !qU.some((jU => jU.providerId === UU.providerId)))), ...qU]);
          var wU, qU;
          const uU = UU.isAnonymous,
            AU = !(UU.email && pU.passwordHash) && !(null === TU || void 0 === TU ? void 0 : TU.length),
            lU = !!uU && AU,
            JU = {
              uid: pU.localId,
              displayName: pU.displayName || null,
              photoURL: pU.photoUrl || null,
              email: pU.email || null,
              emailVerified: pU.emailVerified || !1,
              phoneNumber: pU.phoneNumber || null,
              tenantId: pU.tenantId || null,
              providerData: TU,
              metadata: new PU(pU.createdAt, pU.lastLoginAt),
              isAnonymous: lU
            };
          Object.assign(UU, JU)
        }
        async function Uj(UU) {
          const jU = (0, nU.M)(UU);
          await dU(jU), await jU.auth._persistUserIfCurrent(jU), jU.auth._notifyListenersIfCurrent(jU)
        }
        class jj {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(UU) {
            cU(UU.idToken, "internal-error"), cU("undefined" !== typeof UU.idToken, "internal-error"), cU("undefined" !== typeof UU.refreshToken, "internal-error");
            const jU = "expiresIn" in UU && "undefined" !== typeof UU.expiresIn ? Number(UU.expiresIn) : function(UU) {
              const jU = MU(UU);
              return cU(jU, "internal-error"), cU("undefined" !== typeof jU.exp, "internal-error"), cU("undefined" !== typeof jU.iat, "internal-error"), Number(jU.exp) - Number(jU.iat)
            }(UU.idToken);
            this.updateTokensAndExpiration(UU.idToken, UU.refreshToken, jU)
          }
          async getToken(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return cU(!this.accessToken || this.refreshToken, UU, "user-token-expired"), jU || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(UU, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(UU, jU) {
            const {
              accessToken: eU,
              refreshToken: FU,
              expiresIn: OU
            } = await async function(UU, jU) {
              const eU = await yU(UU, {}, (async () => {
                const eU = (0, nU.jb)({
                    grant_type: "refresh_token",
                    refresh_token: jU
                  }).slice(1),
                  {
                    tokenApiHost: FU,
                    apiKey: OU
                  } = UU.config,
                  pU = gU(UU, FU, "/v1/token", `key=${OU}`),
                  KU = await UU._getAdditionalHeaders();
                return KU["Content-Type"] = "application/x-www-form-urlencoded", YU.fetch()(pU, {
                  method: "POST",
                  headers: KU,
                  body: eU
                })
              }));
              return {
                accessToken: eU.access_token,
                expiresIn: eU.expires_in,
                refreshToken: eU.refresh_token
              }
            }(UU, jU);
            this.updateTokensAndExpiration(eU, FU, Number(OU))
          }
          updateTokensAndExpiration(UU, jU, eU) {
            this.refreshToken = jU || null, this.accessToken = UU || null, this.expirationTime = Date.now() + 1e3 * eU
          }
          static fromJSON(UU, jU) {
            const {
              refreshToken: eU,
              accessToken: nU,
              expirationTime: FU
            } = jU, OU = new jj;
            return eU && (cU("string" === typeof eU, "internal-error", {
              appName: UU
            }), OU.refreshToken = eU), nU && (cU("string" === typeof nU, "internal-error", {
              appName: UU
            }), OU.accessToken = nU), FU && (cU("number" === typeof FU, "internal-error", {
              appName: UU
            }), OU.expirationTime = FU), OU
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(UU) {
            this.accessToken = UU.accessToken, this.refreshToken = UU.refreshToken, this.expirationTime = UU.expirationTime
          }
          _clone() {
            return Object.assign(new jj, this.toJSON())
          }
          _performRefresh() {
            return NU("not implemented")
          }
        }

        function ej(UU, jU) {
          cU("string" === typeof UU || "undefined" === typeof UU, "internal-error", {
            appName: jU
          })
        }
        class nj {
          constructor(UU) {
            var {
              uid: jU,
              auth: eU,
              stsTokenManager: nU
            } = UU, FU = OU(UU, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new vU(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = jU, this.auth = eU, this.stsTokenManager = nU, this.accessToken = nU.accessToken, this.displayName = FU.displayName || null, this.email = FU.email || null, this.emailVerified = FU.emailVerified || !1, this.phoneNumber = FU.phoneNumber || null, this.photoURL = FU.photoURL || null, this.isAnonymous = FU.isAnonymous || !1, this.tenantId = FU.tenantId || null, this.providerData = FU.providerData ? [...FU.providerData] : [], this.metadata = new PU(FU.createdAt || void 0, FU.lastLoginAt || void 0)
          }
          async getIdToken(UU) {
            const jU = await xU(this, this.stsTokenManager.getToken(this.auth, UU));
            return cU(jU, this.auth, "internal-error"), this.accessToken !== jU && (this.accessToken = jU, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), jU
          }
          getIdTokenResult(UU) {
            return sU(this, UU)
          }
          reload() {
            return Uj(this)
          }
          _assign(UU) {
            this !== UU && (cU(this.uid === UU.uid, this.auth, "internal-error"), this.displayName = UU.displayName, this.photoURL = UU.photoURL, this.email = UU.email, this.emailVerified = UU.emailVerified, this.phoneNumber = UU.phoneNumber, this.isAnonymous = UU.isAnonymous, this.tenantId = UU.tenantId, this.providerData = UU.providerData.map((UU => Object.assign({}, UU))), this.metadata._copy(UU.metadata), this.stsTokenManager._assign(UU.stsTokenManager))
          }
          _clone(UU) {
            const jU = new nj(Object.assign(Object.assign({}, this), {
              auth: UU,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return jU.metadata._copy(this.metadata), jU
          }
          _onReload(UU) {
            cU(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = UU, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(UU) {
            this.reloadListener ? this.reloadListener(UU) : this.reloadUserInfo = UU
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              eU = !1;
            UU.idToken && UU.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(UU), eU = !0), jU && await dU(this), await this.auth._persistUserIfCurrent(this), eU && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const UU = await this.getIdToken();
            return await xU(this, async function(UU, jU) {
              return VU(UU, "POST", "/v1/accounts:delete", jU)
            }(this.auth, {
              idToken: UU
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
              providerData: this.providerData.map((UU => Object.assign({}, UU))),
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
          static _fromJSON(UU, jU) {
            var eU, nU, FU, OU, pU, KU, TU, wU;
            const qU = null !== (eU = jU.displayName) && void 0 !== eU ? eU : void 0,
              uU = null !== (nU = jU.email) && void 0 !== nU ? nU : void 0,
              AU = null !== (FU = jU.phoneNumber) && void 0 !== FU ? FU : void 0,
              lU = null !== (OU = jU.photoURL) && void 0 !== OU ? OU : void 0,
              JU = null !== (pU = jU.tenantId) && void 0 !== pU ? pU : void 0,
              WU = null !== (KU = jU._redirectEventId) && void 0 !== KU ? KU : void 0,
              aU = null !== (TU = jU.createdAt) && void 0 !== TU ? TU : void 0,
              zU = null !== (wU = jU.lastLoginAt) && void 0 !== wU ? wU : void 0,
              {
                uid: fU,
                emailVerified: tU,
                isAnonymous: HU,
                providerData: DU,
                stsTokenManager: RU
              } = jU;
            cU(fU && RU, UU, "internal-error");
            const LU = jj.fromJSON(this.name, RU);
            cU("string" === typeof fU, UU, "internal-error"), ej(qU, UU.name), ej(uU, UU.name), cU("boolean" === typeof tU, UU, "internal-error"), cU("boolean" === typeof HU, UU, "internal-error"), ej(AU, UU.name), ej(lU, UU.name), ej(JU, UU.name), ej(WU, UU.name), ej(aU, UU.name), ej(zU, UU.name);
            const SU = new nj({
              uid: fU,
              auth: UU,
              email: uU,
              emailVerified: tU,
              displayName: qU,
              isAnonymous: HU,
              photoURL: lU,
              phoneNumber: AU,
              tenantId: JU,
              stsTokenManager: LU,
              createdAt: aU,
              lastLoginAt: zU
            });
            return DU && Array.isArray(DU) && (SU.providerData = DU.map((UU => Object.assign({}, UU)))), WU && (SU._redirectEventId = WU), SU
          }
          static async _fromIdTokenResponse(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const nU = new jj;
            nU.updateFromServerResponse(jU);
            const FU = new nj({
              uid: jU.localId,
              auth: UU,
              stsTokenManager: nU,
              isAnonymous: eU
            });
            return await dU(FU), FU
          }
        }
        const Fj = new Map;

        function Oj(UU) {
          XU(UU instanceof Function, "Expected a class definition");
          let jU = Fj.get(UU);
          return jU ? (XU(jU instanceof UU, "Instance stored in cache mismatched with class"), jU) : (jU = new UU, Fj.set(UU, jU), jU)
        }
        class pj {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(UU, jU) {
            this.storage[UU] = jU
          }
          async _get(UU) {
            const jU = this.storage[UU];
            return void 0 === jU ? null : jU
          }
          async _remove(UU) {
            delete this.storage[UU]
          }
          _addListener(UU, jU) {}
          _removeListener(UU, jU) {}
        }
        pj.type = "NONE";
        const Kj = pj;

        function Tj(UU, jU, eU) {
          return `firebase:${UU}:${jU}:${eU}`
        }
        class wj {
          constructor(UU, jU, eU) {
            this.persistence = UU, this.auth = jU, this.userKey = eU;
            const {
              config: nU,
              name: FU
            } = this.auth;
            this.fullUserKey = Tj(this.userKey, nU.apiKey, FU), this.fullPersistenceKey = Tj("persistence", nU.apiKey, FU), this.boundEventHandler = jU._onStorageEvent.bind(jU), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(UU) {
            return this.persistence._set(this.fullUserKey, UU.toJSON())
          }
          async getCurrentUser() {
            const UU = await this.persistence._get(this.fullUserKey);
            return UU ? nj._fromJSON(this.auth, UU) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(UU) {
            if (this.persistence === UU) return;
            const jU = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = UU, jU ? this.setCurrentUser(jU) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!jU.length) return new wj(Oj(Kj), UU, eU);
            const nU = (await Promise.all(jU.map((async UU => {
              if (await UU._isAvailable()) return UU
            })))).filter((UU => UU));
            let FU = nU[0] || Oj(Kj);
            const OU = Tj(eU, UU.config.apiKey, UU.name);
            let pU = null;
            for (const wU of jU) try {
              const jU = await wU._get(OU);
              if (jU) {
                const eU = nj._fromJSON(UU, jU);
                wU !== FU && (pU = eU), FU = wU;
                break
              }
            } catch (TU) {}
            const KU = nU.filter((UU => UU._shouldAllowMigration));
            return FU._shouldAllowMigration && KU.length ? (FU = KU[0], pU && await FU._set(OU, pU.toJSON()), await Promise.all(jU.map((async UU => {
              if (UU !== FU) try {
                await UU._remove(OU)
              } catch (TU) {}
            }))), new wj(FU, UU, eU)) : new wj(FU, UU, eU)
          }
        }

        function qj(UU) {
          const jU = UU.toLowerCase();
          if (jU.includes("opera/") || jU.includes("opr/") || jU.includes("opios/")) return "Opera";
          if (Jj(jU)) return "IEMobile";
          if (jU.includes("msie") || jU.includes("trident/")) return "IE";
          if (jU.includes("edge/")) return "Edge";
          if (uj(jU)) return "Firefox";
          if (jU.includes("silk/")) return "Silk";
          if (aj(jU)) return "Blackberry";
          if (zj(jU)) return "Webos";
          if (Aj(jU)) return "Safari";
          if ((jU.includes("chrome/") || lj(jU)) && !jU.includes("edge/")) return "Chrome";
          if (Wj(jU)) return "Android";
          {
            const jU = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              eU = UU.match(jU);
            if (2 === (null === eU || void 0 === eU ? void 0 : eU.length)) return eU[1]
          }
          return "Other"
        }

        function uj() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.P)();
          return /firefox\//i.test(UU)
        }

        function Aj() {
          const UU = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.P)()).toLowerCase();
          return UU.includes("safari/") && !UU.includes("chrome/") && !UU.includes("crios/") && !UU.includes("android")
        }

        function lj() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.P)();
          return /crios\//i.test(UU)
        }

        function Jj() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.P)();
          return /iemobile/i.test(UU)
        }

        function Wj() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.P)();
          return /android/i.test(UU)
        }

        function aj() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.P)();
          return /blackberry/i.test(UU)
        }

        function zj() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.P)();
          return /webos/i.test(UU)
        }

        function fj() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.P)();
          return /iphone|ipad|ipod/i.test(UU) || /macintosh/i.test(UU) && /mobile/i.test(UU)
        }

        function tj() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.P)();
          return fj(UU) || Wj(UU) || zj(UU) || aj(UU) || /windows phone/i.test(UU) || Jj(UU)
        }

        function Hj(UU) {
          let jU, eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (UU) {
            case "Browser":
              jU = qj((0, nU.P)());
              break;
            case "Worker":
              jU = `${qj((0,nU.P)())}-${UU}`;
              break;
            default:
              jU = UU
          }
          const OU = eU.length ? eU.join(",") : "FirebaseCore-web";
          return `${jU}/JsCore/${FU.e}/${OU}`
        }
        async function Dj(UU, jU) {
          return VU(UU, "GET", "/v2/recaptchaConfig", hU(UU, jU))
        }

        function Rj(UU) {
          return void 0 !== UU && void 0 !== UU.getResponse
        }

        function Lj(UU) {
          return void 0 !== UU && void 0 !== UU.enterprise
        }
        class Sj {
          constructor(UU) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === UU.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = UU.recaptchaKey.split("/")[3], this.emailPasswordEnabled = UU.recaptchaEnforcementState.some((UU => "EMAIL_PASSWORD_PROVIDER" === UU.provider && "OFF" !== UU.enforcementState))
          }
        }

        function cj(UU) {
          return new Promise(((jU, eU) => {
            const nU = document.createElement("script");
            nU.setAttribute("src", UU), nU.onload = jU, nU.onerror = UU => {
                const jU = DU("internal-error");
                jU.customData = UU, eU(jU)
              }, nU.type = "text/javascript", nU.charset = "UTF-8",
              function() {
                var UU, jU;
                return null !== (jU = null === (UU = document.getElementsByTagName("head")) || void 0 === UU ? void 0 : UU[0]) && void 0 !== jU ? jU : document
              }().appendChild(nU)
          }))
        }

        function Nj(UU) {
          return `__${UU}${Math.floor(1e6*Math.random())}`
        }
        class Xj {
          constructor(UU) {
            this.type = "recaptcha-enterprise", this.auth = Zj(UU)
          }
          async verify() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function eU(jU, eU, nU) {
              const FU = window.grecaptcha;
              Lj(FU) ? FU.enterprise.ready((() => {
                FU.enterprise.execute(jU, {
                  action: UU
                }).then((UU => {
                  eU(UU)
                })).catch((() => {
                  eU("NO_RECAPTCHA")
                }))
              })) : nU(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((UU, nU) => {
              (async function(UU) {
                if (!jU) {
                  if (null == UU.tenantId && null != UU._agentRecaptchaConfig) return UU._agentRecaptchaConfig.siteKey;
                  if (null != UU.tenantId && void 0 !== UU._tenantRecaptchaConfigs[UU.tenantId]) return UU._tenantRecaptchaConfigs[UU.tenantId].siteKey
                }
                return new Promise((async (jU, eU) => {
                  Dj(UU, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((nU => {
                    if (void 0 !== nU.recaptchaKey) {
                      const eU = new Sj(nU);
                      return null == UU.tenantId ? UU._agentRecaptchaConfig = eU : UU._tenantRecaptchaConfigs[UU.tenantId] = eU, jU(eU.siteKey)
                    }
                    eU(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((UU => {
                    eU(UU)
                  }))
                }))
              })(this.auth).then((FU => {
                if (!jU && Lj(window.grecaptcha)) eU(FU, UU, nU);
                else {
                  if ("undefined" === typeof window) return void nU(new Error("RecaptchaVerifier is only supported in browser"));
                  cj("https://www.google.com/recaptcha/enterprise.js?render=" + FU).then((() => {
                    eU(FU, UU, nU)
                  })).catch((UU => {
                    nU(UU)
                  }))
                }
              })).catch((UU => {
                nU(UU)
              }))
            }))
          }
        }
        async function oj(UU, jU, eU) {
          let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const FU = new Xj(UU);
          let OU;
          try {
            OU = await FU.verify(eU)
          } catch (KU) {
            OU = await FU.verify(eU, !0)
          }
          const pU = Object.assign({}, jU);
          return nU ? Object.assign(pU, {
            captchaResp: OU
          }) : Object.assign(pU, {
            captchaResponse: OU
          }), Object.assign(pU, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(pU, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), pU
        }
        class Ej {
          constructor(UU) {
            this.auth = UU, this.queue = []
          }
          pushCallback(UU, jU) {
            const eU = jU => new Promise(((eU, nU) => {
              try {
                eU(UU(jU))
              } catch (FU) {
                nU(FU)
              }
            }));
            eU.onAbort = jU, this.queue.push(eU);
            const nU = this.queue.length - 1;
            return () => {
              this.queue[nU] = () => Promise.resolve()
            }
          }
          async runMiddleware(UU) {
            if (this.auth.currentUser === UU) return;
            const jU = [];
            try {
              for (const eU of this.queue) await eU(UU), eU.onAbort && jU.push(eU.onAbort)
            } catch (eU) {
              jU.reverse();
              for (const UU of jU) try {
                UU()
              } catch (nU) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === eU || void 0 === eU ? void 0 : eU.message
              })
            }
          }
        }
        class Bj {
          constructor(UU, jU, eU, nU) {
            this.app = UU, this.heartbeatServiceProvider = jU, this.appCheckServiceProvider = eU, this.config = nU, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new rj(this), this.idTokenSubscription = new rj(this), this.beforeStateQueue = new Ej(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = aU, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = UU.name, this.clientVersion = nU.sdkClientVersion
          }
          _initializeWithPersistence(UU, jU) {
            return jU && (this._popupRedirectResolver = Oj(jU)), this._initializationPromise = this.queue((async () => {
              var eU, nU;
              if (!this._deleted && (this.persistenceManager = await wj.create(this, UU), !this._deleted)) {
                if (null === (eU = this._popupRedirectResolver) || void 0 === eU ? void 0 : eU._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (FU) {}
                await this.initializeCurrentUser(jU), this.lastNotifiedUid = (null === (nU = this.currentUser) || void 0 === nU ? void 0 : nU.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const UU = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || UU ? this.currentUser && UU && this.currentUser.uid === UU.uid ? (this._currentUser._assign(UU), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(UU, !0) : void 0
          }
          async initializeCurrentUser(UU) {
            var jU;
            const eU = await this.assertedPersistence.getCurrentUser();
            let nU = eU,
              FU = !1;
            if (UU && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const eU = null === (jU = this.redirectUser) || void 0 === jU ? void 0 : jU._redirectEventId,
                OU = null === nU || void 0 === nU ? void 0 : nU._redirectEventId,
                pU = await this.tryRedirectSignIn(UU);
              eU && eU !== OU || !(null === pU || void 0 === pU ? void 0 : pU.user) || (nU = pU.user, FU = !0)
            }
            if (!nU) return this.directlySetCurrentUser(null);
            if (!nU._redirectEventId) {
              if (FU) try {
                await this.beforeStateQueue.runMiddleware(nU)
              } catch (OU) {
                nU = eU, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(OU)))
              }
              return nU ? this.reloadAndSetCurrentUserOrClear(nU) : this.directlySetCurrentUser(null)
            }
            return cU(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === nU._redirectEventId ? this.directlySetCurrentUser(nU) : this.reloadAndSetCurrentUserOrClear(nU)
          }
          async tryRedirectSignIn(UU) {
            let jU = null;
            try {
              jU = await this._popupRedirectResolver._completeRedirectFn(this, UU, !0)
            } catch (eU) {
              await this._setRedirectUser(null)
            }
            return jU
          }
          async reloadAndSetCurrentUserOrClear(UU) {
            try {
              await dU(UU)
            } catch (jU) {
              if ("auth/network-request-failed" !== (null === jU || void 0 === jU ? void 0 : jU.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(UU)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const UU = navigator;
              return UU.languages && UU.languages[0] || UU.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(UU) {
            const jU = UU ? (0, nU.M)(UU) : null;
            return jU && cU(jU.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(jU && jU._clone(this))
          }
          async _updateCurrentUser(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return UU && cU(this.tenantId === UU.tenantId, this, "tenant-id-mismatch"), jU || await this.beforeStateQueue.runMiddleware(UU), this.queue((async () => {
              await this.directlySetCurrentUser(UU), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(UU) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Oj(UU))
            }))
          }
          async initializeRecaptchaConfig() {
            const UU = await Dj(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              jU = new Sj(UU);
            if (null == this.tenantId ? this._agentRecaptchaConfig = jU : this._tenantRecaptchaConfigs[this.tenantId] = jU, jU.emailPasswordEnabled) {
              new Xj(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(UU) {
            this._errorFactory = new nU.g("auth", "Firebase", UU())
          }
          onAuthStateChanged(UU, jU, eU) {
            return this.registerStateListener(this.authStateSubscription, UU, jU, eU)
          }
          beforeAuthStateChanged(UU, jU) {
            return this.beforeStateQueue.pushCallback(UU, jU)
          }
          onIdTokenChanged(UU, jU, eU) {
            return this.registerStateListener(this.idTokenSubscription, UU, jU, eU)
          }
          toJSON() {
            var UU;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (UU = this._currentUser) || void 0 === UU ? void 0 : UU.toJSON()
            }
          }
          async _setRedirectUser(UU, jU) {
            const eU = await this.getOrInitRedirectPersistenceManager(jU);
            return null === UU ? eU.removeCurrentUser() : eU.setCurrentUser(UU)
          }
          async getOrInitRedirectPersistenceManager(UU) {
            if (!this.redirectPersistenceManager) {
              const jU = UU && Oj(UU) || this._popupRedirectResolver;
              cU(jU, this, "argument-error"), this.redirectPersistenceManager = await wj.create(this, [Oj(jU._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(UU) {
            var jU, eU;
            return this._isInitialized && await this.queue((async () => {})), (null === (jU = this._currentUser) || void 0 === jU ? void 0 : jU._redirectEventId) === UU ? this._currentUser : (null === (eU = this.redirectUser) || void 0 === eU ? void 0 : eU._redirectEventId) === UU ? this.redirectUser : null
          }
          async _persistUserIfCurrent(UU) {
            if (UU === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(UU)))
          }
          _notifyListenersIfCurrent(UU) {
            UU === this.currentUser && this.notifyAuthListeners()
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
            var UU, jU;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const eU = null !== (jU = null === (UU = this.currentUser) || void 0 === UU ? void 0 : UU.uid) && void 0 !== jU ? jU : null;
            this.lastNotifiedUid !== eU && (this.lastNotifiedUid = eU, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(UU, jU, eU, nU) {
            if (this._deleted) return () => {};
            const FU = "function" === typeof jU ? jU : jU.next.bind(jU),
              OU = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return cU(OU, this, "internal-error"), OU.then((() => FU(this.currentUser))), "function" === typeof jU ? UU.addObserver(jU, eU, nU) : UU.addObserver(jU)
          }
          async directlySetCurrentUser(UU) {
            this.currentUser && this.currentUser !== UU && this._currentUser._stopProactiveRefresh(), UU && this.isProactiveRefreshEnabled && UU._startProactiveRefresh(), this.currentUser = UU, UU ? await this.assertedPersistence.setCurrentUser(UU) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(UU) {
            return this.operations = this.operations.then(UU, UU), this.operations
          }
          get assertedPersistence() {
            return cU(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(UU) {
            UU && !this.frameworks.includes(UU) && (this.frameworks.push(UU), this.frameworks.sort(), this.clientVersion = Hj(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var UU;
            const jU = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (jU["X-Firebase-gmpid"] = this.app.options.appId);
            const eU = await (null === (UU = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === UU ? void 0 : UU.getHeartbeatsHeader());
            eU && (jU["X-Firebase-Client"] = eU);
            const nU = await this._getAppCheckToken();
            return nU && (jU["X-Firebase-AppCheck"] = nU), jU
          }
          async _getAppCheckToken() {
            var UU;
            const jU = await (null === (UU = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === UU ? void 0 : UU.getToken());
            return (null === jU || void 0 === jU ? void 0 : jU.error) && function(UU) {
              if (fU.logLevel <= pU.e.WARN) {
                for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
                fU.warn(`Auth (${FU.e}): ${UU}`, ...eU)
              }
            }(`Error while retrieving App Check token: ${jU.error}`), null === jU || void 0 === jU ? void 0 : jU.token
          }
        }

        function Zj(UU) {
          return (0, nU.M)(UU)
        }
        class rj {
          constructor(UU) {
            this.auth = UU, this.observer = null, this.addObserver = (0, nU.t)((UU => this.observer = UU))
          }
          get next() {
            return cU(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function Yj(UU, jU) {
          const eU = (0, FU.u)(UU, "auth");
          if (eU.isInitialized()) {
            const UU = eU.getImmediate(),
              FU = eU.getOptions();
            if ((0, nU.x)(FU, null !== jU && void 0 !== jU ? jU : {})) return UU;
            HU(UU, "already-initialized")
          }
          return eU.initialize({
            options: jU
          })
        }

        function Ij(UU, jU, eU) {
          const nU = Zj(UU);
          cU(nU._canInitEmulator, nU, "emulator-config-failed"), cU(/^https?:\/\//.test(jU), nU, "invalid-emulator-scheme");
          const FU = !!(null === eU || void 0 === eU ? void 0 : eU.disableWarnings),
            OU = Gj(jU),
            {
              host: pU,
              port: KU
            } = function(UU) {
              const jU = Gj(UU),
                eU = /(\/\/)?([^?#/]+)/.exec(UU.substr(jU.length));
              if (!eU) return {
                host: "",
                port: null
              };
              const nU = eU[2].split("@").pop() || "",
                FU = /^(\[[^\]]+\])(:|$)/.exec(nU);
              if (FU) {
                const UU = FU[1];
                return {
                  host: UU,
                  port: hj(nU.substr(UU.length + 1))
                }
              } {
                const [UU, jU] = nU.split(":");
                return {
                  host: UU,
                  port: hj(jU)
                }
              }
            }(jU),
            TU = null === KU ? "" : `:${KU}`;
          nU.config.emulator = {
            url: `${OU}//${pU}${TU}/`
          }, nU.settings.appVerificationDisabledForTesting = !0, nU.emulatorConfig = Object.freeze({
            host: pU,
            port: KU,
            protocol: OU.replace(":", ""),
            options: Object.freeze({
              disableWarnings: FU
            })
          }), FU || function() {
            function UU() {
              const UU = document.createElement("p"),
                jU = UU.style;
              UU.innerText = "Running in emulator mode. Do not use with production credentials.", jU.position = "fixed", jU.width = "100%", jU.backgroundColor = "#ffffff", jU.border = ".1em solid #000000", jU.color = "#b50000", jU.bottom = "0px", jU.left = "0px", jU.margin = "0px", jU.zIndex = "10000", jU.textAlign = "center", UU.classList.add("firebase-emulator-warning"), document.body.appendChild(UU)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", UU) : UU())
          }()
        }

        function Gj(UU) {
          const jU = UU.indexOf(":");
          return jU < 0 ? "" : UU.substr(0, jU + 1)
        }

        function hj(UU) {
          if (!UU) return null;
          const jU = Number(UU);
          return isNaN(jU) ? null : jU
        }
        class Vj {
          constructor(UU, jU) {
            this.providerId = UU, this.signInMethod = jU
          }
          toJSON() {
            return NU("not implemented")
          }
          _getIdTokenResponse(UU) {
            return NU("not implemented")
          }
          _linkToIdToken(UU, jU) {
            return NU("not implemented")
          }
          _getReauthenticationResolver(UU) {
            return NU("not implemented")
          }
        }
        async function yj(UU, jU) {
          return VU(UU, "POST", "/v1/accounts:resetPassword", hU(UU, jU))
        }
        async function ij(UU, jU) {
          return VU(UU, "POST", "/v1/accounts:update", jU)
        }
        async function gj(UU, jU) {
          return iU(UU, "POST", "/v1/accounts:signInWithPassword", hU(UU, jU))
        }
        async function Qj(UU, jU) {
          return VU(UU, "POST", "/v1/accounts:sendOobCode", hU(UU, jU))
        }
        async function Cj(UU, jU) {
          return Qj(UU, jU)
        }
        async function mj(UU, jU) {
          return Qj(UU, jU)
        }
        class kj extends Vj {
          constructor(UU, jU, eU) {
            let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", eU), this._email = UU, this._password = jU, this._tenantId = nU
          }
          static _fromEmailAndPassword(UU, jU) {
            return new kj(UU, jU, "password")
          }
          static _fromEmailAndCode(UU, jU) {
            return new kj(UU, jU, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(UU) {
            const jU = "string" === typeof UU ? JSON.parse(UU) : UU;
            if ((null === jU || void 0 === jU ? void 0 : jU.email) && (null === jU || void 0 === jU ? void 0 : jU.password)) {
              if ("password" === jU.signInMethod) return this._fromEmailAndPassword(jU.email, jU.password);
              if ("emailLink" === jU.signInMethod) return this._fromEmailAndCode(jU.email, jU.password, jU.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(UU) {
            var jU;
            switch (this.signInMethod) {
              case "password":
                const eU = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (jU = UU._getRecaptchaConfig()) || void 0 === jU ? void 0 : jU.emailPasswordEnabled) {
                  const jU = await oj(UU, eU, "signInWithPassword");
                  return gj(UU, jU)
                }
                return gj(UU, eU).catch((async jU => {
                  if ("auth/missing-recaptcha-token" === jU.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const jU = await oj(UU, eU, "signInWithPassword");
                    return gj(UU, jU)
                  }
                  return Promise.reject(jU)
                }));
              case "emailLink":
                return async function(UU, jU) {
                  return iU(UU, "POST", "/v1/accounts:signInWithEmailLink", hU(UU, jU))
                }(UU, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                HU(UU, "internal-error")
            }
          }
          async _linkToIdToken(UU, jU) {
            switch (this.signInMethod) {
              case "password":
                return ij(UU, {
                  idToken: jU,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(UU, jU) {
                  return iU(UU, "POST", "/v1/accounts:signInWithEmailLink", hU(UU, jU))
                }(UU, {
                  idToken: jU,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                HU(UU, "internal-error")
            }
          }
          _getReauthenticationResolver(UU) {
            return this._getIdTokenResponse(UU)
          }
        }
        async function sj(UU, jU) {
          return iU(UU, "POST", "/v1/accounts:signInWithIdp", hU(UU, jU))
        }
        class bj extends Vj {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(UU) {
            const jU = new bj(UU.providerId, UU.signInMethod);
            return UU.idToken || UU.accessToken ? (UU.idToken && (jU.idToken = UU.idToken), UU.accessToken && (jU.accessToken = UU.accessToken), UU.nonce && !UU.pendingToken && (jU.nonce = UU.nonce), UU.pendingToken && (jU.pendingToken = UU.pendingToken)) : UU.oauthToken && UU.oauthTokenSecret ? (jU.accessToken = UU.oauthToken, jU.secret = UU.oauthTokenSecret) : HU("argument-error"), jU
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
          static fromJSON(UU) {
            const jU = "string" === typeof UU ? JSON.parse(UU) : UU,
              {
                providerId: eU,
                signInMethod: nU
              } = jU,
              FU = OU(jU, ["providerId", "signInMethod"]);
            if (!eU || !nU) return null;
            const pU = new bj(eU, nU);
            return pU.idToken = FU.idToken || void 0, pU.accessToken = FU.accessToken || void 0, pU.secret = FU.secret, pU.nonce = FU.nonce, pU.pendingToken = FU.pendingToken || null, pU
          }
          _getIdTokenResponse(UU) {
            return sj(UU, this.buildRequest())
          }
          _linkToIdToken(UU, jU) {
            const eU = this.buildRequest();
            return eU.idToken = jU, sj(UU, eU)
          }
          _getReauthenticationResolver(UU) {
            const jU = this.buildRequest();
            return jU.autoCreate = !1, sj(UU, jU)
          }
          buildRequest() {
            const UU = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) UU.pendingToken = this.pendingToken;
            else {
              const jU = {};
              this.idToken && (jU.id_token = this.idToken), this.accessToken && (jU.access_token = this.accessToken), this.secret && (jU.oauth_token_secret = this.secret), jU.providerId = this.providerId, this.nonce && !this.pendingToken && (jU.nonce = this.nonce), UU.postBody = (0, nU.jb)(jU)
            }
            return UU
          }
        }
        const Mj = {
          USER_NOT_FOUND: "user-not-found"
        };
        class xj extends Vj {
          constructor(UU) {
            super("phone", "phone"), this.params = UU
          }
          static _fromVerification(UU, jU) {
            return new xj({
              verificationId: UU,
              verificationCode: jU
            })
          }
          static _fromTokenResponse(UU, jU) {
            return new xj({
              phoneNumber: UU,
              temporaryProof: jU
            })
          }
          _getIdTokenResponse(UU) {
            return async function(UU, jU) {
              return iU(UU, "POST", "/v1/accounts:signInWithPhoneNumber", hU(UU, jU))
            }(UU, this._makeVerificationRequest())
          }
          _linkToIdToken(UU, jU) {
            return async function(UU, jU) {
              const eU = await iU(UU, "POST", "/v1/accounts:signInWithPhoneNumber", hU(UU, jU));
              if (eU.temporaryProof) throw CU(UU, "account-exists-with-different-credential", eU);
              return eU
            }(UU, Object.assign({
              idToken: jU
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(UU) {
            return async function(UU, jU) {
              return iU(UU, "POST", "/v1/accounts:signInWithPhoneNumber", hU(UU, Object.assign(Object.assign({}, jU), {
                operation: "REAUTH"
              })), Mj)
            }(UU, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: UU,
              phoneNumber: jU,
              verificationId: eU,
              verificationCode: nU
            } = this.params;
            return UU && jU ? {
              temporaryProof: UU,
              phoneNumber: jU
            } : {
              sessionInfo: eU,
              code: nU
            }
          }
          toJSON() {
            const UU = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (UU.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (UU.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (UU.verificationCode = this.params.verificationCode), this.params.verificationId && (UU.verificationId = this.params.verificationId), UU
          }
          static fromJSON(UU) {
            "string" === typeof UU && (UU = JSON.parse(UU));
            const {
              verificationId: jU,
              verificationCode: eU,
              phoneNumber: nU,
              temporaryProof: FU
            } = UU;
            return eU || jU || nU || FU ? new xj({
              verificationId: jU,
              verificationCode: eU,
              phoneNumber: nU,
              temporaryProof: FU
            }) : null
          }
        }
        class vj {
          constructor(UU) {
            var jU, eU, FU, OU, pU, KU;
            const TU = (0, nU.ib)((0, nU.y)(UU)),
              wU = null !== (jU = TU.apiKey) && void 0 !== jU ? jU : null,
              qU = null !== (eU = TU.oobCode) && void 0 !== eU ? eU : null,
              uU = function(UU) {
                switch (UU) {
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
              }(null !== (FU = TU.mode) && void 0 !== FU ? FU : null);
            cU(wU && qU && uU, "argument-error"), this.apiKey = wU, this.operation = uU, this.code = qU, this.continueUrl = null !== (OU = TU.continueUrl) && void 0 !== OU ? OU : null, this.languageCode = null !== (pU = TU.languageCode) && void 0 !== pU ? pU : null, this.tenantId = null !== (KU = TU.tenantId) && void 0 !== KU ? KU : null
          }
          static parseLink(UU) {
            const jU = function(UU) {
              const jU = (0, nU.ib)((0, nU.y)(UU)).link,
                eU = jU ? (0, nU.ib)((0, nU.y)(jU)).deep_link_id : null,
                FU = (0, nU.ib)((0, nU.y)(UU)).deep_link_id;
              return (FU ? (0, nU.ib)((0, nU.y)(FU)).link : null) || FU || eU || jU || UU
            }(UU);
            try {
              return new vj(jU)
            } catch (eU) {
              return null
            }
          }
        }

        function Pj(UU) {
          return vj.parseLink(UU)
        }
        class dj {
          constructor() {
            this.providerId = dj.PROVIDER_ID
          }
          static credential(UU, jU) {
            return kj._fromEmailAndPassword(UU, jU)
          }
          static credentialWithLink(UU, jU) {
            const eU = vj.parseLink(jU);
            return cU(eU, "argument-error"), kj._fromEmailAndCode(UU, eU.code, eU.tenantId)
          }
        }
        dj.PROVIDER_ID = "password", dj.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", dj.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Ue {
          constructor(UU) {
            this.providerId = UU, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(UU) {
            this.defaultLanguageCode = UU
          }
          setCustomParameters(UU) {
            return this.customParameters = UU, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class je extends Ue {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(UU) {
            return this.scopes.includes(UU) || this.scopes.push(UU), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class ee extends je {
          static credentialFromJSON(UU) {
            const jU = "string" === typeof UU ? JSON.parse(UU) : UU;
            return cU("providerId" in jU && "signInMethod" in jU, "argument-error"), bj._fromParams(jU)
          }
          credential(UU) {
            return this._credential(Object.assign(Object.assign({}, UU), {
              nonce: UU.rawNonce
            }))
          }
          _credential(UU) {
            return cU(UU.idToken || UU.accessToken, "argument-error"), bj._fromParams(Object.assign(Object.assign({}, UU), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(UU) {
            return ee.oauthCredentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return ee.oauthCredentialFromTaggedObject(UU.customData || {})
          }
          static oauthCredentialFromTaggedObject(UU) {
            let {
              _tokenResponse: jU
            } = UU;
            if (!jU) return null;
            const {
              oauthIdToken: eU,
              oauthAccessToken: nU,
              oauthTokenSecret: FU,
              pendingToken: OU,
              nonce: pU,
              providerId: KU
            } = jU;
            if (!nU && !FU && !eU && !OU) return null;
            if (!KU) return null;
            try {
              return new ee(KU)._credential({
                idToken: eU,
                accessToken: nU,
                nonce: pU,
                pendingToken: OU
              })
            } catch (TU) {
              return null
            }
          }
        }
        class ne extends je {
          constructor() {
            super("facebook.com")
          }
          static credential(UU) {
            return bj._fromParams({
              providerId: ne.PROVIDER_ID,
              signInMethod: ne.FACEBOOK_SIGN_IN_METHOD,
              accessToken: UU
            })
          }
          static credentialFromResult(UU) {
            return ne.credentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return ne.credentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromTaggedObject(UU) {
            let {
              _tokenResponse: jU
            } = UU;
            if (!jU || !("oauthAccessToken" in jU)) return null;
            if (!jU.oauthAccessToken) return null;
            try {
              return ne.credential(jU.oauthAccessToken)
            } catch (eU) {
              return null
            }
          }
        }
        ne.FACEBOOK_SIGN_IN_METHOD = "facebook.com", ne.PROVIDER_ID = "facebook.com";
        class Fe extends je {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(UU, jU) {
            return bj._fromParams({
              providerId: Fe.PROVIDER_ID,
              signInMethod: Fe.GOOGLE_SIGN_IN_METHOD,
              idToken: UU,
              accessToken: jU
            })
          }
          static credentialFromResult(UU) {
            return Fe.credentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return Fe.credentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromTaggedObject(UU) {
            let {
              _tokenResponse: jU
            } = UU;
            if (!jU) return null;
            const {
              oauthIdToken: eU,
              oauthAccessToken: nU
            } = jU;
            if (!eU && !nU) return null;
            try {
              return Fe.credential(eU, nU)
            } catch (FU) {
              return null
            }
          }
        }
        Fe.GOOGLE_SIGN_IN_METHOD = "google.com", Fe.PROVIDER_ID = "google.com";
        class Oe extends je {
          constructor() {
            super("github.com")
          }
          static credential(UU) {
            return bj._fromParams({
              providerId: Oe.PROVIDER_ID,
              signInMethod: Oe.GITHUB_SIGN_IN_METHOD,
              accessToken: UU
            })
          }
          static credentialFromResult(UU) {
            return Oe.credentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return Oe.credentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromTaggedObject(UU) {
            let {
              _tokenResponse: jU
            } = UU;
            if (!jU || !("oauthAccessToken" in jU)) return null;
            if (!jU.oauthAccessToken) return null;
            try {
              return Oe.credential(jU.oauthAccessToken)
            } catch (eU) {
              return null
            }
          }
        }
        Oe.GITHUB_SIGN_IN_METHOD = "github.com", Oe.PROVIDER_ID = "github.com";
        class pe extends Vj {
          constructor(UU, jU) {
            super(UU, UU), this.pendingToken = jU
          }
          _getIdTokenResponse(UU) {
            return sj(UU, this.buildRequest())
          }
          _linkToIdToken(UU, jU) {
            const eU = this.buildRequest();
            return eU.idToken = jU, sj(UU, eU)
          }
          _getReauthenticationResolver(UU) {
            const jU = this.buildRequest();
            return jU.autoCreate = !1, sj(UU, jU)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(UU) {
            const jU = "string" === typeof UU ? JSON.parse(UU) : UU,
              {
                providerId: eU,
                signInMethod: nU,
                pendingToken: FU
              } = jU;
            return eU && nU && FU && eU === nU ? new pe(eU, FU) : null
          }
          static _create(UU, jU) {
            return new pe(UU, jU)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class Ke extends Ue {
          constructor(UU) {
            cU(UU.startsWith("saml."), "argument-error"), super(UU)
          }
          static credentialFromResult(UU) {
            return Ke.samlCredentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return Ke.samlCredentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromJSON(UU) {
            const jU = pe.fromJSON(UU);
            return cU(jU, "argument-error"), jU
          }
          static samlCredentialFromTaggedObject(UU) {
            let {
              _tokenResponse: jU
            } = UU;
            if (!jU) return null;
            const {
              pendingToken: eU,
              providerId: nU
            } = jU;
            if (!eU || !nU) return null;
            try {
              return pe._create(nU, eU)
            } catch (FU) {
              return null
            }
          }
        }
        class Te extends je {
          constructor() {
            super("twitter.com")
          }
          static credential(UU, jU) {
            return bj._fromParams({
              providerId: Te.PROVIDER_ID,
              signInMethod: Te.TWITTER_SIGN_IN_METHOD,
              oauthToken: UU,
              oauthTokenSecret: jU
            })
          }
          static credentialFromResult(UU) {
            return Te.credentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return Te.credentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromTaggedObject(UU) {
            let {
              _tokenResponse: jU
            } = UU;
            if (!jU) return null;
            const {
              oauthAccessToken: eU,
              oauthTokenSecret: nU
            } = jU;
            if (!eU || !nU) return null;
            try {
              return Te.credential(eU, nU)
            } catch (FU) {
              return null
            }
          }
        }
        async function we(UU, jU) {
          return iU(UU, "POST", "/v1/accounts:signUp", hU(UU, jU))
        }
        Te.TWITTER_SIGN_IN_METHOD = "twitter.com", Te.PROVIDER_ID = "twitter.com";
        class qe {
          constructor(UU) {
            this.user = UU.user, this.providerId = UU.providerId, this._tokenResponse = UU._tokenResponse, this.operationType = UU.operationType
          }
          static async _fromIdTokenResponse(UU, jU, eU) {
            let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const FU = await nj._fromIdTokenResponse(UU, eU, nU),
              OU = ue(eU);
            return new qe({
              user: FU,
              providerId: OU,
              _tokenResponse: eU,
              operationType: jU
            })
          }
          static async _forOperation(UU, jU, eU) {
            await UU._updateTokensIfNecessary(eU, !0);
            const nU = ue(eU);
            return new qe({
              user: UU,
              providerId: nU,
              _tokenResponse: eU,
              operationType: jU
            })
          }
        }

        function ue(UU) {
          return UU.providerId ? UU.providerId : "phoneNumber" in UU ? "phone" : null
        }
        async function Ae(UU) {
          var jU;
          const eU = Zj(UU);
          if (await eU._initializationPromise, null === (jU = eU.currentUser) || void 0 === jU ? void 0 : jU.isAnonymous) return new qe({
            user: eU.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const nU = await we(eU, {
              returnSecureToken: !0
            }),
            FU = await qe._fromIdTokenResponse(eU, "signIn", nU, !0);
          return await eU._updateCurrentUser(FU.user), FU
        }
        class le extends nU.j {
          constructor(UU, jU, eU, nU) {
            var FU;
            super(jU.code, jU.message), this.operationType = eU, this.user = nU, Object.setPrototypeOf(this, le.prototype), this.customData = {
              appName: UU.name,
              tenantId: null !== (FU = UU.tenantId) && void 0 !== FU ? FU : void 0,
              _serverResponse: jU.customData._serverResponse,
              operationType: eU
            }
          }
          static _fromErrorAndOperation(UU, jU, eU, nU) {
            return new le(UU, jU, eU, nU)
          }
        }

        function Je(UU, jU, eU, nU) {
          return ("reauthenticate" === jU ? eU._getReauthenticationResolver(UU) : eU._getIdTokenResponse(UU)).catch((eU => {
            if ("auth/multi-factor-auth-required" === eU.code) throw le._fromErrorAndOperation(UU, eU, jU, nU);
            throw eU
          }))
        }

        function We(UU) {
          return new Set(UU.map((UU => {
            let {
              providerId: jU
            } = UU;
            return jU
          })).filter((UU => !!UU)))
        }
        async function ae(UU, jU) {
          const eU = (0, nU.M)(UU);
          await fe(!0, eU, jU);
          const {
            providerUserInfo: FU
          } = await async function(UU, jU) {
            return VU(UU, "POST", "/v1/accounts:update", jU)
          }(eU.auth, {
            idToken: await eU.getIdToken(),
            deleteProvider: [jU]
          }), OU = We(FU || []);
          return eU.providerData = eU.providerData.filter((UU => OU.has(UU.providerId))), OU.has("phone") || (eU.phoneNumber = null), await eU.auth._persistUserIfCurrent(eU), eU
        }
        async function ze(UU, jU) {
          let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const nU = await xU(UU, jU._linkToIdToken(UU.auth, await UU.getIdToken()), eU);
          return qe._forOperation(UU, "link", nU)
        }
        async function fe(UU, jU, eU) {
          await dU(jU);
          const nU = !1 === UU ? "provider-already-linked" : "no-such-provider";
          cU(We(jU.providerData).has(eU) === UU, jU.auth, nU)
        }
        async function te(UU, jU) {
          let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: nU
          } = UU, FU = "reauthenticate";
          try {
            const OU = await xU(UU, Je(nU, FU, jU, UU), eU);
            cU(OU.idToken, nU, "internal-error");
            const pU = MU(OU.idToken);
            cU(pU, nU, "internal-error");
            const {
              sub: KU
            } = pU;
            return cU(UU.uid === KU, nU, "user-mismatch"), qe._forOperation(UU, FU, OU)
          } catch (OU) {
            throw "auth/user-not-found" === (null === OU || void 0 === OU ? void 0 : OU.code) && HU(nU, "user-mismatch"), OU
          }
        }
        async function He(UU, jU) {
          let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const nU = "signIn",
            FU = await Je(UU, nU, jU),
            OU = await qe._fromIdTokenResponse(UU, nU, FU);
          return eU || await UU._updateCurrentUser(OU.user), OU
        }
        async function De(UU, jU) {
          return He(Zj(UU), jU)
        }
        async function Re(UU, jU) {
          const eU = (0, nU.M)(UU);
          return await fe(!1, eU, jU.providerId), ze(eU, jU)
        }
        async function Le(UU, jU) {
          return te((0, nU.M)(UU), jU)
        }
        async function Se(UU, jU) {
          const eU = Zj(UU),
            nU = await async function(UU, jU) {
              return iU(UU, "POST", "/v1/accounts:signInWithCustomToken", hU(UU, jU))
            }(eU, {
              token: jU,
              returnSecureToken: !0
            }), FU = await qe._fromIdTokenResponse(eU, "signIn", nU);
          return await eU._updateCurrentUser(FU.user), FU
        }
        class ce {
          constructor(UU, jU) {
            this.factorId = UU, this.uid = jU.mfaEnrollmentId, this.enrollmentTime = new Date(jU.enrolledAt).toUTCString(), this.displayName = jU.displayName
          }
          static _fromServerResponse(UU, jU) {
            return "phoneInfo" in jU ? Ne._fromServerResponse(UU, jU) : "totpInfo" in jU ? Xe._fromServerResponse(UU, jU) : HU(UU, "internal-error")
          }
        }
        class Ne extends ce {
          constructor(UU) {
            super("phone", UU), this.phoneNumber = UU.phoneInfo
          }
          static _fromServerResponse(UU, jU) {
            return new Ne(jU)
          }
        }
        class Xe extends ce {
          constructor(UU) {
            super("totp", UU)
          }
          static _fromServerResponse(UU, jU) {
            return new Xe(jU)
          }
        }

        function oe(UU, jU, eU) {
          var nU;
          cU((null === (nU = eU.url) || void 0 === nU ? void 0 : nU.length) > 0, UU, "invalid-continue-uri"), cU("undefined" === typeof eU.dynamicLinkDomain || eU.dynamicLinkDomain.length > 0, UU, "invalid-dynamic-link-domain"), jU.continueUrl = eU.url, jU.dynamicLinkDomain = eU.dynamicLinkDomain, jU.canHandleCodeInApp = eU.handleCodeInApp, eU.iOS && (cU(eU.iOS.bundleId.length > 0, UU, "missing-ios-bundle-id"), jU.iOSBundleId = eU.iOS.bundleId), eU.android && (cU(eU.android.packageName.length > 0, UU, "missing-android-pkg-name"), jU.androidInstallApp = eU.android.installApp, jU.androidMinimumVersionCode = eU.android.minimumVersion, jU.androidPackageName = eU.android.packageName)
        }
        async function Ee(UU, jU, eU) {
          var nU;
          const FU = Zj(UU),
            OU = {
              requestType: "PASSWORD_RESET",
              email: jU,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (nU = FU._getRecaptchaConfig()) || void 0 === nU ? void 0 : nU.emailPasswordEnabled) {
            const UU = await oj(FU, OU, "getOobCode", !0);
            eU && oe(FU, UU, eU), await Cj(FU, UU)
          } else eU && oe(FU, OU, eU), await Cj(FU, OU).catch((async UU => {
            if ("auth/missing-recaptcha-token" !== UU.code) return Promise.reject(UU);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const UU = await oj(FU, OU, "getOobCode", !0);
              eU && oe(FU, UU, eU), await Cj(FU, UU)
            }
          }))
        }
        async function Be(UU, jU, eU) {
          await yj((0, nU.M)(UU), {
            oobCode: jU,
            newPassword: eU
          })
        }
        async function Ze(UU, jU) {
          await async function(UU, jU) {
            return VU(UU, "POST", "/v1/accounts:update", hU(UU, jU))
          }((0, nU.M)(UU), {
            oobCode: jU
          })
        }
        async function re(UU, jU) {
          const eU = (0, nU.M)(UU),
            FU = await yj(eU, {
              oobCode: jU
            }),
            OU = FU.requestType;
          switch (cU(OU, eU, "internal-error"), OU) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              cU(FU.newEmail, eU, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              cU(FU.mfaInfo, eU, "internal-error");
            default:
              cU(FU.email, eU, "internal-error")
          }
          let pU = null;
          return FU.mfaInfo && (pU = ce._fromServerResponse(Zj(eU), FU.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === FU.requestType ? FU.newEmail : FU.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === FU.requestType ? FU.email : FU.newEmail) || null,
              multiFactorInfo: pU
            },
            operation: OU
          }
        }
        async function Ye(UU, jU) {
          const {
            data: eU
          } = await re((0, nU.M)(UU), jU);
          return eU.email
        }
        async function Ie(UU, jU, eU) {
          var nU;
          const FU = Zj(UU),
            OU = {
              returnSecureToken: !0,
              email: jU,
              password: eU,
              clientType: "CLIENT_TYPE_WEB"
            };
          let pU;
          if (null === (nU = FU._getRecaptchaConfig()) || void 0 === nU ? void 0 : nU.emailPasswordEnabled) {
            const UU = await oj(FU, OU, "signUpPassword");
            pU = we(FU, UU)
          } else pU = we(FU, OU).catch((async UU => {
            if ("auth/missing-recaptcha-token" === UU.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const UU = await oj(FU, OU, "signUpPassword");
              return we(FU, UU)
            }
            return Promise.reject(UU)
          }));
          const KU = await pU.catch((UU => Promise.reject(UU))),
            TU = await qe._fromIdTokenResponse(FU, "signIn", KU);
          return await FU._updateCurrentUser(TU.user), TU
        }

        function Ge(UU, jU, eU) {
          return De((0, nU.M)(UU), dj.credential(jU, eU))
        }
        async function he(UU, jU, eU) {
          var nU;
          const FU = Zj(UU),
            OU = {
              requestType: "EMAIL_SIGNIN",
              email: jU,
              clientType: "CLIENT_TYPE_WEB"
            };

          function pU(UU, jU) {
            cU(jU.handleCodeInApp, FU, "argument-error"), jU && oe(FU, UU, jU)
          }
          if (null === (nU = FU._getRecaptchaConfig()) || void 0 === nU ? void 0 : nU.emailPasswordEnabled) {
            const UU = await oj(FU, OU, "getOobCode", !0);
            pU(UU, eU), await mj(FU, UU)
          } else pU(OU, eU), await mj(FU, OU).catch((async UU => {
            if ("auth/missing-recaptcha-token" !== UU.code) return Promise.reject(UU);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const UU = await oj(FU, OU, "getOobCode", !0);
              pU(UU, eU), await mj(FU, UU)
            }
          }))
        }

        function Ve(UU, jU) {
          const eU = vj.parseLink(jU);
          return "EMAIL_SIGNIN" === (null === eU || void 0 === eU ? void 0 : eU.operation)
        }
        async function ye(UU, jU, eU) {
          const FU = (0, nU.M)(UU),
            OU = dj.credentialWithLink(jU, eU || oU());
          return cU(OU._tenantId === (FU.tenantId || null), FU, "tenant-id-mismatch"), De(FU, OU)
        }
        async function ie(UU, jU) {
          const eU = {
              identifier: jU,
              continueUri: EU() ? oU() : "http://localhost"
            },
            {
              signinMethods: FU
            } = await async function(UU, jU) {
              return VU(UU, "POST", "/v1/accounts:createAuthUri", hU(UU, jU))
            }((0, nU.M)(UU), eU);
          return FU || []
        }
        async function ge(UU, jU) {
          const eU = (0, nU.M)(UU),
            FU = {
              requestType: "VERIFY_EMAIL",
              idToken: await UU.getIdToken()
            };
          jU && oe(eU.auth, FU, jU);
          const {
            email: OU
          } = await async function(UU, jU) {
            return Qj(UU, jU)
          }(eU.auth, FU);
          OU !== UU.email && await UU.reload()
        }
        async function Qe(UU, jU, eU) {
          const FU = (0, nU.M)(UU),
            OU = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await UU.getIdToken(),
              newEmail: jU
            };
          eU && oe(FU.auth, OU, eU);
          const {
            email: pU
          } = await async function(UU, jU) {
            return Qj(UU, jU)
          }(FU.auth, OU);
          pU !== UU.email && await UU.reload()
        }
        async function Ce(UU, jU) {
          let {
            displayName: eU,
            photoURL: FU
          } = jU;
          if (void 0 === eU && void 0 === FU) return;
          const OU = (0, nU.M)(UU),
            pU = {
              idToken: await OU.getIdToken(),
              displayName: eU,
              photoUrl: FU,
              returnSecureToken: !0
            },
            KU = await xU(OU, async function(UU, jU) {
              return VU(UU, "POST", "/v1/accounts:update", jU)
            }(OU.auth, pU));
          OU.displayName = KU.displayName || null, OU.photoURL = KU.photoUrl || null;
          const TU = OU.providerData.find((UU => {
            let {
              providerId: jU
            } = UU;
            return "password" === jU
          }));
          TU && (TU.displayName = OU.displayName, TU.photoURL = OU.photoURL), await OU._updateTokensIfNecessary(KU)
        }

        function me(UU, jU) {
          return se((0, nU.M)(UU), jU, null)
        }

        function ke(UU, jU) {
          return se((0, nU.M)(UU), null, jU)
        }
        async function se(UU, jU, eU) {
          const {
            auth: nU
          } = UU, FU = {
            idToken: await UU.getIdToken(),
            returnSecureToken: !0
          };
          jU && (FU.email = jU), eU && (FU.password = eU);
          const OU = await xU(UU, ij(nU, FU));
          await UU._updateTokensIfNecessary(OU, !0)
        }
        class be {
          constructor(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = UU, this.providerId = jU, this.profile = eU
          }
        }
        class Me extends be {
          constructor(UU, jU, eU, nU) {
            super(UU, jU, eU), this.username = nU
          }
        }
        class xe extends be {
          constructor(UU, jU) {
            super(UU, "facebook.com", jU)
          }
        }
        class ve extends Me {
          constructor(UU, jU) {
            super(UU, "github.com", jU, "string" === typeof(null === jU || void 0 === jU ? void 0 : jU.login) ? null === jU || void 0 === jU ? void 0 : jU.login : null)
          }
        }
        class Pe extends be {
          constructor(UU, jU) {
            super(UU, "google.com", jU)
          }
        }
        class de extends Me {
          constructor(UU, jU, eU) {
            super(UU, "twitter.com", jU, eU)
          }
        }

        function Un(UU) {
          const {
            user: jU,
            _tokenResponse: eU
          } = UU;
          return jU.isAnonymous && !eU ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(UU) {
            var jU, eU;
            if (!UU) return null;
            const {
              providerId: nU
            } = UU, FU = UU.rawUserInfo ? JSON.parse(UU.rawUserInfo) : {}, OU = UU.isNewUser || "identitytoolkit#SignupNewUserResponse" === UU.kind;
            if (!nU && (null === UU || void 0 === UU ? void 0 : UU.idToken)) {
              const nU = null === (eU = null === (jU = MU(UU.idToken)) || void 0 === jU ? void 0 : jU.firebase) || void 0 === eU ? void 0 : eU.sign_in_provider;
              if (nU) return new be(OU, "anonymous" !== nU && "custom" !== nU ? nU : null)
            }
            if (!nU) return null;
            switch (nU) {
              case "facebook.com":
                return new xe(OU, FU);
              case "github.com":
                return new ve(OU, FU);
              case "google.com":
                return new Pe(OU, FU);
              case "twitter.com":
                return new de(OU, FU, UU.screenName || null);
              case "custom":
              case "anonymous":
                return new be(OU, null);
              default:
                return new be(OU, nU, FU)
            }
          }(eU)
        }

        function jn(UU, jU) {
          return (0, nU.M)(UU).setPersistence(jU)
        }

        function en(UU) {
          return Zj(UU).initializeRecaptchaConfig()
        }

        function nn(UU, jU, eU, FU) {
          return (0, nU.M)(UU).onIdTokenChanged(jU, eU, FU)
        }

        function Fn(UU, jU, eU) {
          return (0, nU.M)(UU).beforeAuthStateChanged(jU, eU)
        }

        function On(UU, jU, eU, FU) {
          return (0, nU.M)(UU).onAuthStateChanged(jU, eU, FU)
        }

        function pn(UU) {
          (0, nU.M)(UU).useDeviceLanguage()
        }

        function Kn(UU, jU) {
          return (0, nU.M)(UU).updateCurrentUser(jU)
        }

        function Tn(UU) {
          return (0, nU.M)(UU).signOut()
        }
        async function wn(UU) {
          return (0, nU.M)(UU).delete()
        }
        class qn {
          constructor(UU, jU, eU) {
            this.type = UU, this.credential = jU, this.auth = eU
          }
          static _fromIdtoken(UU, jU) {
            return new qn("enroll", UU, jU)
          }
          static _fromMfaPendingCredential(UU) {
            return new qn("signin", UU)
          }
          toJSON() {
            const UU = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [UU]: this.credential
              }
            }
          }
          static fromJSON(UU) {
            var jU, eU;
            if (null === UU || void 0 === UU ? void 0 : UU.multiFactorSession) {
              if (null === (jU = UU.multiFactorSession) || void 0 === jU ? void 0 : jU.pendingCredential) return qn._fromMfaPendingCredential(UU.multiFactorSession.pendingCredential);
              if (null === (eU = UU.multiFactorSession) || void 0 === eU ? void 0 : eU.idToken) return qn._fromIdtoken(UU.multiFactorSession.idToken)
            }
            return null
          }
        }
        class un {
          constructor(UU, jU, eU) {
            this.session = UU, this.hints = jU, this.signInResolver = eU
          }
          static _fromError(UU, jU) {
            const eU = Zj(UU),
              nU = jU.customData._serverResponse,
              FU = (nU.mfaInfo || []).map((UU => ce._fromServerResponse(eU, UU)));
            cU(nU.mfaPendingCredential, eU, "internal-error");
            const OU = qn._fromMfaPendingCredential(nU.mfaPendingCredential);
            return new un(OU, FU, (async UU => {
              const FU = await UU._process(eU, OU);
              delete nU.mfaInfo, delete nU.mfaPendingCredential;
              const pU = Object.assign(Object.assign({}, nU), {
                idToken: FU.idToken,
                refreshToken: FU.refreshToken
              });
              switch (jU.operationType) {
                case "signIn":
                  const UU = await qe._fromIdTokenResponse(eU, jU.operationType, pU);
                  return await eU._updateCurrentUser(UU.user), UU;
                case "reauthenticate":
                  return cU(jU.user, eU, "internal-error"), qe._forOperation(jU.user, jU.operationType, pU);
                default:
                  HU(eU, "internal-error")
              }
            }))
          }
          async resolveSignIn(UU) {
            const jU = UU;
            return this.signInResolver(jU)
          }
        }

        function An(UU, jU) {
          var eU;
          const FU = (0, nU.M)(UU),
            OU = jU;
          return cU(jU.customData.operationType, FU, "argument-error"), cU(null === (eU = OU.customData._serverResponse) || void 0 === eU ? void 0 : eU.mfaPendingCredential, FU, "argument-error"), un._fromError(FU, OU)
        }
        class Jn {
          constructor(UU) {
            this.user = UU, this.enrolledFactors = [], UU._onReload((jU => {
              jU.mfaInfo && (this.enrolledFactors = jU.mfaInfo.map((jU => ce._fromServerResponse(UU.auth, jU))))
            }))
          }
          static _fromUser(UU) {
            return new Jn(UU)
          }
          async getSession() {
            return qn._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(UU, jU) {
            const eU = UU,
              nU = await this.getSession(),
              FU = await xU(this.user, eU._process(this.user.auth, nU, jU));
            return await this.user._updateTokensIfNecessary(FU), this.user.reload()
          }
          async unenroll(UU) {
            const jU = "string" === typeof UU ? UU : UU.uid,
              eU = await this.user.getIdToken();
            try {
              const UU = await xU(this.user, (nU = this.user.auth, FU = {
                idToken: eU,
                mfaEnrollmentId: jU
              }, VU(nU, "POST", "/v2/accounts/mfaEnrollment:withdraw", hU(nU, FU))));
              this.enrolledFactors = this.enrolledFactors.filter((UU => {
                let {
                  uid: eU
                } = UU;
                return eU !== jU
              })), await this.user._updateTokensIfNecessary(UU), await this.user.reload()
            } catch (OU) {
              throw OU
            }
            var nU, FU
          }
        }
        const Wn = new WeakMap;

        function an(UU) {
          const jU = (0, nU.M)(UU);
          return Wn.has(jU) || Wn.set(jU, Jn._fromUser(jU)), Wn.get(jU)
        }
        const zn = "__sak";
        class fn {
          constructor(UU, jU) {
            this.storageRetriever = UU, this.type = jU
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(zn, "1"), this.storage.removeItem(zn), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (UU) {
              return Promise.resolve(!1)
            }
          }
          _set(UU, jU) {
            return this.storage.setItem(UU, JSON.stringify(jU)), Promise.resolve()
          }
          _get(UU) {
            const jU = this.storage.getItem(UU);
            return Promise.resolve(jU ? JSON.parse(jU) : null)
          }
          _remove(UU) {
            return this.storage.removeItem(UU), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class tn extends fn {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (UU, jU) => this.onStorageEvent(UU, jU), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const UU = (0, nU.P)();
              return Aj(UU) || fj(UU)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (UU) {
                return !1
              }
            }(), this.fallbackToPolling = tj(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(UU) {
            for (const jU of Object.keys(this.listeners)) {
              const eU = this.storage.getItem(jU),
                nU = this.localCache[jU];
              eU !== nU && UU(jU, nU, eU)
            }
          }
          onStorageEvent(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!UU.key) return void this.forAllChangedKeys(((UU, jU, eU) => {
              this.notifyListeners(UU, eU)
            }));
            const eU = UU.key;
            if (jU ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const nU = this.storage.getItem(eU);
              if (UU.newValue !== nU) null !== UU.newValue ? this.storage.setItem(eU, UU.newValue) : this.storage.removeItem(eU);
              else if (this.localCache[eU] === UU.newValue && !jU) return
            }
            const FU = () => {
                const UU = this.storage.getItem(eU);
                (jU || this.localCache[eU] !== UU) && this.notifyListeners(eU, UU)
              },
              OU = this.storage.getItem(eU);
            (0, nU.Z)() && 10 === document.documentMode && OU !== UU.newValue && UU.newValue !== UU.oldValue ? setTimeout(FU, 10) : FU()
          }
          notifyListeners(UU, jU) {
            this.localCache[UU] = jU;
            const eU = this.listeners[UU];
            if (eU)
              for (const nU of Array.from(eU)) nU(jU ? JSON.parse(jU) : jU)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((UU, jU, eU) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: UU,
                  oldValue: jU,
                  newValue: eU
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
          _addListener(UU, jU) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[UU] || (this.listeners[UU] = new Set, this.localCache[UU] = this.storage.getItem(UU)), this.listeners[UU].add(jU)
          }
          _removeListener(UU, jU) {
            this.listeners[UU] && (this.listeners[UU].delete(jU), 0 === this.listeners[UU].size && delete this.listeners[UU]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(UU, jU) {
            await super._set(UU, jU), this.localCache[UU] = JSON.stringify(jU)
          }
          async _get(UU) {
            const jU = await super._get(UU);
            return this.localCache[UU] = JSON.stringify(jU), jU
          }
          async _remove(UU) {
            await super._remove(UU), delete this.localCache[UU]
          }
        }
        tn.type = "LOCAL";
        const Hn = tn;
        class Dn extends fn {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(UU, jU) {}
          _removeListener(UU, jU) {}
        }
        Dn.type = "SESSION";
        const Rn = Dn;
        class Ln {
          constructor(UU) {
            this.eventTarget = UU, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(UU) {
            const jU = this.receivers.find((jU => jU.isListeningto(UU)));
            if (jU) return jU;
            const eU = new Ln(UU);
            return this.receivers.push(eU), eU
          }
          isListeningto(UU) {
            return this.eventTarget === UU
          }
          async handleEvent(UU) {
            const jU = UU,
              {
                eventId: eU,
                eventType: nU,
                data: FU
              } = jU.data,
              OU = this.handlersMap[nU];
            if (!(null === OU || void 0 === OU ? void 0 : OU.size)) return;
            jU.ports[0].postMessage({
              status: "ack",
              eventId: eU,
              eventType: nU
            });
            const pU = Array.from(OU).map((async UU => UU(jU.origin, FU))),
              KU = await
            function(UU) {
              return Promise.all(UU.map((async UU => {
                try {
                  return {
                    fulfilled: !0,
                    value: await UU
                  }
                } catch (jU) {
                  return {
                    fulfilled: !1,
                    reason: jU
                  }
                }
              })))
            }(pU);
            jU.ports[0].postMessage({
              status: "done",
              eventId: eU,
              eventType: nU,
              response: KU
            })
          }
          _subscribe(UU, jU) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[UU] || (this.handlersMap[UU] = new Set), this.handlersMap[UU].add(jU)
          }
          _unsubscribe(UU, jU) {
            this.handlersMap[UU] && jU && this.handlersMap[UU].delete(jU), jU && 0 !== this.handlersMap[UU].size || delete this.handlersMap[UU], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Sn() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            eU = "";
          for (let nU = 0; nU < jU; nU++) eU += Math.floor(10 * Math.random());
          return UU + eU
        }
        Ln.receivers = [];
        class cn {
          constructor(UU) {
            this.target = UU, this.handlers = new Set
          }
          removeMessageHandler(UU) {
            UU.messageChannel && (UU.messageChannel.port1.removeEventListener("message", UU.OA), UU.messageChannel.port1.close()), this.handlers.delete(UU)
          }
          async _send(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const nU = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!nU) throw new Error("connection_unavailable");
            let FU, OU;
            return new Promise(((pU, KU) => {
              const TU = Sn("", 20);
              nU.port1.start();
              const wU = setTimeout((() => {
                KU(new Error("unsupported_event"))
              }), eU);
              OU = {
                messageChannel: nU,
                OA(UU) {
                  const jU = UU;
                  if (jU.data.eventId === TU) switch (jU.data.status) {
                    case "ack":
                      clearTimeout(wU), FU = setTimeout((() => {
                        KU(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(FU), pU(jU.data.response);
                      break;
                    default:
                      clearTimeout(wU), clearTimeout(FU), KU(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(OU), nU.port1.addEventListener("message", OU.OA), this.target.postMessage({
                eventType: UU,
                eventId: TU,
                data: jU
              }, [nU.port2])
            })).finally((() => {
              OU && this.removeMessageHandler(OU)
            }))
          }
        }

        function Nn() {
          return window
        }

        function Xn() {
          return "undefined" !== typeof Nn().WorkerGlobalScope && "function" === typeof Nn().importScripts
        }
        const En = "firebaseLocalStorageDb",
          Bn = "firebaseLocalStorage",
          Zn = "fbase_key";
        class rn {
          constructor(UU) {
            this.request = UU
          }
          toPromise() {
            return new Promise(((UU, jU) => {
              this.request.addEventListener("success", (() => {
                UU(this.request.result)
              })), this.request.addEventListener("error", (() => {
                jU(this.request.error)
              }))
            }))
          }
        }

        function Yn(UU, jU) {
          return UU.transaction([Bn], jU ? "readwrite" : "readonly").objectStore(Bn)
        }

        function In() {
          const UU = indexedDB.open(En, 1);
          return new Promise(((jU, eU) => {
            UU.addEventListener("error", (() => {
              eU(UU.error)
            })), UU.addEventListener("upgradeneeded", (() => {
              const jU = UU.result;
              try {
                jU.createObjectStore(Bn, {
                  keyPath: Zn
                })
              } catch (nU) {
                eU(nU)
              }
            })), UU.addEventListener("success", (async () => {
              const eU = UU.result;
              eU.objectStoreNames.contains(Bn) ? jU(eU) : (eU.close(), await
                function() {
                  const UU = indexedDB.deleteDatabase(En);
                  return new rn(UU).toPromise()
                }(), jU(await In()))
            }))
          }))
        }
        async function Gn(UU, jU, eU) {
          const nU = Yn(UU, !0).put({
            [Zn]: jU,
            value: eU
          });
          return new rn(nU).toPromise()
        }

        function hn(UU, jU) {
          const eU = Yn(UU, !0).delete(jU);
          return new rn(eU).toPromise()
        }
        class Vn {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await In()), this.db
          }
          async _withRetries(UU) {
            let jU = 0;
            for (;;) try {
              const jU = await this._openDb();
              return await UU(jU)
            } catch (eU) {
              if (jU++ > 3) throw eU;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Xn() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Ln._getInstance(Xn() ? self : null), this.receiver._subscribe("keyChanged", (async (UU, jU) => ({
              keyProcessed: (await this._poll()).includes(jU.key)
            }))), this.receiver._subscribe("ping", (async (UU, jU) => ["keyChanged"]))
          }
          async initializeSender() {
            var UU, jU;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (UU) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new cn(this.activeServiceWorker);
            const eU = await this.sender._send("ping", {}, 800);
            eU && (null === (UU = eU[0]) || void 0 === UU ? void 0 : UU.fulfilled) && (null === (jU = eU[0]) || void 0 === jU ? void 0 : jU.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(UU) {
            if (this.sender && this.activeServiceWorker && function() {
                var UU;
                return (null === (UU = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === UU ? void 0 : UU.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: UU
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (jU) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const UU = await In();
              return await Gn(UU, zn, "1"), await hn(UU, zn), !0
            } catch (UU) {}
            return !1
          }
          async _withPendingWrite(UU) {
            this.pendingWrites++;
            try {
              await UU()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(UU, jU) {
            return this._withPendingWrite((async () => (await this._withRetries((eU => Gn(eU, UU, jU))), this.localCache[UU] = jU, this.notifyServiceWorker(UU))))
          }
          async _get(UU) {
            const jU = await this._withRetries((jU => async function(UU, jU) {
              const eU = Yn(UU, !1).get(jU),
                nU = await new rn(eU).toPromise();
              return void 0 === nU ? null : nU.value
            }(jU, UU)));
            return this.localCache[UU] = jU, jU
          }
          async _remove(UU) {
            return this._withPendingWrite((async () => (await this._withRetries((jU => hn(jU, UU))), delete this.localCache[UU], this.notifyServiceWorker(UU))))
          }
          async _poll() {
            const UU = await this._withRetries((UU => {
              const jU = Yn(UU, !1).getAll();
              return new rn(jU).toPromise()
            }));
            if (!UU) return [];
            if (0 !== this.pendingWrites) return [];
            const jU = [],
              eU = new Set;
            for (const {
                fbase_key: nU,
                value: FU
              }
              of UU) eU.add(nU), JSON.stringify(this.localCache[nU]) !== JSON.stringify(FU) && (this.notifyListeners(nU, FU), jU.push(nU));
            for (const nU of Object.keys(this.localCache)) this.localCache[nU] && !eU.has(nU) && (this.notifyListeners(nU, null), jU.push(nU));
            return jU
          }
          notifyListeners(UU, jU) {
            this.localCache[UU] = jU;
            const eU = this.listeners[UU];
            if (eU)
              for (const nU of Array.from(eU)) nU(jU)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(UU, jU) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[UU] || (this.listeners[UU] = new Set, this._get(UU)), this.listeners[UU].add(jU)
          }
          _removeListener(UU, jU) {
            this.listeners[UU] && (this.listeners[UU].delete(jU), 0 === this.listeners[UU].size && delete this.listeners[UU]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Vn.type = "LOCAL";
        const yn = Vn;
        const gn = 1e12;
        class Qn {
          constructor(UU) {
            this.auth = UU, this.counter = gn, this._widgets = new Map
          }
          render(UU, jU) {
            const eU = this.counter;
            return this._widgets.set(eU, new Cn(UU, this.auth.name, jU || {})), this.counter++, eU
          }
          reset(UU) {
            var jU;
            const eU = UU || gn;
            null === (jU = this._widgets.get(eU)) || void 0 === jU || jU.delete(), this._widgets.delete(eU)
          }
          getResponse(UU) {
            var jU;
            const eU = UU || gn;
            return (null === (jU = this._widgets.get(eU)) || void 0 === jU ? void 0 : jU.getResponse()) || ""
          }
          async execute(UU) {
            var jU;
            const eU = UU || gn;
            return null === (jU = this._widgets.get(eU)) || void 0 === jU || jU.execute(), ""
          }
        }
        class Cn {
          constructor(UU, jU, eU) {
            this.params = eU, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const nU = "string" === typeof UU ? document.getElementById(UU) : UU;
            cU(nU, "argument-error", {
              appName: jU
            }), this.container = nU, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(UU) {
                const jU = [],
                  eU = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let nU = 0; nU < UU; nU++) jU.push(eU.charAt(Math.floor(Math.random() * eU.length)));
                return jU.join("")
              }(50);
              const {
                callback: UU,
                "expired-callback": jU
              } = this.params;
              if (UU) try {
                UU(this.responseToken)
              } catch (eU) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, jU) try {
                  jU()
                } catch (eU) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const mn = Nj("rcb"),
          kn = new ZU(3e4, 6e4);
        class sn {
          constructor() {
            var UU;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (UU = Nn().grecaptcha) || void 0 === UU ? void 0 : UU.render)
          }
          load(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return cU(function(UU) {
              return UU.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(UU)
            }(jU), UU, "argument-error"), this.shouldResolveImmediately(jU) && Rj(Nn().grecaptcha) ? Promise.resolve(Nn().grecaptcha) : new Promise(((eU, FU) => {
              const OU = Nn().setTimeout((() => {
                FU(DU(UU, "network-request-failed"))
              }), kn.get());
              Nn()[mn] = () => {
                Nn().clearTimeout(OU), delete Nn()[mn];
                const nU = Nn().grecaptcha;
                if (!nU || !Rj(nU)) return void FU(DU(UU, "internal-error"));
                const pU = nU.render;
                nU.render = (UU, jU) => {
                  const eU = pU(UU, jU);
                  return this.counter++, eU
                }, this.hostLanguage = jU, eU(nU)
              };
              cj(`https://www.google.com/recaptcha/api.js??${(0,nU.jb)({onload:mn,render:"explicit",hl:jU})}`).catch((() => {
                clearTimeout(OU), FU(DU(UU, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(UU) {
            var jU;
            return !!(null === (jU = Nn().grecaptcha) || void 0 === jU ? void 0 : jU.render) && (UU === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class bn {
          async load(UU) {
            return new Qn(UU)
          }
          clearedOneInstance() {}
        }
        const Mn = "recaptcha",
          xn = {
            theme: "light",
            type: "image"
          };
        class vn {
          constructor(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, xn),
              eU = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = jU, this.type = Mn, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Zj(eU), this.isInvisible = "invisible" === this.parameters.size, cU("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const nU = "string" === typeof UU ? document.getElementById(UU) : UU;
            cU(nU, this.auth, "argument-error"), this.container = nU, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new bn : new sn, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const UU = await this.render(),
              jU = this.getAssertedRecaptcha(),
              eU = jU.getResponse(UU);
            return eU || new Promise((eU => {
              const nU = UU => {
                UU && (this.tokenChangeListeners.delete(nU), eU(UU))
              };
              this.tokenChangeListeners.add(nU), this.isInvisible && jU.execute(UU)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (UU) {
              return Promise.reject(UU)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((UU => {
              throw this.renderPromise = null, UU
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((UU => {
              this.container.removeChild(UU)
            }))
          }
          validateStartingState() {
            cU(!this.parameters.sitekey, this.auth, "argument-error"), cU(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), cU("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(UU) {
            return jU => {
              if (this.tokenChangeListeners.forEach((UU => UU(jU))), "function" === typeof UU) UU(jU);
              else if ("string" === typeof UU) {
                const eU = Nn()[UU];
                "function" === typeof eU && eU(jU)
              }
            }
          }
          assertNotDestroyed() {
            cU(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let UU = this.container;
              if (!this.isInvisible) {
                const jU = document.createElement("div");
                UU.appendChild(jU), UU = jU
              }
              this.widgetId = this.getAssertedRecaptcha().render(UU, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            cU(EU() && !Xn(), this.auth, "internal-error"), await
            function() {
              let UU = null;
              return new Promise((jU => {
                "complete" !== document.readyState ? (UU = () => jU(), window.addEventListener("load", UU)) : jU()
              })).catch((jU => {
                throw UU && window.removeEventListener("load", UU), jU
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const UU = await async function(UU) {
              return (await VU(UU, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            cU(UU, this.auth, "internal-error"), this.parameters.sitekey = UU
          }
          getAssertedRecaptcha() {
            return cU(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Pn {
          constructor(UU, jU) {
            this.verificationId = UU, this.onConfirmation = jU
          }
          confirm(UU) {
            const jU = xj._fromVerification(this.verificationId, UU);
            return this.onConfirmation(jU)
          }
        }
        async function dn(UU, jU, eU) {
          const FU = Zj(UU),
            OU = await eF(FU, jU, (0, nU.M)(eU));
          return new Pn(OU, (UU => De(FU, UU)))
        }
        async function UF(UU, jU, eU) {
          const FU = (0, nU.M)(UU);
          await fe(!1, FU, "phone");
          const OU = await eF(FU.auth, jU, (0, nU.M)(eU));
          return new Pn(OU, (UU => Re(FU, UU)))
        }
        async function jF(UU, jU, eU) {
          const FU = (0, nU.M)(UU),
            OU = await eF(FU.auth, jU, (0, nU.M)(eU));
          return new Pn(OU, (UU => Le(FU, UU)))
        }
        async function eF(UU, jU, eU) {
          var nU;
          const FU = await eU.verify();
          try {
            let OU;
            if (cU("string" === typeof FU, UU, "argument-error"), cU(eU.type === Mn, UU, "argument-error"), OU = "string" === typeof jU ? {
                phoneNumber: jU
              } : jU, "session" in OU) {
              const jU = OU.session;
              if ("phoneNumber" in OU) {
                cU("enroll" === jU.type, UU, "internal-error");
                const eU = await
                function(UU, jU) {
                  return VU(UU, "POST", "/v2/accounts/mfaEnrollment:start", hU(UU, jU))
                }(UU, {
                  idToken: jU.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: OU.phoneNumber,
                    recaptchaToken: FU
                  }
                });
                return eU.phoneSessionInfo.sessionInfo
              } {
                cU("signin" === jU.type, UU, "internal-error");
                const eU = (null === (nU = OU.multiFactorHint) || void 0 === nU ? void 0 : nU.uid) || OU.multiFactorUid;
                cU(eU, UU, "missing-multi-factor-info");
                const pU = await
                function(UU, jU) {
                  return VU(UU, "POST", "/v2/accounts/mfaSignIn:start", hU(UU, jU))
                }(UU, {
                  mfaPendingCredential: jU.credential,
                  mfaEnrollmentId: eU,
                  phoneSignInInfo: {
                    recaptchaToken: FU
                  }
                });
                return pU.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: jU
              } = await async function(UU, jU) {
                return VU(UU, "POST", "/v1/accounts:sendVerificationCode", hU(UU, jU))
              }(UU, {
                phoneNumber: OU.phoneNumber,
                recaptchaToken: FU
              });
              return jU
            }
          } finally {
            eU._reset()
          }
        }
        async function nF(UU, jU) {
          await ze((0, nU.M)(UU), jU)
        }
        class FF {
          constructor(UU) {
            this.providerId = FF.PROVIDER_ID, this.auth = Zj(UU)
          }
          verifyPhoneNumber(UU, jU) {
            return eF(this.auth, UU, (0, nU.M)(jU))
          }
          static credential(UU, jU) {
            return xj._fromVerification(UU, jU)
          }
          static credentialFromResult(UU) {
            const jU = UU;
            return FF.credentialFromTaggedObject(jU)
          }
          static credentialFromError(UU) {
            return FF.credentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromTaggedObject(UU) {
            let {
              _tokenResponse: jU
            } = UU;
            if (!jU) return null;
            const {
              phoneNumber: eU,
              temporaryProof: nU
            } = jU;
            return eU && nU ? xj._fromTokenResponse(eU, nU) : null
          }
        }

        function OF(UU, jU) {
          return jU ? Oj(jU) : (cU(UU._popupRedirectResolver, UU, "argument-error"), UU._popupRedirectResolver)
        }
        FF.PROVIDER_ID = "phone", FF.PHONE_SIGN_IN_METHOD = "phone";
        class pF extends Vj {
          constructor(UU) {
            super("custom", "custom"), this.params = UU
          }
          _getIdTokenResponse(UU) {
            return sj(UU, this._buildIdpRequest())
          }
          _linkToIdToken(UU, jU) {
            return sj(UU, this._buildIdpRequest(jU))
          }
          _getReauthenticationResolver(UU) {
            return sj(UU, this._buildIdpRequest())
          }
          _buildIdpRequest(UU) {
            const jU = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return UU && (jU.idToken = UU), jU
          }
        }

        function KF(UU) {
          return He(UU.auth, new pF(UU), UU.bypassAuthState)
        }

        function TF(UU) {
          const {
            auth: jU,
            user: eU
          } = UU;
          return cU(eU, jU, "internal-error"), te(eU, new pF(UU), UU.bypassAuthState)
        }
        async function wF(UU) {
          const {
            auth: jU,
            user: eU
          } = UU;
          return cU(eU, jU, "internal-error"), ze(eU, new pF(UU), UU.bypassAuthState)
        }
        class qF {
          constructor(UU, jU, eU, nU) {
            let FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = UU, this.resolver = eU, this.user = nU, this.bypassAuthState = FU, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(jU) ? jU : [jU]
          }
          execute() {
            return new Promise((async (UU, jU) => {
              this.pendingPromise = {
                resolve: UU,
                reject: jU
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (eU) {
                this.reject(eU)
              }
            }))
          }
          async onAuthEvent(UU) {
            const {
              urlResponse: jU,
              sessionId: eU,
              postBody: nU,
              tenantId: FU,
              error: OU,
              type: pU
            } = UU;
            if (OU) return void this.reject(OU);
            const KU = {
              auth: this.auth,
              requestUri: jU,
              sessionId: eU,
              tenantId: FU || void 0,
              postBody: nU || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(pU)(KU))
            } catch (TU) {
              this.reject(TU)
            }
          }
          onError(UU) {
            this.reject(UU)
          }
          getIdpTask(UU) {
            switch (UU) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return KF;
              case "linkViaPopup":
              case "linkViaRedirect":
                return wF;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return TF;
              default:
                HU(this.auth, "internal-error")
            }
          }
          resolve(UU) {
            XU(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(UU), this.unregisterAndCleanUp()
          }
          reject(UU) {
            XU(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(UU), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const uF = new ZU(2e3, 1e4);
        async function AF(UU, jU, eU) {
          const nU = Zj(UU);
          LU(UU, jU, Ue);
          const FU = OF(nU, eU);
          return new WF(nU, "signInViaPopup", jU, FU).executeNotNull()
        }
        async function lF(UU, jU, eU) {
          const FU = (0, nU.M)(UU);
          LU(FU.auth, jU, Ue);
          const OU = OF(FU.auth, eU);
          return new WF(FU.auth, "reauthViaPopup", jU, OU, FU).executeNotNull()
        }
        async function JF(UU, jU, eU) {
          const FU = (0, nU.M)(UU);
          LU(FU.auth, jU, Ue);
          const OU = OF(FU.auth, eU);
          return new WF(FU.auth, "linkViaPopup", jU, OU, FU).executeNotNull()
        }
        class WF extends qF {
          constructor(UU, jU, eU, nU, FU) {
            super(UU, jU, nU, FU), this.provider = eU, this.authWindow = null, this.pollId = null, WF.currentPopupAction && WF.currentPopupAction.cancel(), WF.currentPopupAction = this
          }
          async executeNotNull() {
            const UU = await this.execute();
            return cU(UU, this.auth, "internal-error"), UU
          }
          async onExecution() {
            XU(1 === this.filter.length, "Popup operations only handle one event");
            const UU = Sn();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], UU), this.authWindow.associatedEvent = UU, this.resolver._originValidation(this.auth).catch((UU => {
              this.reject(UU)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (UU => {
              UU || this.reject(DU(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var UU;
            return (null === (UU = this.authWindow) || void 0 === UU ? void 0 : UU.associatedEvent) || null
          }
          cancel() {
            this.reject(DU(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, WF.currentPopupAction = null
          }
          pollUserCancellation() {
            const UU = () => {
              var jU, eU;
              (null === (eU = null === (jU = this.authWindow) || void 0 === jU ? void 0 : jU.window) || void 0 === eU ? void 0 : eU.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(DU(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(UU, uF.get())
            };
            UU()
          }
        }
        WF.currentPopupAction = null;
        const aF = "pendingRedirect",
          zF = new Map;
        class fF extends qF {
          constructor(UU, jU) {
            super(UU, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], jU, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let UU = zF.get(this.auth._key());
            if (!UU) {
              try {
                const jU = await async function(UU, jU) {
                  const eU = RF(jU),
                    nU = DF(UU);
                  if (!await nU._isAvailable()) return !1;
                  const FU = "true" === await nU._get(eU);
                  return await nU._remove(eU), FU
                }(this.resolver, this.auth) ? await super.execute() : null;
                UU = () => Promise.resolve(jU)
              } catch (jU) {
                UU = () => Promise.reject(jU)
              }
              zF.set(this.auth._key(), UU)
            }
            return this.bypassAuthState || zF.set(this.auth._key(), (() => Promise.resolve(null))), UU()
          }
          async onAuthEvent(UU) {
            if ("signInViaRedirect" === UU.type) return super.onAuthEvent(UU);
            if ("unknown" !== UU.type) {
              if (UU.eventId) {
                const jU = await this.auth._redirectUserForId(UU.eventId);
                if (jU) return this.user = jU, super.onAuthEvent(UU);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function tF(UU, jU) {
          return DF(UU)._set(RF(jU), "true")
        }

        function HF(UU, jU) {
          zF.set(UU._key(), jU)
        }

        function DF(UU) {
          return Oj(UU._redirectPersistence)
        }

        function RF(UU) {
          return Tj(aF, UU.config.apiKey, UU.name)
        }

        function LF(UU, jU, eU) {
          return async function(UU, jU, eU) {
            const nU = Zj(UU);
            LU(UU, jU, Ue), await nU._initializationPromise;
            const FU = OF(nU, eU);
            return await tF(FU, nU), FU._openRedirect(nU, jU, "signInViaRedirect")
          }(UU, jU, eU)
        }

        function SF(UU, jU, eU) {
          return async function(UU, jU, eU) {
            const FU = (0, nU.M)(UU);
            LU(FU.auth, jU, Ue), await FU.auth._initializationPromise;
            const OU = OF(FU.auth, eU);
            await tF(OU, FU.auth);
            const pU = await oF(FU);
            return OU._openRedirect(FU.auth, jU, "reauthViaRedirect", pU)
          }(UU, jU, eU)
        }

        function cF(UU, jU, eU) {
          return async function(UU, jU, eU) {
            const FU = (0, nU.M)(UU);
            LU(FU.auth, jU, Ue), await FU.auth._initializationPromise;
            const OU = OF(FU.auth, eU);
            await fe(!1, FU, jU.providerId), await tF(OU, FU.auth);
            const pU = await oF(FU);
            return OU._openRedirect(FU.auth, jU, "linkViaRedirect", pU)
          }(UU, jU, eU)
        }
        async function NF(UU, jU) {
          return await Zj(UU)._initializationPromise, XF(UU, jU, !1)
        }
        async function XF(UU, jU) {
          let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const nU = Zj(UU),
            FU = OF(nU, jU),
            OU = new fF(nU, FU, eU),
            pU = await OU.execute();
          return pU && !eU && (delete pU.user._redirectEventId, await nU._persistUserIfCurrent(pU.user), await nU._setRedirectUser(null, jU)), pU
        }
        async function oF(UU) {
          const jU = Sn(`${UU.uid}:::`);
          return UU._redirectEventId = jU, await UU.auth._setRedirectUser(UU), await UU.auth._persistUserIfCurrent(UU), jU
        }
        class EF {
          constructor(UU) {
            this.auth = UU, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(UU) {
            this.consumers.add(UU), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, UU) && (this.sendToConsumer(this.queuedRedirectEvent, UU), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(UU) {
            this.consumers.delete(UU)
          }
          onEvent(UU) {
            if (this.hasEventBeenHandled(UU)) return !1;
            let jU = !1;
            return this.consumers.forEach((eU => {
              this.isEventForConsumer(UU, eU) && (jU = !0, this.sendToConsumer(UU, eU), this.saveEventToCache(UU))
            })), this.hasHandledPotentialRedirect || ! function(UU) {
              switch (UU.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return ZF(UU);
                default:
                  return !1
              }
            }(UU) || (this.hasHandledPotentialRedirect = !0, jU || (this.queuedRedirectEvent = UU, jU = !0)), jU
          }
          sendToConsumer(UU, jU) {
            var eU;
            if (UU.error && !ZF(UU)) {
              const nU = (null === (eU = UU.error.code) || void 0 === eU ? void 0 : eU.split("auth/")[1]) || "internal-error";
              jU.onError(DU(this.auth, nU))
            } else jU.onAuthEvent(UU)
          }
          isEventForConsumer(UU, jU) {
            const eU = null === jU.eventId || !!UU.eventId && UU.eventId === jU.eventId;
            return jU.filter.includes(UU.type) && eU
          }
          hasEventBeenHandled(UU) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(BF(UU))
          }
          saveEventToCache(UU) {
            this.cachedEventUids.add(BF(UU)), this.lastProcessedEventTime = Date.now()
          }
        }

        function BF(UU) {
          return [UU.type, UU.eventId, UU.sessionId, UU.tenantId].filter((UU => UU)).join("-")
        }

        function ZF(UU) {
          let {
            type: jU,
            error: eU
          } = UU;
          return "unknown" === jU && "auth/no-auth-event" === (null === eU || void 0 === eU ? void 0 : eU.code)
        }
        const rF = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          YF = /^https?/;
        async function IF(UU) {
          if (UU.config.emulator) return;
          const {
            authorizedDomains: jU
          } = await async function(UU) {
            return VU(UU, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(UU);
          for (const nU of jU) try {
            if (GF(nU)) return
          } catch (eU) {}
          HU(UU, "unauthorized-domain")
        }

        function GF(UU) {
          const jU = oU(),
            {
              protocol: eU,
              hostname: nU
            } = new URL(jU);
          if (UU.startsWith("chrome-extension://")) {
            const FU = new URL(UU);
            return "" === FU.hostname && "" === nU ? "chrome-extension:" === eU && UU.replace("chrome-extension://", "") === jU.replace("chrome-extension://", "") : "chrome-extension:" === eU && FU.hostname === nU
          }
          if (!YF.test(eU)) return !1;
          if (rF.test(UU)) return nU === UU;
          const FU = UU.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + FU + "|" + FU + ")$", "i").test(nU)
        }
        const hF = new ZU(3e4, 6e4);

        function VF() {
          const UU = Nn().___jsl;
          if (null === UU || void 0 === UU ? void 0 : UU.H)
            for (const jU of Object.keys(UU.H))
              if (UU.H[jU].r = UU.H[jU].r || [], UU.H[jU].L = UU.H[jU].L || [], UU.H[jU].r = [...UU.H[jU].L], UU.CP)
                for (let eU = 0; eU < UU.CP.length; eU++) UU.CP[eU] = null
        }
        let yF = null;

        function iF(UU) {
          return yF = yF || function(UU) {
            return new Promise(((jU, eU) => {
              var nU, FU, OU;

              function pU() {
                VF(), gapi.load("gapi.iframes", {
                  callback: () => {
                    jU(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    VF(), eU(DU(UU, "network-request-failed"))
                  },
                  timeout: hF.get()
                })
              }
              if (null === (FU = null === (nU = Nn().gapi) || void 0 === nU ? void 0 : nU.iframes) || void 0 === FU ? void 0 : FU.Iframe) jU(gapi.iframes.getContext());
              else {
                if (!(null === (OU = Nn().gapi) || void 0 === OU ? void 0 : OU.load)) {
                  const jU = Nj("iframefcb");
                  return Nn()[jU] = () => {
                    gapi.load ? pU() : eU(DU(UU, "network-request-failed"))
                  }, cj(`https://apis.google.com/js/api.js?onload=${jU}`).catch((UU => eU(UU)))
                }
                pU()
              }
            })).catch((UU => {
              throw yF = null, UU
            }))
          }(UU), yF
        }
        const gF = new ZU(5e3, 15e3),
          QF = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          CF = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function mF(UU) {
          const jU = UU.config;
          cU(jU.authDomain, UU, "auth-domain-config-required");
          const eU = jU.emulator ? rU(jU, "emulator/auth/iframe") : `https://${UU.config.authDomain}/__/auth/iframe`,
            OU = {
              apiKey: jU.apiKey,
              appName: UU.name,
              v: FU.e
            },
            pU = CF.get(UU.config.apiHost);
          pU && (OU.eid = pU);
          const KU = UU._getFrameworks();
          return KU.length && (OU.fw = KU.join(",")), `${eU}?${(0,nU.jb)(OU).slice(1)}`
        }
        const kF = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class sF {
          constructor(UU) {
            this.window = UU, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (UU) {}
          }
        }

        function bF(UU, jU, eU) {
          let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const pU = Math.max((window.screen.availHeight - OU) / 2, 0).toString(),
            KU = Math.max((window.screen.availWidth - FU) / 2, 0).toString();
          let TU = "";
          const wU = Object.assign(Object.assign({}, kF), {
              width: FU.toString(),
              height: OU.toString(),
              top: pU,
              left: KU
            }),
            qU = (0, nU.P)().toLowerCase();
          eU && (TU = lj(qU) ? "_blank" : eU), uj(qU) && (jU = jU || "http://localhost", wU.scrollbars = "yes");
          const uU = Object.entries(wU).reduce(((UU, jU) => {
            let [eU, nU] = jU;
            return `${UU}${eU}=${nU},`
          }), "");
          if (function() {
              var UU;
              return fj(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.P)()) && !!(null === (UU = window.navigator) || void 0 === UU ? void 0 : UU.standalone)
            }(qU) && "_self" !== TU) return function(UU, jU) {
            const eU = document.createElement("a");
            eU.href = UU, eU.target = jU;
            const nU = document.createEvent("MouseEvent");
            nU.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), eU.dispatchEvent(nU)
          }(jU || "", TU), new sF(null);
          const AU = window.open(jU || "", TU, uU);
          cU(AU, UU, "popup-blocked");
          try {
            AU.focus()
          } catch (lU) {}
          return new sF(AU)
        }
        const MF = "__/auth/handler",
          xF = "emulator/auth/handler",
          vF = encodeURIComponent("fac");
        async function PF(UU, jU, eU, OU, pU, KU) {
            cU(UU.config.authDomain, UU, "auth-domain-config-required"), cU(UU.config.apiKey, UU, "invalid-api-key");
            const TU = {
              apiKey: UU.config.apiKey,
              appName: UU.name,
              authType: eU,
              redirectUrl: OU,
              v: FU.e,
              eventId: pU
            };
            if (jU instanceof Ue) {
              jU.setDefaultLanguage(UU.languageCode), TU.providerId = jU.providerId || "", (0, nU.W)(jU.getCustomParameters()) || (TU.customParameters = JSON.stringify(jU.getCustomParameters()));
              for (const [UU, jU] of Object.entries(KU || {})) TU[UU] = jU
            }
            if (jU instanceof je) {
              const UU = jU.getScopes().filter((UU => "" !== UU));
              UU.length > 0 && (TU.scopes = UU.join(","))
            }
            UU.tenantId && (TU.tid = UU.tenantId);
            const wU = TU;
            for (const nU of Object.keys(wU)) void 0 === wU[nU] && delete wU[nU];
            const qU = await UU._getAppCheckToken(),
              uU = qU ? `#${vF}=${encodeURIComponent(qU)}` : "";
            return `${function(UU){let{config:jU}=UU;if(!jU.emulator)return`
            https: //${jU.authDomain}/${MF}`;return rU(jU,xF)}(UU)}?${(0,nU.jb)(wU).slice(1)}${uU}`}const dF="webStorageSupport";const UO=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Rn,this._completeRedirectFn=XF,this._overrideRedirectResult=HF}async _openPopup(UU,jU,eU,nU){var FU;XU(null===(FU=this.eventManagers[UU._key()])||void 0===FU?void 0:FU.manager,"_initialize() not called before _openPopup()");return bF(UU,await PF(UU,jU,eU,oU(),nU),Sn())}async _openRedirect(UU,jU,eU,nU){await this._originValidation(UU);return function(UU){Nn().location.href=UU}(await PF(UU,jU,eU,oU(),nU)),new Promise((()=>{}))}_initialize(UU){const jU=UU._key();if(this.eventManagers[jU]){const{manager:UU,promise:eU}=this.eventManagers[jU];return UU?Promise.resolve(UU):(XU(eU,"If manager is not set, promise should be"),eU)}const eU=this.initAndGetManager(UU);return this.eventManagers[jU]={promise:eU},eU.catch((()=>{delete this.eventManagers[jU]})),eU}async initAndGetManager(UU){const jU=await async function(UU){const jU=await iF(UU),eU=Nn().gapi;return cU(eU,UU,"internal-error"),jU.open({where:document.body,url:mF(UU),messageHandlersFilter:eU.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:QF,dontclear:!0},(jU=>new Promise((async(eU,nU)=>{await jU.restyle({setHideOnLeave:!1});const FU=DU(UU,"network-request-failed"),OU=Nn().setTimeout((()=>{nU(FU)}),gF.get());function pU(){Nn().clearTimeout(OU),eU(jU)}jU.ping(pU).then(pU,(()=>{nU(FU)}))}))))}(UU),eU=new EF(UU);return jU.register("authEvent",(jU=>{cU(null===jU||void 0===jU?void 0:jU.authEvent,UU,"invalid-auth-event");return{status:eU.onEvent(jU.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[UU._key()]={manager:eU},this.iframes[UU._key()]=jU,eU}_isIframeWebStorageSupported(UU,jU){this.iframes[UU._key()].send(dF,{type:dF},(eU=>{var nU;const FU=null===(nU=null===eU||void 0===eU?void 0:eU[0])||void 0===nU?void 0:nU[dF];void 0!==FU&&jU(!!FU),HU(UU,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(UU){const jU=UU._key();return this.originValidationPromises[jU]||(this.originValidationPromises[jU]=IF(UU)),this.originValidationPromises[jU]}get _shouldInitProactively(){return tj()||Aj()||fj()}};class jO{constructor(UU){this.factorId=UU}_process(UU,jU,eU){switch(jU.type){case"enroll":return this._finalizeEnroll(UU,jU.credential,eU);case"signin":return this._finalizeSignIn(UU,jU.credential);default:return NU("unexpected MultiFactorSessionType")}}}class eO extends jO{constructor(UU){super("phone"),this.credential=UU}static _fromCredential(UU){return new eO(UU)}_finalizeEnroll(UU,jU,eU){return function(UU,jU){return VU(UU,"POST","/v2/accounts/mfaEnrollment:finalize",hU(UU,jU))}(UU,{idToken:jU,displayName:eU,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(UU,jU){return function(UU,jU){return VU(UU,"POST","/v2/accounts/mfaSignIn:finalize",hU(UU,jU))}(UU,{mfaPendingCredential:jU,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class nO{constructor(){}static assertion(UU){return eO._fromCredential(UU)}}nO.FACTOR_ID="phone";class FO{static assertionForEnrollment(UU,jU){return OO._fromSecret(UU,jU)}static assertionForSignIn(UU,jU){return OO._fromEnrollmentId(UU,jU)}static async generateSecret(UU){const jU=UU;cU("undefined"!==typeof jU.auth,"internal-error");const eU=await(nU=jU.auth,FU={idToken:jU.credential,totpEnrollmentInfo:{}},VU(nU,"POST","/v2/accounts/mfaEnrollment:start",hU(nU,FU)));var nU,FU;return pO._fromStartTotpMfaEnrollmentResponse(eU,jU.auth)}}FO.FACTOR_ID="totp";class OO extends jO{constructor(UU,jU,eU){super("totp"),this.otp=UU,this.enrollmentId=jU,this.secret=eU}static _fromSecret(UU,jU){return new OO(jU,void 0,UU)}static _fromEnrollmentId(UU,jU){return new OO(jU,UU)}async _finalizeEnroll(UU,jU,eU){return cU("undefined"!==typeof this.secret,UU,"argument-error"),function(UU,jU){return VU(UU,"POST","/v2/accounts/mfaEnrollment:finalize",hU(UU,jU))}(UU,{idToken:jU,displayName:eU,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(UU,jU){cU(void 0!==this.enrollmentId&&void 0!==this.otp,UU,"argument-error");const eU={verificationCode:this.otp};return function(UU,jU){return VU(UU,"POST","/v2/accounts/mfaSignIn:finalize",hU(UU,jU))}(UU,{mfaPendingCredential:jU,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:eU})}}class pO{constructor(UU,jU,eU,nU,FU,OU,pU){this.sessionInfo=OU,this.auth=pU,this.secretKey=UU,this.hashingAlgorithm=jU,this.codeLength=eU,this.codeIntervalSeconds=nU,this.enrollmentCompletionDeadline=FU}static _fromStartTotpMfaEnrollmentResponse(UU,jU){return new pO(UU.totpSessionInfo.sharedSecretKey,UU.totpSessionInfo.hashingAlgorithm,UU.totpSessionInfo.verificationCodeLength,UU.totpSessionInfo.periodSec,new Date(UU.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),UU.totpSessionInfo.sessionInfo,jU)}_makeTotpVerificationInfo(UU){return{sessionInfo:this.sessionInfo,verificationCode:UU}}generateQrCodeUrl(UU,jU){var eU;let nU=!1;return(KO(UU)||KO(jU))&&(nU=!0),nU&&(KO(UU)&&(UU=(null===(eU=this.auth.currentUser)||void 0===eU?void 0:eU.email)||"unknownuser"),KO(jU)&&(jU=this.auth.name)),`otpauth://totp/${jU}:${UU}?secret=${this.secretKey}&issuer=${jU}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function KO(UU){return"undefined"===typeof UU||0===(null===UU||void 0===UU?void 0:UU.length)}var TO="@firebase/auth",wO="0.23.2";class qO{constructor(UU){this.auth=UU,this.internalListeners=new Map}getUid(){var UU;return this.assertAuthConfigured(),(null===(UU=this.auth.currentUser)||void 0===UU?void 0:UU.uid)||null}async getToken(UU){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(UU)}}addAuthTokenListener(UU){if(this.assertAuthConfigured(),this.internalListeners.has(UU))return;const jU=this.auth.onIdTokenChanged((jU=>{UU((null===jU||void 0===jU?void 0:jU.stsTokenManager.accessToken)||null)}));this.internalListeners.set(UU,jU),this.updateProactiveRefresh()}removeAuthTokenListener(UU){this.assertAuthConfigured();const jU=this.internalListeners.get(UU);jU&&(this.internalListeners.delete(UU),jU(),this.updateProactiveRefresh())}assertAuthConfigured(){cU(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const uO=(0,nU.I)("authIdTokenMaxAge")||300;let AO=null;const lO=UU=>async jU=>{const eU=jU&&await jU.getIdTokenResult(),nU=eU&&((new Date).getTime()-Date.parse(eU.issuedAtTime))/1e3;if(nU&&nU>uO)return;const FU=null===eU||void 0===eU?void 0:eU.token;AO!==FU&&(AO=FU,await fetch(UU,{method:FU?"POST":"DELETE",headers:FU?{Authorization:`Bearer ${FU}`}:{}}))};function JO(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,FU.J)();const jU=(0,FU.u)(UU,"auth");if(jU.isInitialized())return jU.getImmediate();const eU=Yj(UU,{popupRedirectResolver:UO,persistence:[yn,Hn,Rn]}),OU=(0,nU.I)("authTokenSyncURL");if(OU){const UU=lO(OU);Fn(eU,UU,(()=>UU(eU.currentUser))),nn(eU,(jU=>UU(jU)))}const pU=(0,nU.E)("auth");return pU&&Ij(eU,`http://${pU}`),eU}var WO;WO="Browser",(0,FU.x)(new KU.f("auth",((UU,jU)=>{let{options:eU}=jU;const nU=UU.getProvider("app").getImmediate(),FU=UU.getProvider("heartbeat"),OU=UU.getProvider("app-check-internal"),{apiKey:pU,authDomain:KU}=nU.options;cU(pU&&!pU.includes(":"),"invalid-api-key",{appName:nU.name});const TU={apiKey:pU,authDomain:KU,clientPlatform:WO,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Hj(WO)},wU=new Bj(nU,FU,OU,TU);return function(UU,jU){const eU=(null===jU||void 0===jU?void 0:jU.persistence)||[],nU=(Array.isArray(eU)?eU:[eU]).map(Oj);(null===jU||void 0===jU?void 0:jU.errorMap)&&UU._updateErrorMap(jU.errorMap),UU._initializeWithPersistence(nU,null===jU||void 0===jU?void 0:jU.popupRedirectResolver)}(wU,eU),wU}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((UU,jU,eU)=>{UU.getProvider("auth-internal").initialize()}))),(0,FU.x)(new KU.f("auth-internal",(UU=>(UU=>new qO(UU))(Zj(UU.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,FU.R)(TO,wO,function(UU){switch(UU){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(WO)),(0,FU.R)(TO,wO,"esm2017")}};Object.freeze(modules);for(const UU in modules)Object.freeze(modules[UU]);