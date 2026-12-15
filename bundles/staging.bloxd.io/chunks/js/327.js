/*! For license information please see bgtm8b.327.b82ab902.chunk.js.LICENSE.txt */
export const id = 327;
export const ids = [327];
export const modules = {
    42772: (OO, yO, EO) => {
        EO.r(yO), EO.d(yO, {
          ActionCodeOperation: () => VO,
          ActionCodeURL: () => ey,
          AuthCredential: () => qy,
          AuthErrorCodes: () => DO,
          EmailAuthCredential: () => Cy,
          EmailAuthProvider: () => My,
          FacebookAuthProvider: () => kE,
          FactorId: () => BO,
          GithubAuthProvider: () => zE,
          GoogleAuthProvider: () => LE,
          OAuthCredential: () => ry,
          OAuthProvider: () => EE,
          OperationType: () => hO,
          PhoneAuthCredential: () => Ay,
          PhoneAuthProvider: () => EL,
          PhoneMultiFactorGenerator: () => yz,
          ProviderId: () => HO,
          RecaptchaVerifier: () => Wk,
          SAMLAuthProvider: () => dE,
          SignInMethod: () => QO,
          TotpMultiFactorGenerator: () => Ez,
          TotpSecret: () => Lz,
          TwitterAuthProvider: () => BE,
          applyActionCode: () => sE,
          beforeAuthStateChanged: () => Lk,
          browserLocalPersistence: () => Rk,
          browserPopupRedirectResolver: () => SL,
          browserSessionPersistence: () => ck,
          checkActionCode: () => oE,
          confirmPasswordReset: () => jE,
          connectAuthEmulator: () => ly,
          createUserWithEmailAndPassword: () => lE,
          debugErrorMap: () => gO,
          deleteUser: () => Hk,
          fetchSignInMethodsForEmail: () => NE,
          getAdditionalUserInfo: () => Ok,
          getAuth: () => Vz,
          getIdToken: () => CO,
          getIdTokenResult: () => PO,
          getMultiFactorResolver: () => Vk,
          getRedirectResult: () => GL,
          inMemoryPersistence: () => dy,
          indexedDBLocalPersistence: () => qk,
          initializeAuth: () => iy,
          initializeRecaptchaConfig: () => Ek,
          isSignInWithEmailLink: () => qE,
          linkWithCredential: () => FE,
          linkWithPhoneNumber: () => Sk,
          linkWithPopup: () => VL,
          linkWithRedirect: () => fL,
          multiFactor: () => wk,
          onAuthStateChanged: () => zk,
          onIdTokenChanged: () => kk,
          parseActionCodeURL: () => Sy,
          prodErrorMap: () => wO,
          reauthenticateWithCredential: () => fE,
          reauthenticateWithPhoneNumber: () => Mk,
          reauthenticateWithPopup: () => hL,
          reauthenticateWithRedirect: () => FL,
          reload: () => Oy,
          sendEmailVerification: () => IE,
          sendPasswordResetEmail: () => mE,
          sendSignInLinkToEmail: () => uE,
          setPersistence: () => yk,
          signInAnonymously: () => VE,
          signInWithCredential: () => cE,
          signInWithCustomToken: () => GE,
          signInWithEmailAndPassword: () => TE,
          signInWithEmailLink: () => xE,
          signInWithPhoneNumber: () => ek,
          signInWithPopup: () => QL,
          signInWithRedirect: () => cL,
          signOut: () => Bk,
          unlink: () => bE,
          updateCurrentUser: () => dk,
          updateEmail: () => aE,
          updatePassword: () => CE,
          updatePhoneNumber: () => yL,
          updateProfile: () => XE,
          useDeviceLanguage: () => nk,
          verifyBeforeUpdateEmail: () => YE,
          verifyPasswordResetCode: () => iE
        });
        var kO = EO(42759),
          LO = EO(42746);

        function zO(OO, yO) {
          var EO = {};
          for (var kO in OO) Object.prototype.hasOwnProperty.call(OO, kO) && yO.indexOf(kO) < 0 && (EO[kO] = OO[kO]);
          if (null != OO && "function" === typeof Object.getOwnPropertySymbols) {
            var LO = 0;
            for (kO = Object.getOwnPropertySymbols(OO); LO < kO.length; LO++) yO.indexOf(kO[LO]) < 0 && Object.prototype.propertyIsEnumerable.call(OO, kO[LO]) && (EO[kO[LO]] = OO[kO[LO]])
          }
          return EO
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var nO = EO(42762),
          dO = EO(42750);
        const BO = {
            PHONE: "phone",
            TOTP: "totp"
          },
          HO = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          QO = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          hO = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          VO = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function tO() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const gO = function() {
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
          wO = tO,
          bO = new kO.g("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          DO = {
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
          UO = new nO.e("@firebase/auth");

        function RO(OO) {
          if (UO.logLevel <= nO.c.ERROR) {
            for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
            UO.error(`Auth (${LO.e}): ${OO}`, ...EO)
          }
        }

        function KO(OO) {
          for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
          throw GO(OO, ...EO)
        }

        function cO(OO) {
          for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
          return GO(OO, ...EO)
        }

        function FO(OO, yO, EO) {
          const LO = Object.assign(Object.assign({}, wO()), {
            [yO]: EO
          });
          return new kO.g("auth", "Firebase", LO).create(yO, {
            appName: OO.name
          })
        }

        function fO(OO, yO, EO) {
          if (!(yO instanceof EO)) throw EO.name !== yO.constructor.name && KO(OO, "argument-error"), FO(OO, "argument-error", `Type of ${yO.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function GO(OO) {
          for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
          if ("string" !== typeof OO) {
            const yO = EO[0],
              kO = [...EO.slice(1)];
            return kO[0] && (kO[0].appName = OO.name), OO._errorFactory.create(yO, ...kO)
          }
          return bO.create(OO, ...EO)
        }

        function ZO(OO, yO) {
          if (!OO) {
            for (var EO = arguments.length, kO = new Array(EO > 2 ? EO - 2 : 0), LO = 2; LO < EO; LO++) kO[LO - 2] = arguments[LO];
            throw GO(yO, ...kO)
          }
        }

        function vO(OO) {
          const yO = "INTERNAL ASSERTION FAILED: " + OO;
          throw RO(yO), new Error(yO)
        }

        function JO(OO, yO) {
          OO || vO(yO)
        }

        function pO() {
          var OO;
          return "undefined" !== typeof self && (null === (OO = self.location) || void 0 === OO ? void 0 : OO.href) || ""
        }

        function mO() {
          return "http:" === jO() || "https:" === jO()
        }

        function jO() {
          var OO;
          return "undefined" !== typeof self && (null === (OO = self.location) || void 0 === OO ? void 0 : OO.protocol) || null
        }
        class sO {
          constructor(OO, yO) {
            this.shortDelay = OO, this.longDelay = yO, JO(yO > OO, "Short delay should be less than long delay!"), this.isMobile = (0, kO._)() || (0, kO.ab)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (mO() || (0, kO.Q)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function oO(OO, yO) {
          JO(OO.emulator, "Emulator should always be set here");
          const {
            url: EO
          } = OO.emulator;
          return yO ? `${EO}${yO.startsWith("/")?yO.slice(1):yO}` : EO
        }
        class iO {
          static initialize(OO, yO, EO) {
            this.fetchImpl = OO, yO && (this.headersImpl = yO), EO && (this.responseImpl = EO)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void vO("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void vO("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void vO("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const lO = {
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
          TO = new sO(3e4, 6e4);

        function uO(OO, yO) {
          return OO.tenantId && !yO.tenantId ? Object.assign(Object.assign({}, yO), {
            tenantId: OO.tenantId
          }) : yO
        }
        async function qO(OO, yO, EO, LO) {
          return xO(OO, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let zO = {},
              nO = {};
            LO && ("GET" === yO ? nO = LO : zO = {
              body: JSON.stringify(LO)
            });
            const dO = (0, kO.ib)(Object.assign({
                key: OO.config.apiKey
              }, nO)).slice(1),
              BO = await OO._getAdditionalHeaders();
            return BO["Content-Type"] = "application/json", OO.languageCode && (BO["X-Firebase-Locale"] = OO.languageCode), iO.fetch()(IO(OO, OO.config.apiHost, EO, dO), Object.assign({
              method: yO,
              headers: BO,
              referrerPolicy: "no-referrer"
            }, zO))
          }))
        }
        async function xO(OO, yO, EO) {
          OO._canInitEmulator = !1;
          const LO = Object.assign(Object.assign({}, lO), yO);
          try {
            const yO = new YO(OO),
              kO = await Promise.race([EO(), yO.promise]);
            yO.clearNetworkTimeout();
            const zO = await kO.json();
            if ("needConfirmation" in zO) throw XO(OO, "account-exists-with-different-credential", zO);
            if (kO.ok && !("errorMessage" in zO)) return zO;
            {
              const yO = kO.ok ? zO.errorMessage : zO.error.message,
                [EO, nO] = yO.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === EO) throw XO(OO, "credential-already-in-use", zO);
              if ("EMAIL_EXISTS" === EO) throw XO(OO, "email-already-in-use", zO);
              if ("USER_DISABLED" === EO) throw XO(OO, "user-disabled", zO);
              const dO = LO[EO] || EO.toLowerCase().replace(/[_\s]+/g, "-");
              if (nO) throw FO(OO, dO, nO);
              KO(OO, dO)
            }
          } catch (zO) {
            if (zO instanceof kO.j) throw zO;
            KO(OO, "network-request-failed", {
              message: String(zO)
            })
          }
        }
        async function NO(OO, yO, EO, kO) {
          let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const zO = await qO(OO, yO, EO, kO, LO);
          return "mfaPendingCredential" in zO && KO(OO, "multi-factor-auth-required", {
            _serverResponse: zO
          }), zO
        }

        function IO(OO, yO, EO, kO) {
          const LO = `${yO}${EO}?${kO}`;
          return OO.config.emulator ? oO(OO.config, LO) : `${OO.config.apiScheme}://${LO}`
        }
        class YO {
          constructor(OO) {
            this.auth = OO, this.timer = null, this.promise = new Promise(((OO, yO) => {
              this.timer = setTimeout((() => yO(cO(this.auth, "network-request-failed"))), TO.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function XO(OO, yO, EO) {
          const kO = {
            appName: OO.name
          };
          EO.email && (kO.email = EO.email), EO.phoneNumber && (kO.phoneNumber = EO.phoneNumber);
          const LO = cO(OO, yO, kO);
          return LO.customData._tokenResponse = EO, LO
        }

        function aO(OO) {
          if (OO) try {
            const yO = new Date(Number(OO));
            if (!isNaN(yO.getTime())) return yO.toUTCString()
          } catch (yO) {}
        }

        function CO(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, kO.J)(OO).getIdToken(yO)
        }
        async function PO(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const EO = (0, kO.J)(OO),
            LO = await EO.getIdToken(yO),
            zO = WO(LO);
          ZO(zO && zO.exp && zO.auth_time && zO.iat, EO.auth, "internal-error");
          const nO = "object" === typeof zO.firebase ? zO.firebase : void 0,
            dO = null === nO || void 0 === nO ? void 0 : nO.sign_in_provider;
          return {
            claims: zO,
            token: LO,
            authTime: aO(rO(zO.auth_time)),
            issuedAtTime: aO(rO(zO.iat)),
            expirationTime: aO(rO(zO.exp)),
            signInProvider: dO || null,
            signInSecondFactor: (null === nO || void 0 === nO ? void 0 : nO.sign_in_second_factor) || null
          }
        }

        function rO(OO) {
          return 1e3 * Number(OO)
        }

        function WO(OO) {
          const [yO, EO, LO] = OO.split(".");
          if (void 0 === yO || void 0 === EO || void 0 === LO) return RO("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const OO = (0, kO.q)(EO);
            return OO ? JSON.parse(OO) : (RO("Failed to decode base64 JWT payload"), null)
          } catch (zO) {
            return RO("Caught error parsing JWT payload as JSON", null === zO || void 0 === zO ? void 0 : zO.toString()), null
          }
        }
        async function AO(OO, yO) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return yO;
          try {
            return await yO
          } catch (EO) {
            throw EO instanceof kO.j && function(OO) {
              let {
                code: yO
              } = OO;
              return "auth/user-disabled" === yO || "auth/user-token-expired" === yO
            }(EO) && OO.auth.currentUser === OO && await OO.auth.signOut(), EO
          }
        }
        class eO {
          constructor(OO) {
            this.user = OO, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(OO) {
            var yO;
            if (OO) {
              const OO = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), OO
            } {
              this.errorBackoff = 3e4;
              const OO = (null !== (yO = this.user.stsTokenManager.expirationTime) && void 0 !== yO ? yO : 0) - Date.now() - 3e5;
              return Math.max(0, OO)
            }
          }
          schedule() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const yO = this.getInterval(OO);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), yO)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (OO) {
              return void("auth/network-request-failed" === (null === OO || void 0 === OO ? void 0 : OO.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class SO {
          constructor(OO, yO) {
            this.createdAt = OO, this.lastLoginAt = yO, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = aO(this.lastLoginAt), this.creationTime = aO(this.createdAt)
          }
          _copy(OO) {
            this.createdAt = OO.createdAt, this.lastLoginAt = OO.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function MO(OO) {
          var yO;
          const EO = OO.auth,
            kO = await OO.getIdToken(),
            LO = await AO(OO, async function(OO, yO) {
              return qO(OO, "POST", "/v1/accounts:lookup", yO)
            }(EO, {
              idToken: kO
            }));
          ZO(null === LO || void 0 === LO ? void 0 : LO.users.length, EO, "internal-error");
          const nO = LO.users[0];
          OO._notifyReloadListener(nO);
          const dO = (null === (yO = nO.providerUserInfo) || void 0 === yO ? void 0 : yO.length) ? nO.providerUserInfo.map((OO => {
            var {
              providerId: yO
            } = OO, EO = zO(OO, ["providerId"]);
            return {
              providerId: yO,
              uid: EO.rawId || "",
              displayName: EO.displayName || null,
              email: EO.email || null,
              phoneNumber: EO.phoneNumber || null,
              photoURL: EO.photoUrl || null
            }
          })) : [];
          const BO = (HO = OO.providerData, QO = dO, [...HO.filter((OO => !QO.some((yO => yO.providerId === OO.providerId)))), ...QO]);
          var HO, QO;
          const hO = OO.isAnonymous,
            VO = !(OO.email && nO.passwordHash) && !(null === BO || void 0 === BO ? void 0 : BO.length),
            tO = !!hO && VO,
            gO = {
              uid: nO.localId,
              displayName: nO.displayName || null,
              photoURL: nO.photoUrl || null,
              email: nO.email || null,
              emailVerified: nO.emailVerified || !1,
              phoneNumber: nO.phoneNumber || null,
              tenantId: nO.tenantId || null,
              providerData: BO,
              metadata: new SO(nO.createdAt, nO.lastLoginAt),
              isAnonymous: tO
            };
          Object.assign(OO, gO)
        }
        async function Oy(OO) {
          const yO = (0, kO.J)(OO);
          await MO(yO), await yO.auth._persistUserIfCurrent(yO), yO.auth._notifyListenersIfCurrent(yO)
        }
        class yy {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(OO) {
            ZO(OO.idToken, "internal-error"), ZO("undefined" !== typeof OO.idToken, "internal-error"), ZO("undefined" !== typeof OO.refreshToken, "internal-error");
            const yO = "expiresIn" in OO && "undefined" !== typeof OO.expiresIn ? Number(OO.expiresIn) : function(OO) {
              const yO = WO(OO);
              return ZO(yO, "internal-error"), ZO("undefined" !== typeof yO.exp, "internal-error"), ZO("undefined" !== typeof yO.iat, "internal-error"), Number(yO.exp) - Number(yO.iat)
            }(OO.idToken);
            this.updateTokensAndExpiration(OO.idToken, OO.refreshToken, yO)
          }
          async getToken(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return ZO(!this.accessToken || this.refreshToken, OO, "user-token-expired"), yO || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(OO, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(OO, yO) {
            const {
              accessToken: EO,
              refreshToken: LO,
              expiresIn: zO
            } = await async function(OO, yO) {
              const EO = await xO(OO, {}, (async () => {
                const EO = (0, kO.ib)({
                    grant_type: "refresh_token",
                    refresh_token: yO
                  }).slice(1),
                  {
                    tokenApiHost: LO,
                    apiKey: zO
                  } = OO.config,
                  nO = IO(OO, LO, "/v1/token", `key=${zO}`),
                  dO = await OO._getAdditionalHeaders();
                return dO["Content-Type"] = "application/x-www-form-urlencoded", iO.fetch()(nO, {
                  method: "POST",
                  headers: dO,
                  body: EO
                })
              }));
              return {
                accessToken: EO.access_token,
                expiresIn: EO.expires_in,
                refreshToken: EO.refresh_token
              }
            }(OO, yO);
            this.updateTokensAndExpiration(EO, LO, Number(zO))
          }
          updateTokensAndExpiration(OO, yO, EO) {
            this.refreshToken = yO || null, this.accessToken = OO || null, this.expirationTime = Date.now() + 1e3 * EO
          }
          static fromJSON(OO, yO) {
            const {
              refreshToken: EO,
              accessToken: kO,
              expirationTime: LO
            } = yO, zO = new yy;
            return EO && (ZO("string" === typeof EO, "internal-error", {
              appName: OO
            }), zO.refreshToken = EO), kO && (ZO("string" === typeof kO, "internal-error", {
              appName: OO
            }), zO.accessToken = kO), LO && (ZO("number" === typeof LO, "internal-error", {
              appName: OO
            }), zO.expirationTime = LO), zO
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(OO) {
            this.accessToken = OO.accessToken, this.refreshToken = OO.refreshToken, this.expirationTime = OO.expirationTime
          }
          _clone() {
            return Object.assign(new yy, this.toJSON())
          }
          _performRefresh() {
            return vO("not implemented")
          }
        }

        function Ey(OO, yO) {
          ZO("string" === typeof OO || "undefined" === typeof OO, "internal-error", {
            appName: yO
          })
        }
        class ky {
          constructor(OO) {
            var {
              uid: yO,
              auth: EO,
              stsTokenManager: kO
            } = OO, LO = zO(OO, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new eO(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = yO, this.auth = EO, this.stsTokenManager = kO, this.accessToken = kO.accessToken, this.displayName = LO.displayName || null, this.email = LO.email || null, this.emailVerified = LO.emailVerified || !1, this.phoneNumber = LO.phoneNumber || null, this.photoURL = LO.photoURL || null, this.isAnonymous = LO.isAnonymous || !1, this.tenantId = LO.tenantId || null, this.providerData = LO.providerData ? [...LO.providerData] : [], this.metadata = new SO(LO.createdAt || void 0, LO.lastLoginAt || void 0)
          }
          async getIdToken(OO) {
            const yO = await AO(this, this.stsTokenManager.getToken(this.auth, OO));
            return ZO(yO, this.auth, "internal-error"), this.accessToken !== yO && (this.accessToken = yO, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), yO
          }
          getIdTokenResult(OO) {
            return PO(this, OO)
          }
          reload() {
            return Oy(this)
          }
          _assign(OO) {
            this !== OO && (ZO(this.uid === OO.uid, this.auth, "internal-error"), this.displayName = OO.displayName, this.photoURL = OO.photoURL, this.email = OO.email, this.emailVerified = OO.emailVerified, this.phoneNumber = OO.phoneNumber, this.isAnonymous = OO.isAnonymous, this.tenantId = OO.tenantId, this.providerData = OO.providerData.map((OO => Object.assign({}, OO))), this.metadata._copy(OO.metadata), this.stsTokenManager._assign(OO.stsTokenManager))
          }
          _clone(OO) {
            const yO = new ky(Object.assign(Object.assign({}, this), {
              auth: OO,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return yO.metadata._copy(this.metadata), yO
          }
          _onReload(OO) {
            ZO(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = OO, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(OO) {
            this.reloadListener ? this.reloadListener(OO) : this.reloadUserInfo = OO
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              EO = !1;
            OO.idToken && OO.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(OO), EO = !0), yO && await MO(this), await this.auth._persistUserIfCurrent(this), EO && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const OO = await this.getIdToken();
            return await AO(this, async function(OO, yO) {
              return qO(OO, "POST", "/v1/accounts:delete", yO)
            }(this.auth, {
              idToken: OO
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
              providerData: this.providerData.map((OO => Object.assign({}, OO))),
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
          static _fromJSON(OO, yO) {
            var EO, kO, LO, zO, nO, dO, BO, HO;
            const QO = null !== (EO = yO.displayName) && void 0 !== EO ? EO : void 0,
              hO = null !== (kO = yO.email) && void 0 !== kO ? kO : void 0,
              VO = null !== (LO = yO.phoneNumber) && void 0 !== LO ? LO : void 0,
              tO = null !== (zO = yO.photoURL) && void 0 !== zO ? zO : void 0,
              gO = null !== (nO = yO.tenantId) && void 0 !== nO ? nO : void 0,
              wO = null !== (dO = yO._redirectEventId) && void 0 !== dO ? dO : void 0,
              bO = null !== (BO = yO.createdAt) && void 0 !== BO ? BO : void 0,
              DO = null !== (HO = yO.lastLoginAt) && void 0 !== HO ? HO : void 0,
              {
                uid: UO,
                emailVerified: RO,
                isAnonymous: KO,
                providerData: cO,
                stsTokenManager: FO
              } = yO;
            ZO(UO && FO, OO, "internal-error");
            const fO = yy.fromJSON(this.name, FO);
            ZO("string" === typeof UO, OO, "internal-error"), Ey(QO, OO.name), Ey(hO, OO.name), ZO("boolean" === typeof RO, OO, "internal-error"), ZO("boolean" === typeof KO, OO, "internal-error"), Ey(VO, OO.name), Ey(tO, OO.name), Ey(gO, OO.name), Ey(wO, OO.name), Ey(bO, OO.name), Ey(DO, OO.name);
            const GO = new ky({
              uid: UO,
              auth: OO,
              email: hO,
              emailVerified: RO,
              displayName: QO,
              isAnonymous: KO,
              photoURL: tO,
              phoneNumber: VO,
              tenantId: gO,
              stsTokenManager: fO,
              createdAt: bO,
              lastLoginAt: DO
            });
            return cO && Array.isArray(cO) && (GO.providerData = cO.map((OO => Object.assign({}, OO)))), wO && (GO._redirectEventId = wO), GO
          }
          static async _fromIdTokenResponse(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const kO = new yy;
            kO.updateFromServerResponse(yO);
            const LO = new ky({
              uid: yO.localId,
              auth: OO,
              stsTokenManager: kO,
              isAnonymous: EO
            });
            return await MO(LO), LO
          }
        }
        const Ly = new Map;

        function zy(OO) {
          JO(OO instanceof Function, "Expected a class definition");
          let yO = Ly.get(OO);
          return yO ? (JO(yO instanceof OO, "Instance stored in cache mismatched with class"), yO) : (yO = new OO, Ly.set(OO, yO), yO)
        }
        class ny {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(OO, yO) {
            this.storage[OO] = yO
          }
          async _get(OO) {
            const yO = this.storage[OO];
            return void 0 === yO ? null : yO
          }
          async _remove(OO) {
            delete this.storage[OO]
          }
          _addListener(OO, yO) {}
          _removeListener(OO, yO) {}
        }
        ny.type = "NONE";
        const dy = ny;

        function By(OO, yO, EO) {
          return `firebase:${OO}:${yO}:${EO}`
        }
        class Hy {
          constructor(OO, yO, EO) {
            this.persistence = OO, this.auth = yO, this.userKey = EO;
            const {
              config: kO,
              name: LO
            } = this.auth;
            this.fullUserKey = By(this.userKey, kO.apiKey, LO), this.fullPersistenceKey = By("persistence", kO.apiKey, LO), this.boundEventHandler = yO._onStorageEvent.bind(yO), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(OO) {
            return this.persistence._set(this.fullUserKey, OO.toJSON())
          }
          async getCurrentUser() {
            const OO = await this.persistence._get(this.fullUserKey);
            return OO ? ky._fromJSON(this.auth, OO) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(OO) {
            if (this.persistence === OO) return;
            const yO = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = OO, yO ? this.setCurrentUser(yO) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!yO.length) return new Hy(zy(dy), OO, EO);
            const kO = (await Promise.all(yO.map((async OO => {
              if (await OO._isAvailable()) return OO
            })))).filter((OO => OO));
            let LO = kO[0] || zy(dy);
            const zO = By(EO, OO.config.apiKey, OO.name);
            let nO = null;
            for (const HO of yO) try {
              const yO = await HO._get(zO);
              if (yO) {
                const EO = ky._fromJSON(OO, yO);
                HO !== LO && (nO = EO), LO = HO;
                break
              }
            } catch (BO) {}
            const dO = kO.filter((OO => OO._shouldAllowMigration));
            return LO._shouldAllowMigration && dO.length ? (LO = dO[0], nO && await LO._set(zO, nO.toJSON()), await Promise.all(yO.map((async OO => {
              if (OO !== LO) try {
                await OO._remove(zO)
              } catch (BO) {}
            }))), new Hy(LO, OO, EO)) : new Hy(LO, OO, EO)
          }
        }

        function Qy(OO) {
          const yO = OO.toLowerCase();
          if (yO.includes("opera/") || yO.includes("opr/") || yO.includes("opios/")) return "Opera";
          if (gy(yO)) return "IEMobile";
          if (yO.includes("msie") || yO.includes("trident/")) return "IE";
          if (yO.includes("edge/")) return "Edge";
          if (hy(yO)) return "Firefox";
          if (yO.includes("silk/")) return "Silk";
          if (by(yO)) return "Blackberry";
          if (Dy(yO)) return "Webos";
          if (Vy(yO)) return "Safari";
          if ((yO.includes("chrome/") || ty(yO)) && !yO.includes("edge/")) return "Chrome";
          if (wy(yO)) return "Android";
          {
            const yO = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              EO = OO.match(yO);
            if (2 === (null === EO || void 0 === EO ? void 0 : EO.length)) return EO[1]
          }
          return "Other"
        }

        function hy() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.M)();
          return /firefox\//i.test(OO)
        }

        function Vy() {
          const OO = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.M)()).toLowerCase();
          return OO.includes("safari/") && !OO.includes("chrome/") && !OO.includes("crios/") && !OO.includes("android")
        }

        function ty() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.M)();
          return /crios\//i.test(OO)
        }

        function gy() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.M)();
          return /iemobile/i.test(OO)
        }

        function wy() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.M)();
          return /android/i.test(OO)
        }

        function by() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.M)();
          return /blackberry/i.test(OO)
        }

        function Dy() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.M)();
          return /webos/i.test(OO)
        }

        function Uy() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.M)();
          return /iphone|ipad|ipod/i.test(OO) || /macintosh/i.test(OO) && /mobile/i.test(OO)
        }

        function Ry() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.M)();
          return Uy(OO) || wy(OO) || Dy(OO) || by(OO) || /windows phone/i.test(OO) || gy(OO)
        }

        function Ky(OO) {
          let yO, EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (OO) {
            case "Browser":
              yO = Qy((0, kO.M)());
              break;
            case "Worker":
              yO = `${Qy((0,kO.M)())}-${OO}`;
              break;
            default:
              yO = OO
          }
          const zO = EO.length ? EO.join(",") : "FirebaseCore-web";
          return `${yO}/JsCore/${LO.e}/${zO}`
        }
        async function cy(OO, yO) {
          return qO(OO, "GET", "/v2/recaptchaConfig", uO(OO, yO))
        }

        function Fy(OO) {
          return void 0 !== OO && void 0 !== OO.getResponse
        }

        function fy(OO) {
          return void 0 !== OO && void 0 !== OO.enterprise
        }
        class Gy {
          constructor(OO) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === OO.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = OO.recaptchaKey.split("/")[3], this.emailPasswordEnabled = OO.recaptchaEnforcementState.some((OO => "EMAIL_PASSWORD_PROVIDER" === OO.provider && "OFF" !== OO.enforcementState))
          }
        }

        function Zy(OO) {
          return new Promise(((yO, EO) => {
            const kO = document.createElement("script");
            kO.setAttribute("src", OO), kO.onload = yO, kO.onerror = OO => {
                const yO = cO("internal-error");
                yO.customData = OO, EO(yO)
              }, kO.type = "text/javascript", kO.charset = "UTF-8",
              function() {
                var OO, yO;
                return null !== (yO = null === (OO = document.getElementsByTagName("head")) || void 0 === OO ? void 0 : OO[0]) && void 0 !== yO ? yO : document
              }().appendChild(kO)
          }))
        }

        function vy(OO) {
          return `__${OO}${Math.floor(1e6*Math.random())}`
        }
        class Jy {
          constructor(OO) {
            this.type = "recaptcha-enterprise", this.auth = sy(OO)
          }
          async verify() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function EO(yO, EO, kO) {
              const LO = window.grecaptcha;
              fy(LO) ? LO.enterprise.ready((() => {
                LO.enterprise.execute(yO, {
                  action: OO
                }).then((OO => {
                  EO(OO)
                })).catch((() => {
                  EO("NO_RECAPTCHA")
                }))
              })) : kO(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((OO, kO) => {
              (async function(OO) {
                if (!yO) {
                  if (null == OO.tenantId && null != OO._agentRecaptchaConfig) return OO._agentRecaptchaConfig.siteKey;
                  if (null != OO.tenantId && void 0 !== OO._tenantRecaptchaConfigs[OO.tenantId]) return OO._tenantRecaptchaConfigs[OO.tenantId].siteKey
                }
                return new Promise((async (yO, EO) => {
                  cy(OO, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((kO => {
                    if (void 0 !== kO.recaptchaKey) {
                      const EO = new Gy(kO);
                      return null == OO.tenantId ? OO._agentRecaptchaConfig = EO : OO._tenantRecaptchaConfigs[OO.tenantId] = EO, yO(EO.siteKey)
                    }
                    EO(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((OO => {
                    EO(OO)
                  }))
                }))
              })(this.auth).then((LO => {
                if (!yO && fy(window.grecaptcha)) EO(LO, OO, kO);
                else {
                  if ("undefined" === typeof window) return void kO(new Error("RecaptchaVerifier is only supported in browser"));
                  Zy("https://www.google.com/recaptcha/enterprise.js?render=" + LO).then((() => {
                    EO(LO, OO, kO)
                  })).catch((OO => {
                    kO(OO)
                  }))
                }
              })).catch((OO => {
                kO(OO)
              }))
            }))
          }
        }
        async function py(OO, yO, EO) {
          let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const LO = new Jy(OO);
          let zO;
          try {
            zO = await LO.verify(EO)
          } catch (dO) {
            zO = await LO.verify(EO, !0)
          }
          const nO = Object.assign({}, yO);
          return kO ? Object.assign(nO, {
            captchaResp: zO
          }) : Object.assign(nO, {
            captchaResponse: zO
          }), Object.assign(nO, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(nO, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), nO
        }
        class my {
          constructor(OO) {
            this.auth = OO, this.queue = []
          }
          pushCallback(OO, yO) {
            const EO = yO => new Promise(((EO, kO) => {
              try {
                EO(OO(yO))
              } catch (LO) {
                kO(LO)
              }
            }));
            EO.onAbort = yO, this.queue.push(EO);
            const kO = this.queue.length - 1;
            return () => {
              this.queue[kO] = () => Promise.resolve()
            }
          }
          async runMiddleware(OO) {
            if (this.auth.currentUser === OO) return;
            const yO = [];
            try {
              for (const EO of this.queue) await EO(OO), EO.onAbort && yO.push(EO.onAbort)
            } catch (EO) {
              yO.reverse();
              for (const OO of yO) try {
                OO()
              } catch (kO) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === EO || void 0 === EO ? void 0 : EO.message
              })
            }
          }
        }
        class jy {
          constructor(OO, yO, EO, kO) {
            this.app = OO, this.heartbeatServiceProvider = yO, this.appCheckServiceProvider = EO, this.config = kO, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new oy(this), this.idTokenSubscription = new oy(this), this.beforeStateQueue = new my(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = bO, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = OO.name, this.clientVersion = kO.sdkClientVersion
          }
          _initializeWithPersistence(OO, yO) {
            return yO && (this._popupRedirectResolver = zy(yO)), this._initializationPromise = this.queue((async () => {
              var EO, kO;
              if (!this._deleted && (this.persistenceManager = await Hy.create(this, OO), !this._deleted)) {
                if (null === (EO = this._popupRedirectResolver) || void 0 === EO ? void 0 : EO._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (LO) {}
                await this.initializeCurrentUser(yO), this.lastNotifiedUid = (null === (kO = this.currentUser) || void 0 === kO ? void 0 : kO.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const OO = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || OO ? this.currentUser && OO && this.currentUser.uid === OO.uid ? (this._currentUser._assign(OO), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(OO, !0) : void 0
          }
          async initializeCurrentUser(OO) {
            var yO;
            const EO = await this.assertedPersistence.getCurrentUser();
            let kO = EO,
              LO = !1;
            if (OO && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const EO = null === (yO = this.redirectUser) || void 0 === yO ? void 0 : yO._redirectEventId,
                zO = null === kO || void 0 === kO ? void 0 : kO._redirectEventId,
                nO = await this.tryRedirectSignIn(OO);
              EO && EO !== zO || !(null === nO || void 0 === nO ? void 0 : nO.user) || (kO = nO.user, LO = !0)
            }
            if (!kO) return this.directlySetCurrentUser(null);
            if (!kO._redirectEventId) {
              if (LO) try {
                await this.beforeStateQueue.runMiddleware(kO)
              } catch (zO) {
                kO = EO, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(zO)))
              }
              return kO ? this.reloadAndSetCurrentUserOrClear(kO) : this.directlySetCurrentUser(null)
            }
            return ZO(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === kO._redirectEventId ? this.directlySetCurrentUser(kO) : this.reloadAndSetCurrentUserOrClear(kO)
          }
          async tryRedirectSignIn(OO) {
            let yO = null;
            try {
              yO = await this._popupRedirectResolver._completeRedirectFn(this, OO, !0)
            } catch (EO) {
              await this._setRedirectUser(null)
            }
            return yO
          }
          async reloadAndSetCurrentUserOrClear(OO) {
            try {
              await MO(OO)
            } catch (yO) {
              if ("auth/network-request-failed" !== (null === yO || void 0 === yO ? void 0 : yO.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(OO)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const OO = navigator;
              return OO.languages && OO.languages[0] || OO.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(OO) {
            const yO = OO ? (0, kO.J)(OO) : null;
            return yO && ZO(yO.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(yO && yO._clone(this))
          }
          async _updateCurrentUser(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return OO && ZO(this.tenantId === OO.tenantId, this, "tenant-id-mismatch"), yO || await this.beforeStateQueue.runMiddleware(OO), this.queue((async () => {
              await this.directlySetCurrentUser(OO), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(OO) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(zy(OO))
            }))
          }
          async initializeRecaptchaConfig() {
            const OO = await cy(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              yO = new Gy(OO);
            if (null == this.tenantId ? this._agentRecaptchaConfig = yO : this._tenantRecaptchaConfigs[this.tenantId] = yO, yO.emailPasswordEnabled) {
              new Jy(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(OO) {
            this._errorFactory = new kO.g("auth", "Firebase", OO())
          }
          onAuthStateChanged(OO, yO, EO) {
            return this.registerStateListener(this.authStateSubscription, OO, yO, EO)
          }
          beforeAuthStateChanged(OO, yO) {
            return this.beforeStateQueue.pushCallback(OO, yO)
          }
          onIdTokenChanged(OO, yO, EO) {
            return this.registerStateListener(this.idTokenSubscription, OO, yO, EO)
          }
          toJSON() {
            var OO;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (OO = this._currentUser) || void 0 === OO ? void 0 : OO.toJSON()
            }
          }
          async _setRedirectUser(OO, yO) {
            const EO = await this.getOrInitRedirectPersistenceManager(yO);
            return null === OO ? EO.removeCurrentUser() : EO.setCurrentUser(OO)
          }
          async getOrInitRedirectPersistenceManager(OO) {
            if (!this.redirectPersistenceManager) {
              const yO = OO && zy(OO) || this._popupRedirectResolver;
              ZO(yO, this, "argument-error"), this.redirectPersistenceManager = await Hy.create(this, [zy(yO._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(OO) {
            var yO, EO;
            return this._isInitialized && await this.queue((async () => {})), (null === (yO = this._currentUser) || void 0 === yO ? void 0 : yO._redirectEventId) === OO ? this._currentUser : (null === (EO = this.redirectUser) || void 0 === EO ? void 0 : EO._redirectEventId) === OO ? this.redirectUser : null
          }
          async _persistUserIfCurrent(OO) {
            if (OO === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(OO)))
          }
          _notifyListenersIfCurrent(OO) {
            OO === this.currentUser && this.notifyAuthListeners()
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
            var OO, yO;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const EO = null !== (yO = null === (OO = this.currentUser) || void 0 === OO ? void 0 : OO.uid) && void 0 !== yO ? yO : null;
            this.lastNotifiedUid !== EO && (this.lastNotifiedUid = EO, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(OO, yO, EO, kO) {
            if (this._deleted) return () => {};
            const LO = "function" === typeof yO ? yO : yO.next.bind(yO),
              zO = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return ZO(zO, this, "internal-error"), zO.then((() => LO(this.currentUser))), "function" === typeof yO ? OO.addObserver(yO, EO, kO) : OO.addObserver(yO)
          }
          async directlySetCurrentUser(OO) {
            this.currentUser && this.currentUser !== OO && this._currentUser._stopProactiveRefresh(), OO && this.isProactiveRefreshEnabled && OO._startProactiveRefresh(), this.currentUser = OO, OO ? await this.assertedPersistence.setCurrentUser(OO) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(OO) {
            return this.operations = this.operations.then(OO, OO), this.operations
          }
          get assertedPersistence() {
            return ZO(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(OO) {
            OO && !this.frameworks.includes(OO) && (this.frameworks.push(OO), this.frameworks.sort(), this.clientVersion = Ky(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var OO;
            const yO = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (yO["X-Firebase-gmpid"] = this.app.options.appId);
            const EO = await (null === (OO = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === OO ? void 0 : OO.getHeartbeatsHeader());
            EO && (yO["X-Firebase-Client"] = EO);
            const kO = await this._getAppCheckToken();
            return kO && (yO["X-Firebase-AppCheck"] = kO), yO
          }
          async _getAppCheckToken() {
            var OO;
            const yO = await (null === (OO = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === OO ? void 0 : OO.getToken());
            return (null === yO || void 0 === yO ? void 0 : yO.error) && function(OO) {
              if (UO.logLevel <= nO.c.WARN) {
                for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
                UO.warn(`Auth (${LO.e}): ${OO}`, ...EO)
              }
            }(`Error while retrieving App Check token: ${yO.error}`), null === yO || void 0 === yO ? void 0 : yO.token
          }
        }

        function sy(OO) {
          return (0, kO.J)(OO)
        }
        class oy {
          constructor(OO) {
            this.auth = OO, this.observer = null, this.addObserver = (0, kO.y)((OO => this.observer = OO))
          }
          get next() {
            return ZO(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function iy(OO, yO) {
          const EO = (0, LO.x)(OO, "auth");
          if (EO.isInitialized()) {
            const OO = EO.getImmediate(),
              LO = EO.getOptions();
            if ((0, kO.A)(LO, null !== yO && void 0 !== yO ? yO : {})) return OO;
            KO(OO, "already-initialized")
          }
          return EO.initialize({
            options: yO
          })
        }

        function ly(OO, yO, EO) {
          const kO = sy(OO);
          ZO(kO._canInitEmulator, kO, "emulator-config-failed"), ZO(/^https?:\/\//.test(yO), kO, "invalid-emulator-scheme");
          const LO = !!(null === EO || void 0 === EO ? void 0 : EO.disableWarnings),
            zO = Ty(yO),
            {
              host: nO,
              port: dO
            } = function(OO) {
              const yO = Ty(OO),
                EO = /(\/\/)?([^?#/]+)/.exec(OO.substr(yO.length));
              if (!EO) return {
                host: "",
                port: null
              };
              const kO = EO[2].split("@").pop() || "",
                LO = /^(\[[^\]]+\])(:|$)/.exec(kO);
              if (LO) {
                const OO = LO[1];
                return {
                  host: OO,
                  port: uy(kO.substr(OO.length + 1))
                }
              } {
                const [OO, yO] = kO.split(":");
                return {
                  host: OO,
                  port: uy(yO)
                }
              }
            }(yO),
            BO = null === dO ? "" : `:${dO}`;
          kO.config.emulator = {
            url: `${zO}//${nO}${BO}/`
          }, kO.settings.appVerificationDisabledForTesting = !0, kO.emulatorConfig = Object.freeze({
            host: nO,
            port: dO,
            protocol: zO.replace(":", ""),
            options: Object.freeze({
              disableWarnings: LO
            })
          }), LO || function() {
            function OO() {
              const OO = document.createElement("p"),
                yO = OO.style;
              OO.innerText = "Running in emulator mode. Do not use with production credentials.", yO.position = "fixed", yO.width = "100%", yO.backgroundColor = "#ffffff", yO.border = ".1em solid #000000", yO.color = "#b50000", yO.bottom = "0px", yO.left = "0px", yO.margin = "0px", yO.zIndex = "10000", yO.textAlign = "center", OO.classList.add("firebase-emulator-warning"), document.body.appendChild(OO)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", OO) : OO())
          }()
        }

        function Ty(OO) {
          const yO = OO.indexOf(":");
          return yO < 0 ? "" : OO.substr(0, yO + 1)
        }

        function uy(OO) {
          if (!OO) return null;
          const yO = Number(OO);
          return isNaN(yO) ? null : yO
        }
        class qy {
          constructor(OO, yO) {
            this.providerId = OO, this.signInMethod = yO
          }
          toJSON() {
            return vO("not implemented")
          }
          _getIdTokenResponse(OO) {
            return vO("not implemented")
          }
          _linkToIdToken(OO, yO) {
            return vO("not implemented")
          }
          _getReauthenticationResolver(OO) {
            return vO("not implemented")
          }
        }
        async function xy(OO, yO) {
          return qO(OO, "POST", "/v1/accounts:resetPassword", uO(OO, yO))
        }
        async function Ny(OO, yO) {
          return qO(OO, "POST", "/v1/accounts:update", yO)
        }
        async function Iy(OO, yO) {
          return NO(OO, "POST", "/v1/accounts:signInWithPassword", uO(OO, yO))
        }
        async function Yy(OO, yO) {
          return qO(OO, "POST", "/v1/accounts:sendOobCode", uO(OO, yO))
        }
        async function Xy(OO, yO) {
          return Yy(OO, yO)
        }
        async function ay(OO, yO) {
          return Yy(OO, yO)
        }
        class Cy extends qy {
          constructor(OO, yO, EO) {
            let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", EO), this._email = OO, this._password = yO, this._tenantId = kO
          }
          static _fromEmailAndPassword(OO, yO) {
            return new Cy(OO, yO, "password")
          }
          static _fromEmailAndCode(OO, yO) {
            return new Cy(OO, yO, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(OO) {
            const yO = "string" === typeof OO ? JSON.parse(OO) : OO;
            if ((null === yO || void 0 === yO ? void 0 : yO.email) && (null === yO || void 0 === yO ? void 0 : yO.password)) {
              if ("password" === yO.signInMethod) return this._fromEmailAndPassword(yO.email, yO.password);
              if ("emailLink" === yO.signInMethod) return this._fromEmailAndCode(yO.email, yO.password, yO.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(OO) {
            var yO;
            switch (this.signInMethod) {
              case "password":
                const EO = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (yO = OO._getRecaptchaConfig()) || void 0 === yO ? void 0 : yO.emailPasswordEnabled) {
                  const yO = await py(OO, EO, "signInWithPassword");
                  return Iy(OO, yO)
                }
                return Iy(OO, EO).catch((async yO => {
                  if ("auth/missing-recaptcha-token" === yO.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const yO = await py(OO, EO, "signInWithPassword");
                    return Iy(OO, yO)
                  }
                  return Promise.reject(yO)
                }));
              case "emailLink":
                return async function(OO, yO) {
                  return NO(OO, "POST", "/v1/accounts:signInWithEmailLink", uO(OO, yO))
                }(OO, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                KO(OO, "internal-error")
            }
          }
          async _linkToIdToken(OO, yO) {
            switch (this.signInMethod) {
              case "password":
                return Ny(OO, {
                  idToken: yO,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(OO, yO) {
                  return NO(OO, "POST", "/v1/accounts:signInWithEmailLink", uO(OO, yO))
                }(OO, {
                  idToken: yO,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                KO(OO, "internal-error")
            }
          }
          _getReauthenticationResolver(OO) {
            return this._getIdTokenResponse(OO)
          }
        }
        async function Py(OO, yO) {
          return NO(OO, "POST", "/v1/accounts:signInWithIdp", uO(OO, yO))
        }
        class ry extends qy {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(OO) {
            const yO = new ry(OO.providerId, OO.signInMethod);
            return OO.idToken || OO.accessToken ? (OO.idToken && (yO.idToken = OO.idToken), OO.accessToken && (yO.accessToken = OO.accessToken), OO.nonce && !OO.pendingToken && (yO.nonce = OO.nonce), OO.pendingToken && (yO.pendingToken = OO.pendingToken)) : OO.oauthToken && OO.oauthTokenSecret ? (yO.accessToken = OO.oauthToken, yO.secret = OO.oauthTokenSecret) : KO("argument-error"), yO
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
          static fromJSON(OO) {
            const yO = "string" === typeof OO ? JSON.parse(OO) : OO,
              {
                providerId: EO,
                signInMethod: kO
              } = yO,
              LO = zO(yO, ["providerId", "signInMethod"]);
            if (!EO || !kO) return null;
            const nO = new ry(EO, kO);
            return nO.idToken = LO.idToken || void 0, nO.accessToken = LO.accessToken || void 0, nO.secret = LO.secret, nO.nonce = LO.nonce, nO.pendingToken = LO.pendingToken || null, nO
          }
          _getIdTokenResponse(OO) {
            return Py(OO, this.buildRequest())
          }
          _linkToIdToken(OO, yO) {
            const EO = this.buildRequest();
            return EO.idToken = yO, Py(OO, EO)
          }
          _getReauthenticationResolver(OO) {
            const yO = this.buildRequest();
            return yO.autoCreate = !1, Py(OO, yO)
          }
          buildRequest() {
            const OO = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) OO.pendingToken = this.pendingToken;
            else {
              const yO = {};
              this.idToken && (yO.id_token = this.idToken), this.accessToken && (yO.access_token = this.accessToken), this.secret && (yO.oauth_token_secret = this.secret), yO.providerId = this.providerId, this.nonce && !this.pendingToken && (yO.nonce = this.nonce), OO.postBody = (0, kO.ib)(yO)
            }
            return OO
          }
        }
        const Wy = {
          USER_NOT_FOUND: "user-not-found"
        };
        class Ay extends qy {
          constructor(OO) {
            super("phone", "phone"), this.params = OO
          }
          static _fromVerification(OO, yO) {
            return new Ay({
              verificationId: OO,
              verificationCode: yO
            })
          }
          static _fromTokenResponse(OO, yO) {
            return new Ay({
              phoneNumber: OO,
              temporaryProof: yO
            })
          }
          _getIdTokenResponse(OO) {
            return async function(OO, yO) {
              return NO(OO, "POST", "/v1/accounts:signInWithPhoneNumber", uO(OO, yO))
            }(OO, this._makeVerificationRequest())
          }
          _linkToIdToken(OO, yO) {
            return async function(OO, yO) {
              const EO = await NO(OO, "POST", "/v1/accounts:signInWithPhoneNumber", uO(OO, yO));
              if (EO.temporaryProof) throw XO(OO, "account-exists-with-different-credential", EO);
              return EO
            }(OO, Object.assign({
              idToken: yO
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(OO) {
            return async function(OO, yO) {
              return NO(OO, "POST", "/v1/accounts:signInWithPhoneNumber", uO(OO, Object.assign(Object.assign({}, yO), {
                operation: "REAUTH"
              })), Wy)
            }(OO, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: OO,
              phoneNumber: yO,
              verificationId: EO,
              verificationCode: kO
            } = this.params;
            return OO && yO ? {
              temporaryProof: OO,
              phoneNumber: yO
            } : {
              sessionInfo: EO,
              code: kO
            }
          }
          toJSON() {
            const OO = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (OO.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (OO.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (OO.verificationCode = this.params.verificationCode), this.params.verificationId && (OO.verificationId = this.params.verificationId), OO
          }
          static fromJSON(OO) {
            "string" === typeof OO && (OO = JSON.parse(OO));
            const {
              verificationId: yO,
              verificationCode: EO,
              phoneNumber: kO,
              temporaryProof: LO
            } = OO;
            return EO || yO || kO || LO ? new Ay({
              verificationId: yO,
              verificationCode: EO,
              phoneNumber: kO,
              temporaryProof: LO
            }) : null
          }
        }
        class ey {
          constructor(OO) {
            var yO, EO, LO, zO, nO, dO;
            const BO = (0, kO.eb)((0, kO.D)(OO)),
              HO = null !== (yO = BO.apiKey) && void 0 !== yO ? yO : null,
              QO = null !== (EO = BO.oobCode) && void 0 !== EO ? EO : null,
              hO = function(OO) {
                switch (OO) {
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
              }(null !== (LO = BO.mode) && void 0 !== LO ? LO : null);
            ZO(HO && QO && hO, "argument-error"), this.apiKey = HO, this.operation = hO, this.code = QO, this.continueUrl = null !== (zO = BO.continueUrl) && void 0 !== zO ? zO : null, this.languageCode = null !== (nO = BO.languageCode) && void 0 !== nO ? nO : null, this.tenantId = null !== (dO = BO.tenantId) && void 0 !== dO ? dO : null
          }
          static parseLink(OO) {
            const yO = function(OO) {
              const yO = (0, kO.eb)((0, kO.D)(OO)).link,
                EO = yO ? (0, kO.eb)((0, kO.D)(yO)).deep_link_id : null,
                LO = (0, kO.eb)((0, kO.D)(OO)).deep_link_id;
              return (LO ? (0, kO.eb)((0, kO.D)(LO)).link : null) || LO || EO || yO || OO
            }(OO);
            try {
              return new ey(yO)
            } catch (EO) {
              return null
            }
          }
        }

        function Sy(OO) {
          return ey.parseLink(OO)
        }
        class My {
          constructor() {
            this.providerId = My.PROVIDER_ID
          }
          static credential(OO, yO) {
            return Cy._fromEmailAndPassword(OO, yO)
          }
          static credentialWithLink(OO, yO) {
            const EO = ey.parseLink(yO);
            return ZO(EO, "argument-error"), Cy._fromEmailAndCode(OO, EO.code, EO.tenantId)
          }
        }
        My.PROVIDER_ID = "password", My.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", My.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class OE {
          constructor(OO) {
            this.providerId = OO, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(OO) {
            this.defaultLanguageCode = OO
          }
          setCustomParameters(OO) {
            return this.customParameters = OO, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class yE extends OE {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(OO) {
            return this.scopes.includes(OO) || this.scopes.push(OO), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class EE extends yE {
          static credentialFromJSON(OO) {
            const yO = "string" === typeof OO ? JSON.parse(OO) : OO;
            return ZO("providerId" in yO && "signInMethod" in yO, "argument-error"), ry._fromParams(yO)
          }
          credential(OO) {
            return this._credential(Object.assign(Object.assign({}, OO), {
              nonce: OO.rawNonce
            }))
          }
          _credential(OO) {
            return ZO(OO.idToken || OO.accessToken, "argument-error"), ry._fromParams(Object.assign(Object.assign({}, OO), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(OO) {
            return EE.oauthCredentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return EE.oauthCredentialFromTaggedObject(OO.customData || {})
          }
          static oauthCredentialFromTaggedObject(OO) {
            let {
              _tokenResponse: yO
            } = OO;
            if (!yO) return null;
            const {
              oauthIdToken: EO,
              oauthAccessToken: kO,
              oauthTokenSecret: LO,
              pendingToken: zO,
              nonce: nO,
              providerId: dO
            } = yO;
            if (!kO && !LO && !EO && !zO) return null;
            if (!dO) return null;
            try {
              return new EE(dO)._credential({
                idToken: EO,
                accessToken: kO,
                nonce: nO,
                pendingToken: zO
              })
            } catch (BO) {
              return null
            }
          }
        }
        class kE extends yE {
          constructor() {
            super("facebook.com")
          }
          static credential(OO) {
            return ry._fromParams({
              providerId: kE.PROVIDER_ID,
              signInMethod: kE.FACEBOOK_SIGN_IN_METHOD,
              accessToken: OO
            })
          }
          static credentialFromResult(OO) {
            return kE.credentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return kE.credentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromTaggedObject(OO) {
            let {
              _tokenResponse: yO
            } = OO;
            if (!yO || !("oauthAccessToken" in yO)) return null;
            if (!yO.oauthAccessToken) return null;
            try {
              return kE.credential(yO.oauthAccessToken)
            } catch (EO) {
              return null
            }
          }
        }
        kE.FACEBOOK_SIGN_IN_METHOD = "facebook.com", kE.PROVIDER_ID = "facebook.com";
        class LE extends yE {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(OO, yO) {
            return ry._fromParams({
              providerId: LE.PROVIDER_ID,
              signInMethod: LE.GOOGLE_SIGN_IN_METHOD,
              idToken: OO,
              accessToken: yO
            })
          }
          static credentialFromResult(OO) {
            return LE.credentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return LE.credentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromTaggedObject(OO) {
            let {
              _tokenResponse: yO
            } = OO;
            if (!yO) return null;
            const {
              oauthIdToken: EO,
              oauthAccessToken: kO
            } = yO;
            if (!EO && !kO) return null;
            try {
              return LE.credential(EO, kO)
            } catch (LO) {
              return null
            }
          }
        }
        LE.GOOGLE_SIGN_IN_METHOD = "google.com", LE.PROVIDER_ID = "google.com";
        class zE extends yE {
          constructor() {
            super("github.com")
          }
          static credential(OO) {
            return ry._fromParams({
              providerId: zE.PROVIDER_ID,
              signInMethod: zE.GITHUB_SIGN_IN_METHOD,
              accessToken: OO
            })
          }
          static credentialFromResult(OO) {
            return zE.credentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return zE.credentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromTaggedObject(OO) {
            let {
              _tokenResponse: yO
            } = OO;
            if (!yO || !("oauthAccessToken" in yO)) return null;
            if (!yO.oauthAccessToken) return null;
            try {
              return zE.credential(yO.oauthAccessToken)
            } catch (EO) {
              return null
            }
          }
        }
        zE.GITHUB_SIGN_IN_METHOD = "github.com", zE.PROVIDER_ID = "github.com";
        class nE extends qy {
          constructor(OO, yO) {
            super(OO, OO), this.pendingToken = yO
          }
          _getIdTokenResponse(OO) {
            return Py(OO, this.buildRequest())
          }
          _linkToIdToken(OO, yO) {
            const EO = this.buildRequest();
            return EO.idToken = yO, Py(OO, EO)
          }
          _getReauthenticationResolver(OO) {
            const yO = this.buildRequest();
            return yO.autoCreate = !1, Py(OO, yO)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(OO) {
            const yO = "string" === typeof OO ? JSON.parse(OO) : OO,
              {
                providerId: EO,
                signInMethod: kO,
                pendingToken: LO
              } = yO;
            return EO && kO && LO && EO === kO ? new nE(EO, LO) : null
          }
          static _create(OO, yO) {
            return new nE(OO, yO)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class dE extends OE {
          constructor(OO) {
            ZO(OO.startsWith("saml."), "argument-error"), super(OO)
          }
          static credentialFromResult(OO) {
            return dE.samlCredentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return dE.samlCredentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromJSON(OO) {
            const yO = nE.fromJSON(OO);
            return ZO(yO, "argument-error"), yO
          }
          static samlCredentialFromTaggedObject(OO) {
            let {
              _tokenResponse: yO
            } = OO;
            if (!yO) return null;
            const {
              pendingToken: EO,
              providerId: kO
            } = yO;
            if (!EO || !kO) return null;
            try {
              return nE._create(kO, EO)
            } catch (LO) {
              return null
            }
          }
        }
        class BE extends yE {
          constructor() {
            super("twitter.com")
          }
          static credential(OO, yO) {
            return ry._fromParams({
              providerId: BE.PROVIDER_ID,
              signInMethod: BE.TWITTER_SIGN_IN_METHOD,
              oauthToken: OO,
              oauthTokenSecret: yO
            })
          }
          static credentialFromResult(OO) {
            return BE.credentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return BE.credentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromTaggedObject(OO) {
            let {
              _tokenResponse: yO
            } = OO;
            if (!yO) return null;
            const {
              oauthAccessToken: EO,
              oauthTokenSecret: kO
            } = yO;
            if (!EO || !kO) return null;
            try {
              return BE.credential(EO, kO)
            } catch (LO) {
              return null
            }
          }
        }
        async function HE(OO, yO) {
          return NO(OO, "POST", "/v1/accounts:signUp", uO(OO, yO))
        }
        BE.TWITTER_SIGN_IN_METHOD = "twitter.com", BE.PROVIDER_ID = "twitter.com";
        class QE {
          constructor(OO) {
            this.user = OO.user, this.providerId = OO.providerId, this._tokenResponse = OO._tokenResponse, this.operationType = OO.operationType
          }
          static async _fromIdTokenResponse(OO, yO, EO) {
            let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const LO = await ky._fromIdTokenResponse(OO, EO, kO),
              zO = hE(EO);
            return new QE({
              user: LO,
              providerId: zO,
              _tokenResponse: EO,
              operationType: yO
            })
          }
          static async _forOperation(OO, yO, EO) {
            await OO._updateTokensIfNecessary(EO, !0);
            const kO = hE(EO);
            return new QE({
              user: OO,
              providerId: kO,
              _tokenResponse: EO,
              operationType: yO
            })
          }
        }

        function hE(OO) {
          return OO.providerId ? OO.providerId : "phoneNumber" in OO ? "phone" : null
        }
        async function VE(OO) {
          var yO;
          const EO = sy(OO);
          if (await EO._initializationPromise, null === (yO = EO.currentUser) || void 0 === yO ? void 0 : yO.isAnonymous) return new QE({
            user: EO.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const kO = await HE(EO, {
              returnSecureToken: !0
            }),
            LO = await QE._fromIdTokenResponse(EO, "signIn", kO, !0);
          return await EO._updateCurrentUser(LO.user), LO
        }
        class tE extends kO.j {
          constructor(OO, yO, EO, kO) {
            var LO;
            super(yO.code, yO.message), this.operationType = EO, this.user = kO, Object.setPrototypeOf(this, tE.prototype), this.customData = {
              appName: OO.name,
              tenantId: null !== (LO = OO.tenantId) && void 0 !== LO ? LO : void 0,
              _serverResponse: yO.customData._serverResponse,
              operationType: EO
            }
          }
          static _fromErrorAndOperation(OO, yO, EO, kO) {
            return new tE(OO, yO, EO, kO)
          }
        }

        function gE(OO, yO, EO, kO) {
          return ("reauthenticate" === yO ? EO._getReauthenticationResolver(OO) : EO._getIdTokenResponse(OO)).catch((EO => {
            if ("auth/multi-factor-auth-required" === EO.code) throw tE._fromErrorAndOperation(OO, EO, yO, kO);
            throw EO
          }))
        }

        function wE(OO) {
          return new Set(OO.map((OO => {
            let {
              providerId: yO
            } = OO;
            return yO
          })).filter((OO => !!OO)))
        }
        async function bE(OO, yO) {
          const EO = (0, kO.J)(OO);
          await UE(!0, EO, yO);
          const {
            providerUserInfo: LO
          } = await async function(OO, yO) {
            return qO(OO, "POST", "/v1/accounts:update", yO)
          }(EO.auth, {
            idToken: await EO.getIdToken(),
            deleteProvider: [yO]
          }), zO = wE(LO || []);
          return EO.providerData = EO.providerData.filter((OO => zO.has(OO.providerId))), zO.has("phone") || (EO.phoneNumber = null), await EO.auth._persistUserIfCurrent(EO), EO
        }
        async function DE(OO, yO) {
          let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kO = await AO(OO, yO._linkToIdToken(OO.auth, await OO.getIdToken()), EO);
          return QE._forOperation(OO, "link", kO)
        }
        async function UE(OO, yO, EO) {
          await MO(yO);
          const kO = !1 === OO ? "provider-already-linked" : "no-such-provider";
          ZO(wE(yO.providerData).has(EO) === OO, yO.auth, kO)
        }
        async function RE(OO, yO) {
          let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: kO
          } = OO, LO = "reauthenticate";
          try {
            const zO = await AO(OO, gE(kO, LO, yO, OO), EO);
            ZO(zO.idToken, kO, "internal-error");
            const nO = WO(zO.idToken);
            ZO(nO, kO, "internal-error");
            const {
              sub: dO
            } = nO;
            return ZO(OO.uid === dO, kO, "user-mismatch"), QE._forOperation(OO, LO, zO)
          } catch (zO) {
            throw "auth/user-not-found" === (null === zO || void 0 === zO ? void 0 : zO.code) && KO(kO, "user-mismatch"), zO
          }
        }
        async function KE(OO, yO) {
          let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kO = "signIn",
            LO = await gE(OO, kO, yO),
            zO = await QE._fromIdTokenResponse(OO, kO, LO);
          return EO || await OO._updateCurrentUser(zO.user), zO
        }
        async function cE(OO, yO) {
          return KE(sy(OO), yO)
        }
        async function FE(OO, yO) {
          const EO = (0, kO.J)(OO);
          return await UE(!1, EO, yO.providerId), DE(EO, yO)
        }
        async function fE(OO, yO) {
          return RE((0, kO.J)(OO), yO)
        }
        async function GE(OO, yO) {
          const EO = sy(OO),
            kO = await async function(OO, yO) {
              return NO(OO, "POST", "/v1/accounts:signInWithCustomToken", uO(OO, yO))
            }(EO, {
              token: yO,
              returnSecureToken: !0
            }), LO = await QE._fromIdTokenResponse(EO, "signIn", kO);
          return await EO._updateCurrentUser(LO.user), LO
        }
        class ZE {
          constructor(OO, yO) {
            this.factorId = OO, this.uid = yO.mfaEnrollmentId, this.enrollmentTime = new Date(yO.enrolledAt).toUTCString(), this.displayName = yO.displayName
          }
          static _fromServerResponse(OO, yO) {
            return "phoneInfo" in yO ? vE._fromServerResponse(OO, yO) : "totpInfo" in yO ? JE._fromServerResponse(OO, yO) : KO(OO, "internal-error")
          }
        }
        class vE extends ZE {
          constructor(OO) {
            super("phone", OO), this.phoneNumber = OO.phoneInfo
          }
          static _fromServerResponse(OO, yO) {
            return new vE(yO)
          }
        }
        class JE extends ZE {
          constructor(OO) {
            super("totp", OO)
          }
          static _fromServerResponse(OO, yO) {
            return new JE(yO)
          }
        }

        function pE(OO, yO, EO) {
          var kO;
          ZO((null === (kO = EO.url) || void 0 === kO ? void 0 : kO.length) > 0, OO, "invalid-continue-uri"), ZO("undefined" === typeof EO.dynamicLinkDomain || EO.dynamicLinkDomain.length > 0, OO, "invalid-dynamic-link-domain"), yO.continueUrl = EO.url, yO.dynamicLinkDomain = EO.dynamicLinkDomain, yO.canHandleCodeInApp = EO.handleCodeInApp, EO.iOS && (ZO(EO.iOS.bundleId.length > 0, OO, "missing-ios-bundle-id"), yO.iOSBundleId = EO.iOS.bundleId), EO.android && (ZO(EO.android.packageName.length > 0, OO, "missing-android-pkg-name"), yO.androidInstallApp = EO.android.installApp, yO.androidMinimumVersionCode = EO.android.minimumVersion, yO.androidPackageName = EO.android.packageName)
        }
        async function mE(OO, yO, EO) {
          var kO;
          const LO = sy(OO),
            zO = {
              requestType: "PASSWORD_RESET",
              email: yO,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (kO = LO._getRecaptchaConfig()) || void 0 === kO ? void 0 : kO.emailPasswordEnabled) {
            const OO = await py(LO, zO, "getOobCode", !0);
            EO && pE(LO, OO, EO), await Xy(LO, OO)
          } else EO && pE(LO, zO, EO), await Xy(LO, zO).catch((async OO => {
            if ("auth/missing-recaptcha-token" !== OO.code) return Promise.reject(OO);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const OO = await py(LO, zO, "getOobCode", !0);
              EO && pE(LO, OO, EO), await Xy(LO, OO)
            }
          }))
        }
        async function jE(OO, yO, EO) {
          await xy((0, kO.J)(OO), {
            oobCode: yO,
            newPassword: EO
          })
        }
        async function sE(OO, yO) {
          await async function(OO, yO) {
            return qO(OO, "POST", "/v1/accounts:update", uO(OO, yO))
          }((0, kO.J)(OO), {
            oobCode: yO
          })
        }
        async function oE(OO, yO) {
          const EO = (0, kO.J)(OO),
            LO = await xy(EO, {
              oobCode: yO
            }),
            zO = LO.requestType;
          switch (ZO(zO, EO, "internal-error"), zO) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              ZO(LO.newEmail, EO, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              ZO(LO.mfaInfo, EO, "internal-error");
            default:
              ZO(LO.email, EO, "internal-error")
          }
          let nO = null;
          return LO.mfaInfo && (nO = ZE._fromServerResponse(sy(EO), LO.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === LO.requestType ? LO.newEmail : LO.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === LO.requestType ? LO.email : LO.newEmail) || null,
              multiFactorInfo: nO
            },
            operation: zO
          }
        }
        async function iE(OO, yO) {
          const {
            data: EO
          } = await oE((0, kO.J)(OO), yO);
          return EO.email
        }
        async function lE(OO, yO, EO) {
          var kO;
          const LO = sy(OO),
            zO = {
              returnSecureToken: !0,
              email: yO,
              password: EO,
              clientType: "CLIENT_TYPE_WEB"
            };
          let nO;
          if (null === (kO = LO._getRecaptchaConfig()) || void 0 === kO ? void 0 : kO.emailPasswordEnabled) {
            const OO = await py(LO, zO, "signUpPassword");
            nO = HE(LO, OO)
          } else nO = HE(LO, zO).catch((async OO => {
            if ("auth/missing-recaptcha-token" === OO.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const OO = await py(LO, zO, "signUpPassword");
              return HE(LO, OO)
            }
            return Promise.reject(OO)
          }));
          const dO = await nO.catch((OO => Promise.reject(OO))),
            BO = await QE._fromIdTokenResponse(LO, "signIn", dO);
          return await LO._updateCurrentUser(BO.user), BO
        }

        function TE(OO, yO, EO) {
          return cE((0, kO.J)(OO), My.credential(yO, EO))
        }
        async function uE(OO, yO, EO) {
          var kO;
          const LO = sy(OO),
            zO = {
              requestType: "EMAIL_SIGNIN",
              email: yO,
              clientType: "CLIENT_TYPE_WEB"
            };

          function nO(OO, yO) {
            ZO(yO.handleCodeInApp, LO, "argument-error"), yO && pE(LO, OO, yO)
          }
          if (null === (kO = LO._getRecaptchaConfig()) || void 0 === kO ? void 0 : kO.emailPasswordEnabled) {
            const OO = await py(LO, zO, "getOobCode", !0);
            nO(OO, EO), await ay(LO, OO)
          } else nO(zO, EO), await ay(LO, zO).catch((async OO => {
            if ("auth/missing-recaptcha-token" !== OO.code) return Promise.reject(OO);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const OO = await py(LO, zO, "getOobCode", !0);
              nO(OO, EO), await ay(LO, OO)
            }
          }))
        }

        function qE(OO, yO) {
          const EO = ey.parseLink(yO);
          return "EMAIL_SIGNIN" === (null === EO || void 0 === EO ? void 0 : EO.operation)
        }
        async function xE(OO, yO, EO) {
          const LO = (0, kO.J)(OO),
            zO = My.credentialWithLink(yO, EO || pO());
          return ZO(zO._tenantId === (LO.tenantId || null), LO, "tenant-id-mismatch"), cE(LO, zO)
        }
        async function NE(OO, yO) {
          const EO = {
              identifier: yO,
              continueUri: mO() ? pO() : "http://localhost"
            },
            {
              signinMethods: LO
            } = await async function(OO, yO) {
              return qO(OO, "POST", "/v1/accounts:createAuthUri", uO(OO, yO))
            }((0, kO.J)(OO), EO);
          return LO || []
        }
        async function IE(OO, yO) {
          const EO = (0, kO.J)(OO),
            LO = {
              requestType: "VERIFY_EMAIL",
              idToken: await OO.getIdToken()
            };
          yO && pE(EO.auth, LO, yO);
          const {
            email: zO
          } = await async function(OO, yO) {
            return Yy(OO, yO)
          }(EO.auth, LO);
          zO !== OO.email && await OO.reload()
        }
        async function YE(OO, yO, EO) {
          const LO = (0, kO.J)(OO),
            zO = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await OO.getIdToken(),
              newEmail: yO
            };
          EO && pE(LO.auth, zO, EO);
          const {
            email: nO
          } = await async function(OO, yO) {
            return Yy(OO, yO)
          }(LO.auth, zO);
          nO !== OO.email && await OO.reload()
        }
        async function XE(OO, yO) {
          let {
            displayName: EO,
            photoURL: LO
          } = yO;
          if (void 0 === EO && void 0 === LO) return;
          const zO = (0, kO.J)(OO),
            nO = {
              idToken: await zO.getIdToken(),
              displayName: EO,
              photoUrl: LO,
              returnSecureToken: !0
            },
            dO = await AO(zO, async function(OO, yO) {
              return qO(OO, "POST", "/v1/accounts:update", yO)
            }(zO.auth, nO));
          zO.displayName = dO.displayName || null, zO.photoURL = dO.photoUrl || null;
          const BO = zO.providerData.find((OO => {
            let {
              providerId: yO
            } = OO;
            return "password" === yO
          }));
          BO && (BO.displayName = zO.displayName, BO.photoURL = zO.photoURL), await zO._updateTokensIfNecessary(dO)
        }

        function aE(OO, yO) {
          return PE((0, kO.J)(OO), yO, null)
        }

        function CE(OO, yO) {
          return PE((0, kO.J)(OO), null, yO)
        }
        async function PE(OO, yO, EO) {
          const {
            auth: kO
          } = OO, LO = {
            idToken: await OO.getIdToken(),
            returnSecureToken: !0
          };
          yO && (LO.email = yO), EO && (LO.password = EO);
          const zO = await AO(OO, Ny(kO, LO));
          await OO._updateTokensIfNecessary(zO, !0)
        }
        class rE {
          constructor(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = OO, this.providerId = yO, this.profile = EO
          }
        }
        class WE extends rE {
          constructor(OO, yO, EO, kO) {
            super(OO, yO, EO), this.username = kO
          }
        }
        class AE extends rE {
          constructor(OO, yO) {
            super(OO, "facebook.com", yO)
          }
        }
        class eE extends WE {
          constructor(OO, yO) {
            super(OO, "github.com", yO, "string" === typeof(null === yO || void 0 === yO ? void 0 : yO.login) ? null === yO || void 0 === yO ? void 0 : yO.login : null)
          }
        }
        class SE extends rE {
          constructor(OO, yO) {
            super(OO, "google.com", yO)
          }
        }
        class ME extends WE {
          constructor(OO, yO, EO) {
            super(OO, "twitter.com", yO, EO)
          }
        }

        function Ok(OO) {
          const {
            user: yO,
            _tokenResponse: EO
          } = OO;
          return yO.isAnonymous && !EO ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(OO) {
            var yO, EO;
            if (!OO) return null;
            const {
              providerId: kO
            } = OO, LO = OO.rawUserInfo ? JSON.parse(OO.rawUserInfo) : {}, zO = OO.isNewUser || "identitytoolkit#SignupNewUserResponse" === OO.kind;
            if (!kO && (null === OO || void 0 === OO ? void 0 : OO.idToken)) {
              const kO = null === (EO = null === (yO = WO(OO.idToken)) || void 0 === yO ? void 0 : yO.firebase) || void 0 === EO ? void 0 : EO.sign_in_provider;
              if (kO) return new rE(zO, "anonymous" !== kO && "custom" !== kO ? kO : null)
            }
            if (!kO) return null;
            switch (kO) {
              case "facebook.com":
                return new AE(zO, LO);
              case "github.com":
                return new eE(zO, LO);
              case "google.com":
                return new SE(zO, LO);
              case "twitter.com":
                return new ME(zO, LO, OO.screenName || null);
              case "custom":
              case "anonymous":
                return new rE(zO, null);
              default:
                return new rE(zO, kO, LO)
            }
          }(EO)
        }

        function yk(OO, yO) {
          return (0, kO.J)(OO).setPersistence(yO)
        }

        function Ek(OO) {
          return sy(OO).initializeRecaptchaConfig()
        }

        function kk(OO, yO, EO, LO) {
          return (0, kO.J)(OO).onIdTokenChanged(yO, EO, LO)
        }

        function Lk(OO, yO, EO) {
          return (0, kO.J)(OO).beforeAuthStateChanged(yO, EO)
        }

        function zk(OO, yO, EO, LO) {
          return (0, kO.J)(OO).onAuthStateChanged(yO, EO, LO)
        }

        function nk(OO) {
          (0, kO.J)(OO).useDeviceLanguage()
        }

        function dk(OO, yO) {
          return (0, kO.J)(OO).updateCurrentUser(yO)
        }

        function Bk(OO) {
          return (0, kO.J)(OO).signOut()
        }
        async function Hk(OO) {
          return (0, kO.J)(OO).delete()
        }
        class Qk {
          constructor(OO, yO, EO) {
            this.type = OO, this.credential = yO, this.auth = EO
          }
          static _fromIdtoken(OO, yO) {
            return new Qk("enroll", OO, yO)
          }
          static _fromMfaPendingCredential(OO) {
            return new Qk("signin", OO)
          }
          toJSON() {
            const OO = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [OO]: this.credential
              }
            }
          }
          static fromJSON(OO) {
            var yO, EO;
            if (null === OO || void 0 === OO ? void 0 : OO.multiFactorSession) {
              if (null === (yO = OO.multiFactorSession) || void 0 === yO ? void 0 : yO.pendingCredential) return Qk._fromMfaPendingCredential(OO.multiFactorSession.pendingCredential);
              if (null === (EO = OO.multiFactorSession) || void 0 === EO ? void 0 : EO.idToken) return Qk._fromIdtoken(OO.multiFactorSession.idToken)
            }
            return null
          }
        }
        class hk {
          constructor(OO, yO, EO) {
            this.session = OO, this.hints = yO, this.signInResolver = EO
          }
          static _fromError(OO, yO) {
            const EO = sy(OO),
              kO = yO.customData._serverResponse,
              LO = (kO.mfaInfo || []).map((OO => ZE._fromServerResponse(EO, OO)));
            ZO(kO.mfaPendingCredential, EO, "internal-error");
            const zO = Qk._fromMfaPendingCredential(kO.mfaPendingCredential);
            return new hk(zO, LO, (async OO => {
              const LO = await OO._process(EO, zO);
              delete kO.mfaInfo, delete kO.mfaPendingCredential;
              const nO = Object.assign(Object.assign({}, kO), {
                idToken: LO.idToken,
                refreshToken: LO.refreshToken
              });
              switch (yO.operationType) {
                case "signIn":
                  const OO = await QE._fromIdTokenResponse(EO, yO.operationType, nO);
                  return await EO._updateCurrentUser(OO.user), OO;
                case "reauthenticate":
                  return ZO(yO.user, EO, "internal-error"), QE._forOperation(yO.user, yO.operationType, nO);
                default:
                  KO(EO, "internal-error")
              }
            }))
          }
          async resolveSignIn(OO) {
            const yO = OO;
            return this.signInResolver(yO)
          }
        }

        function Vk(OO, yO) {
          var EO;
          const LO = (0, kO.J)(OO),
            zO = yO;
          return ZO(yO.customData.operationType, LO, "argument-error"), ZO(null === (EO = zO.customData._serverResponse) || void 0 === EO ? void 0 : EO.mfaPendingCredential, LO, "argument-error"), hk._fromError(LO, zO)
        }
        class tk {
          constructor(OO) {
            this.user = OO, this.enrolledFactors = [], OO._onReload((yO => {
              yO.mfaInfo && (this.enrolledFactors = yO.mfaInfo.map((yO => ZE._fromServerResponse(OO.auth, yO))))
            }))
          }
          static _fromUser(OO) {
            return new tk(OO)
          }
          async getSession() {
            return Qk._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(OO, yO) {
            const EO = OO,
              kO = await this.getSession(),
              LO = await AO(this.user, EO._process(this.user.auth, kO, yO));
            return await this.user._updateTokensIfNecessary(LO), this.user.reload()
          }
          async unenroll(OO) {
            const yO = "string" === typeof OO ? OO : OO.uid,
              EO = await this.user.getIdToken();
            try {
              const OO = await AO(this.user, (kO = this.user.auth, LO = {
                idToken: EO,
                mfaEnrollmentId: yO
              }, qO(kO, "POST", "/v2/accounts/mfaEnrollment:withdraw", uO(kO, LO))));
              this.enrolledFactors = this.enrolledFactors.filter((OO => {
                let {
                  uid: EO
                } = OO;
                return EO !== yO
              })), await this.user._updateTokensIfNecessary(OO), await this.user.reload()
            } catch (zO) {
              throw zO
            }
            var kO, LO
          }
        }
        const gk = new WeakMap;

        function wk(OO) {
          const yO = (0, kO.J)(OO);
          return gk.has(yO) || gk.set(yO, tk._fromUser(yO)), gk.get(yO)
        }
        const bk = "__sak";
        class Dk {
          constructor(OO, yO) {
            this.storageRetriever = OO, this.type = yO
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(bk, "1"), this.storage.removeItem(bk), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (OO) {
              return Promise.resolve(!1)
            }
          }
          _set(OO, yO) {
            return this.storage.setItem(OO, JSON.stringify(yO)), Promise.resolve()
          }
          _get(OO) {
            const yO = this.storage.getItem(OO);
            return Promise.resolve(yO ? JSON.parse(yO) : null)
          }
          _remove(OO) {
            return this.storage.removeItem(OO), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Uk extends Dk {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (OO, yO) => this.onStorageEvent(OO, yO), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const OO = (0, kO.M)();
              return Vy(OO) || Uy(OO)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (OO) {
                return !1
              }
            }(), this.fallbackToPolling = Ry(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(OO) {
            for (const yO of Object.keys(this.listeners)) {
              const EO = this.storage.getItem(yO),
                kO = this.localCache[yO];
              EO !== kO && OO(yO, kO, EO)
            }
          }
          onStorageEvent(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!OO.key) return void this.forAllChangedKeys(((OO, yO, EO) => {
              this.notifyListeners(OO, EO)
            }));
            const EO = OO.key;
            if (yO ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const kO = this.storage.getItem(EO);
              if (OO.newValue !== kO) null !== OO.newValue ? this.storage.setItem(EO, OO.newValue) : this.storage.removeItem(EO);
              else if (this.localCache[EO] === OO.newValue && !yO) return
            }
            const LO = () => {
                const OO = this.storage.getItem(EO);
                (yO || this.localCache[EO] !== OO) && this.notifyListeners(EO, OO)
              },
              zO = this.storage.getItem(EO);
            (0, kO.S)() && 10 === document.documentMode && zO !== OO.newValue && OO.newValue !== OO.oldValue ? setTimeout(LO, 10) : LO()
          }
          notifyListeners(OO, yO) {
            this.localCache[OO] = yO;
            const EO = this.listeners[OO];
            if (EO)
              for (const kO of Array.from(EO)) kO(yO ? JSON.parse(yO) : yO)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((OO, yO, EO) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: OO,
                  oldValue: yO,
                  newValue: EO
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
          _addListener(OO, yO) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[OO] || (this.listeners[OO] = new Set, this.localCache[OO] = this.storage.getItem(OO)), this.listeners[OO].add(yO)
          }
          _removeListener(OO, yO) {
            this.listeners[OO] && (this.listeners[OO].delete(yO), 0 === this.listeners[OO].size && delete this.listeners[OO]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(OO, yO) {
            await super._set(OO, yO), this.localCache[OO] = JSON.stringify(yO)
          }
          async _get(OO) {
            const yO = await super._get(OO);
            return this.localCache[OO] = JSON.stringify(yO), yO
          }
          async _remove(OO) {
            await super._remove(OO), delete this.localCache[OO]
          }
        }
        Uk.type = "LOCAL";
        const Rk = Uk;
        class Kk extends Dk {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(OO, yO) {}
          _removeListener(OO, yO) {}
        }
        Kk.type = "SESSION";
        const ck = Kk;
        class Fk {
          constructor(OO) {
            this.eventTarget = OO, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(OO) {
            const yO = this.receivers.find((yO => yO.isListeningto(OO)));
            if (yO) return yO;
            const EO = new Fk(OO);
            return this.receivers.push(EO), EO
          }
          isListeningto(OO) {
            return this.eventTarget === OO
          }
          async handleEvent(OO) {
            const yO = OO,
              {
                eventId: EO,
                eventType: kO,
                data: LO
              } = yO.data,
              zO = this.handlersMap[kO];
            if (!(null === zO || void 0 === zO ? void 0 : zO.size)) return;
            yO.ports[0].postMessage({
              status: "ack",
              eventId: EO,
              eventType: kO
            });
            const nO = Array.from(zO).map((async OO => OO(yO.origin, LO))),
              dO = await
            function(OO) {
              return Promise.all(OO.map((async OO => {
                try {
                  return {
                    fulfilled: !0,
                    value: await OO
                  }
                } catch (yO) {
                  return {
                    fulfilled: !1,
                    reason: yO
                  }
                }
              })))
            }(nO);
            yO.ports[0].postMessage({
              status: "done",
              eventId: EO,
              eventType: kO,
              response: dO
            })
          }
          _subscribe(OO, yO) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[OO] || (this.handlersMap[OO] = new Set), this.handlersMap[OO].add(yO)
          }
          _unsubscribe(OO, yO) {
            this.handlersMap[OO] && yO && this.handlersMap[OO].delete(yO), yO && 0 !== this.handlersMap[OO].size || delete this.handlersMap[OO], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function fk() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            EO = "";
          for (let kO = 0; kO < yO; kO++) EO += Math.floor(10 * Math.random());
          return OO + EO
        }
        Fk.receivers = [];
        class Gk {
          constructor(OO) {
            this.target = OO, this.handlers = new Set
          }
          removeMessageHandler(OO) {
            OO.messageChannel && (OO.messageChannel.port1.removeEventListener("message", OO.LV), OO.messageChannel.port1.close()), this.handlers.delete(OO)
          }
          async _send(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const kO = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!kO) throw new Error("connection_unavailable");
            let LO, zO;
            return new Promise(((nO, dO) => {
              const BO = fk("", 20);
              kO.port1.start();
              const HO = setTimeout((() => {
                dO(new Error("unsupported_event"))
              }), EO);
              zO = {
                messageChannel: kO,
                LV(OO) {
                  const yO = OO;
                  if (yO.data.eventId === BO) switch (yO.data.status) {
                    case "ack":
                      clearTimeout(HO), LO = setTimeout((() => {
                        dO(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(LO), nO(yO.data.response);
                      break;
                    default:
                      clearTimeout(HO), clearTimeout(LO), dO(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(zO), kO.port1.addEventListener("message", zO.LV), this.target.postMessage({
                eventType: OO,
                eventId: BO,
                data: yO
              }, [kO.port2])
            })).finally((() => {
              zO && this.removeMessageHandler(zO)
            }))
          }
        }

        function Zk() {
          return window
        }

        function vk() {
          return "undefined" !== typeof Zk().WorkerGlobalScope && "function" === typeof Zk().importScripts
        }
        const Jk = "firebaseLocalStorageDb",
          pk = "firebaseLocalStorage",
          mk = "fbase_key";
        class jk {
          constructor(OO) {
            this.request = OO
          }
          toPromise() {
            return new Promise(((OO, yO) => {
              this.request.addEventListener("success", (() => {
                OO(this.request.result)
              })), this.request.addEventListener("error", (() => {
                yO(this.request.error)
              }))
            }))
          }
        }

        function sk(OO, yO) {
          return OO.transaction([pk], yO ? "readwrite" : "readonly").objectStore(pk)
        }

        function ik() {
          const OO = indexedDB.open(Jk, 1);
          return new Promise(((yO, EO) => {
            OO.addEventListener("error", (() => {
              EO(OO.error)
            })), OO.addEventListener("upgradeneeded", (() => {
              const yO = OO.result;
              try {
                yO.createObjectStore(pk, {
                  keyPath: mk
                })
              } catch (kO) {
                EO(kO)
              }
            })), OO.addEventListener("success", (async () => {
              const EO = OO.result;
              EO.objectStoreNames.contains(pk) ? yO(EO) : (EO.close(), await
                function() {
                  const OO = indexedDB.deleteDatabase(Jk);
                  return new jk(OO).toPromise()
                }(), yO(await ik()))
            }))
          }))
        }
        async function lk(OO, yO, EO) {
          const kO = sk(OO, !0).put({
            [mk]: yO,
            value: EO
          });
          return new jk(kO).toPromise()
        }

        function Tk(OO, yO) {
          const EO = sk(OO, !0).delete(yO);
          return new jk(EO).toPromise()
        }
        class uk {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await ik()), this.db
          }
          async _withRetries(OO) {
            let yO = 0;
            for (;;) try {
              const yO = await this._openDb();
              return await OO(yO)
            } catch (EO) {
              if (yO++ > 3) throw EO;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return vk() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Fk._getInstance(vk() ? self : null), this.receiver._subscribe("keyChanged", (async (OO, yO) => ({
              keyProcessed: (await this._poll()).includes(yO.key)
            }))), this.receiver._subscribe("ping", (async (OO, yO) => ["keyChanged"]))
          }
          async initializeSender() {
            var OO, yO;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (OO) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Gk(this.activeServiceWorker);
            const EO = await this.sender._send("ping", {}, 800);
            EO && (null === (OO = EO[0]) || void 0 === OO ? void 0 : OO.fulfilled) && (null === (yO = EO[0]) || void 0 === yO ? void 0 : yO.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(OO) {
            if (this.sender && this.activeServiceWorker && function() {
                var OO;
                return (null === (OO = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === OO ? void 0 : OO.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: OO
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (yO) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const OO = await ik();
              return await lk(OO, bk, "1"), await Tk(OO, bk), !0
            } catch (OO) {}
            return !1
          }
          async _withPendingWrite(OO) {
            this.pendingWrites++;
            try {
              await OO()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(OO, yO) {
            return this._withPendingWrite((async () => (await this._withRetries((EO => lk(EO, OO, yO))), this.localCache[OO] = yO, this.notifyServiceWorker(OO))))
          }
          async _get(OO) {
            const yO = await this._withRetries((yO => async function(OO, yO) {
              const EO = sk(OO, !1).get(yO),
                kO = await new jk(EO).toPromise();
              return void 0 === kO ? null : kO.value
            }(yO, OO)));
            return this.localCache[OO] = yO, yO
          }
          async _remove(OO) {
            return this._withPendingWrite((async () => (await this._withRetries((yO => Tk(yO, OO))), delete this.localCache[OO], this.notifyServiceWorker(OO))))
          }
          async _poll() {
            const OO = await this._withRetries((OO => {
              const yO = sk(OO, !1).getAll();
              return new jk(yO).toPromise()
            }));
            if (!OO) return [];
            if (0 !== this.pendingWrites) return [];
            const yO = [],
              EO = new Set;
            for (const {
                fbase_key: kO,
                value: LO
              }
              of OO) EO.add(kO), JSON.stringify(this.localCache[kO]) !== JSON.stringify(LO) && (this.notifyListeners(kO, LO), yO.push(kO));
            for (const kO of Object.keys(this.localCache)) this.localCache[kO] && !EO.has(kO) && (this.notifyListeners(kO, null), yO.push(kO));
            return yO
          }
          notifyListeners(OO, yO) {
            this.localCache[OO] = yO;
            const EO = this.listeners[OO];
            if (EO)
              for (const kO of Array.from(EO)) kO(yO)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(OO, yO) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[OO] || (this.listeners[OO] = new Set, this._get(OO)), this.listeners[OO].add(yO)
          }
          _removeListener(OO, yO) {
            this.listeners[OO] && (this.listeners[OO].delete(yO), 0 === this.listeners[OO].size && delete this.listeners[OO]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        uk.type = "LOCAL";
        const qk = uk;
        const xk = 1e12;
        class Nk {
          constructor(OO) {
            this.auth = OO, this.counter = xk, this._widgets = new Map
          }
          render(OO, yO) {
            const EO = this.counter;
            return this._widgets.set(EO, new Ik(OO, this.auth.name, yO || {})), this.counter++, EO
          }
          reset(OO) {
            var yO;
            const EO = OO || xk;
            null === (yO = this._widgets.get(EO)) || void 0 === yO || yO.delete(), this._widgets.delete(EO)
          }
          getResponse(OO) {
            var yO;
            const EO = OO || xk;
            return (null === (yO = this._widgets.get(EO)) || void 0 === yO ? void 0 : yO.getResponse()) || ""
          }
          async execute(OO) {
            var yO;
            const EO = OO || xk;
            return null === (yO = this._widgets.get(EO)) || void 0 === yO || yO.execute(), ""
          }
        }
        class Ik {
          constructor(OO, yO, EO) {
            this.params = EO, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const kO = "string" === typeof OO ? document.getElementById(OO) : OO;
            ZO(kO, "argument-error", {
              appName: yO
            }), this.container = kO, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(OO) {
                const yO = [],
                  EO = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let kO = 0; kO < OO; kO++) yO.push(EO.charAt(Math.floor(Math.random() * EO.length)));
                return yO.join("")
              }(50);
              const {
                callback: OO,
                "expired-callback": yO
              } = this.params;
              if (OO) try {
                OO(this.responseToken)
              } catch (EO) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, yO) try {
                  yO()
                } catch (EO) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Yk = vy("rcb"),
          Xk = new sO(3e4, 6e4);
        class ak {
          constructor() {
            var OO;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (OO = Zk().grecaptcha) || void 0 === OO ? void 0 : OO.render)
          }
          load(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return ZO(function(OO) {
              return OO.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(OO)
            }(yO), OO, "argument-error"), this.shouldResolveImmediately(yO) && Fy(Zk().grecaptcha) ? Promise.resolve(Zk().grecaptcha) : new Promise(((EO, LO) => {
              const zO = Zk().setTimeout((() => {
                LO(cO(OO, "network-request-failed"))
              }), Xk.get());
              Zk()[Yk] = () => {
                Zk().clearTimeout(zO), delete Zk()[Yk];
                const kO = Zk().grecaptcha;
                if (!kO || !Fy(kO)) return void LO(cO(OO, "internal-error"));
                const nO = kO.render;
                kO.render = (OO, yO) => {
                  const EO = nO(OO, yO);
                  return this.counter++, EO
                }, this.hostLanguage = yO, EO(kO)
              };
              Zy(`https://www.google.com/recaptcha/api.js??${(0,kO.ib)({onload:Yk,render:"explicit",hl:yO})}`).catch((() => {
                clearTimeout(zO), LO(cO(OO, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(OO) {
            var yO;
            return !!(null === (yO = Zk().grecaptcha) || void 0 === yO ? void 0 : yO.render) && (OO === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Ck {
          async load(OO) {
            return new Nk(OO)
          }
          clearedOneInstance() {}
        }
        const Pk = "recaptcha",
          rk = {
            theme: "light",
            type: "image"
          };
        class Wk {
          constructor(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, rk),
              EO = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = yO, this.type = Pk, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = sy(EO), this.isInvisible = "invisible" === this.parameters.size, ZO("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const kO = "string" === typeof OO ? document.getElementById(OO) : OO;
            ZO(kO, this.auth, "argument-error"), this.container = kO, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Ck : new ak, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const OO = await this.render(),
              yO = this.getAssertedRecaptcha(),
              EO = yO.getResponse(OO);
            return EO || new Promise((EO => {
              const kO = OO => {
                OO && (this.tokenChangeListeners.delete(kO), EO(OO))
              };
              this.tokenChangeListeners.add(kO), this.isInvisible && yO.execute(OO)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (OO) {
              return Promise.reject(OO)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((OO => {
              throw this.renderPromise = null, OO
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((OO => {
              this.container.removeChild(OO)
            }))
          }
          validateStartingState() {
            ZO(!this.parameters.sitekey, this.auth, "argument-error"), ZO(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), ZO("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(OO) {
            return yO => {
              if (this.tokenChangeListeners.forEach((OO => OO(yO))), "function" === typeof OO) OO(yO);
              else if ("string" === typeof OO) {
                const EO = Zk()[OO];
                "function" === typeof EO && EO(yO)
              }
            }
          }
          assertNotDestroyed() {
            ZO(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let OO = this.container;
              if (!this.isInvisible) {
                const yO = document.createElement("div");
                OO.appendChild(yO), OO = yO
              }
              this.widgetId = this.getAssertedRecaptcha().render(OO, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            ZO(mO() && !vk(), this.auth, "internal-error"), await
            function() {
              let OO = null;
              return new Promise((yO => {
                "complete" !== document.readyState ? (OO = () => yO(), window.addEventListener("load", OO)) : yO()
              })).catch((yO => {
                throw OO && window.removeEventListener("load", OO), yO
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const OO = await async function(OO) {
              return (await qO(OO, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            ZO(OO, this.auth, "internal-error"), this.parameters.sitekey = OO
          }
          getAssertedRecaptcha() {
            return ZO(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Ak {
          constructor(OO, yO) {
            this.verificationId = OO, this.onConfirmation = yO
          }
          confirm(OO) {
            const yO = Ay._fromVerification(this.verificationId, OO);
            return this.onConfirmation(yO)
          }
        }
        async function ek(OO, yO, EO) {
          const LO = sy(OO),
            zO = await OL(LO, yO, (0, kO.J)(EO));
          return new Ak(zO, (OO => cE(LO, OO)))
        }
        async function Sk(OO, yO, EO) {
          const LO = (0, kO.J)(OO);
          await UE(!1, LO, "phone");
          const zO = await OL(LO.auth, yO, (0, kO.J)(EO));
          return new Ak(zO, (OO => FE(LO, OO)))
        }
        async function Mk(OO, yO, EO) {
          const LO = (0, kO.J)(OO),
            zO = await OL(LO.auth, yO, (0, kO.J)(EO));
          return new Ak(zO, (OO => fE(LO, OO)))
        }
        async function OL(OO, yO, EO) {
          var kO;
          const LO = await EO.verify();
          try {
            let zO;
            if (ZO("string" === typeof LO, OO, "argument-error"), ZO(EO.type === Pk, OO, "argument-error"), zO = "string" === typeof yO ? {
                phoneNumber: yO
              } : yO, "session" in zO) {
              const yO = zO.session;
              if ("phoneNumber" in zO) {
                ZO("enroll" === yO.type, OO, "internal-error");
                const EO = await
                function(OO, yO) {
                  return qO(OO, "POST", "/v2/accounts/mfaEnrollment:start", uO(OO, yO))
                }(OO, {
                  idToken: yO.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: zO.phoneNumber,
                    recaptchaToken: LO
                  }
                });
                return EO.phoneSessionInfo.sessionInfo
              } {
                ZO("signin" === yO.type, OO, "internal-error");
                const EO = (null === (kO = zO.multiFactorHint) || void 0 === kO ? void 0 : kO.uid) || zO.multiFactorUid;
                ZO(EO, OO, "missing-multi-factor-info");
                const nO = await
                function(OO, yO) {
                  return qO(OO, "POST", "/v2/accounts/mfaSignIn:start", uO(OO, yO))
                }(OO, {
                  mfaPendingCredential: yO.credential,
                  mfaEnrollmentId: EO,
                  phoneSignInInfo: {
                    recaptchaToken: LO
                  }
                });
                return nO.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: yO
              } = await async function(OO, yO) {
                return qO(OO, "POST", "/v1/accounts:sendVerificationCode", uO(OO, yO))
              }(OO, {
                phoneNumber: zO.phoneNumber,
                recaptchaToken: LO
              });
              return yO
            }
          } finally {
            EO._reset()
          }
        }
        async function yL(OO, yO) {
          await DE((0, kO.J)(OO), yO)
        }
        class EL {
          constructor(OO) {
            this.providerId = EL.PROVIDER_ID, this.auth = sy(OO)
          }
          verifyPhoneNumber(OO, yO) {
            return OL(this.auth, OO, (0, kO.J)(yO))
          }
          static credential(OO, yO) {
            return Ay._fromVerification(OO, yO)
          }
          static credentialFromResult(OO) {
            const yO = OO;
            return EL.credentialFromTaggedObject(yO)
          }
          static credentialFromError(OO) {
            return EL.credentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromTaggedObject(OO) {
            let {
              _tokenResponse: yO
            } = OO;
            if (!yO) return null;
            const {
              phoneNumber: EO,
              temporaryProof: kO
            } = yO;
            return EO && kO ? Ay._fromTokenResponse(EO, kO) : null
          }
        }

        function kL(OO, yO) {
          return yO ? zy(yO) : (ZO(OO._popupRedirectResolver, OO, "argument-error"), OO._popupRedirectResolver)
        }
        EL.PROVIDER_ID = "phone", EL.PHONE_SIGN_IN_METHOD = "phone";
        class LL extends qy {
          constructor(OO) {
            super("custom", "custom"), this.params = OO
          }
          _getIdTokenResponse(OO) {
            return Py(OO, this._buildIdpRequest())
          }
          _linkToIdToken(OO, yO) {
            return Py(OO, this._buildIdpRequest(yO))
          }
          _getReauthenticationResolver(OO) {
            return Py(OO, this._buildIdpRequest())
          }
          _buildIdpRequest(OO) {
            const yO = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return OO && (yO.idToken = OO), yO
          }
        }

        function zL(OO) {
          return KE(OO.auth, new LL(OO), OO.bypassAuthState)
        }

        function nL(OO) {
          const {
            auth: yO,
            user: EO
          } = OO;
          return ZO(EO, yO, "internal-error"), RE(EO, new LL(OO), OO.bypassAuthState)
        }
        async function dL(OO) {
          const {
            auth: yO,
            user: EO
          } = OO;
          return ZO(EO, yO, "internal-error"), DE(EO, new LL(OO), OO.bypassAuthState)
        }
        class BL {
          constructor(OO, yO, EO, kO) {
            let LO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = OO, this.resolver = EO, this.user = kO, this.bypassAuthState = LO, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(yO) ? yO : [yO]
          }
          execute() {
            return new Promise((async (OO, yO) => {
              this.pendingPromise = {
                resolve: OO,
                reject: yO
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (EO) {
                this.reject(EO)
              }
            }))
          }
          async onAuthEvent(OO) {
            const {
              urlResponse: yO,
              sessionId: EO,
              postBody: kO,
              tenantId: LO,
              error: zO,
              type: nO
            } = OO;
            if (zO) return void this.reject(zO);
            const dO = {
              auth: this.auth,
              requestUri: yO,
              sessionId: EO,
              tenantId: LO || void 0,
              postBody: kO || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(nO)(dO))
            } catch (BO) {
              this.reject(BO)
            }
          }
          onError(OO) {
            this.reject(OO)
          }
          getIdpTask(OO) {
            switch (OO) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return zL;
              case "linkViaPopup":
              case "linkViaRedirect":
                return dL;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return nL;
              default:
                KO(this.auth, "internal-error")
            }
          }
          resolve(OO) {
            JO(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(OO), this.unregisterAndCleanUp()
          }
          reject(OO) {
            JO(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(OO), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const HL = new sO(2e3, 1e4);
        async function QL(OO, yO, EO) {
          const kO = sy(OO);
          fO(OO, yO, OE);
          const LO = kL(kO, EO);
          return new tL(kO, "signInViaPopup", yO, LO).executeNotNull()
        }
        async function hL(OO, yO, EO) {
          const LO = (0, kO.J)(OO);
          fO(LO.auth, yO, OE);
          const zO = kL(LO.auth, EO);
          return new tL(LO.auth, "reauthViaPopup", yO, zO, LO).executeNotNull()
        }
        async function VL(OO, yO, EO) {
          const LO = (0, kO.J)(OO);
          fO(LO.auth, yO, OE);
          const zO = kL(LO.auth, EO);
          return new tL(LO.auth, "linkViaPopup", yO, zO, LO).executeNotNull()
        }
        class tL extends BL {
          constructor(OO, yO, EO, kO, LO) {
            super(OO, yO, kO, LO), this.provider = EO, this.authWindow = null, this.pollId = null, tL.currentPopupAction && tL.currentPopupAction.cancel(), tL.currentPopupAction = this
          }
          async executeNotNull() {
            const OO = await this.execute();
            return ZO(OO, this.auth, "internal-error"), OO
          }
          async onExecution() {
            JO(1 === this.filter.length, "Popup operations only handle one event");
            const OO = fk();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], OO), this.authWindow.associatedEvent = OO, this.resolver._originValidation(this.auth).catch((OO => {
              this.reject(OO)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (OO => {
              OO || this.reject(cO(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var OO;
            return (null === (OO = this.authWindow) || void 0 === OO ? void 0 : OO.associatedEvent) || null
          }
          cancel() {
            this.reject(cO(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, tL.currentPopupAction = null
          }
          pollUserCancellation() {
            const OO = () => {
              var yO, EO;
              (null === (EO = null === (yO = this.authWindow) || void 0 === yO ? void 0 : yO.window) || void 0 === EO ? void 0 : EO.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(cO(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(OO, HL.get())
            };
            OO()
          }
        }
        tL.currentPopupAction = null;
        const gL = "pendingRedirect",
          wL = new Map;
        class bL extends BL {
          constructor(OO, yO) {
            super(OO, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], yO, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let OO = wL.get(this.auth._key());
            if (!OO) {
              try {
                const yO = await async function(OO, yO) {
                  const EO = KL(yO),
                    kO = RL(OO);
                  if (!await kO._isAvailable()) return !1;
                  const LO = "true" === await kO._get(EO);
                  return await kO._remove(EO), LO
                }(this.resolver, this.auth) ? await super.execute() : null;
                OO = () => Promise.resolve(yO)
              } catch (yO) {
                OO = () => Promise.reject(yO)
              }
              wL.set(this.auth._key(), OO)
            }
            return this.bypassAuthState || wL.set(this.auth._key(), (() => Promise.resolve(null))), OO()
          }
          async onAuthEvent(OO) {
            if ("signInViaRedirect" === OO.type) return super.onAuthEvent(OO);
            if ("unknown" !== OO.type) {
              if (OO.eventId) {
                const yO = await this.auth._redirectUserForId(OO.eventId);
                if (yO) return this.user = yO, super.onAuthEvent(OO);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function DL(OO, yO) {
          return RL(OO)._set(KL(yO), "true")
        }

        function UL(OO, yO) {
          wL.set(OO._key(), yO)
        }

        function RL(OO) {
          return zy(OO._redirectPersistence)
        }

        function KL(OO) {
          return By(gL, OO.config.apiKey, OO.name)
        }

        function cL(OO, yO, EO) {
          return async function(OO, yO, EO) {
            const kO = sy(OO);
            fO(OO, yO, OE), await kO._initializationPromise;
            const LO = kL(kO, EO);
            return await DL(LO, kO), LO._openRedirect(kO, yO, "signInViaRedirect")
          }(OO, yO, EO)
        }

        function FL(OO, yO, EO) {
          return async function(OO, yO, EO) {
            const LO = (0, kO.J)(OO);
            fO(LO.auth, yO, OE), await LO.auth._initializationPromise;
            const zO = kL(LO.auth, EO);
            await DL(zO, LO.auth);
            const nO = await vL(LO);
            return zO._openRedirect(LO.auth, yO, "reauthViaRedirect", nO)
          }(OO, yO, EO)
        }

        function fL(OO, yO, EO) {
          return async function(OO, yO, EO) {
            const LO = (0, kO.J)(OO);
            fO(LO.auth, yO, OE), await LO.auth._initializationPromise;
            const zO = kL(LO.auth, EO);
            await UE(!1, LO, yO.providerId), await DL(zO, LO.auth);
            const nO = await vL(LO);
            return zO._openRedirect(LO.auth, yO, "linkViaRedirect", nO)
          }(OO, yO, EO)
        }
        async function GL(OO, yO) {
          return await sy(OO)._initializationPromise, ZL(OO, yO, !1)
        }
        async function ZL(OO, yO) {
          let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kO = sy(OO),
            LO = kL(kO, yO),
            zO = new bL(kO, LO, EO),
            nO = await zO.execute();
          return nO && !EO && (delete nO.user._redirectEventId, await kO._persistUserIfCurrent(nO.user), await kO._setRedirectUser(null, yO)), nO
        }
        async function vL(OO) {
          const yO = fk(`${OO.uid}:::`);
          return OO._redirectEventId = yO, await OO.auth._setRedirectUser(OO), await OO.auth._persistUserIfCurrent(OO), yO
        }
        class JL {
          constructor(OO) {
            this.auth = OO, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(OO) {
            this.consumers.add(OO), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, OO) && (this.sendToConsumer(this.queuedRedirectEvent, OO), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(OO) {
            this.consumers.delete(OO)
          }
          onEvent(OO) {
            if (this.hasEventBeenHandled(OO)) return !1;
            let yO = !1;
            return this.consumers.forEach((EO => {
              this.isEventForConsumer(OO, EO) && (yO = !0, this.sendToConsumer(OO, EO), this.saveEventToCache(OO))
            })), this.hasHandledPotentialRedirect || ! function(OO) {
              switch (OO.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return mL(OO);
                default:
                  return !1
              }
            }(OO) || (this.hasHandledPotentialRedirect = !0, yO || (this.queuedRedirectEvent = OO, yO = !0)), yO
          }
          sendToConsumer(OO, yO) {
            var EO;
            if (OO.error && !mL(OO)) {
              const kO = (null === (EO = OO.error.code) || void 0 === EO ? void 0 : EO.split("auth/")[1]) || "internal-error";
              yO.onError(cO(this.auth, kO))
            } else yO.onAuthEvent(OO)
          }
          isEventForConsumer(OO, yO) {
            const EO = null === yO.eventId || !!OO.eventId && OO.eventId === yO.eventId;
            return yO.filter.includes(OO.type) && EO
          }
          hasEventBeenHandled(OO) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(pL(OO))
          }
          saveEventToCache(OO) {
            this.cachedEventUids.add(pL(OO)), this.lastProcessedEventTime = Date.now()
          }
        }

        function pL(OO) {
          return [OO.type, OO.eventId, OO.sessionId, OO.tenantId].filter((OO => OO)).join("-")
        }

        function mL(OO) {
          let {
            type: yO,
            error: EO
          } = OO;
          return "unknown" === yO && "auth/no-auth-event" === (null === EO || void 0 === EO ? void 0 : EO.code)
        }
        const jL = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          sL = /^https?/;
        async function oL(OO) {
          if (OO.config.emulator) return;
          const {
            authorizedDomains: yO
          } = await async function(OO) {
            return qO(OO, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(OO);
          for (const kO of yO) try {
            if (iL(kO)) return
          } catch (EO) {}
          KO(OO, "unauthorized-domain")
        }

        function iL(OO) {
          const yO = pO(),
            {
              protocol: EO,
              hostname: kO
            } = new URL(yO);
          if (OO.startsWith("chrome-extension://")) {
            const LO = new URL(OO);
            return "" === LO.hostname && "" === kO ? "chrome-extension:" === EO && OO.replace("chrome-extension://", "") === yO.replace("chrome-extension://", "") : "chrome-extension:" === EO && LO.hostname === kO
          }
          if (!sL.test(EO)) return !1;
          if (jL.test(OO)) return kO === OO;
          const LO = OO.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + LO + "|" + LO + ")$", "i").test(kO)
        }
        const lL = new sO(3e4, 6e4);

        function TL() {
          const OO = Zk().___jsl;
          if (null === OO || void 0 === OO ? void 0 : OO.H)
            for (const yO of Object.keys(OO.H))
              if (OO.H[yO].r = OO.H[yO].r || [], OO.H[yO].L = OO.H[yO].L || [], OO.H[yO].r = [...OO.H[yO].L], OO.CP)
                for (let EO = 0; EO < OO.CP.length; EO++) OO.CP[EO] = null
        }
        let uL = null;

        function qL(OO) {
          return uL = uL || function(OO) {
            return new Promise(((yO, EO) => {
              var kO, LO, zO;

              function nO() {
                TL(), gapi.load("gapi.iframes", {
                  callback: () => {
                    yO(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    TL(), EO(cO(OO, "network-request-failed"))
                  },
                  timeout: lL.get()
                })
              }
              if (null === (LO = null === (kO = Zk().gapi) || void 0 === kO ? void 0 : kO.iframes) || void 0 === LO ? void 0 : LO.Iframe) yO(gapi.iframes.getContext());
              else {
                if (!(null === (zO = Zk().gapi) || void 0 === zO ? void 0 : zO.load)) {
                  const yO = vy("iframefcb");
                  return Zk()[yO] = () => {
                    gapi.load ? nO() : EO(cO(OO, "network-request-failed"))
                  }, Zy(`https://apis.google.com/js/api.js?onload=${yO}`).catch((OO => EO(OO)))
                }
                nO()
              }
            })).catch((OO => {
              throw uL = null, OO
            }))
          }(OO), uL
        }
        const xL = new sO(5e3, 15e3),
          NL = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          IL = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function YL(OO) {
          const yO = OO.config;
          ZO(yO.authDomain, OO, "auth-domain-config-required");
          const EO = yO.emulator ? oO(yO, "emulator/auth/iframe") : `https://${OO.config.authDomain}/__/auth/iframe`,
            zO = {
              apiKey: yO.apiKey,
              appName: OO.name,
              v: LO.e
            },
            nO = IL.get(OO.config.apiHost);
          nO && (zO.eid = nO);
          const dO = OO._getFrameworks();
          return dO.length && (zO.fw = dO.join(",")), `${EO}?${(0,kO.ib)(zO).slice(1)}`
        }
        const XL = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class aL {
          constructor(OO) {
            this.window = OO, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (OO) {}
          }
        }

        function CL(OO, yO, EO) {
          let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            zO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const nO = Math.max((window.screen.availHeight - zO) / 2, 0).toString(),
            dO = Math.max((window.screen.availWidth - LO) / 2, 0).toString();
          let BO = "";
          const HO = Object.assign(Object.assign({}, XL), {
              width: LO.toString(),
              height: zO.toString(),
              top: nO,
              left: dO
            }),
            QO = (0, kO.M)().toLowerCase();
          EO && (BO = ty(QO) ? "_blank" : EO), hy(QO) && (yO = yO || "http://localhost", HO.scrollbars = "yes");
          const hO = Object.entries(HO).reduce(((OO, yO) => {
            let [EO, kO] = yO;
            return `${OO}${EO}=${kO},`
          }), "");
          if (function() {
              var OO;
              return Uy(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.M)()) && !!(null === (OO = window.navigator) || void 0 === OO ? void 0 : OO.standalone)
            }(QO) && "_self" !== BO) return function(OO, yO) {
            const EO = document.createElement("a");
            EO.href = OO, EO.target = yO;
            const kO = document.createEvent("MouseEvent");
            kO.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), EO.dispatchEvent(kO)
          }(yO || "", BO), new aL(null);
          const VO = window.open(yO || "", BO, hO);
          ZO(VO, OO, "popup-blocked");
          try {
            VO.focus()
          } catch (tO) {}
          return new aL(VO)
        }
        const PL = "__/auth/handler",
          rL = "emulator/auth/handler",
          WL = encodeURIComponent("fac");
        async function AL(OO, yO, EO, zO, nO, dO) {
            ZO(OO.config.authDomain, OO, "auth-domain-config-required"), ZO(OO.config.apiKey, OO, "invalid-api-key");
            const BO = {
              apiKey: OO.config.apiKey,
              appName: OO.name,
              authType: EO,
              redirectUrl: zO,
              v: LO.e,
              eventId: nO
            };
            if (yO instanceof OE) {
              yO.setDefaultLanguage(OO.languageCode), BO.providerId = yO.providerId || "", (0, kO.R)(yO.getCustomParameters()) || (BO.customParameters = JSON.stringify(yO.getCustomParameters()));
              for (const [OO, yO] of Object.entries(dO || {})) BO[OO] = yO
            }
            if (yO instanceof yE) {
              const OO = yO.getScopes().filter((OO => "" !== OO));
              OO.length > 0 && (BO.scopes = OO.join(","))
            }
            OO.tenantId && (BO.tid = OO.tenantId);
            const HO = BO;
            for (const kO of Object.keys(HO)) void 0 === HO[kO] && delete HO[kO];
            const QO = await OO._getAppCheckToken(),
              hO = QO ? `#${WL}=${encodeURIComponent(QO)}` : "";
            return `${function(OO){let{config:yO}=OO;if(!yO.emulator)return`
            https: //${yO.authDomain}/${PL}`;return oO(yO,rL)}(OO)}?${(0,kO.ib)(HO).slice(1)}${hO}`}const eL="webStorageSupport";const SL=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ck,this._completeRedirectFn=ZL,this._overrideRedirectResult=UL}async _openPopup(OO,yO,EO,kO){var LO;JO(null===(LO=this.eventManagers[OO._key()])||void 0===LO?void 0:LO.manager,"_initialize() not called before _openPopup()");return CL(OO,await AL(OO,yO,EO,pO(),kO),fk())}async _openRedirect(OO,yO,EO,kO){await this._originValidation(OO);return function(OO){Zk().location.href=OO}(await AL(OO,yO,EO,pO(),kO)),new Promise((()=>{}))}_initialize(OO){const yO=OO._key();if(this.eventManagers[yO]){const{manager:OO,promise:EO}=this.eventManagers[yO];return OO?Promise.resolve(OO):(JO(EO,"If manager is not set, promise should be"),EO)}const EO=this.initAndGetManager(OO);return this.eventManagers[yO]={promise:EO},EO.catch((()=>{delete this.eventManagers[yO]})),EO}async initAndGetManager(OO){const yO=await async function(OO){const yO=await qL(OO),EO=Zk().gapi;return ZO(EO,OO,"internal-error"),yO.open({where:document.body,url:YL(OO),messageHandlersFilter:EO.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:NL,dontclear:!0},(yO=>new Promise((async(EO,kO)=>{await yO.restyle({setHideOnLeave:!1});const LO=cO(OO,"network-request-failed"),zO=Zk().setTimeout((()=>{kO(LO)}),xL.get());function nO(){Zk().clearTimeout(zO),EO(yO)}yO.ping(nO).then(nO,(()=>{kO(LO)}))}))))}(OO),EO=new JL(OO);return yO.register("authEvent",(yO=>{ZO(null===yO||void 0===yO?void 0:yO.authEvent,OO,"invalid-auth-event");return{status:EO.onEvent(yO.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[OO._key()]={manager:EO},this.iframes[OO._key()]=yO,EO}_isIframeWebStorageSupported(OO,yO){this.iframes[OO._key()].send(eL,{type:eL},(EO=>{var kO;const LO=null===(kO=null===EO||void 0===EO?void 0:EO[0])||void 0===kO?void 0:kO[eL];void 0!==LO&&yO(!!LO),KO(OO,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(OO){const yO=OO._key();return this.originValidationPromises[yO]||(this.originValidationPromises[yO]=oL(OO)),this.originValidationPromises[yO]}get _shouldInitProactively(){return Ry()||Vy()||Uy()}};class ML{constructor(OO){this.factorId=OO}_process(OO,yO,EO){switch(yO.type){case"enroll":return this._finalizeEnroll(OO,yO.credential,EO);case"signin":return this._finalizeSignIn(OO,yO.credential);default:return vO("unexpected MultiFactorSessionType")}}}class Oz extends ML{constructor(OO){super("phone"),this.credential=OO}static _fromCredential(OO){return new Oz(OO)}_finalizeEnroll(OO,yO,EO){return function(OO,yO){return qO(OO,"POST","/v2/accounts/mfaEnrollment:finalize",uO(OO,yO))}(OO,{idToken:yO,displayName:EO,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(OO,yO){return function(OO,yO){return qO(OO,"POST","/v2/accounts/mfaSignIn:finalize",uO(OO,yO))}(OO,{mfaPendingCredential:yO,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class yz{constructor(){}static assertion(OO){return Oz._fromCredential(OO)}}yz.FACTOR_ID="phone";class Ez{static assertionForEnrollment(OO,yO){return kz._fromSecret(OO,yO)}static assertionForSignIn(OO,yO){return kz._fromEnrollmentId(OO,yO)}static async generateSecret(OO){const yO=OO;ZO("undefined"!==typeof yO.auth,"internal-error");const EO=await(kO=yO.auth,LO={idToken:yO.credential,totpEnrollmentInfo:{}},qO(kO,"POST","/v2/accounts/mfaEnrollment:start",uO(kO,LO)));var kO,LO;return Lz._fromStartTotpMfaEnrollmentResponse(EO,yO.auth)}}Ez.FACTOR_ID="totp";class kz extends ML{constructor(OO,yO,EO){super("totp"),this.otp=OO,this.enrollmentId=yO,this.secret=EO}static _fromSecret(OO,yO){return new kz(yO,void 0,OO)}static _fromEnrollmentId(OO,yO){return new kz(yO,OO)}async _finalizeEnroll(OO,yO,EO){return ZO("undefined"!==typeof this.secret,OO,"argument-error"),function(OO,yO){return qO(OO,"POST","/v2/accounts/mfaEnrollment:finalize",uO(OO,yO))}(OO,{idToken:yO,displayName:EO,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(OO,yO){ZO(void 0!==this.enrollmentId&&void 0!==this.otp,OO,"argument-error");const EO={verificationCode:this.otp};return function(OO,yO){return qO(OO,"POST","/v2/accounts/mfaSignIn:finalize",uO(OO,yO))}(OO,{mfaPendingCredential:yO,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:EO})}}class Lz{constructor(OO,yO,EO,kO,LO,zO,nO){this.sessionInfo=zO,this.auth=nO,this.secretKey=OO,this.hashingAlgorithm=yO,this.codeLength=EO,this.codeIntervalSeconds=kO,this.enrollmentCompletionDeadline=LO}static _fromStartTotpMfaEnrollmentResponse(OO,yO){return new Lz(OO.totpSessionInfo.sharedSecretKey,OO.totpSessionInfo.hashingAlgorithm,OO.totpSessionInfo.verificationCodeLength,OO.totpSessionInfo.periodSec,new Date(OO.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),OO.totpSessionInfo.sessionInfo,yO)}_makeTotpVerificationInfo(OO){return{sessionInfo:this.sessionInfo,verificationCode:OO}}generateQrCodeUrl(OO,yO){var EO;let kO=!1;return(zz(OO)||zz(yO))&&(kO=!0),kO&&(zz(OO)&&(OO=(null===(EO=this.auth.currentUser)||void 0===EO?void 0:EO.email)||"unknownuser"),zz(yO)&&(yO=this.auth.name)),`otpauth://totp/${yO}:${OO}?secret=${this.secretKey}&issuer=${yO}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function zz(OO){return"undefined"===typeof OO||0===(null===OO||void 0===OO?void 0:OO.length)}var nz="@firebase/auth",dz="0.23.2";class Bz{constructor(OO){this.auth=OO,this.internalListeners=new Map}getUid(){var OO;return this.assertAuthConfigured(),(null===(OO=this.auth.currentUser)||void 0===OO?void 0:OO.uid)||null}async getToken(OO){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(OO)}}addAuthTokenListener(OO){if(this.assertAuthConfigured(),this.internalListeners.has(OO))return;const yO=this.auth.onIdTokenChanged((yO=>{OO((null===yO||void 0===yO?void 0:yO.stsTokenManager.accessToken)||null)}));this.internalListeners.set(OO,yO),this.updateProactiveRefresh()}removeAuthTokenListener(OO){this.assertAuthConfigured();const yO=this.internalListeners.get(OO);yO&&(this.internalListeners.delete(OO),yO(),this.updateProactiveRefresh())}assertAuthConfigured(){ZO(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Hz=(0,kO.H)("authIdTokenMaxAge")||300;let Qz=null;const hz=OO=>async yO=>{const EO=yO&&await yO.getIdTokenResult(),kO=EO&&((new Date).getTime()-Date.parse(EO.issuedAtTime))/1e3;if(kO&&kO>Hz)return;const LO=null===EO||void 0===EO?void 0:EO.token;Qz!==LO&&(Qz=LO,await fetch(OO,{method:LO?"POST":"DELETE",headers:LO?{Authorization:`Bearer ${LO}`}:{}}))};function Vz(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,LO.N)();const yO=(0,LO.x)(OO,"auth");if(yO.isInitialized())return yO.getImmediate();const EO=iy(OO,{popupRedirectResolver:SL,persistence:[qk,Rk,ck]}),zO=(0,kO.H)("authTokenSyncURL");if(zO){const OO=hz(zO);Lk(EO,OO,(()=>OO(EO.currentUser))),kk(EO,(yO=>OO(yO)))}const nO=(0,kO.F)("auth");return nO&&ly(EO,`http://${nO}`),EO}var tz;tz="Browser",(0,LO.B)(new dO.g("auth",((OO,yO)=>{let{options:EO}=yO;const kO=OO.getProvider("app").getImmediate(),LO=OO.getProvider("heartbeat"),zO=OO.getProvider("app-check-internal"),{apiKey:nO,authDomain:dO}=kO.options;ZO(nO&&!nO.includes(":"),"invalid-api-key",{appName:kO.name});const BO={apiKey:nO,authDomain:dO,clientPlatform:tz,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Ky(tz)},HO=new jy(kO,LO,zO,BO);return function(OO,yO){const EO=(null===yO||void 0===yO?void 0:yO.persistence)||[],kO=(Array.isArray(EO)?EO:[EO]).map(zy);(null===yO||void 0===yO?void 0:yO.errorMap)&&OO._updateErrorMap(yO.errorMap),OO._initializeWithPersistence(kO,null===yO||void 0===yO?void 0:yO.popupRedirectResolver)}(HO,EO),HO}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((OO,yO,EO)=>{OO.getProvider("auth-internal").initialize()}))),(0,LO.B)(new dO.g("auth-internal",(OO=>(OO=>new Bz(OO))(sy(OO.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,LO.U)(nz,dz,function(OO){switch(OO){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(tz)),(0,LO.U)(nz,dz,"esm2017")}};Object.freeze(modules);for(const OO in modules)Object.freeze(modules[OO]);