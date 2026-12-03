/*! For license information please see gn1nl.333.b7dec320.chunk.js.LICENSE.txt */
export const id = 333;
export const ids = [333];
export const modules = {
    44323: (UU, uU, FU) => {
        FU.r(uU), FU.d(uU, {
          ActionCodeOperation: () => WU,
          ActionCodeURL: () => Yu,
          AuthCredential: () => ku,
          AuthErrorCodes: () => bU,
          EmailAuthCredential: () => Ou,
          EmailAuthProvider: () => Du,
          FacebookAuthProvider: () => tF,
          FactorId: () => NU,
          GithubAuthProvider: () => gF,
          GoogleAuthProvider: () => aF,
          OAuthCredential: () => Hu,
          OAuthProvider: () => FF,
          OperationType: () => oU,
          PhoneAuthCredential: () => wu,
          PhoneAuthProvider: () => Fa,
          PhoneMultiFactorGenerator: () => ug,
          ProviderId: () => dU,
          RecaptchaVerifier: () => mt,
          SAMLAuthProvider: () => nF,
          SignInMethod: () => AU,
          TotpMultiFactorGenerator: () => Fg,
          TotpSecret: () => ag,
          TwitterAuthProvider: () => NF,
          applyActionCode: () => SF,
          beforeAuthStateChanged: () => gt,
          browserLocalPersistence: () => vt,
          browserPopupRedirectResolver: () => Va,
          browserSessionPersistence: () => st,
          checkActionCode: () => ZF,
          confirmPasswordReset: () => JF,
          connectAuthEmulator: () => Qu,
          createUserWithEmailAndPassword: () => QF,
          debugErrorMap: () => xU,
          deleteUser: () => At,
          fetchSignInMethodsForEmail: () => MF,
          getAdditionalUserInfo: () => Ut,
          getAuth: () => Wg,
          getIdToken: () => OU,
          getIdTokenResult: () => TU,
          getMultiFactorResolver: () => Kt,
          getRedirectResult: () => Pa,
          inMemoryPersistence: () => nu,
          indexedDBLocalPersistence: () => kt,
          initializeAuth: () => ju,
          initializeRecaptchaConfig: () => Ft,
          isSignInWithEmailLink: () => kF,
          linkWithCredential: () => sF,
          linkWithPhoneNumber: () => Vt,
          linkWithPopup: () => Wa,
          linkWithRedirect: () => Ga,
          multiFactor: () => et,
          onAuthStateChanged: () => pt,
          onIdTokenChanged: () => tt,
          parseActionCodeURL: () => Vu,
          prodErrorMap: () => LU,
          reauthenticateWithCredential: () => GF,
          reauthenticateWithPhoneNumber: () => Dt,
          reauthenticateWithPopup: () => oa,
          reauthenticateWithRedirect: () => sa,
          reload: () => Uu,
          sendEmailVerification: () => XF,
          sendPasswordResetEmail: () => zF,
          sendSignInLinkToEmail: () => IF,
          setPersistence: () => ut,
          signInAnonymously: () => WF,
          signInWithCredential: () => iF,
          signInWithCustomToken: () => PF,
          signInWithEmailAndPassword: () => rF,
          signInWithEmailLink: () => BF,
          signInWithPhoneNumber: () => Yt,
          signInWithPopup: () => Aa,
          signInWithRedirect: () => ia,
          signOut: () => dt,
          unlink: () => eF,
          updateCurrentUser: () => Nt,
          updateEmail: () => lF,
          updatePassword: () => OF,
          updatePhoneNumber: () => ua,
          updateProfile: () => fF,
          useDeviceLanguage: () => nt,
          verifyBeforeUpdateEmail: () => RF,
          verifyPasswordResetCode: () => jF
        });
        var tU = FU(44299),
          aU = FU(44288);

        function gU(UU, uU) {
          var FU = {};
          for (var tU in UU) Object.prototype.hasOwnProperty.call(UU, tU) && uU.indexOf(tU) < 0 && (FU[tU] = UU[tU]);
          if (null != UU && "function" === typeof Object.getOwnPropertySymbols) {
            var aU = 0;
            for (tU = Object.getOwnPropertySymbols(UU); aU < tU.length; aU++) uU.indexOf(tU[aU]) < 0 && Object.prototype.propertyIsEnumerable.call(UU, tU[aU]) && (FU[tU[aU]] = UU[tU[aU]])
          }
          return FU
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var pU = FU(44307),
          nU = FU(44296);
        const NU = {
            PHONE: "phone",
            TOTP: "totp"
          },
          dU = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          AU = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          oU = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          WU = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function KU() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const xU = function() {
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
          LU = KU,
          eU = new tU.h("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          bU = {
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
          qU = new pU.h("@firebase/auth");

        function CU(UU) {
          if (qU.logLevel <= pU.d.ERROR) {
            for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
            qU.error(`Auth (${aU.e}): ${UU}`, ...FU)
          }
        }

        function vU(UU) {
          for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
          throw PU(UU, ...FU)
        }

        function iU(UU) {
          for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
          return PU(UU, ...FU)
        }

        function sU(UU, uU, FU) {
          const aU = Object.assign(Object.assign({}, LU()), {
            [uU]: FU
          });
          return new tU.h("auth", "Firebase", aU).create(uU, {
            appName: UU.name
          })
        }

        function GU(UU, uU, FU) {
          if (!(uU instanceof FU)) throw FU.name !== uU.constructor.name && vU(UU, "argument-error"), sU(UU, "argument-error", `Type of ${uU.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function PU(UU) {
          for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
          if ("string" !== typeof UU) {
            const uU = FU[0],
              tU = [...FU.slice(1)];
            return tU[0] && (tU[0].appName = UU.name), UU._errorFactory.create(uU, ...tU)
          }
          return eU.create(UU, ...FU)
        }

        function hU(UU, uU) {
          if (!UU) {
            for (var FU = arguments.length, tU = new Array(FU > 2 ? FU - 2 : 0), aU = 2; aU < FU; aU++) tU[aU - 2] = arguments[aU];
            throw PU(uU, ...tU)
          }
        }

        function EU(UU) {
          const uU = "INTERNAL ASSERTION FAILED: " + UU;
          throw CU(uU), new Error(uU)
        }

        function yU(UU, uU) {
          UU || EU(uU)
        }

        function cU() {
          var UU;
          return "undefined" !== typeof self && (null === (UU = self.location) || void 0 === UU ? void 0 : UU.href) || ""
        }

        function zU() {
          return "http:" === JU() || "https:" === JU()
        }

        function JU() {
          var UU;
          return "undefined" !== typeof self && (null === (UU = self.location) || void 0 === UU ? void 0 : UU.protocol) || null
        }
        class SU {
          constructor(UU, uU) {
            this.shortDelay = UU, this.longDelay = uU, yU(uU > UU, "Short delay should be less than long delay!"), this.isMobile = (0, tU.$)() || (0, tU.cb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (zU() || (0, tU.R)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function ZU(UU, uU) {
          yU(UU.emulator, "Emulator should always be set here");
          const {
            url: FU
          } = UU.emulator;
          return uU ? `${FU}${uU.startsWith("/")?uU.slice(1):uU}` : FU
        }
        class jU {
          static initialize(UU, uU, FU) {
            this.fetchImpl = UU, uU && (this.headersImpl = uU), FU && (this.responseImpl = FU)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void EU("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void EU("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void EU("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const QU = {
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
          rU = new SU(3e4, 6e4);

        function IU(UU, uU) {
          return UU.tenantId && !uU.tenantId ? Object.assign(Object.assign({}, uU), {
            tenantId: UU.tenantId
          }) : uU
        }
        async function kU(UU, uU, FU, aU) {
          return BU(UU, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let gU = {},
              pU = {};
            aU && ("GET" === uU ? pU = aU : gU = {
              body: JSON.stringify(aU)
            });
            const nU = (0, tU.eb)(Object.assign({
                key: UU.config.apiKey
              }, pU)).slice(1),
              NU = await UU._getAdditionalHeaders();
            return NU["Content-Type"] = "application/json", UU.languageCode && (NU["X-Firebase-Locale"] = UU.languageCode), jU.fetch()(XU(UU, UU.config.apiHost, FU, nU), Object.assign({
              method: uU,
              headers: NU,
              referrerPolicy: "no-referrer"
            }, gU))
          }))
        }
        async function BU(UU, uU, FU) {
          UU._canInitEmulator = !1;
          const aU = Object.assign(Object.assign({}, QU), uU);
          try {
            const uU = new RU(UU),
              tU = await Promise.race([FU(), uU.promise]);
            uU.clearNetworkTimeout();
            const gU = await tU.json();
            if ("needConfirmation" in gU) throw fU(UU, "account-exists-with-different-credential", gU);
            if (tU.ok && !("errorMessage" in gU)) return gU;
            {
              const uU = tU.ok ? gU.errorMessage : gU.error.message,
                [FU, pU] = uU.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === FU) throw fU(UU, "credential-already-in-use", gU);
              if ("EMAIL_EXISTS" === FU) throw fU(UU, "email-already-in-use", gU);
              if ("USER_DISABLED" === FU) throw fU(UU, "user-disabled", gU);
              const nU = aU[FU] || FU.toLowerCase().replace(/[_\s]+/g, "-");
              if (pU) throw sU(UU, nU, pU);
              vU(UU, nU)
            }
          } catch (gU) {
            if (gU instanceof tU.k) throw gU;
            vU(UU, "network-request-failed", {
              message: String(gU)
            })
          }
        }
        async function MU(UU, uU, FU, tU) {
          let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const gU = await kU(UU, uU, FU, tU, aU);
          return "mfaPendingCredential" in gU && vU(UU, "multi-factor-auth-required", {
            _serverResponse: gU
          }), gU
        }

        function XU(UU, uU, FU, tU) {
          const aU = `${uU}${FU}?${tU}`;
          return UU.config.emulator ? ZU(UU.config, aU) : `${UU.config.apiScheme}://${aU}`
        }
        class RU {
          constructor(UU) {
            this.auth = UU, this.timer = null, this.promise = new Promise(((UU, uU) => {
              this.timer = setTimeout((() => uU(iU(this.auth, "network-request-failed"))), rU.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function fU(UU, uU, FU) {
          const tU = {
            appName: UU.name
          };
          FU.email && (tU.email = FU.email), FU.phoneNumber && (tU.phoneNumber = FU.phoneNumber);
          const aU = iU(UU, uU, tU);
          return aU.customData._tokenResponse = FU, aU
        }

        function lU(UU) {
          if (UU) try {
            const uU = new Date(Number(UU));
            if (!isNaN(uU.getTime())) return uU.toUTCString()
          } catch (uU) {}
        }

        function OU(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, tU.P)(UU).getIdToken(uU)
        }
        async function TU(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const FU = (0, tU.P)(UU),
            aU = await FU.getIdToken(uU),
            gU = mU(aU);
          hU(gU && gU.exp && gU.auth_time && gU.iat, FU.auth, "internal-error");
          const pU = "object" === typeof gU.firebase ? gU.firebase : void 0,
            nU = null === pU || void 0 === pU ? void 0 : pU.sign_in_provider;
          return {
            claims: gU,
            token: aU,
            authTime: lU(HU(gU.auth_time)),
            issuedAtTime: lU(HU(gU.iat)),
            expirationTime: lU(HU(gU.exp)),
            signInProvider: nU || null,
            signInSecondFactor: (null === pU || void 0 === pU ? void 0 : pU.sign_in_second_factor) || null
          }
        }

        function HU(UU) {
          return 1e3 * Number(UU)
        }

        function mU(UU) {
          const [uU, FU, aU] = UU.split(".");
          if (void 0 === uU || void 0 === FU || void 0 === aU) return CU("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const UU = (0, tU.s)(FU);
            return UU ? JSON.parse(UU) : (CU("Failed to decode base64 JWT payload"), null)
          } catch (gU) {
            return CU("Caught error parsing JWT payload as JSON", null === gU || void 0 === gU ? void 0 : gU.toString()), null
          }
        }
        async function wU(UU, uU) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return uU;
          try {
            return await uU
          } catch (FU) {
            throw FU instanceof tU.k && function(UU) {
              let {
                code: uU
              } = UU;
              return "auth/user-disabled" === uU || "auth/user-token-expired" === uU
            }(FU) && UU.auth.currentUser === UU && await UU.auth.signOut(), FU
          }
        }
        class YU {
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
            var uU;
            if (UU) {
              const UU = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), UU
            } {
              this.errorBackoff = 3e4;
              const UU = (null !== (uU = this.user.stsTokenManager.expirationTime) && void 0 !== uU ? uU : 0) - Date.now() - 3e5;
              return Math.max(0, UU)
            }
          }
          schedule() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const uU = this.getInterval(UU);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), uU)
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
        class VU {
          constructor(UU, uU) {
            this.createdAt = UU, this.lastLoginAt = uU, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = lU(this.lastLoginAt), this.creationTime = lU(this.createdAt)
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
        async function DU(UU) {
          var uU;
          const FU = UU.auth,
            tU = await UU.getIdToken(),
            aU = await wU(UU, async function(UU, uU) {
              return kU(UU, "POST", "/v1/accounts:lookup", uU)
            }(FU, {
              idToken: tU
            }));
          hU(null === aU || void 0 === aU ? void 0 : aU.users.length, FU, "internal-error");
          const pU = aU.users[0];
          UU._notifyReloadListener(pU);
          const nU = (null === (uU = pU.providerUserInfo) || void 0 === uU ? void 0 : uU.length) ? pU.providerUserInfo.map((UU => {
            var {
              providerId: uU
            } = UU, FU = gU(UU, ["providerId"]);
            return {
              providerId: uU,
              uid: FU.rawId || "",
              displayName: FU.displayName || null,
              email: FU.email || null,
              phoneNumber: FU.phoneNumber || null,
              photoURL: FU.photoUrl || null
            }
          })) : [];
          const NU = (dU = UU.providerData, AU = nU, [...dU.filter((UU => !AU.some((uU => uU.providerId === UU.providerId)))), ...AU]);
          var dU, AU;
          const oU = UU.isAnonymous,
            WU = !(UU.email && pU.passwordHash) && !(null === NU || void 0 === NU ? void 0 : NU.length),
            KU = !!oU && WU,
            xU = {
              uid: pU.localId,
              displayName: pU.displayName || null,
              photoURL: pU.photoUrl || null,
              email: pU.email || null,
              emailVerified: pU.emailVerified || !1,
              phoneNumber: pU.phoneNumber || null,
              tenantId: pU.tenantId || null,
              providerData: NU,
              metadata: new VU(pU.createdAt, pU.lastLoginAt),
              isAnonymous: KU
            };
          Object.assign(UU, xU)
        }
        async function Uu(UU) {
          const uU = (0, tU.P)(UU);
          await DU(uU), await uU.auth._persistUserIfCurrent(uU), uU.auth._notifyListenersIfCurrent(uU)
        }
        class uu {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(UU) {
            hU(UU.idToken, "internal-error"), hU("undefined" !== typeof UU.idToken, "internal-error"), hU("undefined" !== typeof UU.refreshToken, "internal-error");
            const uU = "expiresIn" in UU && "undefined" !== typeof UU.expiresIn ? Number(UU.expiresIn) : function(UU) {
              const uU = mU(UU);
              return hU(uU, "internal-error"), hU("undefined" !== typeof uU.exp, "internal-error"), hU("undefined" !== typeof uU.iat, "internal-error"), Number(uU.exp) - Number(uU.iat)
            }(UU.idToken);
            this.updateTokensAndExpiration(UU.idToken, UU.refreshToken, uU)
          }
          async getToken(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return hU(!this.accessToken || this.refreshToken, UU, "user-token-expired"), uU || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(UU, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(UU, uU) {
            const {
              accessToken: FU,
              refreshToken: aU,
              expiresIn: gU
            } = await async function(UU, uU) {
              const FU = await BU(UU, {}, (async () => {
                const FU = (0, tU.eb)({
                    grant_type: "refresh_token",
                    refresh_token: uU
                  }).slice(1),
                  {
                    tokenApiHost: aU,
                    apiKey: gU
                  } = UU.config,
                  pU = XU(UU, aU, "/v1/token", `key=${gU}`),
                  nU = await UU._getAdditionalHeaders();
                return nU["Content-Type"] = "application/x-www-form-urlencoded", jU.fetch()(pU, {
                  method: "POST",
                  headers: nU,
                  body: FU
                })
              }));
              return {
                accessToken: FU.access_token,
                expiresIn: FU.expires_in,
                refreshToken: FU.refresh_token
              }
            }(UU, uU);
            this.updateTokensAndExpiration(FU, aU, Number(gU))
          }
          updateTokensAndExpiration(UU, uU, FU) {
            this.refreshToken = uU || null, this.accessToken = UU || null, this.expirationTime = Date.now() + 1e3 * FU
          }
          static fromJSON(UU, uU) {
            const {
              refreshToken: FU,
              accessToken: tU,
              expirationTime: aU
            } = uU, gU = new uu;
            return FU && (hU("string" === typeof FU, "internal-error", {
              appName: UU
            }), gU.refreshToken = FU), tU && (hU("string" === typeof tU, "internal-error", {
              appName: UU
            }), gU.accessToken = tU), aU && (hU("number" === typeof aU, "internal-error", {
              appName: UU
            }), gU.expirationTime = aU), gU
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
            return Object.assign(new uu, this.toJSON())
          }
          _performRefresh() {
            return EU("not implemented")
          }
        }

        function Fu(UU, uU) {
          hU("string" === typeof UU || "undefined" === typeof UU, "internal-error", {
            appName: uU
          })
        }
        class tu {
          constructor(UU) {
            var {
              uid: uU,
              auth: FU,
              stsTokenManager: tU
            } = UU, aU = gU(UU, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new YU(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = uU, this.auth = FU, this.stsTokenManager = tU, this.accessToken = tU.accessToken, this.displayName = aU.displayName || null, this.email = aU.email || null, this.emailVerified = aU.emailVerified || !1, this.phoneNumber = aU.phoneNumber || null, this.photoURL = aU.photoURL || null, this.isAnonymous = aU.isAnonymous || !1, this.tenantId = aU.tenantId || null, this.providerData = aU.providerData ? [...aU.providerData] : [], this.metadata = new VU(aU.createdAt || void 0, aU.lastLoginAt || void 0)
          }
          async getIdToken(UU) {
            const uU = await wU(this, this.stsTokenManager.getToken(this.auth, UU));
            return hU(uU, this.auth, "internal-error"), this.accessToken !== uU && (this.accessToken = uU, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), uU
          }
          getIdTokenResult(UU) {
            return TU(this, UU)
          }
          reload() {
            return Uu(this)
          }
          _assign(UU) {
            this !== UU && (hU(this.uid === UU.uid, this.auth, "internal-error"), this.displayName = UU.displayName, this.photoURL = UU.photoURL, this.email = UU.email, this.emailVerified = UU.emailVerified, this.phoneNumber = UU.phoneNumber, this.isAnonymous = UU.isAnonymous, this.tenantId = UU.tenantId, this.providerData = UU.providerData.map((UU => Object.assign({}, UU))), this.metadata._copy(UU.metadata), this.stsTokenManager._assign(UU.stsTokenManager))
          }
          _clone(UU) {
            const uU = new tu(Object.assign(Object.assign({}, this), {
              auth: UU,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return uU.metadata._copy(this.metadata), uU
          }
          _onReload(UU) {
            hU(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = UU, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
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
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              FU = !1;
            UU.idToken && UU.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(UU), FU = !0), uU && await DU(this), await this.auth._persistUserIfCurrent(this), FU && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const UU = await this.getIdToken();
            return await wU(this, async function(UU, uU) {
              return kU(UU, "POST", "/v1/accounts:delete", uU)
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
          static _fromJSON(UU, uU) {
            var FU, tU, aU, gU, pU, nU, NU, dU;
            const AU = null !== (FU = uU.displayName) && void 0 !== FU ? FU : void 0,
              oU = null !== (tU = uU.email) && void 0 !== tU ? tU : void 0,
              WU = null !== (aU = uU.phoneNumber) && void 0 !== aU ? aU : void 0,
              KU = null !== (gU = uU.photoURL) && void 0 !== gU ? gU : void 0,
              xU = null !== (pU = uU.tenantId) && void 0 !== pU ? pU : void 0,
              LU = null !== (nU = uU._redirectEventId) && void 0 !== nU ? nU : void 0,
              eU = null !== (NU = uU.createdAt) && void 0 !== NU ? NU : void 0,
              bU = null !== (dU = uU.lastLoginAt) && void 0 !== dU ? dU : void 0,
              {
                uid: qU,
                emailVerified: CU,
                isAnonymous: vU,
                providerData: iU,
                stsTokenManager: sU
              } = uU;
            hU(qU && sU, UU, "internal-error");
            const GU = uu.fromJSON(this.name, sU);
            hU("string" === typeof qU, UU, "internal-error"), Fu(AU, UU.name), Fu(oU, UU.name), hU("boolean" === typeof CU, UU, "internal-error"), hU("boolean" === typeof vU, UU, "internal-error"), Fu(WU, UU.name), Fu(KU, UU.name), Fu(xU, UU.name), Fu(LU, UU.name), Fu(eU, UU.name), Fu(bU, UU.name);
            const PU = new tu({
              uid: qU,
              auth: UU,
              email: oU,
              emailVerified: CU,
              displayName: AU,
              isAnonymous: vU,
              photoURL: KU,
              phoneNumber: WU,
              tenantId: xU,
              stsTokenManager: GU,
              createdAt: eU,
              lastLoginAt: bU
            });
            return iU && Array.isArray(iU) && (PU.providerData = iU.map((UU => Object.assign({}, UU)))), LU && (PU._redirectEventId = LU), PU
          }
          static async _fromIdTokenResponse(UU, uU) {
            let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const tU = new uu;
            tU.updateFromServerResponse(uU);
            const aU = new tu({
              uid: uU.localId,
              auth: UU,
              stsTokenManager: tU,
              isAnonymous: FU
            });
            return await DU(aU), aU
          }
        }
        const au = new Map;

        function gu(UU) {
          yU(UU instanceof Function, "Expected a class definition");
          let uU = au.get(UU);
          return uU ? (yU(uU instanceof UU, "Instance stored in cache mismatched with class"), uU) : (uU = new UU, au.set(UU, uU), uU)
        }
        class pu {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(UU, uU) {
            this.storage[UU] = uU
          }
          async _get(UU) {
            const uU = this.storage[UU];
            return void 0 === uU ? null : uU
          }
          async _remove(UU) {
            delete this.storage[UU]
          }
          _addListener(UU, uU) {}
          _removeListener(UU, uU) {}
        }
        pu.type = "NONE";
        const nu = pu;

        function Nu(UU, uU, FU) {
          return `firebase:${UU}:${uU}:${FU}`
        }
        class du {
          constructor(UU, uU, FU) {
            this.persistence = UU, this.auth = uU, this.userKey = FU;
            const {
              config: tU,
              name: aU
            } = this.auth;
            this.fullUserKey = Nu(this.userKey, tU.apiKey, aU), this.fullPersistenceKey = Nu("persistence", tU.apiKey, aU), this.boundEventHandler = uU._onStorageEvent.bind(uU), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(UU) {
            return this.persistence._set(this.fullUserKey, UU.toJSON())
          }
          async getCurrentUser() {
            const UU = await this.persistence._get(this.fullUserKey);
            return UU ? tu._fromJSON(this.auth, UU) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(UU) {
            if (this.persistence === UU) return;
            const uU = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = UU, uU ? this.setCurrentUser(uU) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(UU, uU) {
            let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!uU.length) return new du(gu(nu), UU, FU);
            const tU = (await Promise.all(uU.map((async UU => {
              if (await UU._isAvailable()) return UU
            })))).filter((UU => UU));
            let aU = tU[0] || gu(nu);
            const gU = Nu(FU, UU.config.apiKey, UU.name);
            let pU = null;
            for (const dU of uU) try {
              const uU = await dU._get(gU);
              if (uU) {
                const FU = tu._fromJSON(UU, uU);
                dU !== aU && (pU = FU), aU = dU;
                break
              }
            } catch (NU) {}
            const nU = tU.filter((UU => UU._shouldAllowMigration));
            return aU._shouldAllowMigration && nU.length ? (aU = nU[0], pU && await aU._set(gU, pU.toJSON()), await Promise.all(uU.map((async UU => {
              if (UU !== aU) try {
                await UU._remove(gU)
              } catch (NU) {}
            }))), new du(aU, UU, FU)) : new du(aU, UU, FU)
          }
        }

        function Au(UU) {
          const uU = UU.toLowerCase();
          if (uU.includes("opera/") || uU.includes("opr/") || uU.includes("opios/")) return "Opera";
          if (xu(uU)) return "IEMobile";
          if (uU.includes("msie") || uU.includes("trident/")) return "IE";
          if (uU.includes("edge/")) return "Edge";
          if (ou(uU)) return "Firefox";
          if (uU.includes("silk/")) return "Silk";
          if (eu(uU)) return "Blackberry";
          if (bu(uU)) return "Webos";
          if (Wu(uU)) return "Safari";
          if ((uU.includes("chrome/") || Ku(uU)) && !uU.includes("edge/")) return "Chrome";
          if (Lu(uU)) return "Android";
          {
            const uU = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              FU = UU.match(uU);
            if (2 === (null === FU || void 0 === FU ? void 0 : FU.length)) return FU[1]
          }
          return "Other"
        }

        function ou() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.Q)();
          return /firefox\//i.test(UU)
        }

        function Wu() {
          const UU = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.Q)()).toLowerCase();
          return UU.includes("safari/") && !UU.includes("chrome/") && !UU.includes("crios/") && !UU.includes("android")
        }

        function Ku() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.Q)();
          return /crios\//i.test(UU)
        }

        function xu() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.Q)();
          return /iemobile/i.test(UU)
        }

        function Lu() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.Q)();
          return /android/i.test(UU)
        }

        function eu() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.Q)();
          return /blackberry/i.test(UU)
        }

        function bu() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.Q)();
          return /webos/i.test(UU)
        }

        function qu() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.Q)();
          return /iphone|ipad|ipod/i.test(UU) || /macintosh/i.test(UU) && /mobile/i.test(UU)
        }

        function Cu() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.Q)();
          return qu(UU) || Lu(UU) || bu(UU) || eu(UU) || /windows phone/i.test(UU) || xu(UU)
        }

        function vu(UU) {
          let uU, FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (UU) {
            case "Browser":
              uU = Au((0, tU.Q)());
              break;
            case "Worker":
              uU = `${Au((0,tU.Q)())}-${UU}`;
              break;
            default:
              uU = UU
          }
          const gU = FU.length ? FU.join(",") : "FirebaseCore-web";
          return `${uU}/JsCore/${aU.e}/${gU}`
        }
        async function iu(UU, uU) {
          return kU(UU, "GET", "/v2/recaptchaConfig", IU(UU, uU))
        }

        function su(UU) {
          return void 0 !== UU && void 0 !== UU.getResponse
        }

        function Gu(UU) {
          return void 0 !== UU && void 0 !== UU.enterprise
        }
        class Pu {
          constructor(UU) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === UU.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = UU.recaptchaKey.split("/")[3], this.emailPasswordEnabled = UU.recaptchaEnforcementState.some((UU => "EMAIL_PASSWORD_PROVIDER" === UU.provider && "OFF" !== UU.enforcementState))
          }
        }

        function hu(UU) {
          return new Promise(((uU, FU) => {
            const tU = document.createElement("script");
            tU.setAttribute("src", UU), tU.onload = uU, tU.onerror = UU => {
                const uU = iU("internal-error");
                uU.customData = UU, FU(uU)
              }, tU.type = "text/javascript", tU.charset = "UTF-8",
              function() {
                var UU, uU;
                return null !== (uU = null === (UU = document.getElementsByTagName("head")) || void 0 === UU ? void 0 : UU[0]) && void 0 !== uU ? uU : document
              }().appendChild(tU)
          }))
        }

        function Eu(UU) {
          return `__${UU}${Math.floor(1e6*Math.random())}`
        }
        class yu {
          constructor(UU) {
            this.type = "recaptcha-enterprise", this.auth = Su(UU)
          }
          async verify() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function FU(uU, FU, tU) {
              const aU = window.grecaptcha;
              Gu(aU) ? aU.enterprise.ready((() => {
                aU.enterprise.execute(uU, {
                  action: UU
                }).then((UU => {
                  FU(UU)
                })).catch((() => {
                  FU("NO_RECAPTCHA")
                }))
              })) : tU(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((UU, tU) => {
              (async function(UU) {
                if (!uU) {
                  if (null == UU.tenantId && null != UU._agentRecaptchaConfig) return UU._agentRecaptchaConfig.siteKey;
                  if (null != UU.tenantId && void 0 !== UU._tenantRecaptchaConfigs[UU.tenantId]) return UU._tenantRecaptchaConfigs[UU.tenantId].siteKey
                }
                return new Promise((async (uU, FU) => {
                  iu(UU, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((tU => {
                    if (void 0 !== tU.recaptchaKey) {
                      const FU = new Pu(tU);
                      return null == UU.tenantId ? UU._agentRecaptchaConfig = FU : UU._tenantRecaptchaConfigs[UU.tenantId] = FU, uU(FU.siteKey)
                    }
                    FU(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((UU => {
                    FU(UU)
                  }))
                }))
              })(this.auth).then((aU => {
                if (!uU && Gu(window.grecaptcha)) FU(aU, UU, tU);
                else {
                  if ("undefined" === typeof window) return void tU(new Error("RecaptchaVerifier is only supported in browser"));
                  hu("https://www.google.com/recaptcha/enterprise.js?render=" + aU).then((() => {
                    FU(aU, UU, tU)
                  })).catch((UU => {
                    tU(UU)
                  }))
                }
              })).catch((UU => {
                tU(UU)
              }))
            }))
          }
        }
        async function cu(UU, uU, FU) {
          let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const aU = new yu(UU);
          let gU;
          try {
            gU = await aU.verify(FU)
          } catch (nU) {
            gU = await aU.verify(FU, !0)
          }
          const pU = Object.assign({}, uU);
          return tU ? Object.assign(pU, {
            captchaResp: gU
          }) : Object.assign(pU, {
            captchaResponse: gU
          }), Object.assign(pU, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(pU, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), pU
        }
        class zu {
          constructor(UU) {
            this.auth = UU, this.queue = []
          }
          pushCallback(UU, uU) {
            const FU = uU => new Promise(((FU, tU) => {
              try {
                FU(UU(uU))
              } catch (aU) {
                tU(aU)
              }
            }));
            FU.onAbort = uU, this.queue.push(FU);
            const tU = this.queue.length - 1;
            return () => {
              this.queue[tU] = () => Promise.resolve()
            }
          }
          async runMiddleware(UU) {
            if (this.auth.currentUser === UU) return;
            const uU = [];
            try {
              for (const FU of this.queue) await FU(UU), FU.onAbort && uU.push(FU.onAbort)
            } catch (FU) {
              uU.reverse();
              for (const UU of uU) try {
                UU()
              } catch (tU) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === FU || void 0 === FU ? void 0 : FU.message
              })
            }
          }
        }
        class Ju {
          constructor(UU, uU, FU, tU) {
            this.app = UU, this.heartbeatServiceProvider = uU, this.appCheckServiceProvider = FU, this.config = tU, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Zu(this), this.idTokenSubscription = new Zu(this), this.beforeStateQueue = new zu(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = eU, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = UU.name, this.clientVersion = tU.sdkClientVersion
          }
          _initializeWithPersistence(UU, uU) {
            return uU && (this._popupRedirectResolver = gu(uU)), this._initializationPromise = this.queue((async () => {
              var FU, tU;
              if (!this._deleted && (this.persistenceManager = await du.create(this, UU), !this._deleted)) {
                if (null === (FU = this._popupRedirectResolver) || void 0 === FU ? void 0 : FU._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (aU) {}
                await this.initializeCurrentUser(uU), this.lastNotifiedUid = (null === (tU = this.currentUser) || void 0 === tU ? void 0 : tU.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const UU = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || UU ? this.currentUser && UU && this.currentUser.uid === UU.uid ? (this._currentUser._assign(UU), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(UU, !0) : void 0
          }
          async initializeCurrentUser(UU) {
            var uU;
            const FU = await this.assertedPersistence.getCurrentUser();
            let tU = FU,
              aU = !1;
            if (UU && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const FU = null === (uU = this.redirectUser) || void 0 === uU ? void 0 : uU._redirectEventId,
                gU = null === tU || void 0 === tU ? void 0 : tU._redirectEventId,
                pU = await this.tryRedirectSignIn(UU);
              FU && FU !== gU || !(null === pU || void 0 === pU ? void 0 : pU.user) || (tU = pU.user, aU = !0)
            }
            if (!tU) return this.directlySetCurrentUser(null);
            if (!tU._redirectEventId) {
              if (aU) try {
                await this.beforeStateQueue.runMiddleware(tU)
              } catch (gU) {
                tU = FU, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(gU)))
              }
              return tU ? this.reloadAndSetCurrentUserOrClear(tU) : this.directlySetCurrentUser(null)
            }
            return hU(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === tU._redirectEventId ? this.directlySetCurrentUser(tU) : this.reloadAndSetCurrentUserOrClear(tU)
          }
          async tryRedirectSignIn(UU) {
            let uU = null;
            try {
              uU = await this._popupRedirectResolver._completeRedirectFn(this, UU, !0)
            } catch (FU) {
              await this._setRedirectUser(null)
            }
            return uU
          }
          async reloadAndSetCurrentUserOrClear(UU) {
            try {
              await DU(UU)
            } catch (uU) {
              if ("auth/network-request-failed" !== (null === uU || void 0 === uU ? void 0 : uU.code)) return this.directlySetCurrentUser(null)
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
            const uU = UU ? (0, tU.P)(UU) : null;
            return uU && hU(uU.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(uU && uU._clone(this))
          }
          async _updateCurrentUser(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return UU && hU(this.tenantId === UU.tenantId, this, "tenant-id-mismatch"), uU || await this.beforeStateQueue.runMiddleware(UU), this.queue((async () => {
              await this.directlySetCurrentUser(UU), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(UU) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(gu(UU))
            }))
          }
          async initializeRecaptchaConfig() {
            const UU = await iu(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              uU = new Pu(UU);
            if (null == this.tenantId ? this._agentRecaptchaConfig = uU : this._tenantRecaptchaConfigs[this.tenantId] = uU, uU.emailPasswordEnabled) {
              new yu(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(UU) {
            this._errorFactory = new tU.h("auth", "Firebase", UU())
          }
          onAuthStateChanged(UU, uU, FU) {
            return this.registerStateListener(this.authStateSubscription, UU, uU, FU)
          }
          beforeAuthStateChanged(UU, uU) {
            return this.beforeStateQueue.pushCallback(UU, uU)
          }
          onIdTokenChanged(UU, uU, FU) {
            return this.registerStateListener(this.idTokenSubscription, UU, uU, FU)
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
          async _setRedirectUser(UU, uU) {
            const FU = await this.getOrInitRedirectPersistenceManager(uU);
            return null === UU ? FU.removeCurrentUser() : FU.setCurrentUser(UU)
          }
          async getOrInitRedirectPersistenceManager(UU) {
            if (!this.redirectPersistenceManager) {
              const uU = UU && gu(UU) || this._popupRedirectResolver;
              hU(uU, this, "argument-error"), this.redirectPersistenceManager = await du.create(this, [gu(uU._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(UU) {
            var uU, FU;
            return this._isInitialized && await this.queue((async () => {})), (null === (uU = this._currentUser) || void 0 === uU ? void 0 : uU._redirectEventId) === UU ? this._currentUser : (null === (FU = this.redirectUser) || void 0 === FU ? void 0 : FU._redirectEventId) === UU ? this.redirectUser : null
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
            var UU, uU;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const FU = null !== (uU = null === (UU = this.currentUser) || void 0 === UU ? void 0 : UU.uid) && void 0 !== uU ? uU : null;
            this.lastNotifiedUid !== FU && (this.lastNotifiedUid = FU, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(UU, uU, FU, tU) {
            if (this._deleted) return () => {};
            const aU = "function" === typeof uU ? uU : uU.next.bind(uU),
              gU = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return hU(gU, this, "internal-error"), gU.then((() => aU(this.currentUser))), "function" === typeof uU ? UU.addObserver(uU, FU, tU) : UU.addObserver(uU)
          }
          async directlySetCurrentUser(UU) {
            this.currentUser && this.currentUser !== UU && this._currentUser._stopProactiveRefresh(), UU && this.isProactiveRefreshEnabled && UU._startProactiveRefresh(), this.currentUser = UU, UU ? await this.assertedPersistence.setCurrentUser(UU) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(UU) {
            return this.operations = this.operations.then(UU, UU), this.operations
          }
          get assertedPersistence() {
            return hU(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(UU) {
            UU && !this.frameworks.includes(UU) && (this.frameworks.push(UU), this.frameworks.sort(), this.clientVersion = vu(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var UU;
            const uU = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (uU["X-Firebase-gmpid"] = this.app.options.appId);
            const FU = await (null === (UU = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === UU ? void 0 : UU.getHeartbeatsHeader());
            FU && (uU["X-Firebase-Client"] = FU);
            const tU = await this._getAppCheckToken();
            return tU && (uU["X-Firebase-AppCheck"] = tU), uU
          }
          async _getAppCheckToken() {
            var UU;
            const uU = await (null === (UU = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === UU ? void 0 : UU.getToken());
            return (null === uU || void 0 === uU ? void 0 : uU.error) && function(UU) {
              if (qU.logLevel <= pU.d.WARN) {
                for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
                qU.warn(`Auth (${aU.e}): ${UU}`, ...FU)
              }
            }(`Error while retrieving App Check token: ${uU.error}`), null === uU || void 0 === uU ? void 0 : uU.token
          }
        }

        function Su(UU) {
          return (0, tU.P)(UU)
        }
        class Zu {
          constructor(UU) {
            this.auth = UU, this.observer = null, this.addObserver = (0, tU.A)((UU => this.observer = UU))
          }
          get next() {
            return hU(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function ju(UU, uU) {
          const FU = (0, aU.w)(UU, "auth");
          if (FU.isInitialized()) {
            const UU = FU.getImmediate(),
              aU = FU.getOptions();
            if ((0, tU.D)(aU, null !== uU && void 0 !== uU ? uU : {})) return UU;
            vU(UU, "already-initialized")
          }
          return FU.initialize({
            options: uU
          })
        }

        function Qu(UU, uU, FU) {
          const tU = Su(UU);
          hU(tU._canInitEmulator, tU, "emulator-config-failed"), hU(/^https?:\/\//.test(uU), tU, "invalid-emulator-scheme");
          const aU = !!(null === FU || void 0 === FU ? void 0 : FU.disableWarnings),
            gU = ru(uU),
            {
              host: pU,
              port: nU
            } = function(UU) {
              const uU = ru(UU),
                FU = /(\/\/)?([^?#/]+)/.exec(UU.substr(uU.length));
              if (!FU) return {
                host: "",
                port: null
              };
              const tU = FU[2].split("@").pop() || "",
                aU = /^(\[[^\]]+\])(:|$)/.exec(tU);
              if (aU) {
                const UU = aU[1];
                return {
                  host: UU,
                  port: Iu(tU.substr(UU.length + 1))
                }
              } {
                const [UU, uU] = tU.split(":");
                return {
                  host: UU,
                  port: Iu(uU)
                }
              }
            }(uU),
            NU = null === nU ? "" : `:${nU}`;
          tU.config.emulator = {
            url: `${gU}//${pU}${NU}/`
          }, tU.settings.appVerificationDisabledForTesting = !0, tU.emulatorConfig = Object.freeze({
            host: pU,
            port: nU,
            protocol: gU.replace(":", ""),
            options: Object.freeze({
              disableWarnings: aU
            })
          }), aU || function() {
            function UU() {
              const UU = document.createElement("p"),
                uU = UU.style;
              UU.innerText = "Running in emulator mode. Do not use with production credentials.", uU.position = "fixed", uU.width = "100%", uU.backgroundColor = "#ffffff", uU.border = ".1em solid #000000", uU.color = "#b50000", uU.bottom = "0px", uU.left = "0px", uU.margin = "0px", uU.zIndex = "10000", uU.textAlign = "center", UU.classList.add("firebase-emulator-warning"), document.body.appendChild(UU)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", UU) : UU())
          }()
        }

        function ru(UU) {
          const uU = UU.indexOf(":");
          return uU < 0 ? "" : UU.substr(0, uU + 1)
        }

        function Iu(UU) {
          if (!UU) return null;
          const uU = Number(UU);
          return isNaN(uU) ? null : uU
        }
        class ku {
          constructor(UU, uU) {
            this.providerId = UU, this.signInMethod = uU
          }
          toJSON() {
            return EU("not implemented")
          }
          _getIdTokenResponse(UU) {
            return EU("not implemented")
          }
          _linkToIdToken(UU, uU) {
            return EU("not implemented")
          }
          _getReauthenticationResolver(UU) {
            return EU("not implemented")
          }
        }
        async function Bu(UU, uU) {
          return kU(UU, "POST", "/v1/accounts:resetPassword", IU(UU, uU))
        }
        async function Mu(UU, uU) {
          return kU(UU, "POST", "/v1/accounts:update", uU)
        }
        async function Xu(UU, uU) {
          return MU(UU, "POST", "/v1/accounts:signInWithPassword", IU(UU, uU))
        }
        async function Ru(UU, uU) {
          return kU(UU, "POST", "/v1/accounts:sendOobCode", IU(UU, uU))
        }
        async function fu(UU, uU) {
          return Ru(UU, uU)
        }
        async function lu(UU, uU) {
          return Ru(UU, uU)
        }
        class Ou extends ku {
          constructor(UU, uU, FU) {
            let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", FU), this._email = UU, this._password = uU, this._tenantId = tU
          }
          static _fromEmailAndPassword(UU, uU) {
            return new Ou(UU, uU, "password")
          }
          static _fromEmailAndCode(UU, uU) {
            return new Ou(UU, uU, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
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
            const uU = "string" === typeof UU ? JSON.parse(UU) : UU;
            if ((null === uU || void 0 === uU ? void 0 : uU.email) && (null === uU || void 0 === uU ? void 0 : uU.password)) {
              if ("password" === uU.signInMethod) return this._fromEmailAndPassword(uU.email, uU.password);
              if ("emailLink" === uU.signInMethod) return this._fromEmailAndCode(uU.email, uU.password, uU.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(UU) {
            var uU;
            switch (this.signInMethod) {
              case "password":
                const FU = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (uU = UU._getRecaptchaConfig()) || void 0 === uU ? void 0 : uU.emailPasswordEnabled) {
                  const uU = await cu(UU, FU, "signInWithPassword");
                  return Xu(UU, uU)
                }
                return Xu(UU, FU).catch((async uU => {
                  if ("auth/missing-recaptcha-token" === uU.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const uU = await cu(UU, FU, "signInWithPassword");
                    return Xu(UU, uU)
                  }
                  return Promise.reject(uU)
                }));
              case "emailLink":
                return async function(UU, uU) {
                  return MU(UU, "POST", "/v1/accounts:signInWithEmailLink", IU(UU, uU))
                }(UU, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                vU(UU, "internal-error")
            }
          }
          async _linkToIdToken(UU, uU) {
            switch (this.signInMethod) {
              case "password":
                return Mu(UU, {
                  idToken: uU,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(UU, uU) {
                  return MU(UU, "POST", "/v1/accounts:signInWithEmailLink", IU(UU, uU))
                }(UU, {
                  idToken: uU,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                vU(UU, "internal-error")
            }
          }
          _getReauthenticationResolver(UU) {
            return this._getIdTokenResponse(UU)
          }
        }
        async function Tu(UU, uU) {
          return MU(UU, "POST", "/v1/accounts:signInWithIdp", IU(UU, uU))
        }
        class Hu extends ku {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(UU) {
            const uU = new Hu(UU.providerId, UU.signInMethod);
            return UU.idToken || UU.accessToken ? (UU.idToken && (uU.idToken = UU.idToken), UU.accessToken && (uU.accessToken = UU.accessToken), UU.nonce && !UU.pendingToken && (uU.nonce = UU.nonce), UU.pendingToken && (uU.pendingToken = UU.pendingToken)) : UU.oauthToken && UU.oauthTokenSecret ? (uU.accessToken = UU.oauthToken, uU.secret = UU.oauthTokenSecret) : vU("argument-error"), uU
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
            const uU = "string" === typeof UU ? JSON.parse(UU) : UU,
              {
                providerId: FU,
                signInMethod: tU
              } = uU,
              aU = gU(uU, ["providerId", "signInMethod"]);
            if (!FU || !tU) return null;
            const pU = new Hu(FU, tU);
            return pU.idToken = aU.idToken || void 0, pU.accessToken = aU.accessToken || void 0, pU.secret = aU.secret, pU.nonce = aU.nonce, pU.pendingToken = aU.pendingToken || null, pU
          }
          _getIdTokenResponse(UU) {
            return Tu(UU, this.buildRequest())
          }
          _linkToIdToken(UU, uU) {
            const FU = this.buildRequest();
            return FU.idToken = uU, Tu(UU, FU)
          }
          _getReauthenticationResolver(UU) {
            const uU = this.buildRequest();
            return uU.autoCreate = !1, Tu(UU, uU)
          }
          buildRequest() {
            const UU = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) UU.pendingToken = this.pendingToken;
            else {
              const uU = {};
              this.idToken && (uU.id_token = this.idToken), this.accessToken && (uU.access_token = this.accessToken), this.secret && (uU.oauth_token_secret = this.secret), uU.providerId = this.providerId, this.nonce && !this.pendingToken && (uU.nonce = this.nonce), UU.postBody = (0, tU.eb)(uU)
            }
            return UU
          }
        }
        const mu = {
          USER_NOT_FOUND: "user-not-found"
        };
        class wu extends ku {
          constructor(UU) {
            super("phone", "phone"), this.params = UU
          }
          static _fromVerification(UU, uU) {
            return new wu({
              verificationId: UU,
              verificationCode: uU
            })
          }
          static _fromTokenResponse(UU, uU) {
            return new wu({
              phoneNumber: UU,
              temporaryProof: uU
            })
          }
          _getIdTokenResponse(UU) {
            return async function(UU, uU) {
              return MU(UU, "POST", "/v1/accounts:signInWithPhoneNumber", IU(UU, uU))
            }(UU, this._makeVerificationRequest())
          }
          _linkToIdToken(UU, uU) {
            return async function(UU, uU) {
              const FU = await MU(UU, "POST", "/v1/accounts:signInWithPhoneNumber", IU(UU, uU));
              if (FU.temporaryProof) throw fU(UU, "account-exists-with-different-credential", FU);
              return FU
            }(UU, Object.assign({
              idToken: uU
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(UU) {
            return async function(UU, uU) {
              return MU(UU, "POST", "/v1/accounts:signInWithPhoneNumber", IU(UU, Object.assign(Object.assign({}, uU), {
                operation: "REAUTH"
              })), mu)
            }(UU, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: UU,
              phoneNumber: uU,
              verificationId: FU,
              verificationCode: tU
            } = this.params;
            return UU && uU ? {
              temporaryProof: UU,
              phoneNumber: uU
            } : {
              sessionInfo: FU,
              code: tU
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
              verificationId: uU,
              verificationCode: FU,
              phoneNumber: tU,
              temporaryProof: aU
            } = UU;
            return FU || uU || tU || aU ? new wu({
              verificationId: uU,
              verificationCode: FU,
              phoneNumber: tU,
              temporaryProof: aU
            }) : null
          }
        }
        class Yu {
          constructor(UU) {
            var uU, FU, aU, gU, pU, nU;
            const NU = (0, tU.db)((0, tU.G)(UU)),
              dU = null !== (uU = NU.apiKey) && void 0 !== uU ? uU : null,
              AU = null !== (FU = NU.oobCode) && void 0 !== FU ? FU : null,
              oU = function(UU) {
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
              }(null !== (aU = NU.mode) && void 0 !== aU ? aU : null);
            hU(dU && AU && oU, "argument-error"), this.apiKey = dU, this.operation = oU, this.code = AU, this.continueUrl = null !== (gU = NU.continueUrl) && void 0 !== gU ? gU : null, this.languageCode = null !== (pU = NU.languageCode) && void 0 !== pU ? pU : null, this.tenantId = null !== (nU = NU.tenantId) && void 0 !== nU ? nU : null
          }
          static parseLink(UU) {
            const uU = function(UU) {
              const uU = (0, tU.db)((0, tU.G)(UU)).link,
                FU = uU ? (0, tU.db)((0, tU.G)(uU)).deep_link_id : null,
                aU = (0, tU.db)((0, tU.G)(UU)).deep_link_id;
              return (aU ? (0, tU.db)((0, tU.G)(aU)).link : null) || aU || FU || uU || UU
            }(UU);
            try {
              return new Yu(uU)
            } catch (FU) {
              return null
            }
          }
        }

        function Vu(UU) {
          return Yu.parseLink(UU)
        }
        class Du {
          constructor() {
            this.providerId = Du.PROVIDER_ID
          }
          static credential(UU, uU) {
            return Ou._fromEmailAndPassword(UU, uU)
          }
          static credentialWithLink(UU, uU) {
            const FU = Yu.parseLink(uU);
            return hU(FU, "argument-error"), Ou._fromEmailAndCode(UU, FU.code, FU.tenantId)
          }
        }
        Du.PROVIDER_ID = "password", Du.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", Du.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class UF {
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
        class uF extends UF {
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
        class FF extends uF {
          static credentialFromJSON(UU) {
            const uU = "string" === typeof UU ? JSON.parse(UU) : UU;
            return hU("providerId" in uU && "signInMethod" in uU, "argument-error"), Hu._fromParams(uU)
          }
          credential(UU) {
            return this._credential(Object.assign(Object.assign({}, UU), {
              nonce: UU.rawNonce
            }))
          }
          _credential(UU) {
            return hU(UU.idToken || UU.accessToken, "argument-error"), Hu._fromParams(Object.assign(Object.assign({}, UU), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(UU) {
            return FF.oauthCredentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return FF.oauthCredentialFromTaggedObject(UU.customData || {})
          }
          static oauthCredentialFromTaggedObject(UU) {
            let {
              _tokenResponse: uU
            } = UU;
            if (!uU) return null;
            const {
              oauthIdToken: FU,
              oauthAccessToken: tU,
              oauthTokenSecret: aU,
              pendingToken: gU,
              nonce: pU,
              providerId: nU
            } = uU;
            if (!tU && !aU && !FU && !gU) return null;
            if (!nU) return null;
            try {
              return new FF(nU)._credential({
                idToken: FU,
                accessToken: tU,
                nonce: pU,
                pendingToken: gU
              })
            } catch (NU) {
              return null
            }
          }
        }
        class tF extends uF {
          constructor() {
            super("facebook.com")
          }
          static credential(UU) {
            return Hu._fromParams({
              providerId: tF.PROVIDER_ID,
              signInMethod: tF.FACEBOOK_SIGN_IN_METHOD,
              accessToken: UU
            })
          }
          static credentialFromResult(UU) {
            return tF.credentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return tF.credentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromTaggedObject(UU) {
            let {
              _tokenResponse: uU
            } = UU;
            if (!uU || !("oauthAccessToken" in uU)) return null;
            if (!uU.oauthAccessToken) return null;
            try {
              return tF.credential(uU.oauthAccessToken)
            } catch (FU) {
              return null
            }
          }
        }
        tF.FACEBOOK_SIGN_IN_METHOD = "facebook.com", tF.PROVIDER_ID = "facebook.com";
        class aF extends uF {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(UU, uU) {
            return Hu._fromParams({
              providerId: aF.PROVIDER_ID,
              signInMethod: aF.GOOGLE_SIGN_IN_METHOD,
              idToken: UU,
              accessToken: uU
            })
          }
          static credentialFromResult(UU) {
            return aF.credentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return aF.credentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromTaggedObject(UU) {
            let {
              _tokenResponse: uU
            } = UU;
            if (!uU) return null;
            const {
              oauthIdToken: FU,
              oauthAccessToken: tU
            } = uU;
            if (!FU && !tU) return null;
            try {
              return aF.credential(FU, tU)
            } catch (aU) {
              return null
            }
          }
        }
        aF.GOOGLE_SIGN_IN_METHOD = "google.com", aF.PROVIDER_ID = "google.com";
        class gF extends uF {
          constructor() {
            super("github.com")
          }
          static credential(UU) {
            return Hu._fromParams({
              providerId: gF.PROVIDER_ID,
              signInMethod: gF.GITHUB_SIGN_IN_METHOD,
              accessToken: UU
            })
          }
          static credentialFromResult(UU) {
            return gF.credentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return gF.credentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromTaggedObject(UU) {
            let {
              _tokenResponse: uU
            } = UU;
            if (!uU || !("oauthAccessToken" in uU)) return null;
            if (!uU.oauthAccessToken) return null;
            try {
              return gF.credential(uU.oauthAccessToken)
            } catch (FU) {
              return null
            }
          }
        }
        gF.GITHUB_SIGN_IN_METHOD = "github.com", gF.PROVIDER_ID = "github.com";
        class pF extends ku {
          constructor(UU, uU) {
            super(UU, UU), this.pendingToken = uU
          }
          _getIdTokenResponse(UU) {
            return Tu(UU, this.buildRequest())
          }
          _linkToIdToken(UU, uU) {
            const FU = this.buildRequest();
            return FU.idToken = uU, Tu(UU, FU)
          }
          _getReauthenticationResolver(UU) {
            const uU = this.buildRequest();
            return uU.autoCreate = !1, Tu(UU, uU)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(UU) {
            const uU = "string" === typeof UU ? JSON.parse(UU) : UU,
              {
                providerId: FU,
                signInMethod: tU,
                pendingToken: aU
              } = uU;
            return FU && tU && aU && FU === tU ? new pF(FU, aU) : null
          }
          static _create(UU, uU) {
            return new pF(UU, uU)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class nF extends UF {
          constructor(UU) {
            hU(UU.startsWith("saml."), "argument-error"), super(UU)
          }
          static credentialFromResult(UU) {
            return nF.samlCredentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return nF.samlCredentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromJSON(UU) {
            const uU = pF.fromJSON(UU);
            return hU(uU, "argument-error"), uU
          }
          static samlCredentialFromTaggedObject(UU) {
            let {
              _tokenResponse: uU
            } = UU;
            if (!uU) return null;
            const {
              pendingToken: FU,
              providerId: tU
            } = uU;
            if (!FU || !tU) return null;
            try {
              return pF._create(tU, FU)
            } catch (aU) {
              return null
            }
          }
        }
        class NF extends uF {
          constructor() {
            super("twitter.com")
          }
          static credential(UU, uU) {
            return Hu._fromParams({
              providerId: NF.PROVIDER_ID,
              signInMethod: NF.TWITTER_SIGN_IN_METHOD,
              oauthToken: UU,
              oauthTokenSecret: uU
            })
          }
          static credentialFromResult(UU) {
            return NF.credentialFromTaggedObject(UU)
          }
          static credentialFromError(UU) {
            return NF.credentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromTaggedObject(UU) {
            let {
              _tokenResponse: uU
            } = UU;
            if (!uU) return null;
            const {
              oauthAccessToken: FU,
              oauthTokenSecret: tU
            } = uU;
            if (!FU || !tU) return null;
            try {
              return NF.credential(FU, tU)
            } catch (aU) {
              return null
            }
          }
        }
        async function dF(UU, uU) {
          return MU(UU, "POST", "/v1/accounts:signUp", IU(UU, uU))
        }
        NF.TWITTER_SIGN_IN_METHOD = "twitter.com", NF.PROVIDER_ID = "twitter.com";
        class AF {
          constructor(UU) {
            this.user = UU.user, this.providerId = UU.providerId, this._tokenResponse = UU._tokenResponse, this.operationType = UU.operationType
          }
          static async _fromIdTokenResponse(UU, uU, FU) {
            let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const aU = await tu._fromIdTokenResponse(UU, FU, tU),
              gU = oF(FU);
            return new AF({
              user: aU,
              providerId: gU,
              _tokenResponse: FU,
              operationType: uU
            })
          }
          static async _forOperation(UU, uU, FU) {
            await UU._updateTokensIfNecessary(FU, !0);
            const tU = oF(FU);
            return new AF({
              user: UU,
              providerId: tU,
              _tokenResponse: FU,
              operationType: uU
            })
          }
        }

        function oF(UU) {
          return UU.providerId ? UU.providerId : "phoneNumber" in UU ? "phone" : null
        }
        async function WF(UU) {
          var uU;
          const FU = Su(UU);
          if (await FU._initializationPromise, null === (uU = FU.currentUser) || void 0 === uU ? void 0 : uU.isAnonymous) return new AF({
            user: FU.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const tU = await dF(FU, {
              returnSecureToken: !0
            }),
            aU = await AF._fromIdTokenResponse(FU, "signIn", tU, !0);
          return await FU._updateCurrentUser(aU.user), aU
        }
        class KF extends tU.k {
          constructor(UU, uU, FU, tU) {
            var aU;
            super(uU.code, uU.message), this.operationType = FU, this.user = tU, Object.setPrototypeOf(this, KF.prototype), this.customData = {
              appName: UU.name,
              tenantId: null !== (aU = UU.tenantId) && void 0 !== aU ? aU : void 0,
              _serverResponse: uU.customData._serverResponse,
              operationType: FU
            }
          }
          static _fromErrorAndOperation(UU, uU, FU, tU) {
            return new KF(UU, uU, FU, tU)
          }
        }

        function xF(UU, uU, FU, tU) {
          return ("reauthenticate" === uU ? FU._getReauthenticationResolver(UU) : FU._getIdTokenResponse(UU)).catch((FU => {
            if ("auth/multi-factor-auth-required" === FU.code) throw KF._fromErrorAndOperation(UU, FU, uU, tU);
            throw FU
          }))
        }

        function LF(UU) {
          return new Set(UU.map((UU => {
            let {
              providerId: uU
            } = UU;
            return uU
          })).filter((UU => !!UU)))
        }
        async function eF(UU, uU) {
          const FU = (0, tU.P)(UU);
          await qF(!0, FU, uU);
          const {
            providerUserInfo: aU
          } = await async function(UU, uU) {
            return kU(UU, "POST", "/v1/accounts:update", uU)
          }(FU.auth, {
            idToken: await FU.getIdToken(),
            deleteProvider: [uU]
          }), gU = LF(aU || []);
          return FU.providerData = FU.providerData.filter((UU => gU.has(UU.providerId))), gU.has("phone") || (FU.phoneNumber = null), await FU.auth._persistUserIfCurrent(FU), FU
        }
        async function bF(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const tU = await wU(UU, uU._linkToIdToken(UU.auth, await UU.getIdToken()), FU);
          return AF._forOperation(UU, "link", tU)
        }
        async function qF(UU, uU, FU) {
          await DU(uU);
          const tU = !1 === UU ? "provider-already-linked" : "no-such-provider";
          hU(LF(uU.providerData).has(FU) === UU, uU.auth, tU)
        }
        async function CF(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: tU
          } = UU, aU = "reauthenticate";
          try {
            const gU = await wU(UU, xF(tU, aU, uU, UU), FU);
            hU(gU.idToken, tU, "internal-error");
            const pU = mU(gU.idToken);
            hU(pU, tU, "internal-error");
            const {
              sub: nU
            } = pU;
            return hU(UU.uid === nU, tU, "user-mismatch"), AF._forOperation(UU, aU, gU)
          } catch (gU) {
            throw "auth/user-not-found" === (null === gU || void 0 === gU ? void 0 : gU.code) && vU(tU, "user-mismatch"), gU
          }
        }
        async function vF(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const tU = "signIn",
            aU = await xF(UU, tU, uU),
            gU = await AF._fromIdTokenResponse(UU, tU, aU);
          return FU || await UU._updateCurrentUser(gU.user), gU
        }
        async function iF(UU, uU) {
          return vF(Su(UU), uU)
        }
        async function sF(UU, uU) {
          const FU = (0, tU.P)(UU);
          return await qF(!1, FU, uU.providerId), bF(FU, uU)
        }
        async function GF(UU, uU) {
          return CF((0, tU.P)(UU), uU)
        }
        async function PF(UU, uU) {
          const FU = Su(UU),
            tU = await async function(UU, uU) {
              return MU(UU, "POST", "/v1/accounts:signInWithCustomToken", IU(UU, uU))
            }(FU, {
              token: uU,
              returnSecureToken: !0
            }), aU = await AF._fromIdTokenResponse(FU, "signIn", tU);
          return await FU._updateCurrentUser(aU.user), aU
        }
        class hF {
          constructor(UU, uU) {
            this.factorId = UU, this.uid = uU.mfaEnrollmentId, this.enrollmentTime = new Date(uU.enrolledAt).toUTCString(), this.displayName = uU.displayName
          }
          static _fromServerResponse(UU, uU) {
            return "phoneInfo" in uU ? EF._fromServerResponse(UU, uU) : "totpInfo" in uU ? yF._fromServerResponse(UU, uU) : vU(UU, "internal-error")
          }
        }
        class EF extends hF {
          constructor(UU) {
            super("phone", UU), this.phoneNumber = UU.phoneInfo
          }
          static _fromServerResponse(UU, uU) {
            return new EF(uU)
          }
        }
        class yF extends hF {
          constructor(UU) {
            super("totp", UU)
          }
          static _fromServerResponse(UU, uU) {
            return new yF(uU)
          }
        }

        function cF(UU, uU, FU) {
          var tU;
          hU((null === (tU = FU.url) || void 0 === tU ? void 0 : tU.length) > 0, UU, "invalid-continue-uri"), hU("undefined" === typeof FU.dynamicLinkDomain || FU.dynamicLinkDomain.length > 0, UU, "invalid-dynamic-link-domain"), uU.continueUrl = FU.url, uU.dynamicLinkDomain = FU.dynamicLinkDomain, uU.canHandleCodeInApp = FU.handleCodeInApp, FU.iOS && (hU(FU.iOS.bundleId.length > 0, UU, "missing-ios-bundle-id"), uU.iOSBundleId = FU.iOS.bundleId), FU.android && (hU(FU.android.packageName.length > 0, UU, "missing-android-pkg-name"), uU.androidInstallApp = FU.android.installApp, uU.androidMinimumVersionCode = FU.android.minimumVersion, uU.androidPackageName = FU.android.packageName)
        }
        async function zF(UU, uU, FU) {
          var tU;
          const aU = Su(UU),
            gU = {
              requestType: "PASSWORD_RESET",
              email: uU,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (tU = aU._getRecaptchaConfig()) || void 0 === tU ? void 0 : tU.emailPasswordEnabled) {
            const UU = await cu(aU, gU, "getOobCode", !0);
            FU && cF(aU, UU, FU), await fu(aU, UU)
          } else FU && cF(aU, gU, FU), await fu(aU, gU).catch((async UU => {
            if ("auth/missing-recaptcha-token" !== UU.code) return Promise.reject(UU);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const UU = await cu(aU, gU, "getOobCode", !0);
              FU && cF(aU, UU, FU), await fu(aU, UU)
            }
          }))
        }
        async function JF(UU, uU, FU) {
          await Bu((0, tU.P)(UU), {
            oobCode: uU,
            newPassword: FU
          })
        }
        async function SF(UU, uU) {
          await async function(UU, uU) {
            return kU(UU, "POST", "/v1/accounts:update", IU(UU, uU))
          }((0, tU.P)(UU), {
            oobCode: uU
          })
        }
        async function ZF(UU, uU) {
          const FU = (0, tU.P)(UU),
            aU = await Bu(FU, {
              oobCode: uU
            }),
            gU = aU.requestType;
          switch (hU(gU, FU, "internal-error"), gU) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              hU(aU.newEmail, FU, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              hU(aU.mfaInfo, FU, "internal-error");
            default:
              hU(aU.email, FU, "internal-error")
          }
          let pU = null;
          return aU.mfaInfo && (pU = hF._fromServerResponse(Su(FU), aU.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === aU.requestType ? aU.newEmail : aU.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === aU.requestType ? aU.email : aU.newEmail) || null,
              multiFactorInfo: pU
            },
            operation: gU
          }
        }
        async function jF(UU, uU) {
          const {
            data: FU
          } = await ZF((0, tU.P)(UU), uU);
          return FU.email
        }
        async function QF(UU, uU, FU) {
          var tU;
          const aU = Su(UU),
            gU = {
              returnSecureToken: !0,
              email: uU,
              password: FU,
              clientType: "CLIENT_TYPE_WEB"
            };
          let pU;
          if (null === (tU = aU._getRecaptchaConfig()) || void 0 === tU ? void 0 : tU.emailPasswordEnabled) {
            const UU = await cu(aU, gU, "signUpPassword");
            pU = dF(aU, UU)
          } else pU = dF(aU, gU).catch((async UU => {
            if ("auth/missing-recaptcha-token" === UU.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const UU = await cu(aU, gU, "signUpPassword");
              return dF(aU, UU)
            }
            return Promise.reject(UU)
          }));
          const nU = await pU.catch((UU => Promise.reject(UU))),
            NU = await AF._fromIdTokenResponse(aU, "signIn", nU);
          return await aU._updateCurrentUser(NU.user), NU
        }

        function rF(UU, uU, FU) {
          return iF((0, tU.P)(UU), Du.credential(uU, FU))
        }
        async function IF(UU, uU, FU) {
          var tU;
          const aU = Su(UU),
            gU = {
              requestType: "EMAIL_SIGNIN",
              email: uU,
              clientType: "CLIENT_TYPE_WEB"
            };

          function pU(UU, uU) {
            hU(uU.handleCodeInApp, aU, "argument-error"), uU && cF(aU, UU, uU)
          }
          if (null === (tU = aU._getRecaptchaConfig()) || void 0 === tU ? void 0 : tU.emailPasswordEnabled) {
            const UU = await cu(aU, gU, "getOobCode", !0);
            pU(UU, FU), await lu(aU, UU)
          } else pU(gU, FU), await lu(aU, gU).catch((async UU => {
            if ("auth/missing-recaptcha-token" !== UU.code) return Promise.reject(UU);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const UU = await cu(aU, gU, "getOobCode", !0);
              pU(UU, FU), await lu(aU, UU)
            }
          }))
        }

        function kF(UU, uU) {
          const FU = Yu.parseLink(uU);
          return "EMAIL_SIGNIN" === (null === FU || void 0 === FU ? void 0 : FU.operation)
        }
        async function BF(UU, uU, FU) {
          const aU = (0, tU.P)(UU),
            gU = Du.credentialWithLink(uU, FU || cU());
          return hU(gU._tenantId === (aU.tenantId || null), aU, "tenant-id-mismatch"), iF(aU, gU)
        }
        async function MF(UU, uU) {
          const FU = {
              identifier: uU,
              continueUri: zU() ? cU() : "http://localhost"
            },
            {
              signinMethods: aU
            } = await async function(UU, uU) {
              return kU(UU, "POST", "/v1/accounts:createAuthUri", IU(UU, uU))
            }((0, tU.P)(UU), FU);
          return aU || []
        }
        async function XF(UU, uU) {
          const FU = (0, tU.P)(UU),
            aU = {
              requestType: "VERIFY_EMAIL",
              idToken: await UU.getIdToken()
            };
          uU && cF(FU.auth, aU, uU);
          const {
            email: gU
          } = await async function(UU, uU) {
            return Ru(UU, uU)
          }(FU.auth, aU);
          gU !== UU.email && await UU.reload()
        }
        async function RF(UU, uU, FU) {
          const aU = (0, tU.P)(UU),
            gU = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await UU.getIdToken(),
              newEmail: uU
            };
          FU && cF(aU.auth, gU, FU);
          const {
            email: pU
          } = await async function(UU, uU) {
            return Ru(UU, uU)
          }(aU.auth, gU);
          pU !== UU.email && await UU.reload()
        }
        async function fF(UU, uU) {
          let {
            displayName: FU,
            photoURL: aU
          } = uU;
          if (void 0 === FU && void 0 === aU) return;
          const gU = (0, tU.P)(UU),
            pU = {
              idToken: await gU.getIdToken(),
              displayName: FU,
              photoUrl: aU,
              returnSecureToken: !0
            },
            nU = await wU(gU, async function(UU, uU) {
              return kU(UU, "POST", "/v1/accounts:update", uU)
            }(gU.auth, pU));
          gU.displayName = nU.displayName || null, gU.photoURL = nU.photoUrl || null;
          const NU = gU.providerData.find((UU => {
            let {
              providerId: uU
            } = UU;
            return "password" === uU
          }));
          NU && (NU.displayName = gU.displayName, NU.photoURL = gU.photoURL), await gU._updateTokensIfNecessary(nU)
        }

        function lF(UU, uU) {
          return TF((0, tU.P)(UU), uU, null)
        }

        function OF(UU, uU) {
          return TF((0, tU.P)(UU), null, uU)
        }
        async function TF(UU, uU, FU) {
          const {
            auth: tU
          } = UU, aU = {
            idToken: await UU.getIdToken(),
            returnSecureToken: !0
          };
          uU && (aU.email = uU), FU && (aU.password = FU);
          const gU = await wU(UU, Mu(tU, aU));
          await UU._updateTokensIfNecessary(gU, !0)
        }
        class HF {
          constructor(UU, uU) {
            let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = UU, this.providerId = uU, this.profile = FU
          }
        }
        class mF extends HF {
          constructor(UU, uU, FU, tU) {
            super(UU, uU, FU), this.username = tU
          }
        }
        class wF extends HF {
          constructor(UU, uU) {
            super(UU, "facebook.com", uU)
          }
        }
        class YF extends mF {
          constructor(UU, uU) {
            super(UU, "github.com", uU, "string" === typeof(null === uU || void 0 === uU ? void 0 : uU.login) ? null === uU || void 0 === uU ? void 0 : uU.login : null)
          }
        }
        class VF extends HF {
          constructor(UU, uU) {
            super(UU, "google.com", uU)
          }
        }
        class DF extends mF {
          constructor(UU, uU, FU) {
            super(UU, "twitter.com", uU, FU)
          }
        }

        function Ut(UU) {
          const {
            user: uU,
            _tokenResponse: FU
          } = UU;
          return uU.isAnonymous && !FU ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(UU) {
            var uU, FU;
            if (!UU) return null;
            const {
              providerId: tU
            } = UU, aU = UU.rawUserInfo ? JSON.parse(UU.rawUserInfo) : {}, gU = UU.isNewUser || "identitytoolkit#SignupNewUserResponse" === UU.kind;
            if (!tU && (null === UU || void 0 === UU ? void 0 : UU.idToken)) {
              const tU = null === (FU = null === (uU = mU(UU.idToken)) || void 0 === uU ? void 0 : uU.firebase) || void 0 === FU ? void 0 : FU.sign_in_provider;
              if (tU) return new HF(gU, "anonymous" !== tU && "custom" !== tU ? tU : null)
            }
            if (!tU) return null;
            switch (tU) {
              case "facebook.com":
                return new wF(gU, aU);
              case "github.com":
                return new YF(gU, aU);
              case "google.com":
                return new VF(gU, aU);
              case "twitter.com":
                return new DF(gU, aU, UU.screenName || null);
              case "custom":
              case "anonymous":
                return new HF(gU, null);
              default:
                return new HF(gU, tU, aU)
            }
          }(FU)
        }

        function ut(UU, uU) {
          return (0, tU.P)(UU).setPersistence(uU)
        }

        function Ft(UU) {
          return Su(UU).initializeRecaptchaConfig()
        }

        function tt(UU, uU, FU, aU) {
          return (0, tU.P)(UU).onIdTokenChanged(uU, FU, aU)
        }

        function gt(UU, uU, FU) {
          return (0, tU.P)(UU).beforeAuthStateChanged(uU, FU)
        }

        function pt(UU, uU, FU, aU) {
          return (0, tU.P)(UU).onAuthStateChanged(uU, FU, aU)
        }

        function nt(UU) {
          (0, tU.P)(UU).useDeviceLanguage()
        }

        function Nt(UU, uU) {
          return (0, tU.P)(UU).updateCurrentUser(uU)
        }

        function dt(UU) {
          return (0, tU.P)(UU).signOut()
        }
        async function At(UU) {
          return (0, tU.P)(UU).delete()
        }
        class ot {
          constructor(UU, uU, FU) {
            this.type = UU, this.credential = uU, this.auth = FU
          }
          static _fromIdtoken(UU, uU) {
            return new ot("enroll", UU, uU)
          }
          static _fromMfaPendingCredential(UU) {
            return new ot("signin", UU)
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
            var uU, FU;
            if (null === UU || void 0 === UU ? void 0 : UU.multiFactorSession) {
              if (null === (uU = UU.multiFactorSession) || void 0 === uU ? void 0 : uU.pendingCredential) return ot._fromMfaPendingCredential(UU.multiFactorSession.pendingCredential);
              if (null === (FU = UU.multiFactorSession) || void 0 === FU ? void 0 : FU.idToken) return ot._fromIdtoken(UU.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Wt {
          constructor(UU, uU, FU) {
            this.session = UU, this.hints = uU, this.signInResolver = FU
          }
          static _fromError(UU, uU) {
            const FU = Su(UU),
              tU = uU.customData._serverResponse,
              aU = (tU.mfaInfo || []).map((UU => hF._fromServerResponse(FU, UU)));
            hU(tU.mfaPendingCredential, FU, "internal-error");
            const gU = ot._fromMfaPendingCredential(tU.mfaPendingCredential);
            return new Wt(gU, aU, (async UU => {
              const aU = await UU._process(FU, gU);
              delete tU.mfaInfo, delete tU.mfaPendingCredential;
              const pU = Object.assign(Object.assign({}, tU), {
                idToken: aU.idToken,
                refreshToken: aU.refreshToken
              });
              switch (uU.operationType) {
                case "signIn":
                  const UU = await AF._fromIdTokenResponse(FU, uU.operationType, pU);
                  return await FU._updateCurrentUser(UU.user), UU;
                case "reauthenticate":
                  return hU(uU.user, FU, "internal-error"), AF._forOperation(uU.user, uU.operationType, pU);
                default:
                  vU(FU, "internal-error")
              }
            }))
          }
          async resolveSignIn(UU) {
            const uU = UU;
            return this.signInResolver(uU)
          }
        }

        function Kt(UU, uU) {
          var FU;
          const aU = (0, tU.P)(UU),
            gU = uU;
          return hU(uU.customData.operationType, aU, "argument-error"), hU(null === (FU = gU.customData._serverResponse) || void 0 === FU ? void 0 : FU.mfaPendingCredential, aU, "argument-error"), Wt._fromError(aU, gU)
        }
        class xt {
          constructor(UU) {
            this.user = UU, this.enrolledFactors = [], UU._onReload((uU => {
              uU.mfaInfo && (this.enrolledFactors = uU.mfaInfo.map((uU => hF._fromServerResponse(UU.auth, uU))))
            }))
          }
          static _fromUser(UU) {
            return new xt(UU)
          }
          async getSession() {
            return ot._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(UU, uU) {
            const FU = UU,
              tU = await this.getSession(),
              aU = await wU(this.user, FU._process(this.user.auth, tU, uU));
            return await this.user._updateTokensIfNecessary(aU), this.user.reload()
          }
          async unenroll(UU) {
            const uU = "string" === typeof UU ? UU : UU.uid,
              FU = await this.user.getIdToken();
            try {
              const UU = await wU(this.user, (tU = this.user.auth, aU = {
                idToken: FU,
                mfaEnrollmentId: uU
              }, kU(tU, "POST", "/v2/accounts/mfaEnrollment:withdraw", IU(tU, aU))));
              this.enrolledFactors = this.enrolledFactors.filter((UU => {
                let {
                  uid: FU
                } = UU;
                return FU !== uU
              })), await this.user._updateTokensIfNecessary(UU), await this.user.reload()
            } catch (gU) {
              throw gU
            }
            var tU, aU
          }
        }
        const Lt = new WeakMap;

        function et(UU) {
          const uU = (0, tU.P)(UU);
          return Lt.has(uU) || Lt.set(uU, xt._fromUser(uU)), Lt.get(uU)
        }
        const bt = "__sak";
        class qt {
          constructor(UU, uU) {
            this.storageRetriever = UU, this.type = uU
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(bt, "1"), this.storage.removeItem(bt), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (UU) {
              return Promise.resolve(!1)
            }
          }
          _set(UU, uU) {
            return this.storage.setItem(UU, JSON.stringify(uU)), Promise.resolve()
          }
          _get(UU) {
            const uU = this.storage.getItem(UU);
            return Promise.resolve(uU ? JSON.parse(uU) : null)
          }
          _remove(UU) {
            return this.storage.removeItem(UU), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Ct extends qt {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (UU, uU) => this.onStorageEvent(UU, uU), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const UU = (0, tU.Q)();
              return Wu(UU) || qu(UU)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (UU) {
                return !1
              }
            }(), this.fallbackToPolling = Cu(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(UU) {
            for (const uU of Object.keys(this.listeners)) {
              const FU = this.storage.getItem(uU),
                tU = this.localCache[uU];
              FU !== tU && UU(uU, tU, FU)
            }
          }
          onStorageEvent(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!UU.key) return void this.forAllChangedKeys(((UU, uU, FU) => {
              this.notifyListeners(UU, FU)
            }));
            const FU = UU.key;
            if (uU ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const tU = this.storage.getItem(FU);
              if (UU.newValue !== tU) null !== UU.newValue ? this.storage.setItem(FU, UU.newValue) : this.storage.removeItem(FU);
              else if (this.localCache[FU] === UU.newValue && !uU) return
            }
            const aU = () => {
                const UU = this.storage.getItem(FU);
                (uU || this.localCache[FU] !== UU) && this.notifyListeners(FU, UU)
              },
              gU = this.storage.getItem(FU);
            (0, tU.V)() && 10 === document.documentMode && gU !== UU.newValue && UU.newValue !== UU.oldValue ? setTimeout(aU, 10) : aU()
          }
          notifyListeners(UU, uU) {
            this.localCache[UU] = uU;
            const FU = this.listeners[UU];
            if (FU)
              for (const tU of Array.from(FU)) tU(uU ? JSON.parse(uU) : uU)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((UU, uU, FU) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: UU,
                  oldValue: uU,
                  newValue: FU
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
          _addListener(UU, uU) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[UU] || (this.listeners[UU] = new Set, this.localCache[UU] = this.storage.getItem(UU)), this.listeners[UU].add(uU)
          }
          _removeListener(UU, uU) {
            this.listeners[UU] && (this.listeners[UU].delete(uU), 0 === this.listeners[UU].size && delete this.listeners[UU]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(UU, uU) {
            await super._set(UU, uU), this.localCache[UU] = JSON.stringify(uU)
          }
          async _get(UU) {
            const uU = await super._get(UU);
            return this.localCache[UU] = JSON.stringify(uU), uU
          }
          async _remove(UU) {
            await super._remove(UU), delete this.localCache[UU]
          }
        }
        Ct.type = "LOCAL";
        const vt = Ct;
        class it extends qt {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(UU, uU) {}
          _removeListener(UU, uU) {}
        }
        it.type = "SESSION";
        const st = it;
        class Gt {
          constructor(UU) {
            this.eventTarget = UU, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(UU) {
            const uU = this.receivers.find((uU => uU.isListeningto(UU)));
            if (uU) return uU;
            const FU = new Gt(UU);
            return this.receivers.push(FU), FU
          }
          isListeningto(UU) {
            return this.eventTarget === UU
          }
          async handleEvent(UU) {
            const uU = UU,
              {
                eventId: FU,
                eventType: tU,
                data: aU
              } = uU.data,
              gU = this.handlersMap[tU];
            if (!(null === gU || void 0 === gU ? void 0 : gU.size)) return;
            uU.ports[0].postMessage({
              status: "ack",
              eventId: FU,
              eventType: tU
            });
            const pU = Array.from(gU).map((async UU => UU(uU.origin, aU))),
              nU = await
            function(UU) {
              return Promise.all(UU.map((async UU => {
                try {
                  return {
                    fulfilled: !0,
                    value: await UU
                  }
                } catch (uU) {
                  return {
                    fulfilled: !1,
                    reason: uU
                  }
                }
              })))
            }(pU);
            uU.ports[0].postMessage({
              status: "done",
              eventId: FU,
              eventType: tU,
              response: nU
            })
          }
          _subscribe(UU, uU) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[UU] || (this.handlersMap[UU] = new Set), this.handlersMap[UU].add(uU)
          }
          _unsubscribe(UU, uU) {
            this.handlersMap[UU] && uU && this.handlersMap[UU].delete(uU), uU && 0 !== this.handlersMap[UU].size || delete this.handlersMap[UU], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Pt() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            FU = "";
          for (let tU = 0; tU < uU; tU++) FU += Math.floor(10 * Math.random());
          return UU + FU
        }
        Gt.receivers = [];
        class ht {
          constructor(UU) {
            this.target = UU, this.handlers = new Set
          }
          removeMessageHandler(UU) {
            UU.messageChannel && (UU.messageChannel.port1.removeEventListener("message", UU.ub), UU.messageChannel.port1.close()), this.handlers.delete(UU)
          }
          async _send(UU, uU) {
            let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const tU = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!tU) throw new Error("connection_unavailable");
            let aU, gU;
            return new Promise(((pU, nU) => {
              const NU = Pt("", 20);
              tU.port1.start();
              const dU = setTimeout((() => {
                nU(new Error("unsupported_event"))
              }), FU);
              gU = {
                messageChannel: tU,
                ub(UU) {
                  const uU = UU;
                  if (uU.data.eventId === NU) switch (uU.data.status) {
                    case "ack":
                      clearTimeout(dU), aU = setTimeout((() => {
                        nU(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(aU), pU(uU.data.response);
                      break;
                    default:
                      clearTimeout(dU), clearTimeout(aU), nU(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(gU), tU.port1.addEventListener("message", gU.ub), this.target.postMessage({
                eventType: UU,
                eventId: NU,
                data: uU
              }, [tU.port2])
            })).finally((() => {
              gU && this.removeMessageHandler(gU)
            }))
          }
        }

        function Et() {
          return window
        }

        function yt() {
          return "undefined" !== typeof Et().WorkerGlobalScope && "function" === typeof Et().importScripts
        }
        const ct = "firebaseLocalStorageDb",
          zt = "firebaseLocalStorage",
          Jt = "fbase_key";
        class St {
          constructor(UU) {
            this.request = UU
          }
          toPromise() {
            return new Promise(((UU, uU) => {
              this.request.addEventListener("success", (() => {
                UU(this.request.result)
              })), this.request.addEventListener("error", (() => {
                uU(this.request.error)
              }))
            }))
          }
        }

        function Zt(UU, uU) {
          return UU.transaction([zt], uU ? "readwrite" : "readonly").objectStore(zt)
        }

        function jt() {
          const UU = indexedDB.open(ct, 1);
          return new Promise(((uU, FU) => {
            UU.addEventListener("error", (() => {
              FU(UU.error)
            })), UU.addEventListener("upgradeneeded", (() => {
              const uU = UU.result;
              try {
                uU.createObjectStore(zt, {
                  keyPath: Jt
                })
              } catch (tU) {
                FU(tU)
              }
            })), UU.addEventListener("success", (async () => {
              const FU = UU.result;
              FU.objectStoreNames.contains(zt) ? uU(FU) : (FU.close(), await
                function() {
                  const UU = indexedDB.deleteDatabase(ct);
                  return new St(UU).toPromise()
                }(), uU(await jt()))
            }))
          }))
        }
        async function Qt(UU, uU, FU) {
          const tU = Zt(UU, !0).put({
            [Jt]: uU,
            value: FU
          });
          return new St(tU).toPromise()
        }

        function rt(UU, uU) {
          const FU = Zt(UU, !0).delete(uU);
          return new St(FU).toPromise()
        }
        class It {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await jt()), this.db
          }
          async _withRetries(UU) {
            let uU = 0;
            for (;;) try {
              const uU = await this._openDb();
              return await UU(uU)
            } catch (FU) {
              if (uU++ > 3) throw FU;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return yt() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Gt._getInstance(yt() ? self : null), this.receiver._subscribe("keyChanged", (async (UU, uU) => ({
              keyProcessed: (await this._poll()).includes(uU.key)
            }))), this.receiver._subscribe("ping", (async (UU, uU) => ["keyChanged"]))
          }
          async initializeSender() {
            var UU, uU;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (UU) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new ht(this.activeServiceWorker);
            const FU = await this.sender._send("ping", {}, 800);
            FU && (null === (UU = FU[0]) || void 0 === UU ? void 0 : UU.fulfilled) && (null === (uU = FU[0]) || void 0 === uU ? void 0 : uU.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(UU) {
            if (this.sender && this.activeServiceWorker && function() {
                var UU;
                return (null === (UU = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === UU ? void 0 : UU.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: UU
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (uU) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const UU = await jt();
              return await Qt(UU, bt, "1"), await rt(UU, bt), !0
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
          async _set(UU, uU) {
            return this._withPendingWrite((async () => (await this._withRetries((FU => Qt(FU, UU, uU))), this.localCache[UU] = uU, this.notifyServiceWorker(UU))))
          }
          async _get(UU) {
            const uU = await this._withRetries((uU => async function(UU, uU) {
              const FU = Zt(UU, !1).get(uU),
                tU = await new St(FU).toPromise();
              return void 0 === tU ? null : tU.value
            }(uU, UU)));
            return this.localCache[UU] = uU, uU
          }
          async _remove(UU) {
            return this._withPendingWrite((async () => (await this._withRetries((uU => rt(uU, UU))), delete this.localCache[UU], this.notifyServiceWorker(UU))))
          }
          async _poll() {
            const UU = await this._withRetries((UU => {
              const uU = Zt(UU, !1).getAll();
              return new St(uU).toPromise()
            }));
            if (!UU) return [];
            if (0 !== this.pendingWrites) return [];
            const uU = [],
              FU = new Set;
            for (const {
                fbase_key: tU,
                value: aU
              }
              of UU) FU.add(tU), JSON.stringify(this.localCache[tU]) !== JSON.stringify(aU) && (this.notifyListeners(tU, aU), uU.push(tU));
            for (const tU of Object.keys(this.localCache)) this.localCache[tU] && !FU.has(tU) && (this.notifyListeners(tU, null), uU.push(tU));
            return uU
          }
          notifyListeners(UU, uU) {
            this.localCache[UU] = uU;
            const FU = this.listeners[UU];
            if (FU)
              for (const tU of Array.from(FU)) tU(uU)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(UU, uU) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[UU] || (this.listeners[UU] = new Set, this._get(UU)), this.listeners[UU].add(uU)
          }
          _removeListener(UU, uU) {
            this.listeners[UU] && (this.listeners[UU].delete(uU), 0 === this.listeners[UU].size && delete this.listeners[UU]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        It.type = "LOCAL";
        const kt = It;
        const Bt = 1e12;
        class Mt {
          constructor(UU) {
            this.auth = UU, this.counter = Bt, this._widgets = new Map
          }
          render(UU, uU) {
            const FU = this.counter;
            return this._widgets.set(FU, new Xt(UU, this.auth.name, uU || {})), this.counter++, FU
          }
          reset(UU) {
            var uU;
            const FU = UU || Bt;
            null === (uU = this._widgets.get(FU)) || void 0 === uU || uU.delete(), this._widgets.delete(FU)
          }
          getResponse(UU) {
            var uU;
            const FU = UU || Bt;
            return (null === (uU = this._widgets.get(FU)) || void 0 === uU ? void 0 : uU.getResponse()) || ""
          }
          async execute(UU) {
            var uU;
            const FU = UU || Bt;
            return null === (uU = this._widgets.get(FU)) || void 0 === uU || uU.execute(), ""
          }
        }
        class Xt {
          constructor(UU, uU, FU) {
            this.params = FU, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const tU = "string" === typeof UU ? document.getElementById(UU) : UU;
            hU(tU, "argument-error", {
              appName: uU
            }), this.container = tU, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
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
                const uU = [],
                  FU = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let tU = 0; tU < UU; tU++) uU.push(FU.charAt(Math.floor(Math.random() * FU.length)));
                return uU.join("")
              }(50);
              const {
                callback: UU,
                "expired-callback": uU
              } = this.params;
              if (UU) try {
                UU(this.responseToken)
              } catch (FU) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, uU) try {
                  uU()
                } catch (FU) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Rt = Eu("rcb"),
          ft = new SU(3e4, 6e4);
        class lt {
          constructor() {
            var UU;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (UU = Et().grecaptcha) || void 0 === UU ? void 0 : UU.render)
          }
          load(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return hU(function(UU) {
              return UU.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(UU)
            }(uU), UU, "argument-error"), this.shouldResolveImmediately(uU) && su(Et().grecaptcha) ? Promise.resolve(Et().grecaptcha) : new Promise(((FU, aU) => {
              const gU = Et().setTimeout((() => {
                aU(iU(UU, "network-request-failed"))
              }), ft.get());
              Et()[Rt] = () => {
                Et().clearTimeout(gU), delete Et()[Rt];
                const tU = Et().grecaptcha;
                if (!tU || !su(tU)) return void aU(iU(UU, "internal-error"));
                const pU = tU.render;
                tU.render = (UU, uU) => {
                  const FU = pU(UU, uU);
                  return this.counter++, FU
                }, this.hostLanguage = uU, FU(tU)
              };
              hu(`https://www.google.com/recaptcha/api.js??${(0,tU.eb)({onload:Rt,render:"explicit",hl:uU})}`).catch((() => {
                clearTimeout(gU), aU(iU(UU, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(UU) {
            var uU;
            return !!(null === (uU = Et().grecaptcha) || void 0 === uU ? void 0 : uU.render) && (UU === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Ot {
          async load(UU) {
            return new Mt(UU)
          }
          clearedOneInstance() {}
        }
        const Tt = "recaptcha",
          Ht = {
            theme: "light",
            type: "image"
          };
        class mt {
          constructor(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Ht),
              FU = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = uU, this.type = Tt, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Su(FU), this.isInvisible = "invisible" === this.parameters.size, hU("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const tU = "string" === typeof UU ? document.getElementById(UU) : UU;
            hU(tU, this.auth, "argument-error"), this.container = tU, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Ot : new lt, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const UU = await this.render(),
              uU = this.getAssertedRecaptcha(),
              FU = uU.getResponse(UU);
            return FU || new Promise((FU => {
              const tU = UU => {
                UU && (this.tokenChangeListeners.delete(tU), FU(UU))
              };
              this.tokenChangeListeners.add(tU), this.isInvisible && uU.execute(UU)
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
            hU(!this.parameters.sitekey, this.auth, "argument-error"), hU(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), hU("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(UU) {
            return uU => {
              if (this.tokenChangeListeners.forEach((UU => UU(uU))), "function" === typeof UU) UU(uU);
              else if ("string" === typeof UU) {
                const FU = Et()[UU];
                "function" === typeof FU && FU(uU)
              }
            }
          }
          assertNotDestroyed() {
            hU(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let UU = this.container;
              if (!this.isInvisible) {
                const uU = document.createElement("div");
                UU.appendChild(uU), UU = uU
              }
              this.widgetId = this.getAssertedRecaptcha().render(UU, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            hU(zU() && !yt(), this.auth, "internal-error"), await
            function() {
              let UU = null;
              return new Promise((uU => {
                "complete" !== document.readyState ? (UU = () => uU(), window.addEventListener("load", UU)) : uU()
              })).catch((uU => {
                throw UU && window.removeEventListener("load", UU), uU
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const UU = await async function(UU) {
              return (await kU(UU, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            hU(UU, this.auth, "internal-error"), this.parameters.sitekey = UU
          }
          getAssertedRecaptcha() {
            return hU(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class wt {
          constructor(UU, uU) {
            this.verificationId = UU, this.onConfirmation = uU
          }
          confirm(UU) {
            const uU = wu._fromVerification(this.verificationId, UU);
            return this.onConfirmation(uU)
          }
        }
        async function Yt(UU, uU, FU) {
          const aU = Su(UU),
            gU = await Ua(aU, uU, (0, tU.P)(FU));
          return new wt(gU, (UU => iF(aU, UU)))
        }
        async function Vt(UU, uU, FU) {
          const aU = (0, tU.P)(UU);
          await qF(!1, aU, "phone");
          const gU = await Ua(aU.auth, uU, (0, tU.P)(FU));
          return new wt(gU, (UU => sF(aU, UU)))
        }
        async function Dt(UU, uU, FU) {
          const aU = (0, tU.P)(UU),
            gU = await Ua(aU.auth, uU, (0, tU.P)(FU));
          return new wt(gU, (UU => GF(aU, UU)))
        }
        async function Ua(UU, uU, FU) {
          var tU;
          const aU = await FU.verify();
          try {
            let gU;
            if (hU("string" === typeof aU, UU, "argument-error"), hU(FU.type === Tt, UU, "argument-error"), gU = "string" === typeof uU ? {
                phoneNumber: uU
              } : uU, "session" in gU) {
              const uU = gU.session;
              if ("phoneNumber" in gU) {
                hU("enroll" === uU.type, UU, "internal-error");
                const FU = await
                function(UU, uU) {
                  return kU(UU, "POST", "/v2/accounts/mfaEnrollment:start", IU(UU, uU))
                }(UU, {
                  idToken: uU.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: gU.phoneNumber,
                    recaptchaToken: aU
                  }
                });
                return FU.phoneSessionInfo.sessionInfo
              } {
                hU("signin" === uU.type, UU, "internal-error");
                const FU = (null === (tU = gU.multiFactorHint) || void 0 === tU ? void 0 : tU.uid) || gU.multiFactorUid;
                hU(FU, UU, "missing-multi-factor-info");
                const pU = await
                function(UU, uU) {
                  return kU(UU, "POST", "/v2/accounts/mfaSignIn:start", IU(UU, uU))
                }(UU, {
                  mfaPendingCredential: uU.credential,
                  mfaEnrollmentId: FU,
                  phoneSignInInfo: {
                    recaptchaToken: aU
                  }
                });
                return pU.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: uU
              } = await async function(UU, uU) {
                return kU(UU, "POST", "/v1/accounts:sendVerificationCode", IU(UU, uU))
              }(UU, {
                phoneNumber: gU.phoneNumber,
                recaptchaToken: aU
              });
              return uU
            }
          } finally {
            FU._reset()
          }
        }
        async function ua(UU, uU) {
          await bF((0, tU.P)(UU), uU)
        }
        class Fa {
          constructor(UU) {
            this.providerId = Fa.PROVIDER_ID, this.auth = Su(UU)
          }
          verifyPhoneNumber(UU, uU) {
            return Ua(this.auth, UU, (0, tU.P)(uU))
          }
          static credential(UU, uU) {
            return wu._fromVerification(UU, uU)
          }
          static credentialFromResult(UU) {
            const uU = UU;
            return Fa.credentialFromTaggedObject(uU)
          }
          static credentialFromError(UU) {
            return Fa.credentialFromTaggedObject(UU.customData || {})
          }
          static credentialFromTaggedObject(UU) {
            let {
              _tokenResponse: uU
            } = UU;
            if (!uU) return null;
            const {
              phoneNumber: FU,
              temporaryProof: tU
            } = uU;
            return FU && tU ? wu._fromTokenResponse(FU, tU) : null
          }
        }

        function ta(UU, uU) {
          return uU ? gu(uU) : (hU(UU._popupRedirectResolver, UU, "argument-error"), UU._popupRedirectResolver)
        }
        Fa.PROVIDER_ID = "phone", Fa.PHONE_SIGN_IN_METHOD = "phone";
        class aa extends ku {
          constructor(UU) {
            super("custom", "custom"), this.params = UU
          }
          _getIdTokenResponse(UU) {
            return Tu(UU, this._buildIdpRequest())
          }
          _linkToIdToken(UU, uU) {
            return Tu(UU, this._buildIdpRequest(uU))
          }
          _getReauthenticationResolver(UU) {
            return Tu(UU, this._buildIdpRequest())
          }
          _buildIdpRequest(UU) {
            const uU = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return UU && (uU.idToken = UU), uU
          }
        }

        function ga(UU) {
          return vF(UU.auth, new aa(UU), UU.bypassAuthState)
        }

        function pa(UU) {
          const {
            auth: uU,
            user: FU
          } = UU;
          return hU(FU, uU, "internal-error"), CF(FU, new aa(UU), UU.bypassAuthState)
        }
        async function na(UU) {
          const {
            auth: uU,
            user: FU
          } = UU;
          return hU(FU, uU, "internal-error"), bF(FU, new aa(UU), UU.bypassAuthState)
        }
        class Na {
          constructor(UU, uU, FU, tU) {
            let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = UU, this.resolver = FU, this.user = tU, this.bypassAuthState = aU, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(uU) ? uU : [uU]
          }
          execute() {
            return new Promise((async (UU, uU) => {
              this.pendingPromise = {
                resolve: UU,
                reject: uU
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (FU) {
                this.reject(FU)
              }
            }))
          }
          async onAuthEvent(UU) {
            const {
              urlResponse: uU,
              sessionId: FU,
              postBody: tU,
              tenantId: aU,
              error: gU,
              type: pU
            } = UU;
            if (gU) return void this.reject(gU);
            const nU = {
              auth: this.auth,
              requestUri: uU,
              sessionId: FU,
              tenantId: aU || void 0,
              postBody: tU || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(pU)(nU))
            } catch (NU) {
              this.reject(NU)
            }
          }
          onError(UU) {
            this.reject(UU)
          }
          getIdpTask(UU) {
            switch (UU) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return ga;
              case "linkViaPopup":
              case "linkViaRedirect":
                return na;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return pa;
              default:
                vU(this.auth, "internal-error")
            }
          }
          resolve(UU) {
            yU(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(UU), this.unregisterAndCleanUp()
          }
          reject(UU) {
            yU(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(UU), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const da = new SU(2e3, 1e4);
        async function Aa(UU, uU, FU) {
          const tU = Su(UU);
          GU(UU, uU, UF);
          const aU = ta(tU, FU);
          return new Ka(tU, "signInViaPopup", uU, aU).executeNotNull()
        }
        async function oa(UU, uU, FU) {
          const aU = (0, tU.P)(UU);
          GU(aU.auth, uU, UF);
          const gU = ta(aU.auth, FU);
          return new Ka(aU.auth, "reauthViaPopup", uU, gU, aU).executeNotNull()
        }
        async function Wa(UU, uU, FU) {
          const aU = (0, tU.P)(UU);
          GU(aU.auth, uU, UF);
          const gU = ta(aU.auth, FU);
          return new Ka(aU.auth, "linkViaPopup", uU, gU, aU).executeNotNull()
        }
        class Ka extends Na {
          constructor(UU, uU, FU, tU, aU) {
            super(UU, uU, tU, aU), this.provider = FU, this.authWindow = null, this.pollId = null, Ka.currentPopupAction && Ka.currentPopupAction.cancel(), Ka.currentPopupAction = this
          }
          async executeNotNull() {
            const UU = await this.execute();
            return hU(UU, this.auth, "internal-error"), UU
          }
          async onExecution() {
            yU(1 === this.filter.length, "Popup operations only handle one event");
            const UU = Pt();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], UU), this.authWindow.associatedEvent = UU, this.resolver._originValidation(this.auth).catch((UU => {
              this.reject(UU)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (UU => {
              UU || this.reject(iU(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var UU;
            return (null === (UU = this.authWindow) || void 0 === UU ? void 0 : UU.associatedEvent) || null
          }
          cancel() {
            this.reject(iU(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Ka.currentPopupAction = null
          }
          pollUserCancellation() {
            const UU = () => {
              var uU, FU;
              (null === (FU = null === (uU = this.authWindow) || void 0 === uU ? void 0 : uU.window) || void 0 === FU ? void 0 : FU.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(iU(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(UU, da.get())
            };
            UU()
          }
        }
        Ka.currentPopupAction = null;
        const xa = "pendingRedirect",
          La = new Map;
        class ea extends Na {
          constructor(UU, uU) {
            super(UU, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], uU, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let UU = La.get(this.auth._key());
            if (!UU) {
              try {
                const uU = await async function(UU, uU) {
                  const FU = va(uU),
                    tU = Ca(UU);
                  if (!await tU._isAvailable()) return !1;
                  const aU = "true" === await tU._get(FU);
                  return await tU._remove(FU), aU
                }(this.resolver, this.auth) ? await super.execute() : null;
                UU = () => Promise.resolve(uU)
              } catch (uU) {
                UU = () => Promise.reject(uU)
              }
              La.set(this.auth._key(), UU)
            }
            return this.bypassAuthState || La.set(this.auth._key(), (() => Promise.resolve(null))), UU()
          }
          async onAuthEvent(UU) {
            if ("signInViaRedirect" === UU.type) return super.onAuthEvent(UU);
            if ("unknown" !== UU.type) {
              if (UU.eventId) {
                const uU = await this.auth._redirectUserForId(UU.eventId);
                if (uU) return this.user = uU, super.onAuthEvent(UU);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function ba(UU, uU) {
          return Ca(UU)._set(va(uU), "true")
        }

        function qa(UU, uU) {
          La.set(UU._key(), uU)
        }

        function Ca(UU) {
          return gu(UU._redirectPersistence)
        }

        function va(UU) {
          return Nu(xa, UU.config.apiKey, UU.name)
        }

        function ia(UU, uU, FU) {
          return async function(UU, uU, FU) {
            const tU = Su(UU);
            GU(UU, uU, UF), await tU._initializationPromise;
            const aU = ta(tU, FU);
            return await ba(aU, tU), aU._openRedirect(tU, uU, "signInViaRedirect")
          }(UU, uU, FU)
        }

        function sa(UU, uU, FU) {
          return async function(UU, uU, FU) {
            const aU = (0, tU.P)(UU);
            GU(aU.auth, uU, UF), await aU.auth._initializationPromise;
            const gU = ta(aU.auth, FU);
            await ba(gU, aU.auth);
            const pU = await Ea(aU);
            return gU._openRedirect(aU.auth, uU, "reauthViaRedirect", pU)
          }(UU, uU, FU)
        }

        function Ga(UU, uU, FU) {
          return async function(UU, uU, FU) {
            const aU = (0, tU.P)(UU);
            GU(aU.auth, uU, UF), await aU.auth._initializationPromise;
            const gU = ta(aU.auth, FU);
            await qF(!1, aU, uU.providerId), await ba(gU, aU.auth);
            const pU = await Ea(aU);
            return gU._openRedirect(aU.auth, uU, "linkViaRedirect", pU)
          }(UU, uU, FU)
        }
        async function Pa(UU, uU) {
          return await Su(UU)._initializationPromise, ha(UU, uU, !1)
        }
        async function ha(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const tU = Su(UU),
            aU = ta(tU, uU),
            gU = new ea(tU, aU, FU),
            pU = await gU.execute();
          return pU && !FU && (delete pU.user._redirectEventId, await tU._persistUserIfCurrent(pU.user), await tU._setRedirectUser(null, uU)), pU
        }
        async function Ea(UU) {
          const uU = Pt(`${UU.uid}:::`);
          return UU._redirectEventId = uU, await UU.auth._setRedirectUser(UU), await UU.auth._persistUserIfCurrent(UU), uU
        }
        class ya {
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
            let uU = !1;
            return this.consumers.forEach((FU => {
              this.isEventForConsumer(UU, FU) && (uU = !0, this.sendToConsumer(UU, FU), this.saveEventToCache(UU))
            })), this.hasHandledPotentialRedirect || ! function(UU) {
              switch (UU.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return za(UU);
                default:
                  return !1
              }
            }(UU) || (this.hasHandledPotentialRedirect = !0, uU || (this.queuedRedirectEvent = UU, uU = !0)), uU
          }
          sendToConsumer(UU, uU) {
            var FU;
            if (UU.error && !za(UU)) {
              const tU = (null === (FU = UU.error.code) || void 0 === FU ? void 0 : FU.split("auth/")[1]) || "internal-error";
              uU.onError(iU(this.auth, tU))
            } else uU.onAuthEvent(UU)
          }
          isEventForConsumer(UU, uU) {
            const FU = null === uU.eventId || !!UU.eventId && UU.eventId === uU.eventId;
            return uU.filter.includes(UU.type) && FU
          }
          hasEventBeenHandled(UU) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(ca(UU))
          }
          saveEventToCache(UU) {
            this.cachedEventUids.add(ca(UU)), this.lastProcessedEventTime = Date.now()
          }
        }

        function ca(UU) {
          return [UU.type, UU.eventId, UU.sessionId, UU.tenantId].filter((UU => UU)).join("-")
        }

        function za(UU) {
          let {
            type: uU,
            error: FU
          } = UU;
          return "unknown" === uU && "auth/no-auth-event" === (null === FU || void 0 === FU ? void 0 : FU.code)
        }
        const Ja = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Sa = /^https?/;
        async function Za(UU) {
          if (UU.config.emulator) return;
          const {
            authorizedDomains: uU
          } = await async function(UU) {
            return kU(UU, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(UU);
          for (const tU of uU) try {
            if (ja(tU)) return
          } catch (FU) {}
          vU(UU, "unauthorized-domain")
        }

        function ja(UU) {
          const uU = cU(),
            {
              protocol: FU,
              hostname: tU
            } = new URL(uU);
          if (UU.startsWith("chrome-extension://")) {
            const aU = new URL(UU);
            return "" === aU.hostname && "" === tU ? "chrome-extension:" === FU && UU.replace("chrome-extension://", "") === uU.replace("chrome-extension://", "") : "chrome-extension:" === FU && aU.hostname === tU
          }
          if (!Sa.test(FU)) return !1;
          if (Ja.test(UU)) return tU === UU;
          const aU = UU.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + aU + "|" + aU + ")$", "i").test(tU)
        }
        const Qa = new SU(3e4, 6e4);

        function ra() {
          const UU = Et().___jsl;
          if (null === UU || void 0 === UU ? void 0 : UU.H)
            for (const uU of Object.keys(UU.H))
              if (UU.H[uU].r = UU.H[uU].r || [], UU.H[uU].L = UU.H[uU].L || [], UU.H[uU].r = [...UU.H[uU].L], UU.CP)
                for (let FU = 0; FU < UU.CP.length; FU++) UU.CP[FU] = null
        }
        let Ia = null;

        function ka(UU) {
          return Ia = Ia || function(UU) {
            return new Promise(((uU, FU) => {
              var tU, aU, gU;

              function pU() {
                ra(), gapi.load("gapi.iframes", {
                  callback: () => {
                    uU(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    ra(), FU(iU(UU, "network-request-failed"))
                  },
                  timeout: Qa.get()
                })
              }
              if (null === (aU = null === (tU = Et().gapi) || void 0 === tU ? void 0 : tU.iframes) || void 0 === aU ? void 0 : aU.Iframe) uU(gapi.iframes.getContext());
              else {
                if (!(null === (gU = Et().gapi) || void 0 === gU ? void 0 : gU.load)) {
                  const uU = Eu("iframefcb");
                  return Et()[uU] = () => {
                    gapi.load ? pU() : FU(iU(UU, "network-request-failed"))
                  }, hu(`https://apis.google.com/js/api.js?onload=${uU}`).catch((UU => FU(UU)))
                }
                pU()
              }
            })).catch((UU => {
              throw Ia = null, UU
            }))
          }(UU), Ia
        }
        const Ba = new SU(5e3, 15e3),
          Ma = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Xa = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Ra(UU) {
          const uU = UU.config;
          hU(uU.authDomain, UU, "auth-domain-config-required");
          const FU = uU.emulator ? ZU(uU, "emulator/auth/iframe") : `https://${UU.config.authDomain}/__/auth/iframe`,
            gU = {
              apiKey: uU.apiKey,
              appName: UU.name,
              v: aU.e
            },
            pU = Xa.get(UU.config.apiHost);
          pU && (gU.eid = pU);
          const nU = UU._getFrameworks();
          return nU.length && (gU.fw = nU.join(",")), `${FU}?${(0,tU.eb)(gU).slice(1)}`
        }
        const fa = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class la {
          constructor(UU) {
            this.window = UU, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (UU) {}
          }
        }

        function Oa(UU, uU, FU) {
          let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const pU = Math.max((window.screen.availHeight - gU) / 2, 0).toString(),
            nU = Math.max((window.screen.availWidth - aU) / 2, 0).toString();
          let NU = "";
          const dU = Object.assign(Object.assign({}, fa), {
              width: aU.toString(),
              height: gU.toString(),
              top: pU,
              left: nU
            }),
            AU = (0, tU.Q)().toLowerCase();
          FU && (NU = Ku(AU) ? "_blank" : FU), ou(AU) && (uU = uU || "http://localhost", dU.scrollbars = "yes");
          const oU = Object.entries(dU).reduce(((UU, uU) => {
            let [FU, tU] = uU;
            return `${UU}${FU}=${tU},`
          }), "");
          if (function() {
              var UU;
              return qu(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.Q)()) && !!(null === (UU = window.navigator) || void 0 === UU ? void 0 : UU.standalone)
            }(AU) && "_self" !== NU) return function(UU, uU) {
            const FU = document.createElement("a");
            FU.href = UU, FU.target = uU;
            const tU = document.createEvent("MouseEvent");
            tU.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), FU.dispatchEvent(tU)
          }(uU || "", NU), new la(null);
          const WU = window.open(uU || "", NU, oU);
          hU(WU, UU, "popup-blocked");
          try {
            WU.focus()
          } catch (KU) {}
          return new la(WU)
        }
        const Ta = "__/auth/handler",
          Ha = "emulator/auth/handler",
          ma = encodeURIComponent("fac");
        async function wa(UU, uU, FU, gU, pU, nU) {
            hU(UU.config.authDomain, UU, "auth-domain-config-required"), hU(UU.config.apiKey, UU, "invalid-api-key");
            const NU = {
              apiKey: UU.config.apiKey,
              appName: UU.name,
              authType: FU,
              redirectUrl: gU,
              v: aU.e,
              eventId: pU
            };
            if (uU instanceof UF) {
              uU.setDefaultLanguage(UU.languageCode), NU.providerId = uU.providerId || "", (0, tU.T)(uU.getCustomParameters()) || (NU.customParameters = JSON.stringify(uU.getCustomParameters()));
              for (const [UU, uU] of Object.entries(nU || {})) NU[UU] = uU
            }
            if (uU instanceof uF) {
              const UU = uU.getScopes().filter((UU => "" !== UU));
              UU.length > 0 && (NU.scopes = UU.join(","))
            }
            UU.tenantId && (NU.tid = UU.tenantId);
            const dU = NU;
            for (const tU of Object.keys(dU)) void 0 === dU[tU] && delete dU[tU];
            const AU = await UU._getAppCheckToken(),
              oU = AU ? `#${ma}=${encodeURIComponent(AU)}` : "";
            return `${function(UU){let{config:uU}=UU;if(!uU.emulator)return`
            https: //${uU.authDomain}/${Ta}`;return ZU(uU,Ha)}(UU)}?${(0,tU.eb)(dU).slice(1)}${oU}`}const Ya="webStorageSupport";const Va=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=st,this._completeRedirectFn=ha,this._overrideRedirectResult=qa}async _openPopup(UU,uU,FU,tU){var aU;yU(null===(aU=this.eventManagers[UU._key()])||void 0===aU?void 0:aU.manager,"_initialize() not called before _openPopup()");return Oa(UU,await wa(UU,uU,FU,cU(),tU),Pt())}async _openRedirect(UU,uU,FU,tU){await this._originValidation(UU);return function(UU){Et().location.href=UU}(await wa(UU,uU,FU,cU(),tU)),new Promise((()=>{}))}_initialize(UU){const uU=UU._key();if(this.eventManagers[uU]){const{manager:UU,promise:FU}=this.eventManagers[uU];return UU?Promise.resolve(UU):(yU(FU,"If manager is not set, promise should be"),FU)}const FU=this.initAndGetManager(UU);return this.eventManagers[uU]={promise:FU},FU.catch((()=>{delete this.eventManagers[uU]})),FU}async initAndGetManager(UU){const uU=await async function(UU){const uU=await ka(UU),FU=Et().gapi;return hU(FU,UU,"internal-error"),uU.open({where:document.body,url:Ra(UU),messageHandlersFilter:FU.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Ma,dontclear:!0},(uU=>new Promise((async(FU,tU)=>{await uU.restyle({setHideOnLeave:!1});const aU=iU(UU,"network-request-failed"),gU=Et().setTimeout((()=>{tU(aU)}),Ba.get());function pU(){Et().clearTimeout(gU),FU(uU)}uU.ping(pU).then(pU,(()=>{tU(aU)}))}))))}(UU),FU=new ya(UU);return uU.register("authEvent",(uU=>{hU(null===uU||void 0===uU?void 0:uU.authEvent,UU,"invalid-auth-event");return{status:FU.onEvent(uU.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[UU._key()]={manager:FU},this.iframes[UU._key()]=uU,FU}_isIframeWebStorageSupported(UU,uU){this.iframes[UU._key()].send(Ya,{type:Ya},(FU=>{var tU;const aU=null===(tU=null===FU||void 0===FU?void 0:FU[0])||void 0===tU?void 0:tU[Ya];void 0!==aU&&uU(!!aU),vU(UU,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(UU){const uU=UU._key();return this.originValidationPromises[uU]||(this.originValidationPromises[uU]=Za(UU)),this.originValidationPromises[uU]}get _shouldInitProactively(){return Cu()||Wu()||qu()}};class Da{constructor(UU){this.factorId=UU}_process(UU,uU,FU){switch(uU.type){case"enroll":return this._finalizeEnroll(UU,uU.credential,FU);case"signin":return this._finalizeSignIn(UU,uU.credential);default:return EU("unexpected MultiFactorSessionType")}}}class Ug extends Da{constructor(UU){super("phone"),this.credential=UU}static _fromCredential(UU){return new Ug(UU)}_finalizeEnroll(UU,uU,FU){return function(UU,uU){return kU(UU,"POST","/v2/accounts/mfaEnrollment:finalize",IU(UU,uU))}(UU,{idToken:uU,displayName:FU,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(UU,uU){return function(UU,uU){return kU(UU,"POST","/v2/accounts/mfaSignIn:finalize",IU(UU,uU))}(UU,{mfaPendingCredential:uU,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class ug{constructor(){}static assertion(UU){return Ug._fromCredential(UU)}}ug.FACTOR_ID="phone";class Fg{static assertionForEnrollment(UU,uU){return tg._fromSecret(UU,uU)}static assertionForSignIn(UU,uU){return tg._fromEnrollmentId(UU,uU)}static async generateSecret(UU){const uU=UU;hU("undefined"!==typeof uU.auth,"internal-error");const FU=await(tU=uU.auth,aU={idToken:uU.credential,totpEnrollmentInfo:{}},kU(tU,"POST","/v2/accounts/mfaEnrollment:start",IU(tU,aU)));var tU,aU;return ag._fromStartTotpMfaEnrollmentResponse(FU,uU.auth)}}Fg.FACTOR_ID="totp";class tg extends Da{constructor(UU,uU,FU){super("totp"),this.otp=UU,this.enrollmentId=uU,this.secret=FU}static _fromSecret(UU,uU){return new tg(uU,void 0,UU)}static _fromEnrollmentId(UU,uU){return new tg(uU,UU)}async _finalizeEnroll(UU,uU,FU){return hU("undefined"!==typeof this.secret,UU,"argument-error"),function(UU,uU){return kU(UU,"POST","/v2/accounts/mfaEnrollment:finalize",IU(UU,uU))}(UU,{idToken:uU,displayName:FU,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(UU,uU){hU(void 0!==this.enrollmentId&&void 0!==this.otp,UU,"argument-error");const FU={verificationCode:this.otp};return function(UU,uU){return kU(UU,"POST","/v2/accounts/mfaSignIn:finalize",IU(UU,uU))}(UU,{mfaPendingCredential:uU,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:FU})}}class ag{constructor(UU,uU,FU,tU,aU,gU,pU){this.sessionInfo=gU,this.auth=pU,this.secretKey=UU,this.hashingAlgorithm=uU,this.codeLength=FU,this.codeIntervalSeconds=tU,this.enrollmentCompletionDeadline=aU}static _fromStartTotpMfaEnrollmentResponse(UU,uU){return new ag(UU.totpSessionInfo.sharedSecretKey,UU.totpSessionInfo.hashingAlgorithm,UU.totpSessionInfo.verificationCodeLength,UU.totpSessionInfo.periodSec,new Date(UU.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),UU.totpSessionInfo.sessionInfo,uU)}_makeTotpVerificationInfo(UU){return{sessionInfo:this.sessionInfo,verificationCode:UU}}generateQrCodeUrl(UU,uU){var FU;let tU=!1;return(gg(UU)||gg(uU))&&(tU=!0),tU&&(gg(UU)&&(UU=(null===(FU=this.auth.currentUser)||void 0===FU?void 0:FU.email)||"unknownuser"),gg(uU)&&(uU=this.auth.name)),`otpauth://totp/${uU}:${UU}?secret=${this.secretKey}&issuer=${uU}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function gg(UU){return"undefined"===typeof UU||0===(null===UU||void 0===UU?void 0:UU.length)}var pg="@firebase/auth",ng="0.23.2";class Ng{constructor(UU){this.auth=UU,this.internalListeners=new Map}getUid(){var UU;return this.assertAuthConfigured(),(null===(UU=this.auth.currentUser)||void 0===UU?void 0:UU.uid)||null}async getToken(UU){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(UU)}}addAuthTokenListener(UU){if(this.assertAuthConfigured(),this.internalListeners.has(UU))return;const uU=this.auth.onIdTokenChanged((uU=>{UU((null===uU||void 0===uU?void 0:uU.stsTokenManager.accessToken)||null)}));this.internalListeners.set(UU,uU),this.updateProactiveRefresh()}removeAuthTokenListener(UU){this.assertAuthConfigured();const uU=this.internalListeners.get(UU);uU&&(this.internalListeners.delete(UU),uU(),this.updateProactiveRefresh())}assertAuthConfigured(){hU(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const dg=(0,tU.L)("authIdTokenMaxAge")||300;let Ag=null;const og=UU=>async uU=>{const FU=uU&&await uU.getIdTokenResult(),tU=FU&&((new Date).getTime()-Date.parse(FU.issuedAtTime))/1e3;if(tU&&tU>dg)return;const aU=null===FU||void 0===FU?void 0:FU.token;Ag!==aU&&(Ag=aU,await fetch(UU,{method:aU?"POST":"DELETE",headers:aU?{Authorization:`Bearer ${aU}`}:{}}))};function Wg(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,aU.L)();const uU=(0,aU.w)(UU,"auth");if(uU.isInitialized())return uU.getImmediate();const FU=ju(UU,{popupRedirectResolver:Va,persistence:[kt,vt,st]}),gU=(0,tU.L)("authTokenSyncURL");if(gU){const UU=og(gU);gt(FU,UU,(()=>UU(FU.currentUser))),tt(FU,(uU=>UU(uU)))}const pU=(0,tU.K)("auth");return pU&&Qu(FU,`http://${pU}`),FU}var Kg;Kg="Browser",(0,aU.y)(new nU.i("auth",((UU,uU)=>{let{options:FU}=uU;const tU=UU.getProvider("app").getImmediate(),aU=UU.getProvider("heartbeat"),gU=UU.getProvider("app-check-internal"),{apiKey:pU,authDomain:nU}=tU.options;hU(pU&&!pU.includes(":"),"invalid-api-key",{appName:tU.name});const NU={apiKey:pU,authDomain:nU,clientPlatform:Kg,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:vu(Kg)},dU=new Ju(tU,aU,gU,NU);return function(UU,uU){const FU=(null===uU||void 0===uU?void 0:uU.persistence)||[],tU=(Array.isArray(FU)?FU:[FU]).map(gu);(null===uU||void 0===uU?void 0:uU.errorMap)&&UU._updateErrorMap(uU.errorMap),UU._initializeWithPersistence(tU,null===uU||void 0===uU?void 0:uU.popupRedirectResolver)}(dU,FU),dU}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((UU,uU,FU)=>{UU.getProvider("auth-internal").initialize()}))),(0,aU.y)(new nU.i("auth-internal",(UU=>(UU=>new Ng(UU))(Su(UU.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,aU.W)(pg,ng,function(UU){switch(UU){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Kg)),(0,aU.W)(pg,ng,"esm2017")}};Object.freeze(modules);for(const UU in modules)Object.freeze(modules[UU]);