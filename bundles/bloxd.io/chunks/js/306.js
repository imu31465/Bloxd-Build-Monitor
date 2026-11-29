/*! For license information please see rsoc6a.306.92c4abca.chunk.js.LICENSE.txt */
export const id = 306;
export const ids = [306];
export const modules = {
    42509: (XX, RX, CX) => {
        CX.r(RX), CX.d(RX, {
          ActionCodeOperation: () => hX,
          ActionCodeURL: () => ER,
          AuthCredential: () => vR,
          AuthErrorCodes: () => bX,
          EmailAuthCredential: () => wR,
          EmailAuthProvider: () => rR,
          FacebookAuthProvider: () => fC,
          FactorId: () => iX,
          GithubAuthProvider: () => nC,
          GoogleAuthProvider: () => aC,
          OAuthCredential: () => sR,
          OAuthProvider: () => CC,
          OperationType: () => dX,
          PhoneAuthCredential: () => gR,
          PhoneAuthProvider: () => fa,
          PhoneMultiFactorGenerator: () => Cn,
          ProviderId: () => LX,
          RecaptchaVerifier: () => gf,
          SAMLAuthProvider: () => oC,
          SignInMethod: () => cX,
          TotpMultiFactorGenerator: () => fn,
          TotpSecret: () => nn,
          TwitterAuthProvider: () => iC,
          applyActionCode: () => UC,
          beforeAuthStateChanged: () => af,
          browserLocalPersistence: () => jf,
          browserPopupRedirectResolver: () => ra,
          browserSessionPersistence: () => zf,
          checkActionCode: () => FC,
          confirmPasswordReset: () => MC,
          connectAuthEmulator: () => yR,
          createUserWithEmailAndPassword: () => yC,
          debugErrorMap: () => GX,
          deleteUser: () => df,
          fetchSignInMethodsForEmail: () => qC,
          getAdditionalUserInfo: () => Xf,
          getAuth: () => Nn,
          getIdToken: () => wX,
          getIdTokenResult: () => HX,
          getMultiFactorResolver: () => Gf,
          getRedirectResult: () => Za,
          inMemoryPersistence: () => oR,
          indexedDBLocalPersistence: () => Kf,
          initializeAuth: () => xR,
          initializeRecaptchaConfig: () => Cf,
          isSignInWithEmailLink: () => vC,
          linkWithCredential: () => SC,
          linkWithPhoneNumber: () => rf,
          linkWithPopup: () => Pa,
          linkWithRedirect: () => Wa,
          multiFactor: () => bf,
          onAuthStateChanged: () => nf,
          onIdTokenChanged: () => ff,
          parseActionCodeURL: () => tR,
          prodErrorMap: () => NX,
          reauthenticateWithCredential: () => zC,
          reauthenticateWithPhoneNumber: () => Xa,
          reauthenticateWithPopup: () => ha,
          reauthenticateWithRedirect: () => za,
          reload: () => XR,
          sendEmailVerification: () => lC,
          sendPasswordResetEmail: () => VC,
          sendSignInLinkToEmail: () => mC,
          setPersistence: () => Rf,
          signInAnonymously: () => hC,
          signInWithCredential: () => jC,
          signInWithCustomToken: () => WC,
          signInWithEmailAndPassword: () => kC,
          signInWithEmailLink: () => KC,
          signInWithPhoneNumber: () => tf,
          signInWithPopup: () => da,
          signInWithRedirect: () => Sa,
          signOut: () => Lf,
          unlink: () => eC,
          updateCurrentUser: () => of,
          updateEmail: () => IC,
          updatePassword: () => wC,
          updatePhoneNumber: () => Ca,
          updateProfile: () => DC,
          useDeviceLanguage: () => Af,
          verifyBeforeUpdateEmail: () => YC,
          verifyPasswordResetCode: () => xC
        });
        var fX = CX(42497),
          aX = CX(42486);

        function nX(XX, RX) {
          var CX = {};
          for (var fX in XX) Object.prototype.hasOwnProperty.call(XX, fX) && RX.indexOf(fX) < 0 && (CX[fX] = XX[fX]);
          if (null != XX && "function" === typeof Object.getOwnPropertySymbols) {
            var aX = 0;
            for (fX = Object.getOwnPropertySymbols(XX); aX < fX.length; aX++) RX.indexOf(fX[aX]) < 0 && Object.prototype.propertyIsEnumerable.call(XX, fX[aX]) && (CX[fX[aX]] = XX[fX[aX]])
          }
          return CX
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var AX = CX(42502),
          oX = CX(42491);
        const iX = {
            PHONE: "phone",
            TOTP: "totp"
          },
          LX = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          cX = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          dX = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          hX = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function PX() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const GX = function() {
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
          NX = PX,
          eX = new fX.g("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          bX = {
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
          QX = new AX.g("@firebase/auth");

        function TX(XX) {
          if (QX.logLevel <= AX.d.ERROR) {
            for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
            QX.error(`Auth (${aX.f}): ${XX}`, ...CX)
          }
        }

        function uX(XX) {
          for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
          throw WX(XX, ...CX)
        }

        function jX(XX) {
          for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
          return WX(XX, ...CX)
        }

        function SX(XX, RX, CX) {
          const aX = Object.assign(Object.assign({}, NX()), {
            [RX]: CX
          });
          return new fX.g("auth", "Firebase", aX).create(RX, {
            appName: XX.name
          })
        }

        function zX(XX, RX, CX) {
          if (!(RX instanceof CX)) throw CX.name !== RX.constructor.name && uX(XX, "argument-error"), SX(XX, "argument-error", `Type of ${RX.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function WX(XX) {
          for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
          if ("string" !== typeof XX) {
            const RX = CX[0],
              fX = [...CX.slice(1)];
            return fX[0] && (fX[0].appName = XX.name), XX._errorFactory.create(RX, ...fX)
          }
          return eX.create(XX, ...CX)
        }

        function ZX(XX, RX) {
          if (!XX) {
            for (var CX = arguments.length, fX = new Array(CX > 2 ? CX - 2 : 0), aX = 2; aX < CX; aX++) fX[aX - 2] = arguments[aX];
            throw WX(RX, ...fX)
          }
        }

        function JX(XX) {
          const RX = "INTERNAL ASSERTION FAILED: " + XX;
          throw TX(RX), new Error(RX)
        }

        function pX(XX, RX) {
          XX || JX(RX)
        }

        function BX() {
          var XX;
          return "undefined" !== typeof self && (null === (XX = self.location) || void 0 === XX ? void 0 : XX.href) || ""
        }

        function VX() {
          return "http:" === MX() || "https:" === MX()
        }

        function MX() {
          var XX;
          return "undefined" !== typeof self && (null === (XX = self.location) || void 0 === XX ? void 0 : XX.protocol) || null
        }
        class UX {
          constructor(XX, RX) {
            this.shortDelay = XX, this.longDelay = RX, pX(RX > XX, "Short delay should be less than long delay!"), this.isMobile = (0, fX.gb)() || (0, fX.ib)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (VX() || (0, fX.W)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function FX(XX, RX) {
          pX(XX.emulator, "Emulator should always be set here");
          const {
            url: CX
          } = XX.emulator;
          return RX ? `${CX}${RX.startsWith("/")?RX.slice(1):RX}` : CX
        }
        class xX {
          static initialize(XX, RX, CX) {
            this.fetchImpl = XX, RX && (this.headersImpl = RX), CX && (this.responseImpl = CX)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void JX("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void JX("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void JX("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const yX = {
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
          kX = new UX(3e4, 6e4);

        function mX(XX, RX) {
          return XX.tenantId && !RX.tenantId ? Object.assign(Object.assign({}, RX), {
            tenantId: XX.tenantId
          }) : RX
        }
        async function vX(XX, RX, CX, aX) {
          return KX(XX, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let nX = {},
              AX = {};
            aX && ("GET" === RX ? AX = aX : nX = {
              body: JSON.stringify(aX)
            });
            const oX = (0, fX.mb)(Object.assign({
                key: XX.config.apiKey
              }, AX)).slice(1),
              iX = await XX._getAdditionalHeaders();
            return iX["Content-Type"] = "application/json", XX.languageCode && (iX["X-Firebase-Locale"] = XX.languageCode), xX.fetch()(lX(XX, XX.config.apiHost, CX, oX), Object.assign({
              method: RX,
              headers: iX,
              referrerPolicy: "no-referrer"
            }, nX))
          }))
        }
        async function KX(XX, RX, CX) {
          XX._canInitEmulator = !1;
          const aX = Object.assign(Object.assign({}, yX), RX);
          try {
            const RX = new YX(XX),
              fX = await Promise.race([CX(), RX.promise]);
            RX.clearNetworkTimeout();
            const nX = await fX.json();
            if ("needConfirmation" in nX) throw DX(XX, "account-exists-with-different-credential", nX);
            if (fX.ok && !("errorMessage" in nX)) return nX;
            {
              const RX = fX.ok ? nX.errorMessage : nX.error.message,
                [CX, AX] = RX.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === CX) throw DX(XX, "credential-already-in-use", nX);
              if ("EMAIL_EXISTS" === CX) throw DX(XX, "email-already-in-use", nX);
              if ("USER_DISABLED" === CX) throw DX(XX, "user-disabled", nX);
              const oX = aX[CX] || CX.toLowerCase().replace(/[_\s]+/g, "-");
              if (AX) throw SX(XX, oX, AX);
              uX(XX, oX)
            }
          } catch (nX) {
            if (nX instanceof fX.i) throw nX;
            uX(XX, "network-request-failed", {
              message: String(nX)
            })
          }
        }
        async function qX(XX, RX, CX, fX) {
          let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const nX = await vX(XX, RX, CX, fX, aX);
          return "mfaPendingCredential" in nX && uX(XX, "multi-factor-auth-required", {
            _serverResponse: nX
          }), nX
        }

        function lX(XX, RX, CX, fX) {
          const aX = `${RX}${CX}?${fX}`;
          return XX.config.emulator ? FX(XX.config, aX) : `${XX.config.apiScheme}://${aX}`
        }
        class YX {
          constructor(XX) {
            this.auth = XX, this.timer = null, this.promise = new Promise(((XX, RX) => {
              this.timer = setTimeout((() => RX(jX(this.auth, "network-request-failed"))), kX.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function DX(XX, RX, CX) {
          const fX = {
            appName: XX.name
          };
          CX.email && (fX.email = CX.email), CX.phoneNumber && (fX.phoneNumber = CX.phoneNumber);
          const aX = jX(XX, RX, fX);
          return aX.customData._tokenResponse = CX, aX
        }

        function IX(XX) {
          if (XX) try {
            const RX = new Date(Number(XX));
            if (!isNaN(RX.getTime())) return RX.toUTCString()
          } catch (RX) {}
        }

        function wX(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, fX.Q)(XX).getIdToken(RX)
        }
        async function HX(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const CX = (0, fX.Q)(XX),
            aX = await CX.getIdToken(RX),
            nX = OX(aX);
          ZX(nX && nX.exp && nX.auth_time && nX.iat, CX.auth, "internal-error");
          const AX = "object" === typeof nX.firebase ? nX.firebase : void 0,
            oX = null === AX || void 0 === AX ? void 0 : AX.sign_in_provider;
          return {
            claims: nX,
            token: aX,
            authTime: IX(sX(nX.auth_time)),
            issuedAtTime: IX(sX(nX.iat)),
            expirationTime: IX(sX(nX.exp)),
            signInProvider: oX || null,
            signInSecondFactor: (null === AX || void 0 === AX ? void 0 : AX.sign_in_second_factor) || null
          }
        }

        function sX(XX) {
          return 1e3 * Number(XX)
        }

        function OX(XX) {
          const [RX, CX, aX] = XX.split(".");
          if (void 0 === RX || void 0 === CX || void 0 === aX) return TX("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const XX = (0, fX.p)(CX);
            return XX ? JSON.parse(XX) : (TX("Failed to decode base64 JWT payload"), null)
          } catch (nX) {
            return TX("Caught error parsing JWT payload as JSON", null === nX || void 0 === nX ? void 0 : nX.toString()), null
          }
        }
        async function gX(XX, RX) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return RX;
          try {
            return await RX
          } catch (CX) {
            throw CX instanceof fX.i && function(XX) {
              let {
                code: RX
              } = XX;
              return "auth/user-disabled" === RX || "auth/user-token-expired" === RX
            }(CX) && XX.auth.currentUser === XX && await XX.auth.signOut(), CX
          }
        }
        class EX {
          constructor(XX) {
            this.user = XX, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(XX) {
            var RX;
            if (XX) {
              const XX = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), XX
            } {
              this.errorBackoff = 3e4;
              const XX = (null !== (RX = this.user.stsTokenManager.expirationTime) && void 0 !== RX ? RX : 0) - Date.now() - 3e5;
              return Math.max(0, XX)
            }
          }
          schedule() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const RX = this.getInterval(XX);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), RX)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (XX) {
              return void("auth/network-request-failed" === (null === XX || void 0 === XX ? void 0 : XX.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class tX {
          constructor(XX, RX) {
            this.createdAt = XX, this.lastLoginAt = RX, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = IX(this.lastLoginAt), this.creationTime = IX(this.createdAt)
          }
          _copy(XX) {
            this.createdAt = XX.createdAt, this.lastLoginAt = XX.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function rX(XX) {
          var RX;
          const CX = XX.auth,
            fX = await XX.getIdToken(),
            aX = await gX(XX, async function(XX, RX) {
              return vX(XX, "POST", "/v1/accounts:lookup", RX)
            }(CX, {
              idToken: fX
            }));
          ZX(null === aX || void 0 === aX ? void 0 : aX.users.length, CX, "internal-error");
          const AX = aX.users[0];
          XX._notifyReloadListener(AX);
          const oX = (null === (RX = AX.providerUserInfo) || void 0 === RX ? void 0 : RX.length) ? AX.providerUserInfo.map((XX => {
            var {
              providerId: RX
            } = XX, CX = nX(XX, ["providerId"]);
            return {
              providerId: RX,
              uid: CX.rawId || "",
              displayName: CX.displayName || null,
              email: CX.email || null,
              phoneNumber: CX.phoneNumber || null,
              photoURL: CX.photoUrl || null
            }
          })) : [];
          const iX = (LX = XX.providerData, cX = oX, [...LX.filter((XX => !cX.some((RX => RX.providerId === XX.providerId)))), ...cX]);
          var LX, cX;
          const dX = XX.isAnonymous,
            hX = !(XX.email && AX.passwordHash) && !(null === iX || void 0 === iX ? void 0 : iX.length),
            PX = !!dX && hX,
            GX = {
              uid: AX.localId,
              displayName: AX.displayName || null,
              photoURL: AX.photoUrl || null,
              email: AX.email || null,
              emailVerified: AX.emailVerified || !1,
              phoneNumber: AX.phoneNumber || null,
              tenantId: AX.tenantId || null,
              providerData: iX,
              metadata: new tX(AX.createdAt, AX.lastLoginAt),
              isAnonymous: PX
            };
          Object.assign(XX, GX)
        }
        async function XR(XX) {
          const RX = (0, fX.Q)(XX);
          await rX(RX), await RX.auth._persistUserIfCurrent(RX), RX.auth._notifyListenersIfCurrent(RX)
        }
        class RR {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(XX) {
            ZX(XX.idToken, "internal-error"), ZX("undefined" !== typeof XX.idToken, "internal-error"), ZX("undefined" !== typeof XX.refreshToken, "internal-error");
            const RX = "expiresIn" in XX && "undefined" !== typeof XX.expiresIn ? Number(XX.expiresIn) : function(XX) {
              const RX = OX(XX);
              return ZX(RX, "internal-error"), ZX("undefined" !== typeof RX.exp, "internal-error"), ZX("undefined" !== typeof RX.iat, "internal-error"), Number(RX.exp) - Number(RX.iat)
            }(XX.idToken);
            this.updateTokensAndExpiration(XX.idToken, XX.refreshToken, RX)
          }
          async getToken(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return ZX(!this.accessToken || this.refreshToken, XX, "user-token-expired"), RX || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(XX, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(XX, RX) {
            const {
              accessToken: CX,
              refreshToken: aX,
              expiresIn: nX
            } = await async function(XX, RX) {
              const CX = await KX(XX, {}, (async () => {
                const CX = (0, fX.mb)({
                    grant_type: "refresh_token",
                    refresh_token: RX
                  }).slice(1),
                  {
                    tokenApiHost: aX,
                    apiKey: nX
                  } = XX.config,
                  AX = lX(XX, aX, "/v1/token", `key=${nX}`),
                  oX = await XX._getAdditionalHeaders();
                return oX["Content-Type"] = "application/x-www-form-urlencoded", xX.fetch()(AX, {
                  method: "POST",
                  headers: oX,
                  body: CX
                })
              }));
              return {
                accessToken: CX.access_token,
                expiresIn: CX.expires_in,
                refreshToken: CX.refresh_token
              }
            }(XX, RX);
            this.updateTokensAndExpiration(CX, aX, Number(nX))
          }
          updateTokensAndExpiration(XX, RX, CX) {
            this.refreshToken = RX || null, this.accessToken = XX || null, this.expirationTime = Date.now() + 1e3 * CX
          }
          static fromJSON(XX, RX) {
            const {
              refreshToken: CX,
              accessToken: fX,
              expirationTime: aX
            } = RX, nX = new RR;
            return CX && (ZX("string" === typeof CX, "internal-error", {
              appName: XX
            }), nX.refreshToken = CX), fX && (ZX("string" === typeof fX, "internal-error", {
              appName: XX
            }), nX.accessToken = fX), aX && (ZX("number" === typeof aX, "internal-error", {
              appName: XX
            }), nX.expirationTime = aX), nX
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(XX) {
            this.accessToken = XX.accessToken, this.refreshToken = XX.refreshToken, this.expirationTime = XX.expirationTime
          }
          _clone() {
            return Object.assign(new RR, this.toJSON())
          }
          _performRefresh() {
            return JX("not implemented")
          }
        }

        function CR(XX, RX) {
          ZX("string" === typeof XX || "undefined" === typeof XX, "internal-error", {
            appName: RX
          })
        }
        class fR {
          constructor(XX) {
            var {
              uid: RX,
              auth: CX,
              stsTokenManager: fX
            } = XX, aX = nX(XX, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new EX(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = RX, this.auth = CX, this.stsTokenManager = fX, this.accessToken = fX.accessToken, this.displayName = aX.displayName || null, this.email = aX.email || null, this.emailVerified = aX.emailVerified || !1, this.phoneNumber = aX.phoneNumber || null, this.photoURL = aX.photoURL || null, this.isAnonymous = aX.isAnonymous || !1, this.tenantId = aX.tenantId || null, this.providerData = aX.providerData ? [...aX.providerData] : [], this.metadata = new tX(aX.createdAt || void 0, aX.lastLoginAt || void 0)
          }
          async getIdToken(XX) {
            const RX = await gX(this, this.stsTokenManager.getToken(this.auth, XX));
            return ZX(RX, this.auth, "internal-error"), this.accessToken !== RX && (this.accessToken = RX, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), RX
          }
          getIdTokenResult(XX) {
            return HX(this, XX)
          }
          reload() {
            return XR(this)
          }
          _assign(XX) {
            this !== XX && (ZX(this.uid === XX.uid, this.auth, "internal-error"), this.displayName = XX.displayName, this.photoURL = XX.photoURL, this.email = XX.email, this.emailVerified = XX.emailVerified, this.phoneNumber = XX.phoneNumber, this.isAnonymous = XX.isAnonymous, this.tenantId = XX.tenantId, this.providerData = XX.providerData.map((XX => Object.assign({}, XX))), this.metadata._copy(XX.metadata), this.stsTokenManager._assign(XX.stsTokenManager))
          }
          _clone(XX) {
            const RX = new fR(Object.assign(Object.assign({}, this), {
              auth: XX,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return RX.metadata._copy(this.metadata), RX
          }
          _onReload(XX) {
            ZX(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = XX, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(XX) {
            this.reloadListener ? this.reloadListener(XX) : this.reloadUserInfo = XX
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              CX = !1;
            XX.idToken && XX.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(XX), CX = !0), RX && await rX(this), await this.auth._persistUserIfCurrent(this), CX && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const XX = await this.getIdToken();
            return await gX(this, async function(XX, RX) {
              return vX(XX, "POST", "/v1/accounts:delete", RX)
            }(this.auth, {
              idToken: XX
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
              providerData: this.providerData.map((XX => Object.assign({}, XX))),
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
          static _fromJSON(XX, RX) {
            var CX, fX, aX, nX, AX, oX, iX, LX;
            const cX = null !== (CX = RX.displayName) && void 0 !== CX ? CX : void 0,
              dX = null !== (fX = RX.email) && void 0 !== fX ? fX : void 0,
              hX = null !== (aX = RX.phoneNumber) && void 0 !== aX ? aX : void 0,
              PX = null !== (nX = RX.photoURL) && void 0 !== nX ? nX : void 0,
              GX = null !== (AX = RX.tenantId) && void 0 !== AX ? AX : void 0,
              NX = null !== (oX = RX._redirectEventId) && void 0 !== oX ? oX : void 0,
              eX = null !== (iX = RX.createdAt) && void 0 !== iX ? iX : void 0,
              bX = null !== (LX = RX.lastLoginAt) && void 0 !== LX ? LX : void 0,
              {
                uid: QX,
                emailVerified: TX,
                isAnonymous: uX,
                providerData: jX,
                stsTokenManager: SX
              } = RX;
            ZX(QX && SX, XX, "internal-error");
            const zX = RR.fromJSON(this.name, SX);
            ZX("string" === typeof QX, XX, "internal-error"), CR(cX, XX.name), CR(dX, XX.name), ZX("boolean" === typeof TX, XX, "internal-error"), ZX("boolean" === typeof uX, XX, "internal-error"), CR(hX, XX.name), CR(PX, XX.name), CR(GX, XX.name), CR(NX, XX.name), CR(eX, XX.name), CR(bX, XX.name);
            const WX = new fR({
              uid: QX,
              auth: XX,
              email: dX,
              emailVerified: TX,
              displayName: cX,
              isAnonymous: uX,
              photoURL: PX,
              phoneNumber: hX,
              tenantId: GX,
              stsTokenManager: zX,
              createdAt: eX,
              lastLoginAt: bX
            });
            return jX && Array.isArray(jX) && (WX.providerData = jX.map((XX => Object.assign({}, XX)))), NX && (WX._redirectEventId = NX), WX
          }
          static async _fromIdTokenResponse(XX, RX) {
            let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const fX = new RR;
            fX.updateFromServerResponse(RX);
            const aX = new fR({
              uid: RX.localId,
              auth: XX,
              stsTokenManager: fX,
              isAnonymous: CX
            });
            return await rX(aX), aX
          }
        }
        const aR = new Map;

        function nR(XX) {
          pX(XX instanceof Function, "Expected a class definition");
          let RX = aR.get(XX);
          return RX ? (pX(RX instanceof XX, "Instance stored in cache mismatched with class"), RX) : (RX = new XX, aR.set(XX, RX), RX)
        }
        class AR {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(XX, RX) {
            this.storage[XX] = RX
          }
          async _get(XX) {
            const RX = this.storage[XX];
            return void 0 === RX ? null : RX
          }
          async _remove(XX) {
            delete this.storage[XX]
          }
          _addListener(XX, RX) {}
          _removeListener(XX, RX) {}
        }
        AR.type = "NONE";
        const oR = AR;

        function iR(XX, RX, CX) {
          return `firebase:${XX}:${RX}:${CX}`
        }
        class LR {
          constructor(XX, RX, CX) {
            this.persistence = XX, this.auth = RX, this.userKey = CX;
            const {
              config: fX,
              name: aX
            } = this.auth;
            this.fullUserKey = iR(this.userKey, fX.apiKey, aX), this.fullPersistenceKey = iR("persistence", fX.apiKey, aX), this.boundEventHandler = RX._onStorageEvent.bind(RX), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(XX) {
            return this.persistence._set(this.fullUserKey, XX.toJSON())
          }
          async getCurrentUser() {
            const XX = await this.persistence._get(this.fullUserKey);
            return XX ? fR._fromJSON(this.auth, XX) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(XX) {
            if (this.persistence === XX) return;
            const RX = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = XX, RX ? this.setCurrentUser(RX) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(XX, RX) {
            let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!RX.length) return new LR(nR(oR), XX, CX);
            const fX = (await Promise.all(RX.map((async XX => {
              if (await XX._isAvailable()) return XX
            })))).filter((XX => XX));
            let aX = fX[0] || nR(oR);
            const nX = iR(CX, XX.config.apiKey, XX.name);
            let AX = null;
            for (const LX of RX) try {
              const RX = await LX._get(nX);
              if (RX) {
                const CX = fR._fromJSON(XX, RX);
                LX !== aX && (AX = CX), aX = LX;
                break
              }
            } catch (iX) {}
            const oX = fX.filter((XX => XX._shouldAllowMigration));
            return aX._shouldAllowMigration && oX.length ? (aX = oX[0], AX && await aX._set(nX, AX.toJSON()), await Promise.all(RX.map((async XX => {
              if (XX !== aX) try {
                await XX._remove(nX)
              } catch (iX) {}
            }))), new LR(aX, XX, CX)) : new LR(aX, XX, CX)
          }
        }

        function cR(XX) {
          const RX = XX.toLowerCase();
          if (RX.includes("opera/") || RX.includes("opr/") || RX.includes("opios/")) return "Opera";
          if (GR(RX)) return "IEMobile";
          if (RX.includes("msie") || RX.includes("trident/")) return "IE";
          if (RX.includes("edge/")) return "Edge";
          if (dR(RX)) return "Firefox";
          if (RX.includes("silk/")) return "Silk";
          if (eR(RX)) return "Blackberry";
          if (bR(RX)) return "Webos";
          if (hR(RX)) return "Safari";
          if ((RX.includes("chrome/") || PR(RX)) && !RX.includes("edge/")) return "Chrome";
          if (NR(RX)) return "Android";
          {
            const RX = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              CX = XX.match(RX);
            if (2 === (null === CX || void 0 === CX ? void 0 : CX.length)) return CX[1]
          }
          return "Other"
        }

        function dR() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.T)();
          return /firefox\//i.test(XX)
        }

        function hR() {
          const XX = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.T)()).toLowerCase();
          return XX.includes("safari/") && !XX.includes("chrome/") && !XX.includes("crios/") && !XX.includes("android")
        }

        function PR() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.T)();
          return /crios\//i.test(XX)
        }

        function GR() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.T)();
          return /iemobile/i.test(XX)
        }

        function NR() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.T)();
          return /android/i.test(XX)
        }

        function eR() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.T)();
          return /blackberry/i.test(XX)
        }

        function bR() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.T)();
          return /webos/i.test(XX)
        }

        function QR() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.T)();
          return /iphone|ipad|ipod/i.test(XX) || /macintosh/i.test(XX) && /mobile/i.test(XX)
        }

        function TR() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.T)();
          return QR(XX) || NR(XX) || bR(XX) || eR(XX) || /windows phone/i.test(XX) || GR(XX)
        }

        function uR(XX) {
          let RX, CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (XX) {
            case "Browser":
              RX = cR((0, fX.T)());
              break;
            case "Worker":
              RX = `${cR((0,fX.T)())}-${XX}`;
              break;
            default:
              RX = XX
          }
          const nX = CX.length ? CX.join(",") : "FirebaseCore-web";
          return `${RX}/JsCore/${aX.f}/${nX}`
        }
        async function jR(XX, RX) {
          return vX(XX, "GET", "/v2/recaptchaConfig", mX(XX, RX))
        }

        function SR(XX) {
          return void 0 !== XX && void 0 !== XX.getResponse
        }

        function zR(XX) {
          return void 0 !== XX && void 0 !== XX.enterprise
        }
        class WR {
          constructor(XX) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === XX.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = XX.recaptchaKey.split("/")[3], this.emailPasswordEnabled = XX.recaptchaEnforcementState.some((XX => "EMAIL_PASSWORD_PROVIDER" === XX.provider && "OFF" !== XX.enforcementState))
          }
        }

        function ZR(XX) {
          return new Promise(((RX, CX) => {
            const fX = document.createElement("script");
            fX.setAttribute("src", XX), fX.onload = RX, fX.onerror = XX => {
                const RX = jX("internal-error");
                RX.customData = XX, CX(RX)
              }, fX.type = "text/javascript", fX.charset = "UTF-8",
              function() {
                var XX, RX;
                return null !== (RX = null === (XX = document.getElementsByTagName("head")) || void 0 === XX ? void 0 : XX[0]) && void 0 !== RX ? RX : document
              }().appendChild(fX)
          }))
        }

        function JR(XX) {
          return `__${XX}${Math.floor(1e6*Math.random())}`
        }
        class pR {
          constructor(XX) {
            this.type = "recaptcha-enterprise", this.auth = UR(XX)
          }
          async verify() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function CX(RX, CX, fX) {
              const aX = window.grecaptcha;
              zR(aX) ? aX.enterprise.ready((() => {
                aX.enterprise.execute(RX, {
                  action: XX
                }).then((XX => {
                  CX(XX)
                })).catch((() => {
                  CX("NO_RECAPTCHA")
                }))
              })) : fX(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((XX, fX) => {
              (async function(XX) {
                if (!RX) {
                  if (null == XX.tenantId && null != XX._agentRecaptchaConfig) return XX._agentRecaptchaConfig.siteKey;
                  if (null != XX.tenantId && void 0 !== XX._tenantRecaptchaConfigs[XX.tenantId]) return XX._tenantRecaptchaConfigs[XX.tenantId].siteKey
                }
                return new Promise((async (RX, CX) => {
                  jR(XX, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((fX => {
                    if (void 0 !== fX.recaptchaKey) {
                      const CX = new WR(fX);
                      return null == XX.tenantId ? XX._agentRecaptchaConfig = CX : XX._tenantRecaptchaConfigs[XX.tenantId] = CX, RX(CX.siteKey)
                    }
                    CX(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((XX => {
                    CX(XX)
                  }))
                }))
              })(this.auth).then((aX => {
                if (!RX && zR(window.grecaptcha)) CX(aX, XX, fX);
                else {
                  if ("undefined" === typeof window) return void fX(new Error("RecaptchaVerifier is only supported in browser"));
                  ZR("https://www.google.com/recaptcha/enterprise.js?render=" + aX).then((() => {
                    CX(aX, XX, fX)
                  })).catch((XX => {
                    fX(XX)
                  }))
                }
              })).catch((XX => {
                fX(XX)
              }))
            }))
          }
        }
        async function BR(XX, RX, CX) {
          let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const aX = new pR(XX);
          let nX;
          try {
            nX = await aX.verify(CX)
          } catch (oX) {
            nX = await aX.verify(CX, !0)
          }
          const AX = Object.assign({}, RX);
          return fX ? Object.assign(AX, {
            captchaResp: nX
          }) : Object.assign(AX, {
            captchaResponse: nX
          }), Object.assign(AX, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(AX, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), AX
        }
        class VR {
          constructor(XX) {
            this.auth = XX, this.queue = []
          }
          pushCallback(XX, RX) {
            const CX = RX => new Promise(((CX, fX) => {
              try {
                CX(XX(RX))
              } catch (aX) {
                fX(aX)
              }
            }));
            CX.onAbort = RX, this.queue.push(CX);
            const fX = this.queue.length - 1;
            return () => {
              this.queue[fX] = () => Promise.resolve()
            }
          }
          async runMiddleware(XX) {
            if (this.auth.currentUser === XX) return;
            const RX = [];
            try {
              for (const CX of this.queue) await CX(XX), CX.onAbort && RX.push(CX.onAbort)
            } catch (CX) {
              RX.reverse();
              for (const XX of RX) try {
                XX()
              } catch (fX) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === CX || void 0 === CX ? void 0 : CX.message
              })
            }
          }
        }
        class MR {
          constructor(XX, RX, CX, fX) {
            this.app = XX, this.heartbeatServiceProvider = RX, this.appCheckServiceProvider = CX, this.config = fX, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new FR(this), this.idTokenSubscription = new FR(this), this.beforeStateQueue = new VR(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = eX, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = XX.name, this.clientVersion = fX.sdkClientVersion
          }
          _initializeWithPersistence(XX, RX) {
            return RX && (this._popupRedirectResolver = nR(RX)), this._initializationPromise = this.queue((async () => {
              var CX, fX;
              if (!this._deleted && (this.persistenceManager = await LR.create(this, XX), !this._deleted)) {
                if (null === (CX = this._popupRedirectResolver) || void 0 === CX ? void 0 : CX._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (aX) {}
                await this.initializeCurrentUser(RX), this.lastNotifiedUid = (null === (fX = this.currentUser) || void 0 === fX ? void 0 : fX.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const XX = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || XX ? this.currentUser && XX && this.currentUser.uid === XX.uid ? (this._currentUser._assign(XX), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(XX, !0) : void 0
          }
          async initializeCurrentUser(XX) {
            var RX;
            const CX = await this.assertedPersistence.getCurrentUser();
            let fX = CX,
              aX = !1;
            if (XX && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const CX = null === (RX = this.redirectUser) || void 0 === RX ? void 0 : RX._redirectEventId,
                nX = null === fX || void 0 === fX ? void 0 : fX._redirectEventId,
                AX = await this.tryRedirectSignIn(XX);
              CX && CX !== nX || !(null === AX || void 0 === AX ? void 0 : AX.user) || (fX = AX.user, aX = !0)
            }
            if (!fX) return this.directlySetCurrentUser(null);
            if (!fX._redirectEventId) {
              if (aX) try {
                await this.beforeStateQueue.runMiddleware(fX)
              } catch (nX) {
                fX = CX, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(nX)))
              }
              return fX ? this.reloadAndSetCurrentUserOrClear(fX) : this.directlySetCurrentUser(null)
            }
            return ZX(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === fX._redirectEventId ? this.directlySetCurrentUser(fX) : this.reloadAndSetCurrentUserOrClear(fX)
          }
          async tryRedirectSignIn(XX) {
            let RX = null;
            try {
              RX = await this._popupRedirectResolver._completeRedirectFn(this, XX, !0)
            } catch (CX) {
              await this._setRedirectUser(null)
            }
            return RX
          }
          async reloadAndSetCurrentUserOrClear(XX) {
            try {
              await rX(XX)
            } catch (RX) {
              if ("auth/network-request-failed" !== (null === RX || void 0 === RX ? void 0 : RX.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(XX)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const XX = navigator;
              return XX.languages && XX.languages[0] || XX.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(XX) {
            const RX = XX ? (0, fX.Q)(XX) : null;
            return RX && ZX(RX.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(RX && RX._clone(this))
          }
          async _updateCurrentUser(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return XX && ZX(this.tenantId === XX.tenantId, this, "tenant-id-mismatch"), RX || await this.beforeStateQueue.runMiddleware(XX), this.queue((async () => {
              await this.directlySetCurrentUser(XX), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(XX) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(nR(XX))
            }))
          }
          async initializeRecaptchaConfig() {
            const XX = await jR(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              RX = new WR(XX);
            if (null == this.tenantId ? this._agentRecaptchaConfig = RX : this._tenantRecaptchaConfigs[this.tenantId] = RX, RX.emailPasswordEnabled) {
              new pR(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(XX) {
            this._errorFactory = new fX.g("auth", "Firebase", XX())
          }
          onAuthStateChanged(XX, RX, CX) {
            return this.registerStateListener(this.authStateSubscription, XX, RX, CX)
          }
          beforeAuthStateChanged(XX, RX) {
            return this.beforeStateQueue.pushCallback(XX, RX)
          }
          onIdTokenChanged(XX, RX, CX) {
            return this.registerStateListener(this.idTokenSubscription, XX, RX, CX)
          }
          toJSON() {
            var XX;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (XX = this._currentUser) || void 0 === XX ? void 0 : XX.toJSON()
            }
          }
          async _setRedirectUser(XX, RX) {
            const CX = await this.getOrInitRedirectPersistenceManager(RX);
            return null === XX ? CX.removeCurrentUser() : CX.setCurrentUser(XX)
          }
          async getOrInitRedirectPersistenceManager(XX) {
            if (!this.redirectPersistenceManager) {
              const RX = XX && nR(XX) || this._popupRedirectResolver;
              ZX(RX, this, "argument-error"), this.redirectPersistenceManager = await LR.create(this, [nR(RX._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(XX) {
            var RX, CX;
            return this._isInitialized && await this.queue((async () => {})), (null === (RX = this._currentUser) || void 0 === RX ? void 0 : RX._redirectEventId) === XX ? this._currentUser : (null === (CX = this.redirectUser) || void 0 === CX ? void 0 : CX._redirectEventId) === XX ? this.redirectUser : null
          }
          async _persistUserIfCurrent(XX) {
            if (XX === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(XX)))
          }
          _notifyListenersIfCurrent(XX) {
            XX === this.currentUser && this.notifyAuthListeners()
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
            var XX, RX;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const CX = null !== (RX = null === (XX = this.currentUser) || void 0 === XX ? void 0 : XX.uid) && void 0 !== RX ? RX : null;
            this.lastNotifiedUid !== CX && (this.lastNotifiedUid = CX, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(XX, RX, CX, fX) {
            if (this._deleted) return () => {};
            const aX = "function" === typeof RX ? RX : RX.next.bind(RX),
              nX = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return ZX(nX, this, "internal-error"), nX.then((() => aX(this.currentUser))), "function" === typeof RX ? XX.addObserver(RX, CX, fX) : XX.addObserver(RX)
          }
          async directlySetCurrentUser(XX) {
            this.currentUser && this.currentUser !== XX && this._currentUser._stopProactiveRefresh(), XX && this.isProactiveRefreshEnabled && XX._startProactiveRefresh(), this.currentUser = XX, XX ? await this.assertedPersistence.setCurrentUser(XX) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(XX) {
            return this.operations = this.operations.then(XX, XX), this.operations
          }
          get assertedPersistence() {
            return ZX(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(XX) {
            XX && !this.frameworks.includes(XX) && (this.frameworks.push(XX), this.frameworks.sort(), this.clientVersion = uR(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var XX;
            const RX = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (RX["X-Firebase-gmpid"] = this.app.options.appId);
            const CX = await (null === (XX = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === XX ? void 0 : XX.getHeartbeatsHeader());
            CX && (RX["X-Firebase-Client"] = CX);
            const fX = await this._getAppCheckToken();
            return fX && (RX["X-Firebase-AppCheck"] = fX), RX
          }
          async _getAppCheckToken() {
            var XX;
            const RX = await (null === (XX = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === XX ? void 0 : XX.getToken());
            return (null === RX || void 0 === RX ? void 0 : RX.error) && function(XX) {
              if (QX.logLevel <= AX.d.WARN) {
                for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
                QX.warn(`Auth (${aX.f}): ${XX}`, ...CX)
              }
            }(`Error while retrieving App Check token: ${RX.error}`), null === RX || void 0 === RX ? void 0 : RX.token
          }
        }

        function UR(XX) {
          return (0, fX.Q)(XX)
        }
        class FR {
          constructor(XX) {
            this.auth = XX, this.observer = null, this.addObserver = (0, fX.z)((XX => this.observer = XX))
          }
          get next() {
            return ZX(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function xR(XX, RX) {
          const CX = (0, aX.x)(XX, "auth");
          if (CX.isInitialized()) {
            const XX = CX.getImmediate(),
              aX = CX.getOptions();
            if ((0, fX.B)(aX, null !== RX && void 0 !== RX ? RX : {})) return XX;
            uX(XX, "already-initialized")
          }
          return CX.initialize({
            options: RX
          })
        }

        function yR(XX, RX, CX) {
          const fX = UR(XX);
          ZX(fX._canInitEmulator, fX, "emulator-config-failed"), ZX(/^https?:\/\//.test(RX), fX, "invalid-emulator-scheme");
          const aX = !!(null === CX || void 0 === CX ? void 0 : CX.disableWarnings),
            nX = kR(RX),
            {
              host: AX,
              port: oX
            } = function(XX) {
              const RX = kR(XX),
                CX = /(\/\/)?([^?#/]+)/.exec(XX.substr(RX.length));
              if (!CX) return {
                host: "",
                port: null
              };
              const fX = CX[2].split("@").pop() || "",
                aX = /^(\[[^\]]+\])(:|$)/.exec(fX);
              if (aX) {
                const XX = aX[1];
                return {
                  host: XX,
                  port: mR(fX.substr(XX.length + 1))
                }
              } {
                const [XX, RX] = fX.split(":");
                return {
                  host: XX,
                  port: mR(RX)
                }
              }
            }(RX),
            iX = null === oX ? "" : `:${oX}`;
          fX.config.emulator = {
            url: `${nX}//${AX}${iX}/`
          }, fX.settings.appVerificationDisabledForTesting = !0, fX.emulatorConfig = Object.freeze({
            host: AX,
            port: oX,
            protocol: nX.replace(":", ""),
            options: Object.freeze({
              disableWarnings: aX
            })
          }), aX || function() {
            function XX() {
              const XX = document.createElement("p"),
                RX = XX.style;
              XX.innerText = "Running in emulator mode. Do not use with production credentials.", RX.position = "fixed", RX.width = "100%", RX.backgroundColor = "#ffffff", RX.border = ".1em solid #000000", RX.color = "#b50000", RX.bottom = "0px", RX.left = "0px", RX.margin = "0px", RX.zIndex = "10000", RX.textAlign = "center", XX.classList.add("firebase-emulator-warning"), document.body.appendChild(XX)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", XX) : XX())
          }()
        }

        function kR(XX) {
          const RX = XX.indexOf(":");
          return RX < 0 ? "" : XX.substr(0, RX + 1)
        }

        function mR(XX) {
          if (!XX) return null;
          const RX = Number(XX);
          return isNaN(RX) ? null : RX
        }
        class vR {
          constructor(XX, RX) {
            this.providerId = XX, this.signInMethod = RX
          }
          toJSON() {
            return JX("not implemented")
          }
          _getIdTokenResponse(XX) {
            return JX("not implemented")
          }
          _linkToIdToken(XX, RX) {
            return JX("not implemented")
          }
          _getReauthenticationResolver(XX) {
            return JX("not implemented")
          }
        }
        async function KR(XX, RX) {
          return vX(XX, "POST", "/v1/accounts:resetPassword", mX(XX, RX))
        }
        async function qR(XX, RX) {
          return vX(XX, "POST", "/v1/accounts:update", RX)
        }
        async function lR(XX, RX) {
          return qX(XX, "POST", "/v1/accounts:signInWithPassword", mX(XX, RX))
        }
        async function YR(XX, RX) {
          return vX(XX, "POST", "/v1/accounts:sendOobCode", mX(XX, RX))
        }
        async function DR(XX, RX) {
          return YR(XX, RX)
        }
        async function IR(XX, RX) {
          return YR(XX, RX)
        }
        class wR extends vR {
          constructor(XX, RX, CX) {
            let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", CX), this._email = XX, this._password = RX, this._tenantId = fX
          }
          static _fromEmailAndPassword(XX, RX) {
            return new wR(XX, RX, "password")
          }
          static _fromEmailAndCode(XX, RX) {
            return new wR(XX, RX, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(XX) {
            const RX = "string" === typeof XX ? JSON.parse(XX) : XX;
            if ((null === RX || void 0 === RX ? void 0 : RX.email) && (null === RX || void 0 === RX ? void 0 : RX.password)) {
              if ("password" === RX.signInMethod) return this._fromEmailAndPassword(RX.email, RX.password);
              if ("emailLink" === RX.signInMethod) return this._fromEmailAndCode(RX.email, RX.password, RX.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(XX) {
            var RX;
            switch (this.signInMethod) {
              case "password":
                const CX = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (RX = XX._getRecaptchaConfig()) || void 0 === RX ? void 0 : RX.emailPasswordEnabled) {
                  const RX = await BR(XX, CX, "signInWithPassword");
                  return lR(XX, RX)
                }
                return lR(XX, CX).catch((async RX => {
                  if ("auth/missing-recaptcha-token" === RX.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const RX = await BR(XX, CX, "signInWithPassword");
                    return lR(XX, RX)
                  }
                  return Promise.reject(RX)
                }));
              case "emailLink":
                return async function(XX, RX) {
                  return qX(XX, "POST", "/v1/accounts:signInWithEmailLink", mX(XX, RX))
                }(XX, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                uX(XX, "internal-error")
            }
          }
          async _linkToIdToken(XX, RX) {
            switch (this.signInMethod) {
              case "password":
                return qR(XX, {
                  idToken: RX,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(XX, RX) {
                  return qX(XX, "POST", "/v1/accounts:signInWithEmailLink", mX(XX, RX))
                }(XX, {
                  idToken: RX,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                uX(XX, "internal-error")
            }
          }
          _getReauthenticationResolver(XX) {
            return this._getIdTokenResponse(XX)
          }
        }
        async function HR(XX, RX) {
          return qX(XX, "POST", "/v1/accounts:signInWithIdp", mX(XX, RX))
        }
        class sR extends vR {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(XX) {
            const RX = new sR(XX.providerId, XX.signInMethod);
            return XX.idToken || XX.accessToken ? (XX.idToken && (RX.idToken = XX.idToken), XX.accessToken && (RX.accessToken = XX.accessToken), XX.nonce && !XX.pendingToken && (RX.nonce = XX.nonce), XX.pendingToken && (RX.pendingToken = XX.pendingToken)) : XX.oauthToken && XX.oauthTokenSecret ? (RX.accessToken = XX.oauthToken, RX.secret = XX.oauthTokenSecret) : uX("argument-error"), RX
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
          static fromJSON(XX) {
            const RX = "string" === typeof XX ? JSON.parse(XX) : XX,
              {
                providerId: CX,
                signInMethod: fX
              } = RX,
              aX = nX(RX, ["providerId", "signInMethod"]);
            if (!CX || !fX) return null;
            const AX = new sR(CX, fX);
            return AX.idToken = aX.idToken || void 0, AX.accessToken = aX.accessToken || void 0, AX.secret = aX.secret, AX.nonce = aX.nonce, AX.pendingToken = aX.pendingToken || null, AX
          }
          _getIdTokenResponse(XX) {
            return HR(XX, this.buildRequest())
          }
          _linkToIdToken(XX, RX) {
            const CX = this.buildRequest();
            return CX.idToken = RX, HR(XX, CX)
          }
          _getReauthenticationResolver(XX) {
            const RX = this.buildRequest();
            return RX.autoCreate = !1, HR(XX, RX)
          }
          buildRequest() {
            const XX = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) XX.pendingToken = this.pendingToken;
            else {
              const RX = {};
              this.idToken && (RX.id_token = this.idToken), this.accessToken && (RX.access_token = this.accessToken), this.secret && (RX.oauth_token_secret = this.secret), RX.providerId = this.providerId, this.nonce && !this.pendingToken && (RX.nonce = this.nonce), XX.postBody = (0, fX.mb)(RX)
            }
            return XX
          }
        }
        const OR = {
          USER_NOT_FOUND: "user-not-found"
        };
        class gR extends vR {
          constructor(XX) {
            super("phone", "phone"), this.params = XX
          }
          static _fromVerification(XX, RX) {
            return new gR({
              verificationId: XX,
              verificationCode: RX
            })
          }
          static _fromTokenResponse(XX, RX) {
            return new gR({
              phoneNumber: XX,
              temporaryProof: RX
            })
          }
          _getIdTokenResponse(XX) {
            return async function(XX, RX) {
              return qX(XX, "POST", "/v1/accounts:signInWithPhoneNumber", mX(XX, RX))
            }(XX, this._makeVerificationRequest())
          }
          _linkToIdToken(XX, RX) {
            return async function(XX, RX) {
              const CX = await qX(XX, "POST", "/v1/accounts:signInWithPhoneNumber", mX(XX, RX));
              if (CX.temporaryProof) throw DX(XX, "account-exists-with-different-credential", CX);
              return CX
            }(XX, Object.assign({
              idToken: RX
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(XX) {
            return async function(XX, RX) {
              return qX(XX, "POST", "/v1/accounts:signInWithPhoneNumber", mX(XX, Object.assign(Object.assign({}, RX), {
                operation: "REAUTH"
              })), OR)
            }(XX, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: XX,
              phoneNumber: RX,
              verificationId: CX,
              verificationCode: fX
            } = this.params;
            return XX && RX ? {
              temporaryProof: XX,
              phoneNumber: RX
            } : {
              sessionInfo: CX,
              code: fX
            }
          }
          toJSON() {
            const XX = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (XX.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (XX.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (XX.verificationCode = this.params.verificationCode), this.params.verificationId && (XX.verificationId = this.params.verificationId), XX
          }
          static fromJSON(XX) {
            "string" === typeof XX && (XX = JSON.parse(XX));
            const {
              verificationId: RX,
              verificationCode: CX,
              phoneNumber: fX,
              temporaryProof: aX
            } = XX;
            return CX || RX || fX || aX ? new gR({
              verificationId: RX,
              verificationCode: CX,
              phoneNumber: fX,
              temporaryProof: aX
            }) : null
          }
        }
        class ER {
          constructor(XX) {
            var RX, CX, aX, nX, AX, oX;
            const iX = (0, fX.kb)((0, fX.D)(XX)),
              LX = null !== (RX = iX.apiKey) && void 0 !== RX ? RX : null,
              cX = null !== (CX = iX.oobCode) && void 0 !== CX ? CX : null,
              dX = function(XX) {
                switch (XX) {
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
              }(null !== (aX = iX.mode) && void 0 !== aX ? aX : null);
            ZX(LX && cX && dX, "argument-error"), this.apiKey = LX, this.operation = dX, this.code = cX, this.continueUrl = null !== (nX = iX.continueUrl) && void 0 !== nX ? nX : null, this.languageCode = null !== (AX = iX.languageCode) && void 0 !== AX ? AX : null, this.tenantId = null !== (oX = iX.tenantId) && void 0 !== oX ? oX : null
          }
          static parseLink(XX) {
            const RX = function(XX) {
              const RX = (0, fX.kb)((0, fX.D)(XX)).link,
                CX = RX ? (0, fX.kb)((0, fX.D)(RX)).deep_link_id : null,
                aX = (0, fX.kb)((0, fX.D)(XX)).deep_link_id;
              return (aX ? (0, fX.kb)((0, fX.D)(aX)).link : null) || aX || CX || RX || XX
            }(XX);
            try {
              return new ER(RX)
            } catch (CX) {
              return null
            }
          }
        }

        function tR(XX) {
          return ER.parseLink(XX)
        }
        class rR {
          constructor() {
            this.providerId = rR.PROVIDER_ID
          }
          static credential(XX, RX) {
            return wR._fromEmailAndPassword(XX, RX)
          }
          static credentialWithLink(XX, RX) {
            const CX = ER.parseLink(RX);
            return ZX(CX, "argument-error"), wR._fromEmailAndCode(XX, CX.code, CX.tenantId)
          }
        }
        rR.PROVIDER_ID = "password", rR.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", rR.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class XC {
          constructor(XX) {
            this.providerId = XX, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(XX) {
            this.defaultLanguageCode = XX
          }
          setCustomParameters(XX) {
            return this.customParameters = XX, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class RC extends XC {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(XX) {
            return this.scopes.includes(XX) || this.scopes.push(XX), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class CC extends RC {
          static credentialFromJSON(XX) {
            const RX = "string" === typeof XX ? JSON.parse(XX) : XX;
            return ZX("providerId" in RX && "signInMethod" in RX, "argument-error"), sR._fromParams(RX)
          }
          credential(XX) {
            return this._credential(Object.assign(Object.assign({}, XX), {
              nonce: XX.rawNonce
            }))
          }
          _credential(XX) {
            return ZX(XX.idToken || XX.accessToken, "argument-error"), sR._fromParams(Object.assign(Object.assign({}, XX), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(XX) {
            return CC.oauthCredentialFromTaggedObject(XX)
          }
          static credentialFromError(XX) {
            return CC.oauthCredentialFromTaggedObject(XX.customData || {})
          }
          static oauthCredentialFromTaggedObject(XX) {
            let {
              _tokenResponse: RX
            } = XX;
            if (!RX) return null;
            const {
              oauthIdToken: CX,
              oauthAccessToken: fX,
              oauthTokenSecret: aX,
              pendingToken: nX,
              nonce: AX,
              providerId: oX
            } = RX;
            if (!fX && !aX && !CX && !nX) return null;
            if (!oX) return null;
            try {
              return new CC(oX)._credential({
                idToken: CX,
                accessToken: fX,
                nonce: AX,
                pendingToken: nX
              })
            } catch (iX) {
              return null
            }
          }
        }
        class fC extends RC {
          constructor() {
            super("facebook.com")
          }
          static credential(XX) {
            return sR._fromParams({
              providerId: fC.PROVIDER_ID,
              signInMethod: fC.FACEBOOK_SIGN_IN_METHOD,
              accessToken: XX
            })
          }
          static credentialFromResult(XX) {
            return fC.credentialFromTaggedObject(XX)
          }
          static credentialFromError(XX) {
            return fC.credentialFromTaggedObject(XX.customData || {})
          }
          static credentialFromTaggedObject(XX) {
            let {
              _tokenResponse: RX
            } = XX;
            if (!RX || !("oauthAccessToken" in RX)) return null;
            if (!RX.oauthAccessToken) return null;
            try {
              return fC.credential(RX.oauthAccessToken)
            } catch (CX) {
              return null
            }
          }
        }
        fC.FACEBOOK_SIGN_IN_METHOD = "facebook.com", fC.PROVIDER_ID = "facebook.com";
        class aC extends RC {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(XX, RX) {
            return sR._fromParams({
              providerId: aC.PROVIDER_ID,
              signInMethod: aC.GOOGLE_SIGN_IN_METHOD,
              idToken: XX,
              accessToken: RX
            })
          }
          static credentialFromResult(XX) {
            return aC.credentialFromTaggedObject(XX)
          }
          static credentialFromError(XX) {
            return aC.credentialFromTaggedObject(XX.customData || {})
          }
          static credentialFromTaggedObject(XX) {
            let {
              _tokenResponse: RX
            } = XX;
            if (!RX) return null;
            const {
              oauthIdToken: CX,
              oauthAccessToken: fX
            } = RX;
            if (!CX && !fX) return null;
            try {
              return aC.credential(CX, fX)
            } catch (aX) {
              return null
            }
          }
        }
        aC.GOOGLE_SIGN_IN_METHOD = "google.com", aC.PROVIDER_ID = "google.com";
        class nC extends RC {
          constructor() {
            super("github.com")
          }
          static credential(XX) {
            return sR._fromParams({
              providerId: nC.PROVIDER_ID,
              signInMethod: nC.GITHUB_SIGN_IN_METHOD,
              accessToken: XX
            })
          }
          static credentialFromResult(XX) {
            return nC.credentialFromTaggedObject(XX)
          }
          static credentialFromError(XX) {
            return nC.credentialFromTaggedObject(XX.customData || {})
          }
          static credentialFromTaggedObject(XX) {
            let {
              _tokenResponse: RX
            } = XX;
            if (!RX || !("oauthAccessToken" in RX)) return null;
            if (!RX.oauthAccessToken) return null;
            try {
              return nC.credential(RX.oauthAccessToken)
            } catch (CX) {
              return null
            }
          }
        }
        nC.GITHUB_SIGN_IN_METHOD = "github.com", nC.PROVIDER_ID = "github.com";
        class AC extends vR {
          constructor(XX, RX) {
            super(XX, XX), this.pendingToken = RX
          }
          _getIdTokenResponse(XX) {
            return HR(XX, this.buildRequest())
          }
          _linkToIdToken(XX, RX) {
            const CX = this.buildRequest();
            return CX.idToken = RX, HR(XX, CX)
          }
          _getReauthenticationResolver(XX) {
            const RX = this.buildRequest();
            return RX.autoCreate = !1, HR(XX, RX)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(XX) {
            const RX = "string" === typeof XX ? JSON.parse(XX) : XX,
              {
                providerId: CX,
                signInMethod: fX,
                pendingToken: aX
              } = RX;
            return CX && fX && aX && CX === fX ? new AC(CX, aX) : null
          }
          static _create(XX, RX) {
            return new AC(XX, RX)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class oC extends XC {
          constructor(XX) {
            ZX(XX.startsWith("saml."), "argument-error"), super(XX)
          }
          static credentialFromResult(XX) {
            return oC.samlCredentialFromTaggedObject(XX)
          }
          static credentialFromError(XX) {
            return oC.samlCredentialFromTaggedObject(XX.customData || {})
          }
          static credentialFromJSON(XX) {
            const RX = AC.fromJSON(XX);
            return ZX(RX, "argument-error"), RX
          }
          static samlCredentialFromTaggedObject(XX) {
            let {
              _tokenResponse: RX
            } = XX;
            if (!RX) return null;
            const {
              pendingToken: CX,
              providerId: fX
            } = RX;
            if (!CX || !fX) return null;
            try {
              return AC._create(fX, CX)
            } catch (aX) {
              return null
            }
          }
        }
        class iC extends RC {
          constructor() {
            super("twitter.com")
          }
          static credential(XX, RX) {
            return sR._fromParams({
              providerId: iC.PROVIDER_ID,
              signInMethod: iC.TWITTER_SIGN_IN_METHOD,
              oauthToken: XX,
              oauthTokenSecret: RX
            })
          }
          static credentialFromResult(XX) {
            return iC.credentialFromTaggedObject(XX)
          }
          static credentialFromError(XX) {
            return iC.credentialFromTaggedObject(XX.customData || {})
          }
          static credentialFromTaggedObject(XX) {
            let {
              _tokenResponse: RX
            } = XX;
            if (!RX) return null;
            const {
              oauthAccessToken: CX,
              oauthTokenSecret: fX
            } = RX;
            if (!CX || !fX) return null;
            try {
              return iC.credential(CX, fX)
            } catch (aX) {
              return null
            }
          }
        }
        async function LC(XX, RX) {
          return qX(XX, "POST", "/v1/accounts:signUp", mX(XX, RX))
        }
        iC.TWITTER_SIGN_IN_METHOD = "twitter.com", iC.PROVIDER_ID = "twitter.com";
        class cC {
          constructor(XX) {
            this.user = XX.user, this.providerId = XX.providerId, this._tokenResponse = XX._tokenResponse, this.operationType = XX.operationType
          }
          static async _fromIdTokenResponse(XX, RX, CX) {
            let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const aX = await fR._fromIdTokenResponse(XX, CX, fX),
              nX = dC(CX);
            return new cC({
              user: aX,
              providerId: nX,
              _tokenResponse: CX,
              operationType: RX
            })
          }
          static async _forOperation(XX, RX, CX) {
            await XX._updateTokensIfNecessary(CX, !0);
            const fX = dC(CX);
            return new cC({
              user: XX,
              providerId: fX,
              _tokenResponse: CX,
              operationType: RX
            })
          }
        }

        function dC(XX) {
          return XX.providerId ? XX.providerId : "phoneNumber" in XX ? "phone" : null
        }
        async function hC(XX) {
          var RX;
          const CX = UR(XX);
          if (await CX._initializationPromise, null === (RX = CX.currentUser) || void 0 === RX ? void 0 : RX.isAnonymous) return new cC({
            user: CX.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const fX = await LC(CX, {
              returnSecureToken: !0
            }),
            aX = await cC._fromIdTokenResponse(CX, "signIn", fX, !0);
          return await CX._updateCurrentUser(aX.user), aX
        }
        class PC extends fX.i {
          constructor(XX, RX, CX, fX) {
            var aX;
            super(RX.code, RX.message), this.operationType = CX, this.user = fX, Object.setPrototypeOf(this, PC.prototype), this.customData = {
              appName: XX.name,
              tenantId: null !== (aX = XX.tenantId) && void 0 !== aX ? aX : void 0,
              _serverResponse: RX.customData._serverResponse,
              operationType: CX
            }
          }
          static _fromErrorAndOperation(XX, RX, CX, fX) {
            return new PC(XX, RX, CX, fX)
          }
        }

        function GC(XX, RX, CX, fX) {
          return ("reauthenticate" === RX ? CX._getReauthenticationResolver(XX) : CX._getIdTokenResponse(XX)).catch((CX => {
            if ("auth/multi-factor-auth-required" === CX.code) throw PC._fromErrorAndOperation(XX, CX, RX, fX);
            throw CX
          }))
        }

        function NC(XX) {
          return new Set(XX.map((XX => {
            let {
              providerId: RX
            } = XX;
            return RX
          })).filter((XX => !!XX)))
        }
        async function eC(XX, RX) {
          const CX = (0, fX.Q)(XX);
          await QC(!0, CX, RX);
          const {
            providerUserInfo: aX
          } = await async function(XX, RX) {
            return vX(XX, "POST", "/v1/accounts:update", RX)
          }(CX.auth, {
            idToken: await CX.getIdToken(),
            deleteProvider: [RX]
          }), nX = NC(aX || []);
          return CX.providerData = CX.providerData.filter((XX => nX.has(XX.providerId))), nX.has("phone") || (CX.phoneNumber = null), await CX.auth._persistUserIfCurrent(CX), CX
        }
        async function bC(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const fX = await gX(XX, RX._linkToIdToken(XX.auth, await XX.getIdToken()), CX);
          return cC._forOperation(XX, "link", fX)
        }
        async function QC(XX, RX, CX) {
          await rX(RX);
          const fX = !1 === XX ? "provider-already-linked" : "no-such-provider";
          ZX(NC(RX.providerData).has(CX) === XX, RX.auth, fX)
        }
        async function TC(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: fX
          } = XX, aX = "reauthenticate";
          try {
            const nX = await gX(XX, GC(fX, aX, RX, XX), CX);
            ZX(nX.idToken, fX, "internal-error");
            const AX = OX(nX.idToken);
            ZX(AX, fX, "internal-error");
            const {
              sub: oX
            } = AX;
            return ZX(XX.uid === oX, fX, "user-mismatch"), cC._forOperation(XX, aX, nX)
          } catch (nX) {
            throw "auth/user-not-found" === (null === nX || void 0 === nX ? void 0 : nX.code) && uX(fX, "user-mismatch"), nX
          }
        }
        async function uC(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const fX = "signIn",
            aX = await GC(XX, fX, RX),
            nX = await cC._fromIdTokenResponse(XX, fX, aX);
          return CX || await XX._updateCurrentUser(nX.user), nX
        }
        async function jC(XX, RX) {
          return uC(UR(XX), RX)
        }
        async function SC(XX, RX) {
          const CX = (0, fX.Q)(XX);
          return await QC(!1, CX, RX.providerId), bC(CX, RX)
        }
        async function zC(XX, RX) {
          return TC((0, fX.Q)(XX), RX)
        }
        async function WC(XX, RX) {
          const CX = UR(XX),
            fX = await async function(XX, RX) {
              return qX(XX, "POST", "/v1/accounts:signInWithCustomToken", mX(XX, RX))
            }(CX, {
              token: RX,
              returnSecureToken: !0
            }), aX = await cC._fromIdTokenResponse(CX, "signIn", fX);
          return await CX._updateCurrentUser(aX.user), aX
        }
        class ZC {
          constructor(XX, RX) {
            this.factorId = XX, this.uid = RX.mfaEnrollmentId, this.enrollmentTime = new Date(RX.enrolledAt).toUTCString(), this.displayName = RX.displayName
          }
          static _fromServerResponse(XX, RX) {
            return "phoneInfo" in RX ? JC._fromServerResponse(XX, RX) : "totpInfo" in RX ? pC._fromServerResponse(XX, RX) : uX(XX, "internal-error")
          }
        }
        class JC extends ZC {
          constructor(XX) {
            super("phone", XX), this.phoneNumber = XX.phoneInfo
          }
          static _fromServerResponse(XX, RX) {
            return new JC(RX)
          }
        }
        class pC extends ZC {
          constructor(XX) {
            super("totp", XX)
          }
          static _fromServerResponse(XX, RX) {
            return new pC(RX)
          }
        }

        function BC(XX, RX, CX) {
          var fX;
          ZX((null === (fX = CX.url) || void 0 === fX ? void 0 : fX.length) > 0, XX, "invalid-continue-uri"), ZX("undefined" === typeof CX.dynamicLinkDomain || CX.dynamicLinkDomain.length > 0, XX, "invalid-dynamic-link-domain"), RX.continueUrl = CX.url, RX.dynamicLinkDomain = CX.dynamicLinkDomain, RX.canHandleCodeInApp = CX.handleCodeInApp, CX.iOS && (ZX(CX.iOS.bundleId.length > 0, XX, "missing-ios-bundle-id"), RX.iOSBundleId = CX.iOS.bundleId), CX.android && (ZX(CX.android.packageName.length > 0, XX, "missing-android-pkg-name"), RX.androidInstallApp = CX.android.installApp, RX.androidMinimumVersionCode = CX.android.minimumVersion, RX.androidPackageName = CX.android.packageName)
        }
        async function VC(XX, RX, CX) {
          var fX;
          const aX = UR(XX),
            nX = {
              requestType: "PASSWORD_RESET",
              email: RX,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (fX = aX._getRecaptchaConfig()) || void 0 === fX ? void 0 : fX.emailPasswordEnabled) {
            const XX = await BR(aX, nX, "getOobCode", !0);
            CX && BC(aX, XX, CX), await DR(aX, XX)
          } else CX && BC(aX, nX, CX), await DR(aX, nX).catch((async XX => {
            if ("auth/missing-recaptcha-token" !== XX.code) return Promise.reject(XX);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const XX = await BR(aX, nX, "getOobCode", !0);
              CX && BC(aX, XX, CX), await DR(aX, XX)
            }
          }))
        }
        async function MC(XX, RX, CX) {
          await KR((0, fX.Q)(XX), {
            oobCode: RX,
            newPassword: CX
          })
        }
        async function UC(XX, RX) {
          await async function(XX, RX) {
            return vX(XX, "POST", "/v1/accounts:update", mX(XX, RX))
          }((0, fX.Q)(XX), {
            oobCode: RX
          })
        }
        async function FC(XX, RX) {
          const CX = (0, fX.Q)(XX),
            aX = await KR(CX, {
              oobCode: RX
            }),
            nX = aX.requestType;
          switch (ZX(nX, CX, "internal-error"), nX) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              ZX(aX.newEmail, CX, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              ZX(aX.mfaInfo, CX, "internal-error");
            default:
              ZX(aX.email, CX, "internal-error")
          }
          let AX = null;
          return aX.mfaInfo && (AX = ZC._fromServerResponse(UR(CX), aX.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === aX.requestType ? aX.newEmail : aX.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === aX.requestType ? aX.email : aX.newEmail) || null,
              multiFactorInfo: AX
            },
            operation: nX
          }
        }
        async function xC(XX, RX) {
          const {
            data: CX
          } = await FC((0, fX.Q)(XX), RX);
          return CX.email
        }
        async function yC(XX, RX, CX) {
          var fX;
          const aX = UR(XX),
            nX = {
              returnSecureToken: !0,
              email: RX,
              password: CX,
              clientType: "CLIENT_TYPE_WEB"
            };
          let AX;
          if (null === (fX = aX._getRecaptchaConfig()) || void 0 === fX ? void 0 : fX.emailPasswordEnabled) {
            const XX = await BR(aX, nX, "signUpPassword");
            AX = LC(aX, XX)
          } else AX = LC(aX, nX).catch((async XX => {
            if ("auth/missing-recaptcha-token" === XX.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const XX = await BR(aX, nX, "signUpPassword");
              return LC(aX, XX)
            }
            return Promise.reject(XX)
          }));
          const oX = await AX.catch((XX => Promise.reject(XX))),
            iX = await cC._fromIdTokenResponse(aX, "signIn", oX);
          return await aX._updateCurrentUser(iX.user), iX
        }

        function kC(XX, RX, CX) {
          return jC((0, fX.Q)(XX), rR.credential(RX, CX))
        }
        async function mC(XX, RX, CX) {
          var fX;
          const aX = UR(XX),
            nX = {
              requestType: "EMAIL_SIGNIN",
              email: RX,
              clientType: "CLIENT_TYPE_WEB"
            };

          function AX(XX, RX) {
            ZX(RX.handleCodeInApp, aX, "argument-error"), RX && BC(aX, XX, RX)
          }
          if (null === (fX = aX._getRecaptchaConfig()) || void 0 === fX ? void 0 : fX.emailPasswordEnabled) {
            const XX = await BR(aX, nX, "getOobCode", !0);
            AX(XX, CX), await IR(aX, XX)
          } else AX(nX, CX), await IR(aX, nX).catch((async XX => {
            if ("auth/missing-recaptcha-token" !== XX.code) return Promise.reject(XX);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const XX = await BR(aX, nX, "getOobCode", !0);
              AX(XX, CX), await IR(aX, XX)
            }
          }))
        }

        function vC(XX, RX) {
          const CX = ER.parseLink(RX);
          return "EMAIL_SIGNIN" === (null === CX || void 0 === CX ? void 0 : CX.operation)
        }
        async function KC(XX, RX, CX) {
          const aX = (0, fX.Q)(XX),
            nX = rR.credentialWithLink(RX, CX || BX());
          return ZX(nX._tenantId === (aX.tenantId || null), aX, "tenant-id-mismatch"), jC(aX, nX)
        }
        async function qC(XX, RX) {
          const CX = {
              identifier: RX,
              continueUri: VX() ? BX() : "http://localhost"
            },
            {
              signinMethods: aX
            } = await async function(XX, RX) {
              return vX(XX, "POST", "/v1/accounts:createAuthUri", mX(XX, RX))
            }((0, fX.Q)(XX), CX);
          return aX || []
        }
        async function lC(XX, RX) {
          const CX = (0, fX.Q)(XX),
            aX = {
              requestType: "VERIFY_EMAIL",
              idToken: await XX.getIdToken()
            };
          RX && BC(CX.auth, aX, RX);
          const {
            email: nX
          } = await async function(XX, RX) {
            return YR(XX, RX)
          }(CX.auth, aX);
          nX !== XX.email && await XX.reload()
        }
        async function YC(XX, RX, CX) {
          const aX = (0, fX.Q)(XX),
            nX = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await XX.getIdToken(),
              newEmail: RX
            };
          CX && BC(aX.auth, nX, CX);
          const {
            email: AX
          } = await async function(XX, RX) {
            return YR(XX, RX)
          }(aX.auth, nX);
          AX !== XX.email && await XX.reload()
        }
        async function DC(XX, RX) {
          let {
            displayName: CX,
            photoURL: aX
          } = RX;
          if (void 0 === CX && void 0 === aX) return;
          const nX = (0, fX.Q)(XX),
            AX = {
              idToken: await nX.getIdToken(),
              displayName: CX,
              photoUrl: aX,
              returnSecureToken: !0
            },
            oX = await gX(nX, async function(XX, RX) {
              return vX(XX, "POST", "/v1/accounts:update", RX)
            }(nX.auth, AX));
          nX.displayName = oX.displayName || null, nX.photoURL = oX.photoUrl || null;
          const iX = nX.providerData.find((XX => {
            let {
              providerId: RX
            } = XX;
            return "password" === RX
          }));
          iX && (iX.displayName = nX.displayName, iX.photoURL = nX.photoURL), await nX._updateTokensIfNecessary(oX)
        }

        function IC(XX, RX) {
          return HC((0, fX.Q)(XX), RX, null)
        }

        function wC(XX, RX) {
          return HC((0, fX.Q)(XX), null, RX)
        }
        async function HC(XX, RX, CX) {
          const {
            auth: fX
          } = XX, aX = {
            idToken: await XX.getIdToken(),
            returnSecureToken: !0
          };
          RX && (aX.email = RX), CX && (aX.password = CX);
          const nX = await gX(XX, qR(fX, aX));
          await XX._updateTokensIfNecessary(nX, !0)
        }
        class sC {
          constructor(XX, RX) {
            let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = XX, this.providerId = RX, this.profile = CX
          }
        }
        class OC extends sC {
          constructor(XX, RX, CX, fX) {
            super(XX, RX, CX), this.username = fX
          }
        }
        class gC extends sC {
          constructor(XX, RX) {
            super(XX, "facebook.com", RX)
          }
        }
        class EC extends OC {
          constructor(XX, RX) {
            super(XX, "github.com", RX, "string" === typeof(null === RX || void 0 === RX ? void 0 : RX.login) ? null === RX || void 0 === RX ? void 0 : RX.login : null)
          }
        }
        class tC extends sC {
          constructor(XX, RX) {
            super(XX, "google.com", RX)
          }
        }
        class rC extends OC {
          constructor(XX, RX, CX) {
            super(XX, "twitter.com", RX, CX)
          }
        }

        function Xf(XX) {
          const {
            user: RX,
            _tokenResponse: CX
          } = XX;
          return RX.isAnonymous && !CX ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(XX) {
            var RX, CX;
            if (!XX) return null;
            const {
              providerId: fX
            } = XX, aX = XX.rawUserInfo ? JSON.parse(XX.rawUserInfo) : {}, nX = XX.isNewUser || "identitytoolkit#SignupNewUserResponse" === XX.kind;
            if (!fX && (null === XX || void 0 === XX ? void 0 : XX.idToken)) {
              const fX = null === (CX = null === (RX = OX(XX.idToken)) || void 0 === RX ? void 0 : RX.firebase) || void 0 === CX ? void 0 : CX.sign_in_provider;
              if (fX) return new sC(nX, "anonymous" !== fX && "custom" !== fX ? fX : null)
            }
            if (!fX) return null;
            switch (fX) {
              case "facebook.com":
                return new gC(nX, aX);
              case "github.com":
                return new EC(nX, aX);
              case "google.com":
                return new tC(nX, aX);
              case "twitter.com":
                return new rC(nX, aX, XX.screenName || null);
              case "custom":
              case "anonymous":
                return new sC(nX, null);
              default:
                return new sC(nX, fX, aX)
            }
          }(CX)
        }

        function Rf(XX, RX) {
          return (0, fX.Q)(XX).setPersistence(RX)
        }

        function Cf(XX) {
          return UR(XX).initializeRecaptchaConfig()
        }

        function ff(XX, RX, CX, aX) {
          return (0, fX.Q)(XX).onIdTokenChanged(RX, CX, aX)
        }

        function af(XX, RX, CX) {
          return (0, fX.Q)(XX).beforeAuthStateChanged(RX, CX)
        }

        function nf(XX, RX, CX, aX) {
          return (0, fX.Q)(XX).onAuthStateChanged(RX, CX, aX)
        }

        function Af(XX) {
          (0, fX.Q)(XX).useDeviceLanguage()
        }

        function of(XX, RX) {
          return (0, fX.Q)(XX).updateCurrentUser(RX)
        }

        function Lf(XX) {
          return (0, fX.Q)(XX).signOut()
        }
        async function df(XX) {
          return (0, fX.Q)(XX).delete()
        }
        class hf {
          constructor(XX, RX, CX) {
            this.type = XX, this.credential = RX, this.auth = CX
          }
          static _fromIdtoken(XX, RX) {
            return new hf("enroll", XX, RX)
          }
          static _fromMfaPendingCredential(XX) {
            return new hf("signin", XX)
          }
          toJSON() {
            const XX = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [XX]: this.credential
              }
            }
          }
          static fromJSON(XX) {
            var RX, CX;
            if (null === XX || void 0 === XX ? void 0 : XX.multiFactorSession) {
              if (null === (RX = XX.multiFactorSession) || void 0 === RX ? void 0 : RX.pendingCredential) return hf._fromMfaPendingCredential(XX.multiFactorSession.pendingCredential);
              if (null === (CX = XX.multiFactorSession) || void 0 === CX ? void 0 : CX.idToken) return hf._fromIdtoken(XX.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Pf {
          constructor(XX, RX, CX) {
            this.session = XX, this.hints = RX, this.signInResolver = CX
          }
          static _fromError(XX, RX) {
            const CX = UR(XX),
              fX = RX.customData._serverResponse,
              aX = (fX.mfaInfo || []).map((XX => ZC._fromServerResponse(CX, XX)));
            ZX(fX.mfaPendingCredential, CX, "internal-error");
            const nX = hf._fromMfaPendingCredential(fX.mfaPendingCredential);
            return new Pf(nX, aX, (async XX => {
              const aX = await XX._process(CX, nX);
              delete fX.mfaInfo, delete fX.mfaPendingCredential;
              const AX = Object.assign(Object.assign({}, fX), {
                idToken: aX.idToken,
                refreshToken: aX.refreshToken
              });
              switch (RX.operationType) {
                case "signIn":
                  const XX = await cC._fromIdTokenResponse(CX, RX.operationType, AX);
                  return await CX._updateCurrentUser(XX.user), XX;
                case "reauthenticate":
                  return ZX(RX.user, CX, "internal-error"), cC._forOperation(RX.user, RX.operationType, AX);
                default:
                  uX(CX, "internal-error")
              }
            }))
          }
          async resolveSignIn(XX) {
            const RX = XX;
            return this.signInResolver(RX)
          }
        }

        function Gf(XX, RX) {
          var CX;
          const aX = (0, fX.Q)(XX),
            nX = RX;
          return ZX(RX.customData.operationType, aX, "argument-error"), ZX(null === (CX = nX.customData._serverResponse) || void 0 === CX ? void 0 : CX.mfaPendingCredential, aX, "argument-error"), Pf._fromError(aX, nX)
        }
        class Nf {
          constructor(XX) {
            this.user = XX, this.enrolledFactors = [], XX._onReload((RX => {
              RX.mfaInfo && (this.enrolledFactors = RX.mfaInfo.map((RX => ZC._fromServerResponse(XX.auth, RX))))
            }))
          }
          static _fromUser(XX) {
            return new Nf(XX)
          }
          async getSession() {
            return hf._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(XX, RX) {
            const CX = XX,
              fX = await this.getSession(),
              aX = await gX(this.user, CX._process(this.user.auth, fX, RX));
            return await this.user._updateTokensIfNecessary(aX), this.user.reload()
          }
          async unenroll(XX) {
            const RX = "string" === typeof XX ? XX : XX.uid,
              CX = await this.user.getIdToken();
            try {
              const XX = await gX(this.user, (fX = this.user.auth, aX = {
                idToken: CX,
                mfaEnrollmentId: RX
              }, vX(fX, "POST", "/v2/accounts/mfaEnrollment:withdraw", mX(fX, aX))));
              this.enrolledFactors = this.enrolledFactors.filter((XX => {
                let {
                  uid: CX
                } = XX;
                return CX !== RX
              })), await this.user._updateTokensIfNecessary(XX), await this.user.reload()
            } catch (nX) {
              throw nX
            }
            var fX, aX
          }
        }
        const ef = new WeakMap;

        function bf(XX) {
          const RX = (0, fX.Q)(XX);
          return ef.has(RX) || ef.set(RX, Nf._fromUser(RX)), ef.get(RX)
        }
        const Qf = "__sak";
        class Tf {
          constructor(XX, RX) {
            this.storageRetriever = XX, this.type = RX
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Qf, "1"), this.storage.removeItem(Qf), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (XX) {
              return Promise.resolve(!1)
            }
          }
          _set(XX, RX) {
            return this.storage.setItem(XX, JSON.stringify(RX)), Promise.resolve()
          }
          _get(XX) {
            const RX = this.storage.getItem(XX);
            return Promise.resolve(RX ? JSON.parse(RX) : null)
          }
          _remove(XX) {
            return this.storage.removeItem(XX), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class uf extends Tf {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (XX, RX) => this.onStorageEvent(XX, RX), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const XX = (0, fX.T)();
              return hR(XX) || QR(XX)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (XX) {
                return !1
              }
            }(), this.fallbackToPolling = TR(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(XX) {
            for (const RX of Object.keys(this.listeners)) {
              const CX = this.storage.getItem(RX),
                fX = this.localCache[RX];
              CX !== fX && XX(RX, fX, CX)
            }
          }
          onStorageEvent(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!XX.key) return void this.forAllChangedKeys(((XX, RX, CX) => {
              this.notifyListeners(XX, CX)
            }));
            const CX = XX.key;
            if (RX ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const fX = this.storage.getItem(CX);
              if (XX.newValue !== fX) null !== XX.newValue ? this.storage.setItem(CX, XX.newValue) : this.storage.removeItem(CX);
              else if (this.localCache[CX] === XX.newValue && !RX) return
            }
            const aX = () => {
                const XX = this.storage.getItem(CX);
                (RX || this.localCache[CX] !== XX) && this.notifyListeners(CX, XX)
              },
              nX = this.storage.getItem(CX);
            (0, fX.ab)() && 10 === document.documentMode && nX !== XX.newValue && XX.newValue !== XX.oldValue ? setTimeout(aX, 10) : aX()
          }
          notifyListeners(XX, RX) {
            this.localCache[XX] = RX;
            const CX = this.listeners[XX];
            if (CX)
              for (const fX of Array.from(CX)) fX(RX ? JSON.parse(RX) : RX)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((XX, RX, CX) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: XX,
                  oldValue: RX,
                  newValue: CX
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
          _addListener(XX, RX) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[XX] || (this.listeners[XX] = new Set, this.localCache[XX] = this.storage.getItem(XX)), this.listeners[XX].add(RX)
          }
          _removeListener(XX, RX) {
            this.listeners[XX] && (this.listeners[XX].delete(RX), 0 === this.listeners[XX].size && delete this.listeners[XX]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(XX, RX) {
            await super._set(XX, RX), this.localCache[XX] = JSON.stringify(RX)
          }
          async _get(XX) {
            const RX = await super._get(XX);
            return this.localCache[XX] = JSON.stringify(RX), RX
          }
          async _remove(XX) {
            await super._remove(XX), delete this.localCache[XX]
          }
        }
        uf.type = "LOCAL";
        const jf = uf;
        class Sf extends Tf {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(XX, RX) {}
          _removeListener(XX, RX) {}
        }
        Sf.type = "SESSION";
        const zf = Sf;
        class Wf {
          constructor(XX) {
            this.eventTarget = XX, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(XX) {
            const RX = this.receivers.find((RX => RX.isListeningto(XX)));
            if (RX) return RX;
            const CX = new Wf(XX);
            return this.receivers.push(CX), CX
          }
          isListeningto(XX) {
            return this.eventTarget === XX
          }
          async handleEvent(XX) {
            const RX = XX,
              {
                eventId: CX,
                eventType: fX,
                data: aX
              } = RX.data,
              nX = this.handlersMap[fX];
            if (!(null === nX || void 0 === nX ? void 0 : nX.size)) return;
            RX.ports[0].postMessage({
              status: "ack",
              eventId: CX,
              eventType: fX
            });
            const AX = Array.from(nX).map((async XX => XX(RX.origin, aX))),
              oX = await
            function(XX) {
              return Promise.all(XX.map((async XX => {
                try {
                  return {
                    fulfilled: !0,
                    value: await XX
                  }
                } catch (RX) {
                  return {
                    fulfilled: !1,
                    reason: RX
                  }
                }
              })))
            }(AX);
            RX.ports[0].postMessage({
              status: "done",
              eventId: CX,
              eventType: fX,
              response: oX
            })
          }
          _subscribe(XX, RX) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[XX] || (this.handlersMap[XX] = new Set), this.handlersMap[XX].add(RX)
          }
          _unsubscribe(XX, RX) {
            this.handlersMap[XX] && RX && this.handlersMap[XX].delete(RX), RX && 0 !== this.handlersMap[XX].size || delete this.handlersMap[XX], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Zf() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            CX = "";
          for (let fX = 0; fX < RX; fX++) CX += Math.floor(10 * Math.random());
          return XX + CX
        }
        Wf.receivers = [];
        class Jf {
          constructor(XX) {
            this.target = XX, this.handlers = new Set
          }
          removeMessageHandler(XX) {
            XX.messageChannel && (XX.messageChannel.port1.removeEventListener("message", XX.dW), XX.messageChannel.port1.close()), this.handlers.delete(XX)
          }
          async _send(XX, RX) {
            let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const fX = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!fX) throw new Error("connection_unavailable");
            let aX, nX;
            return new Promise(((AX, oX) => {
              const iX = Zf("", 20);
              fX.port1.start();
              const LX = setTimeout((() => {
                oX(new Error("unsupported_event"))
              }), CX);
              nX = {
                messageChannel: fX,
                dW(XX) {
                  const RX = XX;
                  if (RX.data.eventId === iX) switch (RX.data.status) {
                    case "ack":
                      clearTimeout(LX), aX = setTimeout((() => {
                        oX(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(aX), AX(RX.data.response);
                      break;
                    default:
                      clearTimeout(LX), clearTimeout(aX), oX(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(nX), fX.port1.addEventListener("message", nX.dW), this.target.postMessage({
                eventType: XX,
                eventId: iX,
                data: RX
              }, [fX.port2])
            })).finally((() => {
              nX && this.removeMessageHandler(nX)
            }))
          }
        }

        function pf() {
          return window
        }

        function Bf() {
          return "undefined" !== typeof pf().WorkerGlobalScope && "function" === typeof pf().importScripts
        }
        const Vf = "firebaseLocalStorageDb",
          Mf = "firebaseLocalStorage",
          Uf = "fbase_key";
        class Ff {
          constructor(XX) {
            this.request = XX
          }
          toPromise() {
            return new Promise(((XX, RX) => {
              this.request.addEventListener("success", (() => {
                XX(this.request.result)
              })), this.request.addEventListener("error", (() => {
                RX(this.request.error)
              }))
            }))
          }
        }

        function xf(XX, RX) {
          return XX.transaction([Mf], RX ? "readwrite" : "readonly").objectStore(Mf)
        }

        function yf() {
          const XX = indexedDB.open(Vf, 1);
          return new Promise(((RX, CX) => {
            XX.addEventListener("error", (() => {
              CX(XX.error)
            })), XX.addEventListener("upgradeneeded", (() => {
              const RX = XX.result;
              try {
                RX.createObjectStore(Mf, {
                  keyPath: Uf
                })
              } catch (fX) {
                CX(fX)
              }
            })), XX.addEventListener("success", (async () => {
              const CX = XX.result;
              CX.objectStoreNames.contains(Mf) ? RX(CX) : (CX.close(), await
                function() {
                  const XX = indexedDB.deleteDatabase(Vf);
                  return new Ff(XX).toPromise()
                }(), RX(await yf()))
            }))
          }))
        }
        async function kf(XX, RX, CX) {
          const fX = xf(XX, !0).put({
            [Uf]: RX,
            value: CX
          });
          return new Ff(fX).toPromise()
        }

        function mf(XX, RX) {
          const CX = xf(XX, !0).delete(RX);
          return new Ff(CX).toPromise()
        }
        class vf {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await yf()), this.db
          }
          async _withRetries(XX) {
            let RX = 0;
            for (;;) try {
              const RX = await this._openDb();
              return await XX(RX)
            } catch (CX) {
              if (RX++ > 3) throw CX;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Bf() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Wf._getInstance(Bf() ? self : null), this.receiver._subscribe("keyChanged", (async (XX, RX) => ({
              keyProcessed: (await this._poll()).includes(RX.key)
            }))), this.receiver._subscribe("ping", (async (XX, RX) => ["keyChanged"]))
          }
          async initializeSender() {
            var XX, RX;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (XX) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Jf(this.activeServiceWorker);
            const CX = await this.sender._send("ping", {}, 800);
            CX && (null === (XX = CX[0]) || void 0 === XX ? void 0 : XX.fulfilled) && (null === (RX = CX[0]) || void 0 === RX ? void 0 : RX.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(XX) {
            if (this.sender && this.activeServiceWorker && function() {
                var XX;
                return (null === (XX = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === XX ? void 0 : XX.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: XX
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (RX) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const XX = await yf();
              return await kf(XX, Qf, "1"), await mf(XX, Qf), !0
            } catch (XX) {}
            return !1
          }
          async _withPendingWrite(XX) {
            this.pendingWrites++;
            try {
              await XX()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(XX, RX) {
            return this._withPendingWrite((async () => (await this._withRetries((CX => kf(CX, XX, RX))), this.localCache[XX] = RX, this.notifyServiceWorker(XX))))
          }
          async _get(XX) {
            const RX = await this._withRetries((RX => async function(XX, RX) {
              const CX = xf(XX, !1).get(RX),
                fX = await new Ff(CX).toPromise();
              return void 0 === fX ? null : fX.value
            }(RX, XX)));
            return this.localCache[XX] = RX, RX
          }
          async _remove(XX) {
            return this._withPendingWrite((async () => (await this._withRetries((RX => mf(RX, XX))), delete this.localCache[XX], this.notifyServiceWorker(XX))))
          }
          async _poll() {
            const XX = await this._withRetries((XX => {
              const RX = xf(XX, !1).getAll();
              return new Ff(RX).toPromise()
            }));
            if (!XX) return [];
            if (0 !== this.pendingWrites) return [];
            const RX = [],
              CX = new Set;
            for (const {
                fbase_key: fX,
                value: aX
              }
              of XX) CX.add(fX), JSON.stringify(this.localCache[fX]) !== JSON.stringify(aX) && (this.notifyListeners(fX, aX), RX.push(fX));
            for (const fX of Object.keys(this.localCache)) this.localCache[fX] && !CX.has(fX) && (this.notifyListeners(fX, null), RX.push(fX));
            return RX
          }
          notifyListeners(XX, RX) {
            this.localCache[XX] = RX;
            const CX = this.listeners[XX];
            if (CX)
              for (const fX of Array.from(CX)) fX(RX)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(XX, RX) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[XX] || (this.listeners[XX] = new Set, this._get(XX)), this.listeners[XX].add(RX)
          }
          _removeListener(XX, RX) {
            this.listeners[XX] && (this.listeners[XX].delete(RX), 0 === this.listeners[XX].size && delete this.listeners[XX]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        vf.type = "LOCAL";
        const Kf = vf;
        const qf = 1e12;
        class lf {
          constructor(XX) {
            this.auth = XX, this.counter = qf, this._widgets = new Map
          }
          render(XX, RX) {
            const CX = this.counter;
            return this._widgets.set(CX, new Yf(XX, this.auth.name, RX || {})), this.counter++, CX
          }
          reset(XX) {
            var RX;
            const CX = XX || qf;
            null === (RX = this._widgets.get(CX)) || void 0 === RX || RX.delete(), this._widgets.delete(CX)
          }
          getResponse(XX) {
            var RX;
            const CX = XX || qf;
            return (null === (RX = this._widgets.get(CX)) || void 0 === RX ? void 0 : RX.getResponse()) || ""
          }
          async execute(XX) {
            var RX;
            const CX = XX || qf;
            return null === (RX = this._widgets.get(CX)) || void 0 === RX || RX.execute(), ""
          }
        }
        class Yf {
          constructor(XX, RX, CX) {
            this.params = CX, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const fX = "string" === typeof XX ? document.getElementById(XX) : XX;
            ZX(fX, "argument-error", {
              appName: RX
            }), this.container = fX, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(XX) {
                const RX = [],
                  CX = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let fX = 0; fX < XX; fX++) RX.push(CX.charAt(Math.floor(Math.random() * CX.length)));
                return RX.join("")
              }(50);
              const {
                callback: XX,
                "expired-callback": RX
              } = this.params;
              if (XX) try {
                XX(this.responseToken)
              } catch (CX) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, RX) try {
                  RX()
                } catch (CX) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Df = JR("rcb"),
          If = new UX(3e4, 6e4);
        class wf {
          constructor() {
            var XX;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (XX = pf().grecaptcha) || void 0 === XX ? void 0 : XX.render)
          }
          load(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return ZX(function(XX) {
              return XX.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(XX)
            }(RX), XX, "argument-error"), this.shouldResolveImmediately(RX) && SR(pf().grecaptcha) ? Promise.resolve(pf().grecaptcha) : new Promise(((CX, aX) => {
              const nX = pf().setTimeout((() => {
                aX(jX(XX, "network-request-failed"))
              }), If.get());
              pf()[Df] = () => {
                pf().clearTimeout(nX), delete pf()[Df];
                const fX = pf().grecaptcha;
                if (!fX || !SR(fX)) return void aX(jX(XX, "internal-error"));
                const AX = fX.render;
                fX.render = (XX, RX) => {
                  const CX = AX(XX, RX);
                  return this.counter++, CX
                }, this.hostLanguage = RX, CX(fX)
              };
              ZR(`https://www.google.com/recaptcha/api.js??${(0,fX.mb)({onload:Df,render:"explicit",hl:RX})}`).catch((() => {
                clearTimeout(nX), aX(jX(XX, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(XX) {
            var RX;
            return !!(null === (RX = pf().grecaptcha) || void 0 === RX ? void 0 : RX.render) && (XX === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Hf {
          async load(XX) {
            return new lf(XX)
          }
          clearedOneInstance() {}
        }
        const sf = "recaptcha",
          Of = {
            theme: "light",
            type: "image"
          };
        class gf {
          constructor(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Of),
              CX = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = RX, this.type = sf, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = UR(CX), this.isInvisible = "invisible" === this.parameters.size, ZX("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const fX = "string" === typeof XX ? document.getElementById(XX) : XX;
            ZX(fX, this.auth, "argument-error"), this.container = fX, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Hf : new wf, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const XX = await this.render(),
              RX = this.getAssertedRecaptcha(),
              CX = RX.getResponse(XX);
            return CX || new Promise((CX => {
              const fX = XX => {
                XX && (this.tokenChangeListeners.delete(fX), CX(XX))
              };
              this.tokenChangeListeners.add(fX), this.isInvisible && RX.execute(XX)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (XX) {
              return Promise.reject(XX)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((XX => {
              throw this.renderPromise = null, XX
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((XX => {
              this.container.removeChild(XX)
            }))
          }
          validateStartingState() {
            ZX(!this.parameters.sitekey, this.auth, "argument-error"), ZX(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), ZX("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(XX) {
            return RX => {
              if (this.tokenChangeListeners.forEach((XX => XX(RX))), "function" === typeof XX) XX(RX);
              else if ("string" === typeof XX) {
                const CX = pf()[XX];
                "function" === typeof CX && CX(RX)
              }
            }
          }
          assertNotDestroyed() {
            ZX(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let XX = this.container;
              if (!this.isInvisible) {
                const RX = document.createElement("div");
                XX.appendChild(RX), XX = RX
              }
              this.widgetId = this.getAssertedRecaptcha().render(XX, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            ZX(VX() && !Bf(), this.auth, "internal-error"), await
            function() {
              let XX = null;
              return new Promise((RX => {
                "complete" !== document.readyState ? (XX = () => RX(), window.addEventListener("load", XX)) : RX()
              })).catch((RX => {
                throw XX && window.removeEventListener("load", XX), RX
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const XX = await async function(XX) {
              return (await vX(XX, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            ZX(XX, this.auth, "internal-error"), this.parameters.sitekey = XX
          }
          getAssertedRecaptcha() {
            return ZX(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Ef {
          constructor(XX, RX) {
            this.verificationId = XX, this.onConfirmation = RX
          }
          confirm(XX) {
            const RX = gR._fromVerification(this.verificationId, XX);
            return this.onConfirmation(RX)
          }
        }
        async function tf(XX, RX, CX) {
          const aX = UR(XX),
            nX = await Ra(aX, RX, (0, fX.Q)(CX));
          return new Ef(nX, (XX => jC(aX, XX)))
        }
        async function rf(XX, RX, CX) {
          const aX = (0, fX.Q)(XX);
          await QC(!1, aX, "phone");
          const nX = await Ra(aX.auth, RX, (0, fX.Q)(CX));
          return new Ef(nX, (XX => SC(aX, XX)))
        }
        async function Xa(XX, RX, CX) {
          const aX = (0, fX.Q)(XX),
            nX = await Ra(aX.auth, RX, (0, fX.Q)(CX));
          return new Ef(nX, (XX => zC(aX, XX)))
        }
        async function Ra(XX, RX, CX) {
          var fX;
          const aX = await CX.verify();
          try {
            let nX;
            if (ZX("string" === typeof aX, XX, "argument-error"), ZX(CX.type === sf, XX, "argument-error"), nX = "string" === typeof RX ? {
                phoneNumber: RX
              } : RX, "session" in nX) {
              const RX = nX.session;
              if ("phoneNumber" in nX) {
                ZX("enroll" === RX.type, XX, "internal-error");
                const CX = await
                function(XX, RX) {
                  return vX(XX, "POST", "/v2/accounts/mfaEnrollment:start", mX(XX, RX))
                }(XX, {
                  idToken: RX.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: nX.phoneNumber,
                    recaptchaToken: aX
                  }
                });
                return CX.phoneSessionInfo.sessionInfo
              } {
                ZX("signin" === RX.type, XX, "internal-error");
                const CX = (null === (fX = nX.multiFactorHint) || void 0 === fX ? void 0 : fX.uid) || nX.multiFactorUid;
                ZX(CX, XX, "missing-multi-factor-info");
                const AX = await
                function(XX, RX) {
                  return vX(XX, "POST", "/v2/accounts/mfaSignIn:start", mX(XX, RX))
                }(XX, {
                  mfaPendingCredential: RX.credential,
                  mfaEnrollmentId: CX,
                  phoneSignInInfo: {
                    recaptchaToken: aX
                  }
                });
                return AX.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: RX
              } = await async function(XX, RX) {
                return vX(XX, "POST", "/v1/accounts:sendVerificationCode", mX(XX, RX))
              }(XX, {
                phoneNumber: nX.phoneNumber,
                recaptchaToken: aX
              });
              return RX
            }
          } finally {
            CX._reset()
          }
        }
        async function Ca(XX, RX) {
          await bC((0, fX.Q)(XX), RX)
        }
        class fa {
          constructor(XX) {
            this.providerId = fa.PROVIDER_ID, this.auth = UR(XX)
          }
          verifyPhoneNumber(XX, RX) {
            return Ra(this.auth, XX, (0, fX.Q)(RX))
          }
          static credential(XX, RX) {
            return gR._fromVerification(XX, RX)
          }
          static credentialFromResult(XX) {
            const RX = XX;
            return fa.credentialFromTaggedObject(RX)
          }
          static credentialFromError(XX) {
            return fa.credentialFromTaggedObject(XX.customData || {})
          }
          static credentialFromTaggedObject(XX) {
            let {
              _tokenResponse: RX
            } = XX;
            if (!RX) return null;
            const {
              phoneNumber: CX,
              temporaryProof: fX
            } = RX;
            return CX && fX ? gR._fromTokenResponse(CX, fX) : null
          }
        }

        function aa(XX, RX) {
          return RX ? nR(RX) : (ZX(XX._popupRedirectResolver, XX, "argument-error"), XX._popupRedirectResolver)
        }
        fa.PROVIDER_ID = "phone", fa.PHONE_SIGN_IN_METHOD = "phone";
        class na extends vR {
          constructor(XX) {
            super("custom", "custom"), this.params = XX
          }
          _getIdTokenResponse(XX) {
            return HR(XX, this._buildIdpRequest())
          }
          _linkToIdToken(XX, RX) {
            return HR(XX, this._buildIdpRequest(RX))
          }
          _getReauthenticationResolver(XX) {
            return HR(XX, this._buildIdpRequest())
          }
          _buildIdpRequest(XX) {
            const RX = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return XX && (RX.idToken = XX), RX
          }
        }

        function Aa(XX) {
          return uC(XX.auth, new na(XX), XX.bypassAuthState)
        }

        function oa(XX) {
          const {
            auth: RX,
            user: CX
          } = XX;
          return ZX(CX, RX, "internal-error"), TC(CX, new na(XX), XX.bypassAuthState)
        }
        async function ia(XX) {
          const {
            auth: RX,
            user: CX
          } = XX;
          return ZX(CX, RX, "internal-error"), bC(CX, new na(XX), XX.bypassAuthState)
        }
        class La {
          constructor(XX, RX, CX, fX) {
            let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = XX, this.resolver = CX, this.user = fX, this.bypassAuthState = aX, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(RX) ? RX : [RX]
          }
          execute() {
            return new Promise((async (XX, RX) => {
              this.pendingPromise = {
                resolve: XX,
                reject: RX
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (CX) {
                this.reject(CX)
              }
            }))
          }
          async onAuthEvent(XX) {
            const {
              urlResponse: RX,
              sessionId: CX,
              postBody: fX,
              tenantId: aX,
              error: nX,
              type: AX
            } = XX;
            if (nX) return void this.reject(nX);
            const oX = {
              auth: this.auth,
              requestUri: RX,
              sessionId: CX,
              tenantId: aX || void 0,
              postBody: fX || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(AX)(oX))
            } catch (iX) {
              this.reject(iX)
            }
          }
          onError(XX) {
            this.reject(XX)
          }
          getIdpTask(XX) {
            switch (XX) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return Aa;
              case "linkViaPopup":
              case "linkViaRedirect":
                return ia;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return oa;
              default:
                uX(this.auth, "internal-error")
            }
          }
          resolve(XX) {
            pX(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(XX), this.unregisterAndCleanUp()
          }
          reject(XX) {
            pX(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(XX), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const ca = new UX(2e3, 1e4);
        async function da(XX, RX, CX) {
          const fX = UR(XX);
          zX(XX, RX, XC);
          const aX = aa(fX, CX);
          return new Ga(fX, "signInViaPopup", RX, aX).executeNotNull()
        }
        async function ha(XX, RX, CX) {
          const aX = (0, fX.Q)(XX);
          zX(aX.auth, RX, XC);
          const nX = aa(aX.auth, CX);
          return new Ga(aX.auth, "reauthViaPopup", RX, nX, aX).executeNotNull()
        }
        async function Pa(XX, RX, CX) {
          const aX = (0, fX.Q)(XX);
          zX(aX.auth, RX, XC);
          const nX = aa(aX.auth, CX);
          return new Ga(aX.auth, "linkViaPopup", RX, nX, aX).executeNotNull()
        }
        class Ga extends La {
          constructor(XX, RX, CX, fX, aX) {
            super(XX, RX, fX, aX), this.provider = CX, this.authWindow = null, this.pollId = null, Ga.currentPopupAction && Ga.currentPopupAction.cancel(), Ga.currentPopupAction = this
          }
          async executeNotNull() {
            const XX = await this.execute();
            return ZX(XX, this.auth, "internal-error"), XX
          }
          async onExecution() {
            pX(1 === this.filter.length, "Popup operations only handle one event");
            const XX = Zf();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], XX), this.authWindow.associatedEvent = XX, this.resolver._originValidation(this.auth).catch((XX => {
              this.reject(XX)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (XX => {
              XX || this.reject(jX(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var XX;
            return (null === (XX = this.authWindow) || void 0 === XX ? void 0 : XX.associatedEvent) || null
          }
          cancel() {
            this.reject(jX(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Ga.currentPopupAction = null
          }
          pollUserCancellation() {
            const XX = () => {
              var RX, CX;
              (null === (CX = null === (RX = this.authWindow) || void 0 === RX ? void 0 : RX.window) || void 0 === CX ? void 0 : CX.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(jX(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(XX, ca.get())
            };
            XX()
          }
        }
        Ga.currentPopupAction = null;
        const Na = "pendingRedirect",
          ea = new Map;
        class ba extends La {
          constructor(XX, RX) {
            super(XX, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], RX, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let XX = ea.get(this.auth._key());
            if (!XX) {
              try {
                const RX = await async function(XX, RX) {
                  const CX = ja(RX),
                    fX = ua(XX);
                  if (!await fX._isAvailable()) return !1;
                  const aX = "true" === await fX._get(CX);
                  return await fX._remove(CX), aX
                }(this.resolver, this.auth) ? await super.execute() : null;
                XX = () => Promise.resolve(RX)
              } catch (RX) {
                XX = () => Promise.reject(RX)
              }
              ea.set(this.auth._key(), XX)
            }
            return this.bypassAuthState || ea.set(this.auth._key(), (() => Promise.resolve(null))), XX()
          }
          async onAuthEvent(XX) {
            if ("signInViaRedirect" === XX.type) return super.onAuthEvent(XX);
            if ("unknown" !== XX.type) {
              if (XX.eventId) {
                const RX = await this.auth._redirectUserForId(XX.eventId);
                if (RX) return this.user = RX, super.onAuthEvent(XX);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Qa(XX, RX) {
          return ua(XX)._set(ja(RX), "true")
        }

        function Ta(XX, RX) {
          ea.set(XX._key(), RX)
        }

        function ua(XX) {
          return nR(XX._redirectPersistence)
        }

        function ja(XX) {
          return iR(Na, XX.config.apiKey, XX.name)
        }

        function Sa(XX, RX, CX) {
          return async function(XX, RX, CX) {
            const fX = UR(XX);
            zX(XX, RX, XC), await fX._initializationPromise;
            const aX = aa(fX, CX);
            return await Qa(aX, fX), aX._openRedirect(fX, RX, "signInViaRedirect")
          }(XX, RX, CX)
        }

        function za(XX, RX, CX) {
          return async function(XX, RX, CX) {
            const aX = (0, fX.Q)(XX);
            zX(aX.auth, RX, XC), await aX.auth._initializationPromise;
            const nX = aa(aX.auth, CX);
            await Qa(nX, aX.auth);
            const AX = await pa(aX);
            return nX._openRedirect(aX.auth, RX, "reauthViaRedirect", AX)
          }(XX, RX, CX)
        }

        function Wa(XX, RX, CX) {
          return async function(XX, RX, CX) {
            const aX = (0, fX.Q)(XX);
            zX(aX.auth, RX, XC), await aX.auth._initializationPromise;
            const nX = aa(aX.auth, CX);
            await QC(!1, aX, RX.providerId), await Qa(nX, aX.auth);
            const AX = await pa(aX);
            return nX._openRedirect(aX.auth, RX, "linkViaRedirect", AX)
          }(XX, RX, CX)
        }
        async function Za(XX, RX) {
          return await UR(XX)._initializationPromise, Ja(XX, RX, !1)
        }
        async function Ja(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const fX = UR(XX),
            aX = aa(fX, RX),
            nX = new ba(fX, aX, CX),
            AX = await nX.execute();
          return AX && !CX && (delete AX.user._redirectEventId, await fX._persistUserIfCurrent(AX.user), await fX._setRedirectUser(null, RX)), AX
        }
        async function pa(XX) {
          const RX = Zf(`${XX.uid}:::`);
          return XX._redirectEventId = RX, await XX.auth._setRedirectUser(XX), await XX.auth._persistUserIfCurrent(XX), RX
        }
        class Ba {
          constructor(XX) {
            this.auth = XX, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(XX) {
            this.consumers.add(XX), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, XX) && (this.sendToConsumer(this.queuedRedirectEvent, XX), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(XX) {
            this.consumers.delete(XX)
          }
          onEvent(XX) {
            if (this.hasEventBeenHandled(XX)) return !1;
            let RX = !1;
            return this.consumers.forEach((CX => {
              this.isEventForConsumer(XX, CX) && (RX = !0, this.sendToConsumer(XX, CX), this.saveEventToCache(XX))
            })), this.hasHandledPotentialRedirect || ! function(XX) {
              switch (XX.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Ma(XX);
                default:
                  return !1
              }
            }(XX) || (this.hasHandledPotentialRedirect = !0, RX || (this.queuedRedirectEvent = XX, RX = !0)), RX
          }
          sendToConsumer(XX, RX) {
            var CX;
            if (XX.error && !Ma(XX)) {
              const fX = (null === (CX = XX.error.code) || void 0 === CX ? void 0 : CX.split("auth/")[1]) || "internal-error";
              RX.onError(jX(this.auth, fX))
            } else RX.onAuthEvent(XX)
          }
          isEventForConsumer(XX, RX) {
            const CX = null === RX.eventId || !!XX.eventId && XX.eventId === RX.eventId;
            return RX.filter.includes(XX.type) && CX
          }
          hasEventBeenHandled(XX) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Va(XX))
          }
          saveEventToCache(XX) {
            this.cachedEventUids.add(Va(XX)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Va(XX) {
          return [XX.type, XX.eventId, XX.sessionId, XX.tenantId].filter((XX => XX)).join("-")
        }

        function Ma(XX) {
          let {
            type: RX,
            error: CX
          } = XX;
          return "unknown" === RX && "auth/no-auth-event" === (null === CX || void 0 === CX ? void 0 : CX.code)
        }
        const Ua = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Fa = /^https?/;
        async function xa(XX) {
          if (XX.config.emulator) return;
          const {
            authorizedDomains: RX
          } = await async function(XX) {
            return vX(XX, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(XX);
          for (const fX of RX) try {
            if (ya(fX)) return
          } catch (CX) {}
          uX(XX, "unauthorized-domain")
        }

        function ya(XX) {
          const RX = BX(),
            {
              protocol: CX,
              hostname: fX
            } = new URL(RX);
          if (XX.startsWith("chrome-extension://")) {
            const aX = new URL(XX);
            return "" === aX.hostname && "" === fX ? "chrome-extension:" === CX && XX.replace("chrome-extension://", "") === RX.replace("chrome-extension://", "") : "chrome-extension:" === CX && aX.hostname === fX
          }
          if (!Fa.test(CX)) return !1;
          if (Ua.test(XX)) return fX === XX;
          const aX = XX.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + aX + "|" + aX + ")$", "i").test(fX)
        }
        const ka = new UX(3e4, 6e4);

        function ma() {
          const XX = pf().___jsl;
          if (null === XX || void 0 === XX ? void 0 : XX.H)
            for (const RX of Object.keys(XX.H))
              if (XX.H[RX].r = XX.H[RX].r || [], XX.H[RX].L = XX.H[RX].L || [], XX.H[RX].r = [...XX.H[RX].L], XX.CP)
                for (let CX = 0; CX < XX.CP.length; CX++) XX.CP[CX] = null
        }
        let va = null;

        function Ka(XX) {
          return va = va || function(XX) {
            return new Promise(((RX, CX) => {
              var fX, aX, nX;

              function AX() {
                ma(), gapi.load("gapi.iframes", {
                  callback: () => {
                    RX(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    ma(), CX(jX(XX, "network-request-failed"))
                  },
                  timeout: ka.get()
                })
              }
              if (null === (aX = null === (fX = pf().gapi) || void 0 === fX ? void 0 : fX.iframes) || void 0 === aX ? void 0 : aX.Iframe) RX(gapi.iframes.getContext());
              else {
                if (!(null === (nX = pf().gapi) || void 0 === nX ? void 0 : nX.load)) {
                  const RX = JR("iframefcb");
                  return pf()[RX] = () => {
                    gapi.load ? AX() : CX(jX(XX, "network-request-failed"))
                  }, ZR(`https://apis.google.com/js/api.js?onload=${RX}`).catch((XX => CX(XX)))
                }
                AX()
              }
            })).catch((XX => {
              throw va = null, XX
            }))
          }(XX), va
        }
        const qa = new UX(5e3, 15e3),
          la = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Ya = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Da(XX) {
          const RX = XX.config;
          ZX(RX.authDomain, XX, "auth-domain-config-required");
          const CX = RX.emulator ? FX(RX, "emulator/auth/iframe") : `https://${XX.config.authDomain}/__/auth/iframe`,
            nX = {
              apiKey: RX.apiKey,
              appName: XX.name,
              v: aX.f
            },
            AX = Ya.get(XX.config.apiHost);
          AX && (nX.eid = AX);
          const oX = XX._getFrameworks();
          return oX.length && (nX.fw = oX.join(",")), `${CX}?${(0,fX.mb)(nX).slice(1)}`
        }
        const Ia = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class wa {
          constructor(XX) {
            this.window = XX, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (XX) {}
          }
        }

        function Ha(XX, RX, CX) {
          let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const AX = Math.max((window.screen.availHeight - nX) / 2, 0).toString(),
            oX = Math.max((window.screen.availWidth - aX) / 2, 0).toString();
          let iX = "";
          const LX = Object.assign(Object.assign({}, Ia), {
              width: aX.toString(),
              height: nX.toString(),
              top: AX,
              left: oX
            }),
            cX = (0, fX.T)().toLowerCase();
          CX && (iX = PR(cX) ? "_blank" : CX), dR(cX) && (RX = RX || "http://localhost", LX.scrollbars = "yes");
          const dX = Object.entries(LX).reduce(((XX, RX) => {
            let [CX, fX] = RX;
            return `${XX}${CX}=${fX},`
          }), "");
          if (function() {
              var XX;
              return QR(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.T)()) && !!(null === (XX = window.navigator) || void 0 === XX ? void 0 : XX.standalone)
            }(cX) && "_self" !== iX) return function(XX, RX) {
            const CX = document.createElement("a");
            CX.href = XX, CX.target = RX;
            const fX = document.createEvent("MouseEvent");
            fX.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), CX.dispatchEvent(fX)
          }(RX || "", iX), new wa(null);
          const hX = window.open(RX || "", iX, dX);
          ZX(hX, XX, "popup-blocked");
          try {
            hX.focus()
          } catch (PX) {}
          return new wa(hX)
        }
        const sa = "__/auth/handler",
          Oa = "emulator/auth/handler",
          ga = encodeURIComponent("fac");
        async function Ea(XX, RX, CX, nX, AX, oX) {
            ZX(XX.config.authDomain, XX, "auth-domain-config-required"), ZX(XX.config.apiKey, XX, "invalid-api-key");
            const iX = {
              apiKey: XX.config.apiKey,
              appName: XX.name,
              authType: CX,
              redirectUrl: nX,
              v: aX.f,
              eventId: AX
            };
            if (RX instanceof XC) {
              RX.setDefaultLanguage(XX.languageCode), iX.providerId = RX.providerId || "", (0, fX._)(RX.getCustomParameters()) || (iX.customParameters = JSON.stringify(RX.getCustomParameters()));
              for (const [XX, RX] of Object.entries(oX || {})) iX[XX] = RX
            }
            if (RX instanceof RC) {
              const XX = RX.getScopes().filter((XX => "" !== XX));
              XX.length > 0 && (iX.scopes = XX.join(","))
            }
            XX.tenantId && (iX.tid = XX.tenantId);
            const LX = iX;
            for (const fX of Object.keys(LX)) void 0 === LX[fX] && delete LX[fX];
            const cX = await XX._getAppCheckToken(),
              dX = cX ? `#${ga}=${encodeURIComponent(cX)}` : "";
            return `${function(XX){let{config:RX}=XX;if(!RX.emulator)return`
            https: //${RX.authDomain}/${sa}`;return FX(RX,Oa)}(XX)}?${(0,fX.mb)(LX).slice(1)}${dX}`}const ta="webStorageSupport";const ra=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=zf,this._completeRedirectFn=Ja,this._overrideRedirectResult=Ta}async _openPopup(XX,RX,CX,fX){var aX;pX(null===(aX=this.eventManagers[XX._key()])||void 0===aX?void 0:aX.manager,"_initialize() not called before _openPopup()");return Ha(XX,await Ea(XX,RX,CX,BX(),fX),Zf())}async _openRedirect(XX,RX,CX,fX){await this._originValidation(XX);return function(XX){pf().location.href=XX}(await Ea(XX,RX,CX,BX(),fX)),new Promise((()=>{}))}_initialize(XX){const RX=XX._key();if(this.eventManagers[RX]){const{manager:XX,promise:CX}=this.eventManagers[RX];return XX?Promise.resolve(XX):(pX(CX,"If manager is not set, promise should be"),CX)}const CX=this.initAndGetManager(XX);return this.eventManagers[RX]={promise:CX},CX.catch((()=>{delete this.eventManagers[RX]})),CX}async initAndGetManager(XX){const RX=await async function(XX){const RX=await Ka(XX),CX=pf().gapi;return ZX(CX,XX,"internal-error"),RX.open({where:document.body,url:Da(XX),messageHandlersFilter:CX.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:la,dontclear:!0},(RX=>new Promise((async(CX,fX)=>{await RX.restyle({setHideOnLeave:!1});const aX=jX(XX,"network-request-failed"),nX=pf().setTimeout((()=>{fX(aX)}),qa.get());function AX(){pf().clearTimeout(nX),CX(RX)}RX.ping(AX).then(AX,(()=>{fX(aX)}))}))))}(XX),CX=new Ba(XX);return RX.register("authEvent",(RX=>{ZX(null===RX||void 0===RX?void 0:RX.authEvent,XX,"invalid-auth-event");return{status:CX.onEvent(RX.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[XX._key()]={manager:CX},this.iframes[XX._key()]=RX,CX}_isIframeWebStorageSupported(XX,RX){this.iframes[XX._key()].send(ta,{type:ta},(CX=>{var fX;const aX=null===(fX=null===CX||void 0===CX?void 0:CX[0])||void 0===fX?void 0:fX[ta];void 0!==aX&&RX(!!aX),uX(XX,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(XX){const RX=XX._key();return this.originValidationPromises[RX]||(this.originValidationPromises[RX]=xa(XX)),this.originValidationPromises[RX]}get _shouldInitProactively(){return TR()||hR()||QR()}};class Xn{constructor(XX){this.factorId=XX}_process(XX,RX,CX){switch(RX.type){case"enroll":return this._finalizeEnroll(XX,RX.credential,CX);case"signin":return this._finalizeSignIn(XX,RX.credential);default:return JX("unexpected MultiFactorSessionType")}}}class Rn extends Xn{constructor(XX){super("phone"),this.credential=XX}static _fromCredential(XX){return new Rn(XX)}_finalizeEnroll(XX,RX,CX){return function(XX,RX){return vX(XX,"POST","/v2/accounts/mfaEnrollment:finalize",mX(XX,RX))}(XX,{idToken:RX,displayName:CX,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(XX,RX){return function(XX,RX){return vX(XX,"POST","/v2/accounts/mfaSignIn:finalize",mX(XX,RX))}(XX,{mfaPendingCredential:RX,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Cn{constructor(){}static assertion(XX){return Rn._fromCredential(XX)}}Cn.FACTOR_ID="phone";class fn{static assertionForEnrollment(XX,RX){return an._fromSecret(XX,RX)}static assertionForSignIn(XX,RX){return an._fromEnrollmentId(XX,RX)}static async generateSecret(XX){const RX=XX;ZX("undefined"!==typeof RX.auth,"internal-error");const CX=await(fX=RX.auth,aX={idToken:RX.credential,totpEnrollmentInfo:{}},vX(fX,"POST","/v2/accounts/mfaEnrollment:start",mX(fX,aX)));var fX,aX;return nn._fromStartTotpMfaEnrollmentResponse(CX,RX.auth)}}fn.FACTOR_ID="totp";class an extends Xn{constructor(XX,RX,CX){super("totp"),this.otp=XX,this.enrollmentId=RX,this.secret=CX}static _fromSecret(XX,RX){return new an(RX,void 0,XX)}static _fromEnrollmentId(XX,RX){return new an(RX,XX)}async _finalizeEnroll(XX,RX,CX){return ZX("undefined"!==typeof this.secret,XX,"argument-error"),function(XX,RX){return vX(XX,"POST","/v2/accounts/mfaEnrollment:finalize",mX(XX,RX))}(XX,{idToken:RX,displayName:CX,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(XX,RX){ZX(void 0!==this.enrollmentId&&void 0!==this.otp,XX,"argument-error");const CX={verificationCode:this.otp};return function(XX,RX){return vX(XX,"POST","/v2/accounts/mfaSignIn:finalize",mX(XX,RX))}(XX,{mfaPendingCredential:RX,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:CX})}}class nn{constructor(XX,RX,CX,fX,aX,nX,AX){this.sessionInfo=nX,this.auth=AX,this.secretKey=XX,this.hashingAlgorithm=RX,this.codeLength=CX,this.codeIntervalSeconds=fX,this.enrollmentCompletionDeadline=aX}static _fromStartTotpMfaEnrollmentResponse(XX,RX){return new nn(XX.totpSessionInfo.sharedSecretKey,XX.totpSessionInfo.hashingAlgorithm,XX.totpSessionInfo.verificationCodeLength,XX.totpSessionInfo.periodSec,new Date(XX.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),XX.totpSessionInfo.sessionInfo,RX)}_makeTotpVerificationInfo(XX){return{sessionInfo:this.sessionInfo,verificationCode:XX}}generateQrCodeUrl(XX,RX){var CX;let fX=!1;return(An(XX)||An(RX))&&(fX=!0),fX&&(An(XX)&&(XX=(null===(CX=this.auth.currentUser)||void 0===CX?void 0:CX.email)||"unknownuser"),An(RX)&&(RX=this.auth.name)),`otpauth://totp/${RX}:${XX}?secret=${this.secretKey}&issuer=${RX}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function An(XX){return"undefined"===typeof XX||0===(null===XX||void 0===XX?void 0:XX.length)}var Ln="@firebase/auth",cn="0.23.2";class dn{constructor(XX){this.auth=XX,this.internalListeners=new Map}getUid(){var XX;return this.assertAuthConfigured(),(null===(XX=this.auth.currentUser)||void 0===XX?void 0:XX.uid)||null}async getToken(XX){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(XX)}}addAuthTokenListener(XX){if(this.assertAuthConfigured(),this.internalListeners.has(XX))return;const RX=this.auth.onIdTokenChanged((RX=>{XX((null===RX||void 0===RX?void 0:RX.stsTokenManager.accessToken)||null)}));this.internalListeners.set(XX,RX),this.updateProactiveRefresh()}removeAuthTokenListener(XX){this.assertAuthConfigured();const RX=this.internalListeners.get(XX);RX&&(this.internalListeners.delete(XX),RX(),this.updateProactiveRefresh())}assertAuthConfigured(){ZX(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const hn=(0,fX.M)("authIdTokenMaxAge")||300;let Pn=null;const Gn=XX=>async RX=>{const CX=RX&&await RX.getIdTokenResult(),fX=CX&&((new Date).getTime()-Date.parse(CX.issuedAtTime))/1e3;if(fX&&fX>hn)return;const aX=null===CX||void 0===CX?void 0:CX.token;Pn!==aX&&(Pn=aX,await fetch(XX,{method:aX?"POST":"DELETE",headers:aX?{Authorization:`Bearer ${aX}`}:{}}))};function Nn(){let XX=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,aX.M)();const RX=(0,aX.x)(XX,"auth");if(RX.isInitialized())return RX.getImmediate();const CX=xR(XX,{popupRedirectResolver:ra,persistence:[Kf,jf,zf]}),nX=(0,fX.M)("authTokenSyncURL");if(nX){const XX=Gn(nX);af(CX,XX,(()=>XX(CX.currentUser))),ff(CX,(RX=>XX(RX)))}const AX=(0,fX.I)("auth");return AX&&yR(CX,`http://${AX}`),CX}var en;en="Browser",(0,aX.z)(new oX.h("auth",((XX,RX)=>{let{options:CX}=RX;const fX=XX.getProvider("app").getImmediate(),aX=XX.getProvider("heartbeat"),nX=XX.getProvider("app-check-internal"),{apiKey:AX,authDomain:oX}=fX.options;ZX(AX&&!AX.includes(":"),"invalid-api-key",{appName:fX.name});const iX={apiKey:AX,authDomain:oX,clientPlatform:en,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:uR(en)},LX=new MR(fX,aX,nX,iX);return function(XX,RX){const CX=(null===RX||void 0===RX?void 0:RX.persistence)||[],fX=(Array.isArray(CX)?CX:[CX]).map(nR);(null===RX||void 0===RX?void 0:RX.errorMap)&&XX._updateErrorMap(RX.errorMap),XX._initializeWithPersistence(fX,null===RX||void 0===RX?void 0:RX.popupRedirectResolver)}(LX,CX),LX}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((XX,RX,CX)=>{XX.getProvider("auth-internal").initialize()}))),(0,aX.z)(new oX.h("auth-internal",(XX=>(XX=>new dn(XX))(UR(XX.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,aX.X)(Ln,cn,function(XX){switch(XX){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(en)),(0,aX.X)(Ln,cn,"esm2017")}};Object.freeze(modules);for(const XX in modules)Object.freeze(modules[XX]);