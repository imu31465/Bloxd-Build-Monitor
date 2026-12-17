/*! For license information please see kq0h7.348.1fd23255.chunk.js.LICENSE.txt */
export const id = 348;
export const ids = [348];
export const modules = {
    43759: (OO, DO, MO) => {
        MO.r(DO), MO.d(DO, {
          ActionCodeOperation: () => gO,
          ActionCodeURL: () => bD,
          AuthCredential: () => qD,
          AuthErrorCodes: () => XO,
          EmailAuthCredential: () => FD,
          EmailAuthProvider: () => nD,
          FacebookAuthProvider: () => TM,
          FactorId: () => kO,
          GithubAuthProvider: () => HM,
          GoogleAuthProvider: () => SM,
          OAuthCredential: () => oD,
          OAuthProvider: () => MM,
          OperationType: () => LO,
          PhoneAuthCredential: () => VD,
          PhoneAuthProvider: () => DS,
          PhoneMultiFactorGenerator: () => OH,
          ProviderId: () => aO,
          RecaptchaVerifier: () => oT,
          SAMLAuthProvider: () => uM,
          SignInMethod: () => QO,
          TotpMultiFactorGenerator: () => DH,
          TotpSecret: () => TH,
          TwitterAuthProvider: () => kM,
          applyActionCode: () => YM,
          beforeAuthStateChanged: () => ST,
          browserLocalPersistence: () => wT,
          browserPopupRedirectResolver: () => bS,
          browserSessionPersistence: () => ZT,
          checkActionCode: () => WM,
          confirmPasswordReset: () => iM,
          connectAuthEmulator: () => ND,
          createUserWithEmailAndPassword: () => NM,
          debugErrorMap: () => EO,
          deleteUser: () => aT,
          fetchSignInMethodsForEmail: () => rM,
          getAdditionalUserInfo: () => OT,
          getAuth: () => LH,
          getIdToken: () => FO,
          getIdTokenResult: () => tO,
          getMultiFactorResolver: () => gT,
          getRedirectResult: () => US,
          inMemoryPersistence: () => uD,
          indexedDBLocalPersistence: () => dT,
          initializeAuth: () => fD,
          initializeRecaptchaConfig: () => MT,
          isSignInWithEmailLink: () => qM,
          linkWithCredential: () => KM,
          linkWithPhoneNumber: () => bT,
          linkWithPopup: () => LS,
          linkWithRedirect: () => KS,
          multiFactor: () => PT,
          onAuthStateChanged: () => HT,
          onIdTokenChanged: () => TT,
          parseActionCodeURL: () => GD,
          prodErrorMap: () => PO,
          reauthenticateWithCredential: () => UM,
          reauthenticateWithPhoneNumber: () => GT,
          reauthenticateWithPopup: () => QS,
          reauthenticateWithRedirect: () => ZS,
          reload: () => OD,
          sendEmailVerification: () => cM,
          sendPasswordResetEmail: () => yM,
          sendSignInLinkToEmail: () => dM,
          setPersistence: () => DT,
          signInAnonymously: () => gM,
          signInWithCredential: () => ZM,
          signInWithCustomToken: () => sM,
          signInWithEmailAndPassword: () => lM,
          signInWithEmailLink: () => hM,
          signInWithPhoneNumber: () => VT,
          signInWithPopup: () => aS,
          signInWithRedirect: () => CS,
          signOut: () => kT,
          unlink: () => xM,
          updateCurrentUser: () => uT,
          updateEmail: () => mM,
          updatePassword: () => FM,
          updatePhoneNumber: () => OS,
          updateProfile: () => BM,
          useDeviceLanguage: () => IT,
          verifyBeforeUpdateEmail: () => JM,
          verifyPasswordResetCode: () => fM
        });
        var TO = MO(43739),
          SO = MO(43728);

        function HO(OO, DO) {
          var MO = {};
          for (var TO in OO) Object.prototype.hasOwnProperty.call(OO, TO) && DO.indexOf(TO) < 0 && (MO[TO] = OO[TO]);
          if (null != OO && "function" === typeof Object.getOwnPropertySymbols) {
            var SO = 0;
            for (TO = Object.getOwnPropertySymbols(OO); SO < TO.length; SO++) DO.indexOf(TO[SO]) < 0 && Object.prototype.propertyIsEnumerable.call(OO, TO[SO]) && (MO[TO[SO]] = OO[TO[SO]])
          }
          return MO
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var IO = MO(43748),
          uO = MO(43732);
        const kO = {
            PHONE: "phone",
            TOTP: "totp"
          },
          aO = {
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
          LO = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          gO = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function zO() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const EO = function() {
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
          PO = zO,
          xO = new TO.c("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          XO = {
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
          pO = new IO.i("@firebase/auth");

        function wO(OO) {
          if (pO.logLevel <= IO.e.ERROR) {
            for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
            pO.error(`Auth (${SO.c}): ${OO}`, ...MO)
          }
        }

        function CO(OO) {
          for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
          throw sO(OO, ...MO)
        }

        function ZO(OO) {
          for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
          return sO(OO, ...MO)
        }

        function KO(OO, DO, MO) {
          const SO = Object.assign(Object.assign({}, PO()), {
            [DO]: MO
          });
          return new TO.c("auth", "Firebase", SO).create(DO, {
            appName: OO.name
          })
        }

        function UO(OO, DO, MO) {
          if (!(DO instanceof MO)) throw MO.name !== DO.constructor.name && CO(OO, "argument-error"), KO(OO, "argument-error", `Type of ${DO.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function sO(OO) {
          for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
          if ("string" !== typeof OO) {
            const DO = MO[0],
              TO = [...MO.slice(1)];
            return TO[0] && (TO[0].appName = OO.name), OO._errorFactory.create(DO, ...TO)
          }
          return xO.create(OO, ...MO)
        }

        function AO(OO, DO) {
          if (!OO) {
            for (var MO = arguments.length, TO = new Array(MO > 2 ? MO - 2 : 0), SO = 2; SO < MO; SO++) TO[SO - 2] = arguments[SO];
            throw sO(DO, ...TO)
          }
        }

        function RO(OO) {
          const DO = "INTERNAL ASSERTION FAILED: " + OO;
          throw wO(DO), new Error(DO)
        }

        function jO(OO, DO) {
          OO || RO(DO)
        }

        function eO() {
          var OO;
          return "undefined" !== typeof self && (null === (OO = self.location) || void 0 === OO ? void 0 : OO.href) || ""
        }

        function yO() {
          return "http:" === iO() || "https:" === iO()
        }

        function iO() {
          var OO;
          return "undefined" !== typeof self && (null === (OO = self.location) || void 0 === OO ? void 0 : OO.protocol) || null
        }
        class YO {
          constructor(OO, DO) {
            this.shortDelay = OO, this.longDelay = DO, jO(DO > OO, "Short delay should be less than long delay!"), this.isMobile = (0, TO.W)() || (0, TO.Z)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (yO() || (0, TO.L)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function WO(OO, DO) {
          jO(OO.emulator, "Emulator should always be set here");
          const {
            url: MO
          } = OO.emulator;
          return DO ? `${MO}${DO.startsWith("/")?DO.slice(1):DO}` : MO
        }
        class fO {
          static initialize(OO, DO, MO) {
            this.fetchImpl = OO, DO && (this.headersImpl = DO), MO && (this.responseImpl = MO)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void RO("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void RO("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void RO("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const NO = {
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
          lO = new YO(3e4, 6e4);

        function dO(OO, DO) {
          return OO.tenantId && !DO.tenantId ? Object.assign(Object.assign({}, DO), {
            tenantId: OO.tenantId
          }) : DO
        }
        async function qO(OO, DO, MO, SO) {
          return hO(OO, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let HO = {},
              IO = {};
            SO && ("GET" === DO ? IO = SO : HO = {
              body: JSON.stringify(SO)
            });
            const uO = (0, TO.cb)(Object.assign({
                key: OO.config.apiKey
              }, IO)).slice(1),
              kO = await OO._getAdditionalHeaders();
            return kO["Content-Type"] = "application/json", OO.languageCode && (kO["X-Firebase-Locale"] = OO.languageCode), fO.fetch()(cO(OO, OO.config.apiHost, MO, uO), Object.assign({
              method: DO,
              headers: kO,
              referrerPolicy: "no-referrer"
            }, HO))
          }))
        }
        async function hO(OO, DO, MO) {
          OO._canInitEmulator = !1;
          const SO = Object.assign(Object.assign({}, NO), DO);
          try {
            const DO = new JO(OO),
              TO = await Promise.race([MO(), DO.promise]);
            DO.clearNetworkTimeout();
            const HO = await TO.json();
            if ("needConfirmation" in HO) throw BO(OO, "account-exists-with-different-credential", HO);
            if (TO.ok && !("errorMessage" in HO)) return HO;
            {
              const DO = TO.ok ? HO.errorMessage : HO.error.message,
                [MO, IO] = DO.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === MO) throw BO(OO, "credential-already-in-use", HO);
              if ("EMAIL_EXISTS" === MO) throw BO(OO, "email-already-in-use", HO);
              if ("USER_DISABLED" === MO) throw BO(OO, "user-disabled", HO);
              const uO = SO[MO] || MO.toLowerCase().replace(/[_\s]+/g, "-");
              if (IO) throw KO(OO, uO, IO);
              CO(OO, uO)
            }
          } catch (HO) {
            if (HO instanceof TO.f) throw HO;
            CO(OO, "network-request-failed", {
              message: String(HO)
            })
          }
        }
        async function rO(OO, DO, MO, TO) {
          let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const HO = await qO(OO, DO, MO, TO, SO);
          return "mfaPendingCredential" in HO && CO(OO, "multi-factor-auth-required", {
            _serverResponse: HO
          }), HO
        }

        function cO(OO, DO, MO, TO) {
          const SO = `${DO}${MO}?${TO}`;
          return OO.config.emulator ? WO(OO.config, SO) : `${OO.config.apiScheme}://${SO}`
        }
        class JO {
          constructor(OO) {
            this.auth = OO, this.timer = null, this.promise = new Promise(((OO, DO) => {
              this.timer = setTimeout((() => DO(ZO(this.auth, "network-request-failed"))), lO.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function BO(OO, DO, MO) {
          const TO = {
            appName: OO.name
          };
          MO.email && (TO.email = MO.email), MO.phoneNumber && (TO.phoneNumber = MO.phoneNumber);
          const SO = ZO(OO, DO, TO);
          return SO.customData._tokenResponse = MO, SO
        }

        function mO(OO) {
          if (OO) try {
            const DO = new Date(Number(OO));
            if (!isNaN(DO.getTime())) return DO.toUTCString()
          } catch (DO) {}
        }

        function FO(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, TO.G)(OO).getIdToken(DO)
        }
        async function tO(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const MO = (0, TO.G)(OO),
            SO = await MO.getIdToken(DO),
            HO = vO(SO);
          AO(HO && HO.exp && HO.auth_time && HO.iat, MO.auth, "internal-error");
          const IO = "object" === typeof HO.firebase ? HO.firebase : void 0,
            uO = null === IO || void 0 === IO ? void 0 : IO.sign_in_provider;
          return {
            claims: HO,
            token: SO,
            authTime: mO(oO(HO.auth_time)),
            issuedAtTime: mO(oO(HO.iat)),
            expirationTime: mO(oO(HO.exp)),
            signInProvider: uO || null,
            signInSecondFactor: (null === IO || void 0 === IO ? void 0 : IO.sign_in_second_factor) || null
          }
        }

        function oO(OO) {
          return 1e3 * Number(OO)
        }

        function vO(OO) {
          const [DO, MO, SO] = OO.split(".");
          if (void 0 === DO || void 0 === MO || void 0 === SO) return wO("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const OO = (0, TO.i)(MO);
            return OO ? JSON.parse(OO) : (wO("Failed to decode base64 JWT payload"), null)
          } catch (HO) {
            return wO("Caught error parsing JWT payload as JSON", null === HO || void 0 === HO ? void 0 : HO.toString()), null
          }
        }
        async function VO(OO, DO) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return DO;
          try {
            return await DO
          } catch (MO) {
            throw MO instanceof TO.f && function(OO) {
              let {
                code: DO
              } = OO;
              return "auth/user-disabled" === DO || "auth/user-token-expired" === DO
            }(MO) && OO.auth.currentUser === OO && await OO.auth.signOut(), MO
          }
        }
        class bO {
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
            var DO;
            if (OO) {
              const OO = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), OO
            } {
              this.errorBackoff = 3e4;
              const OO = (null !== (DO = this.user.stsTokenManager.expirationTime) && void 0 !== DO ? DO : 0) - Date.now() - 3e5;
              return Math.max(0, OO)
            }
          }
          schedule() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const DO = this.getInterval(OO);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), DO)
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
        class GO {
          constructor(OO, DO) {
            this.createdAt = OO, this.lastLoginAt = DO, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = mO(this.lastLoginAt), this.creationTime = mO(this.createdAt)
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
        async function nO(OO) {
          var DO;
          const MO = OO.auth,
            TO = await OO.getIdToken(),
            SO = await VO(OO, async function(OO, DO) {
              return qO(OO, "POST", "/v1/accounts:lookup", DO)
            }(MO, {
              idToken: TO
            }));
          AO(null === SO || void 0 === SO ? void 0 : SO.users.length, MO, "internal-error");
          const IO = SO.users[0];
          OO._notifyReloadListener(IO);
          const uO = (null === (DO = IO.providerUserInfo) || void 0 === DO ? void 0 : DO.length) ? IO.providerUserInfo.map((OO => {
            var {
              providerId: DO
            } = OO, MO = HO(OO, ["providerId"]);
            return {
              providerId: DO,
              uid: MO.rawId || "",
              displayName: MO.displayName || null,
              email: MO.email || null,
              phoneNumber: MO.phoneNumber || null,
              photoURL: MO.photoUrl || null
            }
          })) : [];
          const kO = (aO = OO.providerData, QO = uO, [...aO.filter((OO => !QO.some((DO => DO.providerId === OO.providerId)))), ...QO]);
          var aO, QO;
          const LO = OO.isAnonymous,
            gO = !(OO.email && IO.passwordHash) && !(null === kO || void 0 === kO ? void 0 : kO.length),
            zO = !!LO && gO,
            EO = {
              uid: IO.localId,
              displayName: IO.displayName || null,
              photoURL: IO.photoUrl || null,
              email: IO.email || null,
              emailVerified: IO.emailVerified || !1,
              phoneNumber: IO.phoneNumber || null,
              tenantId: IO.tenantId || null,
              providerData: kO,
              metadata: new GO(IO.createdAt, IO.lastLoginAt),
              isAnonymous: zO
            };
          Object.assign(OO, EO)
        }
        async function OD(OO) {
          const DO = (0, TO.G)(OO);
          await nO(DO), await DO.auth._persistUserIfCurrent(DO), DO.auth._notifyListenersIfCurrent(DO)
        }
        class DD {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(OO) {
            AO(OO.idToken, "internal-error"), AO("undefined" !== typeof OO.idToken, "internal-error"), AO("undefined" !== typeof OO.refreshToken, "internal-error");
            const DO = "expiresIn" in OO && "undefined" !== typeof OO.expiresIn ? Number(OO.expiresIn) : function(OO) {
              const DO = vO(OO);
              return AO(DO, "internal-error"), AO("undefined" !== typeof DO.exp, "internal-error"), AO("undefined" !== typeof DO.iat, "internal-error"), Number(DO.exp) - Number(DO.iat)
            }(OO.idToken);
            this.updateTokensAndExpiration(OO.idToken, OO.refreshToken, DO)
          }
          async getToken(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return AO(!this.accessToken || this.refreshToken, OO, "user-token-expired"), DO || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(OO, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(OO, DO) {
            const {
              accessToken: MO,
              refreshToken: SO,
              expiresIn: HO
            } = await async function(OO, DO) {
              const MO = await hO(OO, {}, (async () => {
                const MO = (0, TO.cb)({
                    grant_type: "refresh_token",
                    refresh_token: DO
                  }).slice(1),
                  {
                    tokenApiHost: SO,
                    apiKey: HO
                  } = OO.config,
                  IO = cO(OO, SO, "/v1/token", `key=${HO}`),
                  uO = await OO._getAdditionalHeaders();
                return uO["Content-Type"] = "application/x-www-form-urlencoded", fO.fetch()(IO, {
                  method: "POST",
                  headers: uO,
                  body: MO
                })
              }));
              return {
                accessToken: MO.access_token,
                expiresIn: MO.expires_in,
                refreshToken: MO.refresh_token
              }
            }(OO, DO);
            this.updateTokensAndExpiration(MO, SO, Number(HO))
          }
          updateTokensAndExpiration(OO, DO, MO) {
            this.refreshToken = DO || null, this.accessToken = OO || null, this.expirationTime = Date.now() + 1e3 * MO
          }
          static fromJSON(OO, DO) {
            const {
              refreshToken: MO,
              accessToken: TO,
              expirationTime: SO
            } = DO, HO = new DD;
            return MO && (AO("string" === typeof MO, "internal-error", {
              appName: OO
            }), HO.refreshToken = MO), TO && (AO("string" === typeof TO, "internal-error", {
              appName: OO
            }), HO.accessToken = TO), SO && (AO("number" === typeof SO, "internal-error", {
              appName: OO
            }), HO.expirationTime = SO), HO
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
            return Object.assign(new DD, this.toJSON())
          }
          _performRefresh() {
            return RO("not implemented")
          }
        }

        function MD(OO, DO) {
          AO("string" === typeof OO || "undefined" === typeof OO, "internal-error", {
            appName: DO
          })
        }
        class TD {
          constructor(OO) {
            var {
              uid: DO,
              auth: MO,
              stsTokenManager: TO
            } = OO, SO = HO(OO, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new bO(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = DO, this.auth = MO, this.stsTokenManager = TO, this.accessToken = TO.accessToken, this.displayName = SO.displayName || null, this.email = SO.email || null, this.emailVerified = SO.emailVerified || !1, this.phoneNumber = SO.phoneNumber || null, this.photoURL = SO.photoURL || null, this.isAnonymous = SO.isAnonymous || !1, this.tenantId = SO.tenantId || null, this.providerData = SO.providerData ? [...SO.providerData] : [], this.metadata = new GO(SO.createdAt || void 0, SO.lastLoginAt || void 0)
          }
          async getIdToken(OO) {
            const DO = await VO(this, this.stsTokenManager.getToken(this.auth, OO));
            return AO(DO, this.auth, "internal-error"), this.accessToken !== DO && (this.accessToken = DO, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), DO
          }
          getIdTokenResult(OO) {
            return tO(this, OO)
          }
          reload() {
            return OD(this)
          }
          _assign(OO) {
            this !== OO && (AO(this.uid === OO.uid, this.auth, "internal-error"), this.displayName = OO.displayName, this.photoURL = OO.photoURL, this.email = OO.email, this.emailVerified = OO.emailVerified, this.phoneNumber = OO.phoneNumber, this.isAnonymous = OO.isAnonymous, this.tenantId = OO.tenantId, this.providerData = OO.providerData.map((OO => Object.assign({}, OO))), this.metadata._copy(OO.metadata), this.stsTokenManager._assign(OO.stsTokenManager))
          }
          _clone(OO) {
            const DO = new TD(Object.assign(Object.assign({}, this), {
              auth: OO,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return DO.metadata._copy(this.metadata), DO
          }
          _onReload(OO) {
            AO(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = OO, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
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
            let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              MO = !1;
            OO.idToken && OO.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(OO), MO = !0), DO && await nO(this), await this.auth._persistUserIfCurrent(this), MO && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const OO = await this.getIdToken();
            return await VO(this, async function(OO, DO) {
              return qO(OO, "POST", "/v1/accounts:delete", DO)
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
          static _fromJSON(OO, DO) {
            var MO, TO, SO, HO, IO, uO, kO, aO;
            const QO = null !== (MO = DO.displayName) && void 0 !== MO ? MO : void 0,
              LO = null !== (TO = DO.email) && void 0 !== TO ? TO : void 0,
              gO = null !== (SO = DO.phoneNumber) && void 0 !== SO ? SO : void 0,
              zO = null !== (HO = DO.photoURL) && void 0 !== HO ? HO : void 0,
              EO = null !== (IO = DO.tenantId) && void 0 !== IO ? IO : void 0,
              PO = null !== (uO = DO._redirectEventId) && void 0 !== uO ? uO : void 0,
              xO = null !== (kO = DO.createdAt) && void 0 !== kO ? kO : void 0,
              XO = null !== (aO = DO.lastLoginAt) && void 0 !== aO ? aO : void 0,
              {
                uid: pO,
                emailVerified: wO,
                isAnonymous: CO,
                providerData: ZO,
                stsTokenManager: KO
              } = DO;
            AO(pO && KO, OO, "internal-error");
            const UO = DD.fromJSON(this.name, KO);
            AO("string" === typeof pO, OO, "internal-error"), MD(QO, OO.name), MD(LO, OO.name), AO("boolean" === typeof wO, OO, "internal-error"), AO("boolean" === typeof CO, OO, "internal-error"), MD(gO, OO.name), MD(zO, OO.name), MD(EO, OO.name), MD(PO, OO.name), MD(xO, OO.name), MD(XO, OO.name);
            const sO = new TD({
              uid: pO,
              auth: OO,
              email: LO,
              emailVerified: wO,
              displayName: QO,
              isAnonymous: CO,
              photoURL: zO,
              phoneNumber: gO,
              tenantId: EO,
              stsTokenManager: UO,
              createdAt: xO,
              lastLoginAt: XO
            });
            return ZO && Array.isArray(ZO) && (sO.providerData = ZO.map((OO => Object.assign({}, OO)))), PO && (sO._redirectEventId = PO), sO
          }
          static async _fromIdTokenResponse(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const TO = new DD;
            TO.updateFromServerResponse(DO);
            const SO = new TD({
              uid: DO.localId,
              auth: OO,
              stsTokenManager: TO,
              isAnonymous: MO
            });
            return await nO(SO), SO
          }
        }
        const SD = new Map;

        function HD(OO) {
          jO(OO instanceof Function, "Expected a class definition");
          let DO = SD.get(OO);
          return DO ? (jO(DO instanceof OO, "Instance stored in cache mismatched with class"), DO) : (DO = new OO, SD.set(OO, DO), DO)
        }
        class ID {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(OO, DO) {
            this.storage[OO] = DO
          }
          async _get(OO) {
            const DO = this.storage[OO];
            return void 0 === DO ? null : DO
          }
          async _remove(OO) {
            delete this.storage[OO]
          }
          _addListener(OO, DO) {}
          _removeListener(OO, DO) {}
        }
        ID.type = "NONE";
        const uD = ID;

        function kD(OO, DO, MO) {
          return `firebase:${OO}:${DO}:${MO}`
        }
        class aD {
          constructor(OO, DO, MO) {
            this.persistence = OO, this.auth = DO, this.userKey = MO;
            const {
              config: TO,
              name: SO
            } = this.auth;
            this.fullUserKey = kD(this.userKey, TO.apiKey, SO), this.fullPersistenceKey = kD("persistence", TO.apiKey, SO), this.boundEventHandler = DO._onStorageEvent.bind(DO), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(OO) {
            return this.persistence._set(this.fullUserKey, OO.toJSON())
          }
          async getCurrentUser() {
            const OO = await this.persistence._get(this.fullUserKey);
            return OO ? TD._fromJSON(this.auth, OO) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(OO) {
            if (this.persistence === OO) return;
            const DO = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = OO, DO ? this.setCurrentUser(DO) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!DO.length) return new aD(HD(uD), OO, MO);
            const TO = (await Promise.all(DO.map((async OO => {
              if (await OO._isAvailable()) return OO
            })))).filter((OO => OO));
            let SO = TO[0] || HD(uD);
            const HO = kD(MO, OO.config.apiKey, OO.name);
            let IO = null;
            for (const aO of DO) try {
              const DO = await aO._get(HO);
              if (DO) {
                const MO = TD._fromJSON(OO, DO);
                aO !== SO && (IO = MO), SO = aO;
                break
              }
            } catch (kO) {}
            const uO = TO.filter((OO => OO._shouldAllowMigration));
            return SO._shouldAllowMigration && uO.length ? (SO = uO[0], IO && await SO._set(HO, IO.toJSON()), await Promise.all(DO.map((async OO => {
              if (OO !== SO) try {
                await OO._remove(HO)
              } catch (kO) {}
            }))), new aD(SO, OO, MO)) : new aD(SO, OO, MO)
          }
        }

        function QD(OO) {
          const DO = OO.toLowerCase();
          if (DO.includes("opera/") || DO.includes("opr/") || DO.includes("opios/")) return "Opera";
          if (ED(DO)) return "IEMobile";
          if (DO.includes("msie") || DO.includes("trident/")) return "IE";
          if (DO.includes("edge/")) return "Edge";
          if (LD(DO)) return "Firefox";
          if (DO.includes("silk/")) return "Silk";
          if (xD(DO)) return "Blackberry";
          if (XD(DO)) return "Webos";
          if (gD(DO)) return "Safari";
          if ((DO.includes("chrome/") || zD(DO)) && !DO.includes("edge/")) return "Chrome";
          if (PD(DO)) return "Android";
          {
            const DO = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              MO = OO.match(DO);
            if (2 === (null === MO || void 0 === MO ? void 0 : MO.length)) return MO[1]
          }
          return "Other"
        }

        function LD() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.H)();
          return /firefox\//i.test(OO)
        }

        function gD() {
          const OO = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.H)()).toLowerCase();
          return OO.includes("safari/") && !OO.includes("chrome/") && !OO.includes("crios/") && !OO.includes("android")
        }

        function zD() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.H)();
          return /crios\//i.test(OO)
        }

        function ED() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.H)();
          return /iemobile/i.test(OO)
        }

        function PD() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.H)();
          return /android/i.test(OO)
        }

        function xD() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.H)();
          return /blackberry/i.test(OO)
        }

        function XD() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.H)();
          return /webos/i.test(OO)
        }

        function pD() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.H)();
          return /iphone|ipad|ipod/i.test(OO) || /macintosh/i.test(OO) && /mobile/i.test(OO)
        }

        function wD() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.H)();
          return pD(OO) || PD(OO) || XD(OO) || xD(OO) || /windows phone/i.test(OO) || ED(OO)
        }

        function CD(OO) {
          let DO, MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (OO) {
            case "Browser":
              DO = QD((0, TO.H)());
              break;
            case "Worker":
              DO = `${QD((0,TO.H)())}-${OO}`;
              break;
            default:
              DO = OO
          }
          const HO = MO.length ? MO.join(",") : "FirebaseCore-web";
          return `${DO}/JsCore/${SO.c}/${HO}`
        }
        async function ZD(OO, DO) {
          return qO(OO, "GET", "/v2/recaptchaConfig", dO(OO, DO))
        }

        function KD(OO) {
          return void 0 !== OO && void 0 !== OO.getResponse
        }

        function UD(OO) {
          return void 0 !== OO && void 0 !== OO.enterprise
        }
        class sD {
          constructor(OO) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === OO.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = OO.recaptchaKey.split("/")[3], this.emailPasswordEnabled = OO.recaptchaEnforcementState.some((OO => "EMAIL_PASSWORD_PROVIDER" === OO.provider && "OFF" !== OO.enforcementState))
          }
        }

        function AD(OO) {
          return new Promise(((DO, MO) => {
            const TO = document.createElement("script");
            TO.setAttribute("src", OO), TO.onload = DO, TO.onerror = OO => {
                const DO = ZO("internal-error");
                DO.customData = OO, MO(DO)
              }, TO.type = "text/javascript", TO.charset = "UTF-8",
              function() {
                var OO, DO;
                return null !== (DO = null === (OO = document.getElementsByTagName("head")) || void 0 === OO ? void 0 : OO[0]) && void 0 !== DO ? DO : document
              }().appendChild(TO)
          }))
        }

        function RD(OO) {
          return `__${OO}${Math.floor(1e6*Math.random())}`
        }
        class jD {
          constructor(OO) {
            this.type = "recaptcha-enterprise", this.auth = YD(OO)
          }
          async verify() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function MO(DO, MO, TO) {
              const SO = window.grecaptcha;
              UD(SO) ? SO.enterprise.ready((() => {
                SO.enterprise.execute(DO, {
                  action: OO
                }).then((OO => {
                  MO(OO)
                })).catch((() => {
                  MO("NO_RECAPTCHA")
                }))
              })) : TO(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((OO, TO) => {
              (async function(OO) {
                if (!DO) {
                  if (null == OO.tenantId && null != OO._agentRecaptchaConfig) return OO._agentRecaptchaConfig.siteKey;
                  if (null != OO.tenantId && void 0 !== OO._tenantRecaptchaConfigs[OO.tenantId]) return OO._tenantRecaptchaConfigs[OO.tenantId].siteKey
                }
                return new Promise((async (DO, MO) => {
                  ZD(OO, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((TO => {
                    if (void 0 !== TO.recaptchaKey) {
                      const MO = new sD(TO);
                      return null == OO.tenantId ? OO._agentRecaptchaConfig = MO : OO._tenantRecaptchaConfigs[OO.tenantId] = MO, DO(MO.siteKey)
                    }
                    MO(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((OO => {
                    MO(OO)
                  }))
                }))
              })(this.auth).then((SO => {
                if (!DO && UD(window.grecaptcha)) MO(SO, OO, TO);
                else {
                  if ("undefined" === typeof window) return void TO(new Error("RecaptchaVerifier is only supported in browser"));
                  AD("https://www.google.com/recaptcha/enterprise.js?render=" + SO).then((() => {
                    MO(SO, OO, TO)
                  })).catch((OO => {
                    TO(OO)
                  }))
                }
              })).catch((OO => {
                TO(OO)
              }))
            }))
          }
        }
        async function eD(OO, DO, MO) {
          let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const SO = new jD(OO);
          let HO;
          try {
            HO = await SO.verify(MO)
          } catch (uO) {
            HO = await SO.verify(MO, !0)
          }
          const IO = Object.assign({}, DO);
          return TO ? Object.assign(IO, {
            captchaResp: HO
          }) : Object.assign(IO, {
            captchaResponse: HO
          }), Object.assign(IO, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(IO, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), IO
        }
        class yD {
          constructor(OO) {
            this.auth = OO, this.queue = []
          }
          pushCallback(OO, DO) {
            const MO = DO => new Promise(((MO, TO) => {
              try {
                MO(OO(DO))
              } catch (SO) {
                TO(SO)
              }
            }));
            MO.onAbort = DO, this.queue.push(MO);
            const TO = this.queue.length - 1;
            return () => {
              this.queue[TO] = () => Promise.resolve()
            }
          }
          async runMiddleware(OO) {
            if (this.auth.currentUser === OO) return;
            const DO = [];
            try {
              for (const MO of this.queue) await MO(OO), MO.onAbort && DO.push(MO.onAbort)
            } catch (MO) {
              DO.reverse();
              for (const OO of DO) try {
                OO()
              } catch (TO) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === MO || void 0 === MO ? void 0 : MO.message
              })
            }
          }
        }
        class iD {
          constructor(OO, DO, MO, TO) {
            this.app = OO, this.heartbeatServiceProvider = DO, this.appCheckServiceProvider = MO, this.config = TO, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new WD(this), this.idTokenSubscription = new WD(this), this.beforeStateQueue = new yD(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = xO, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = OO.name, this.clientVersion = TO.sdkClientVersion
          }
          _initializeWithPersistence(OO, DO) {
            return DO && (this._popupRedirectResolver = HD(DO)), this._initializationPromise = this.queue((async () => {
              var MO, TO;
              if (!this._deleted && (this.persistenceManager = await aD.create(this, OO), !this._deleted)) {
                if (null === (MO = this._popupRedirectResolver) || void 0 === MO ? void 0 : MO._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (SO) {}
                await this.initializeCurrentUser(DO), this.lastNotifiedUid = (null === (TO = this.currentUser) || void 0 === TO ? void 0 : TO.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const OO = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || OO ? this.currentUser && OO && this.currentUser.uid === OO.uid ? (this._currentUser._assign(OO), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(OO, !0) : void 0
          }
          async initializeCurrentUser(OO) {
            var DO;
            const MO = await this.assertedPersistence.getCurrentUser();
            let TO = MO,
              SO = !1;
            if (OO && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const MO = null === (DO = this.redirectUser) || void 0 === DO ? void 0 : DO._redirectEventId,
                HO = null === TO || void 0 === TO ? void 0 : TO._redirectEventId,
                IO = await this.tryRedirectSignIn(OO);
              MO && MO !== HO || !(null === IO || void 0 === IO ? void 0 : IO.user) || (TO = IO.user, SO = !0)
            }
            if (!TO) return this.directlySetCurrentUser(null);
            if (!TO._redirectEventId) {
              if (SO) try {
                await this.beforeStateQueue.runMiddleware(TO)
              } catch (HO) {
                TO = MO, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(HO)))
              }
              return TO ? this.reloadAndSetCurrentUserOrClear(TO) : this.directlySetCurrentUser(null)
            }
            return AO(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === TO._redirectEventId ? this.directlySetCurrentUser(TO) : this.reloadAndSetCurrentUserOrClear(TO)
          }
          async tryRedirectSignIn(OO) {
            let DO = null;
            try {
              DO = await this._popupRedirectResolver._completeRedirectFn(this, OO, !0)
            } catch (MO) {
              await this._setRedirectUser(null)
            }
            return DO
          }
          async reloadAndSetCurrentUserOrClear(OO) {
            try {
              await nO(OO)
            } catch (DO) {
              if ("auth/network-request-failed" !== (null === DO || void 0 === DO ? void 0 : DO.code)) return this.directlySetCurrentUser(null)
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
            const DO = OO ? (0, TO.G)(OO) : null;
            return DO && AO(DO.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(DO && DO._clone(this))
          }
          async _updateCurrentUser(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return OO && AO(this.tenantId === OO.tenantId, this, "tenant-id-mismatch"), DO || await this.beforeStateQueue.runMiddleware(OO), this.queue((async () => {
              await this.directlySetCurrentUser(OO), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(OO) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(HD(OO))
            }))
          }
          async initializeRecaptchaConfig() {
            const OO = await ZD(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              DO = new sD(OO);
            if (null == this.tenantId ? this._agentRecaptchaConfig = DO : this._tenantRecaptchaConfigs[this.tenantId] = DO, DO.emailPasswordEnabled) {
              new jD(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(OO) {
            this._errorFactory = new TO.c("auth", "Firebase", OO())
          }
          onAuthStateChanged(OO, DO, MO) {
            return this.registerStateListener(this.authStateSubscription, OO, DO, MO)
          }
          beforeAuthStateChanged(OO, DO) {
            return this.beforeStateQueue.pushCallback(OO, DO)
          }
          onIdTokenChanged(OO, DO, MO) {
            return this.registerStateListener(this.idTokenSubscription, OO, DO, MO)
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
          async _setRedirectUser(OO, DO) {
            const MO = await this.getOrInitRedirectPersistenceManager(DO);
            return null === OO ? MO.removeCurrentUser() : MO.setCurrentUser(OO)
          }
          async getOrInitRedirectPersistenceManager(OO) {
            if (!this.redirectPersistenceManager) {
              const DO = OO && HD(OO) || this._popupRedirectResolver;
              AO(DO, this, "argument-error"), this.redirectPersistenceManager = await aD.create(this, [HD(DO._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(OO) {
            var DO, MO;
            return this._isInitialized && await this.queue((async () => {})), (null === (DO = this._currentUser) || void 0 === DO ? void 0 : DO._redirectEventId) === OO ? this._currentUser : (null === (MO = this.redirectUser) || void 0 === MO ? void 0 : MO._redirectEventId) === OO ? this.redirectUser : null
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
            var OO, DO;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const MO = null !== (DO = null === (OO = this.currentUser) || void 0 === OO ? void 0 : OO.uid) && void 0 !== DO ? DO : null;
            this.lastNotifiedUid !== MO && (this.lastNotifiedUid = MO, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(OO, DO, MO, TO) {
            if (this._deleted) return () => {};
            const SO = "function" === typeof DO ? DO : DO.next.bind(DO),
              HO = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return AO(HO, this, "internal-error"), HO.then((() => SO(this.currentUser))), "function" === typeof DO ? OO.addObserver(DO, MO, TO) : OO.addObserver(DO)
          }
          async directlySetCurrentUser(OO) {
            this.currentUser && this.currentUser !== OO && this._currentUser._stopProactiveRefresh(), OO && this.isProactiveRefreshEnabled && OO._startProactiveRefresh(), this.currentUser = OO, OO ? await this.assertedPersistence.setCurrentUser(OO) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(OO) {
            return this.operations = this.operations.then(OO, OO), this.operations
          }
          get assertedPersistence() {
            return AO(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(OO) {
            OO && !this.frameworks.includes(OO) && (this.frameworks.push(OO), this.frameworks.sort(), this.clientVersion = CD(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var OO;
            const DO = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (DO["X-Firebase-gmpid"] = this.app.options.appId);
            const MO = await (null === (OO = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === OO ? void 0 : OO.getHeartbeatsHeader());
            MO && (DO["X-Firebase-Client"] = MO);
            const TO = await this._getAppCheckToken();
            return TO && (DO["X-Firebase-AppCheck"] = TO), DO
          }
          async _getAppCheckToken() {
            var OO;
            const DO = await (null === (OO = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === OO ? void 0 : OO.getToken());
            return (null === DO || void 0 === DO ? void 0 : DO.error) && function(OO) {
              if (pO.logLevel <= IO.e.WARN) {
                for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
                pO.warn(`Auth (${SO.c}): ${OO}`, ...MO)
              }
            }(`Error while retrieving App Check token: ${DO.error}`), null === DO || void 0 === DO ? void 0 : DO.token
          }
        }

        function YD(OO) {
          return (0, TO.G)(OO)
        }
        class WD {
          constructor(OO) {
            this.auth = OO, this.observer = null, this.addObserver = (0, TO.q)((OO => this.observer = OO))
          }
          get next() {
            return AO(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function fD(OO, DO) {
          const MO = (0, SO.v)(OO, "auth");
          if (MO.isInitialized()) {
            const OO = MO.getImmediate(),
              SO = MO.getOptions();
            if ((0, TO.s)(SO, null !== DO && void 0 !== DO ? DO : {})) return OO;
            CO(OO, "already-initialized")
          }
          return MO.initialize({
            options: DO
          })
        }

        function ND(OO, DO, MO) {
          const TO = YD(OO);
          AO(TO._canInitEmulator, TO, "emulator-config-failed"), AO(/^https?:\/\//.test(DO), TO, "invalid-emulator-scheme");
          const SO = !!(null === MO || void 0 === MO ? void 0 : MO.disableWarnings),
            HO = lD(DO),
            {
              host: IO,
              port: uO
            } = function(OO) {
              const DO = lD(OO),
                MO = /(\/\/)?([^?#/]+)/.exec(OO.substr(DO.length));
              if (!MO) return {
                host: "",
                port: null
              };
              const TO = MO[2].split("@").pop() || "",
                SO = /^(\[[^\]]+\])(:|$)/.exec(TO);
              if (SO) {
                const OO = SO[1];
                return {
                  host: OO,
                  port: dD(TO.substr(OO.length + 1))
                }
              } {
                const [OO, DO] = TO.split(":");
                return {
                  host: OO,
                  port: dD(DO)
                }
              }
            }(DO),
            kO = null === uO ? "" : `:${uO}`;
          TO.config.emulator = {
            url: `${HO}//${IO}${kO}/`
          }, TO.settings.appVerificationDisabledForTesting = !0, TO.emulatorConfig = Object.freeze({
            host: IO,
            port: uO,
            protocol: HO.replace(":", ""),
            options: Object.freeze({
              disableWarnings: SO
            })
          }), SO || function() {
            function OO() {
              const OO = document.createElement("p"),
                DO = OO.style;
              OO.innerText = "Running in emulator mode. Do not use with production credentials.", DO.position = "fixed", DO.width = "100%", DO.backgroundColor = "#ffffff", DO.border = ".1em solid #000000", DO.color = "#b50000", DO.bottom = "0px", DO.left = "0px", DO.margin = "0px", DO.zIndex = "10000", DO.textAlign = "center", OO.classList.add("firebase-emulator-warning"), document.body.appendChild(OO)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", OO) : OO())
          }()
        }

        function lD(OO) {
          const DO = OO.indexOf(":");
          return DO < 0 ? "" : OO.substr(0, DO + 1)
        }

        function dD(OO) {
          if (!OO) return null;
          const DO = Number(OO);
          return isNaN(DO) ? null : DO
        }
        class qD {
          constructor(OO, DO) {
            this.providerId = OO, this.signInMethod = DO
          }
          toJSON() {
            return RO("not implemented")
          }
          _getIdTokenResponse(OO) {
            return RO("not implemented")
          }
          _linkToIdToken(OO, DO) {
            return RO("not implemented")
          }
          _getReauthenticationResolver(OO) {
            return RO("not implemented")
          }
        }
        async function hD(OO, DO) {
          return qO(OO, "POST", "/v1/accounts:resetPassword", dO(OO, DO))
        }
        async function rD(OO, DO) {
          return qO(OO, "POST", "/v1/accounts:update", DO)
        }
        async function cD(OO, DO) {
          return rO(OO, "POST", "/v1/accounts:signInWithPassword", dO(OO, DO))
        }
        async function JD(OO, DO) {
          return qO(OO, "POST", "/v1/accounts:sendOobCode", dO(OO, DO))
        }
        async function BD(OO, DO) {
          return JD(OO, DO)
        }
        async function mD(OO, DO) {
          return JD(OO, DO)
        }
        class FD extends qD {
          constructor(OO, DO, MO) {
            let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", MO), this._email = OO, this._password = DO, this._tenantId = TO
          }
          static _fromEmailAndPassword(OO, DO) {
            return new FD(OO, DO, "password")
          }
          static _fromEmailAndCode(OO, DO) {
            return new FD(OO, DO, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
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
            const DO = "string" === typeof OO ? JSON.parse(OO) : OO;
            if ((null === DO || void 0 === DO ? void 0 : DO.email) && (null === DO || void 0 === DO ? void 0 : DO.password)) {
              if ("password" === DO.signInMethod) return this._fromEmailAndPassword(DO.email, DO.password);
              if ("emailLink" === DO.signInMethod) return this._fromEmailAndCode(DO.email, DO.password, DO.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(OO) {
            var DO;
            switch (this.signInMethod) {
              case "password":
                const MO = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (DO = OO._getRecaptchaConfig()) || void 0 === DO ? void 0 : DO.emailPasswordEnabled) {
                  const DO = await eD(OO, MO, "signInWithPassword");
                  return cD(OO, DO)
                }
                return cD(OO, MO).catch((async DO => {
                  if ("auth/missing-recaptcha-token" === DO.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const DO = await eD(OO, MO, "signInWithPassword");
                    return cD(OO, DO)
                  }
                  return Promise.reject(DO)
                }));
              case "emailLink":
                return async function(OO, DO) {
                  return rO(OO, "POST", "/v1/accounts:signInWithEmailLink", dO(OO, DO))
                }(OO, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                CO(OO, "internal-error")
            }
          }
          async _linkToIdToken(OO, DO) {
            switch (this.signInMethod) {
              case "password":
                return rD(OO, {
                  idToken: DO,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(OO, DO) {
                  return rO(OO, "POST", "/v1/accounts:signInWithEmailLink", dO(OO, DO))
                }(OO, {
                  idToken: DO,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                CO(OO, "internal-error")
            }
          }
          _getReauthenticationResolver(OO) {
            return this._getIdTokenResponse(OO)
          }
        }
        async function tD(OO, DO) {
          return rO(OO, "POST", "/v1/accounts:signInWithIdp", dO(OO, DO))
        }
        class oD extends qD {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(OO) {
            const DO = new oD(OO.providerId, OO.signInMethod);
            return OO.idToken || OO.accessToken ? (OO.idToken && (DO.idToken = OO.idToken), OO.accessToken && (DO.accessToken = OO.accessToken), OO.nonce && !OO.pendingToken && (DO.nonce = OO.nonce), OO.pendingToken && (DO.pendingToken = OO.pendingToken)) : OO.oauthToken && OO.oauthTokenSecret ? (DO.accessToken = OO.oauthToken, DO.secret = OO.oauthTokenSecret) : CO("argument-error"), DO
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
            const DO = "string" === typeof OO ? JSON.parse(OO) : OO,
              {
                providerId: MO,
                signInMethod: TO
              } = DO,
              SO = HO(DO, ["providerId", "signInMethod"]);
            if (!MO || !TO) return null;
            const IO = new oD(MO, TO);
            return IO.idToken = SO.idToken || void 0, IO.accessToken = SO.accessToken || void 0, IO.secret = SO.secret, IO.nonce = SO.nonce, IO.pendingToken = SO.pendingToken || null, IO
          }
          _getIdTokenResponse(OO) {
            return tD(OO, this.buildRequest())
          }
          _linkToIdToken(OO, DO) {
            const MO = this.buildRequest();
            return MO.idToken = DO, tD(OO, MO)
          }
          _getReauthenticationResolver(OO) {
            const DO = this.buildRequest();
            return DO.autoCreate = !1, tD(OO, DO)
          }
          buildRequest() {
            const OO = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) OO.pendingToken = this.pendingToken;
            else {
              const DO = {};
              this.idToken && (DO.id_token = this.idToken), this.accessToken && (DO.access_token = this.accessToken), this.secret && (DO.oauth_token_secret = this.secret), DO.providerId = this.providerId, this.nonce && !this.pendingToken && (DO.nonce = this.nonce), OO.postBody = (0, TO.cb)(DO)
            }
            return OO
          }
        }
        const vD = {
          USER_NOT_FOUND: "user-not-found"
        };
        class VD extends qD {
          constructor(OO) {
            super("phone", "phone"), this.params = OO
          }
          static _fromVerification(OO, DO) {
            return new VD({
              verificationId: OO,
              verificationCode: DO
            })
          }
          static _fromTokenResponse(OO, DO) {
            return new VD({
              phoneNumber: OO,
              temporaryProof: DO
            })
          }
          _getIdTokenResponse(OO) {
            return async function(OO, DO) {
              return rO(OO, "POST", "/v1/accounts:signInWithPhoneNumber", dO(OO, DO))
            }(OO, this._makeVerificationRequest())
          }
          _linkToIdToken(OO, DO) {
            return async function(OO, DO) {
              const MO = await rO(OO, "POST", "/v1/accounts:signInWithPhoneNumber", dO(OO, DO));
              if (MO.temporaryProof) throw BO(OO, "account-exists-with-different-credential", MO);
              return MO
            }(OO, Object.assign({
              idToken: DO
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(OO) {
            return async function(OO, DO) {
              return rO(OO, "POST", "/v1/accounts:signInWithPhoneNumber", dO(OO, Object.assign(Object.assign({}, DO), {
                operation: "REAUTH"
              })), vD)
            }(OO, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: OO,
              phoneNumber: DO,
              verificationId: MO,
              verificationCode: TO
            } = this.params;
            return OO && DO ? {
              temporaryProof: OO,
              phoneNumber: DO
            } : {
              sessionInfo: MO,
              code: TO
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
              verificationId: DO,
              verificationCode: MO,
              phoneNumber: TO,
              temporaryProof: SO
            } = OO;
            return MO || DO || TO || SO ? new VD({
              verificationId: DO,
              verificationCode: MO,
              phoneNumber: TO,
              temporaryProof: SO
            }) : null
          }
        }
        class bD {
          constructor(OO) {
            var DO, MO, SO, HO, IO, uO;
            const kO = (0, TO.ab)((0, TO.u)(OO)),
              aO = null !== (DO = kO.apiKey) && void 0 !== DO ? DO : null,
              QO = null !== (MO = kO.oobCode) && void 0 !== MO ? MO : null,
              LO = function(OO) {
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
              }(null !== (SO = kO.mode) && void 0 !== SO ? SO : null);
            AO(aO && QO && LO, "argument-error"), this.apiKey = aO, this.operation = LO, this.code = QO, this.continueUrl = null !== (HO = kO.continueUrl) && void 0 !== HO ? HO : null, this.languageCode = null !== (IO = kO.languageCode) && void 0 !== IO ? IO : null, this.tenantId = null !== (uO = kO.tenantId) && void 0 !== uO ? uO : null
          }
          static parseLink(OO) {
            const DO = function(OO) {
              const DO = (0, TO.ab)((0, TO.u)(OO)).link,
                MO = DO ? (0, TO.ab)((0, TO.u)(DO)).deep_link_id : null,
                SO = (0, TO.ab)((0, TO.u)(OO)).deep_link_id;
              return (SO ? (0, TO.ab)((0, TO.u)(SO)).link : null) || SO || MO || DO || OO
            }(OO);
            try {
              return new bD(DO)
            } catch (MO) {
              return null
            }
          }
        }

        function GD(OO) {
          return bD.parseLink(OO)
        }
        class nD {
          constructor() {
            this.providerId = nD.PROVIDER_ID
          }
          static credential(OO, DO) {
            return FD._fromEmailAndPassword(OO, DO)
          }
          static credentialWithLink(OO, DO) {
            const MO = bD.parseLink(DO);
            return AO(MO, "argument-error"), FD._fromEmailAndCode(OO, MO.code, MO.tenantId)
          }
        }
        nD.PROVIDER_ID = "password", nD.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", nD.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class OM {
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
        class DM extends OM {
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
        class MM extends DM {
          static credentialFromJSON(OO) {
            const DO = "string" === typeof OO ? JSON.parse(OO) : OO;
            return AO("providerId" in DO && "signInMethod" in DO, "argument-error"), oD._fromParams(DO)
          }
          credential(OO) {
            return this._credential(Object.assign(Object.assign({}, OO), {
              nonce: OO.rawNonce
            }))
          }
          _credential(OO) {
            return AO(OO.idToken || OO.accessToken, "argument-error"), oD._fromParams(Object.assign(Object.assign({}, OO), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(OO) {
            return MM.oauthCredentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return MM.oauthCredentialFromTaggedObject(OO.customData || {})
          }
          static oauthCredentialFromTaggedObject(OO) {
            let {
              _tokenResponse: DO
            } = OO;
            if (!DO) return null;
            const {
              oauthIdToken: MO,
              oauthAccessToken: TO,
              oauthTokenSecret: SO,
              pendingToken: HO,
              nonce: IO,
              providerId: uO
            } = DO;
            if (!TO && !SO && !MO && !HO) return null;
            if (!uO) return null;
            try {
              return new MM(uO)._credential({
                idToken: MO,
                accessToken: TO,
                nonce: IO,
                pendingToken: HO
              })
            } catch (kO) {
              return null
            }
          }
        }
        class TM extends DM {
          constructor() {
            super("facebook.com")
          }
          static credential(OO) {
            return oD._fromParams({
              providerId: TM.PROVIDER_ID,
              signInMethod: TM.FACEBOOK_SIGN_IN_METHOD,
              accessToken: OO
            })
          }
          static credentialFromResult(OO) {
            return TM.credentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return TM.credentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromTaggedObject(OO) {
            let {
              _tokenResponse: DO
            } = OO;
            if (!DO || !("oauthAccessToken" in DO)) return null;
            if (!DO.oauthAccessToken) return null;
            try {
              return TM.credential(DO.oauthAccessToken)
            } catch (MO) {
              return null
            }
          }
        }
        TM.FACEBOOK_SIGN_IN_METHOD = "facebook.com", TM.PROVIDER_ID = "facebook.com";
        class SM extends DM {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(OO, DO) {
            return oD._fromParams({
              providerId: SM.PROVIDER_ID,
              signInMethod: SM.GOOGLE_SIGN_IN_METHOD,
              idToken: OO,
              accessToken: DO
            })
          }
          static credentialFromResult(OO) {
            return SM.credentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return SM.credentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromTaggedObject(OO) {
            let {
              _tokenResponse: DO
            } = OO;
            if (!DO) return null;
            const {
              oauthIdToken: MO,
              oauthAccessToken: TO
            } = DO;
            if (!MO && !TO) return null;
            try {
              return SM.credential(MO, TO)
            } catch (SO) {
              return null
            }
          }
        }
        SM.GOOGLE_SIGN_IN_METHOD = "google.com", SM.PROVIDER_ID = "google.com";
        class HM extends DM {
          constructor() {
            super("github.com")
          }
          static credential(OO) {
            return oD._fromParams({
              providerId: HM.PROVIDER_ID,
              signInMethod: HM.GITHUB_SIGN_IN_METHOD,
              accessToken: OO
            })
          }
          static credentialFromResult(OO) {
            return HM.credentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return HM.credentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromTaggedObject(OO) {
            let {
              _tokenResponse: DO
            } = OO;
            if (!DO || !("oauthAccessToken" in DO)) return null;
            if (!DO.oauthAccessToken) return null;
            try {
              return HM.credential(DO.oauthAccessToken)
            } catch (MO) {
              return null
            }
          }
        }
        HM.GITHUB_SIGN_IN_METHOD = "github.com", HM.PROVIDER_ID = "github.com";
        class IM extends qD {
          constructor(OO, DO) {
            super(OO, OO), this.pendingToken = DO
          }
          _getIdTokenResponse(OO) {
            return tD(OO, this.buildRequest())
          }
          _linkToIdToken(OO, DO) {
            const MO = this.buildRequest();
            return MO.idToken = DO, tD(OO, MO)
          }
          _getReauthenticationResolver(OO) {
            const DO = this.buildRequest();
            return DO.autoCreate = !1, tD(OO, DO)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(OO) {
            const DO = "string" === typeof OO ? JSON.parse(OO) : OO,
              {
                providerId: MO,
                signInMethod: TO,
                pendingToken: SO
              } = DO;
            return MO && TO && SO && MO === TO ? new IM(MO, SO) : null
          }
          static _create(OO, DO) {
            return new IM(OO, DO)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class uM extends OM {
          constructor(OO) {
            AO(OO.startsWith("saml."), "argument-error"), super(OO)
          }
          static credentialFromResult(OO) {
            return uM.samlCredentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return uM.samlCredentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromJSON(OO) {
            const DO = IM.fromJSON(OO);
            return AO(DO, "argument-error"), DO
          }
          static samlCredentialFromTaggedObject(OO) {
            let {
              _tokenResponse: DO
            } = OO;
            if (!DO) return null;
            const {
              pendingToken: MO,
              providerId: TO
            } = DO;
            if (!MO || !TO) return null;
            try {
              return IM._create(TO, MO)
            } catch (SO) {
              return null
            }
          }
        }
        class kM extends DM {
          constructor() {
            super("twitter.com")
          }
          static credential(OO, DO) {
            return oD._fromParams({
              providerId: kM.PROVIDER_ID,
              signInMethod: kM.TWITTER_SIGN_IN_METHOD,
              oauthToken: OO,
              oauthTokenSecret: DO
            })
          }
          static credentialFromResult(OO) {
            return kM.credentialFromTaggedObject(OO)
          }
          static credentialFromError(OO) {
            return kM.credentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromTaggedObject(OO) {
            let {
              _tokenResponse: DO
            } = OO;
            if (!DO) return null;
            const {
              oauthAccessToken: MO,
              oauthTokenSecret: TO
            } = DO;
            if (!MO || !TO) return null;
            try {
              return kM.credential(MO, TO)
            } catch (SO) {
              return null
            }
          }
        }
        async function aM(OO, DO) {
          return rO(OO, "POST", "/v1/accounts:signUp", dO(OO, DO))
        }
        kM.TWITTER_SIGN_IN_METHOD = "twitter.com", kM.PROVIDER_ID = "twitter.com";
        class QM {
          constructor(OO) {
            this.user = OO.user, this.providerId = OO.providerId, this._tokenResponse = OO._tokenResponse, this.operationType = OO.operationType
          }
          static async _fromIdTokenResponse(OO, DO, MO) {
            let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const SO = await TD._fromIdTokenResponse(OO, MO, TO),
              HO = LM(MO);
            return new QM({
              user: SO,
              providerId: HO,
              _tokenResponse: MO,
              operationType: DO
            })
          }
          static async _forOperation(OO, DO, MO) {
            await OO._updateTokensIfNecessary(MO, !0);
            const TO = LM(MO);
            return new QM({
              user: OO,
              providerId: TO,
              _tokenResponse: MO,
              operationType: DO
            })
          }
        }

        function LM(OO) {
          return OO.providerId ? OO.providerId : "phoneNumber" in OO ? "phone" : null
        }
        async function gM(OO) {
          var DO;
          const MO = YD(OO);
          if (await MO._initializationPromise, null === (DO = MO.currentUser) || void 0 === DO ? void 0 : DO.isAnonymous) return new QM({
            user: MO.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const TO = await aM(MO, {
              returnSecureToken: !0
            }),
            SO = await QM._fromIdTokenResponse(MO, "signIn", TO, !0);
          return await MO._updateCurrentUser(SO.user), SO
        }
        class zM extends TO.f {
          constructor(OO, DO, MO, TO) {
            var SO;
            super(DO.code, DO.message), this.operationType = MO, this.user = TO, Object.setPrototypeOf(this, zM.prototype), this.customData = {
              appName: OO.name,
              tenantId: null !== (SO = OO.tenantId) && void 0 !== SO ? SO : void 0,
              _serverResponse: DO.customData._serverResponse,
              operationType: MO
            }
          }
          static _fromErrorAndOperation(OO, DO, MO, TO) {
            return new zM(OO, DO, MO, TO)
          }
        }

        function EM(OO, DO, MO, TO) {
          return ("reauthenticate" === DO ? MO._getReauthenticationResolver(OO) : MO._getIdTokenResponse(OO)).catch((MO => {
            if ("auth/multi-factor-auth-required" === MO.code) throw zM._fromErrorAndOperation(OO, MO, DO, TO);
            throw MO
          }))
        }

        function PM(OO) {
          return new Set(OO.map((OO => {
            let {
              providerId: DO
            } = OO;
            return DO
          })).filter((OO => !!OO)))
        }
        async function xM(OO, DO) {
          const MO = (0, TO.G)(OO);
          await pM(!0, MO, DO);
          const {
            providerUserInfo: SO
          } = await async function(OO, DO) {
            return qO(OO, "POST", "/v1/accounts:update", DO)
          }(MO.auth, {
            idToken: await MO.getIdToken(),
            deleteProvider: [DO]
          }), HO = PM(SO || []);
          return MO.providerData = MO.providerData.filter((OO => HO.has(OO.providerId))), HO.has("phone") || (MO.phoneNumber = null), await MO.auth._persistUserIfCurrent(MO), MO
        }
        async function XM(OO, DO) {
          let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const TO = await VO(OO, DO._linkToIdToken(OO.auth, await OO.getIdToken()), MO);
          return QM._forOperation(OO, "link", TO)
        }
        async function pM(OO, DO, MO) {
          await nO(DO);
          const TO = !1 === OO ? "provider-already-linked" : "no-such-provider";
          AO(PM(DO.providerData).has(MO) === OO, DO.auth, TO)
        }
        async function wM(OO, DO) {
          let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: TO
          } = OO, SO = "reauthenticate";
          try {
            const HO = await VO(OO, EM(TO, SO, DO, OO), MO);
            AO(HO.idToken, TO, "internal-error");
            const IO = vO(HO.idToken);
            AO(IO, TO, "internal-error");
            const {
              sub: uO
            } = IO;
            return AO(OO.uid === uO, TO, "user-mismatch"), QM._forOperation(OO, SO, HO)
          } catch (HO) {
            throw "auth/user-not-found" === (null === HO || void 0 === HO ? void 0 : HO.code) && CO(TO, "user-mismatch"), HO
          }
        }
        async function CM(OO, DO) {
          let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const TO = "signIn",
            SO = await EM(OO, TO, DO),
            HO = await QM._fromIdTokenResponse(OO, TO, SO);
          return MO || await OO._updateCurrentUser(HO.user), HO
        }
        async function ZM(OO, DO) {
          return CM(YD(OO), DO)
        }
        async function KM(OO, DO) {
          const MO = (0, TO.G)(OO);
          return await pM(!1, MO, DO.providerId), XM(MO, DO)
        }
        async function UM(OO, DO) {
          return wM((0, TO.G)(OO), DO)
        }
        async function sM(OO, DO) {
          const MO = YD(OO),
            TO = await async function(OO, DO) {
              return rO(OO, "POST", "/v1/accounts:signInWithCustomToken", dO(OO, DO))
            }(MO, {
              token: DO,
              returnSecureToken: !0
            }), SO = await QM._fromIdTokenResponse(MO, "signIn", TO);
          return await MO._updateCurrentUser(SO.user), SO
        }
        class AM {
          constructor(OO, DO) {
            this.factorId = OO, this.uid = DO.mfaEnrollmentId, this.enrollmentTime = new Date(DO.enrolledAt).toUTCString(), this.displayName = DO.displayName
          }
          static _fromServerResponse(OO, DO) {
            return "phoneInfo" in DO ? RM._fromServerResponse(OO, DO) : "totpInfo" in DO ? jM._fromServerResponse(OO, DO) : CO(OO, "internal-error")
          }
        }
        class RM extends AM {
          constructor(OO) {
            super("phone", OO), this.phoneNumber = OO.phoneInfo
          }
          static _fromServerResponse(OO, DO) {
            return new RM(DO)
          }
        }
        class jM extends AM {
          constructor(OO) {
            super("totp", OO)
          }
          static _fromServerResponse(OO, DO) {
            return new jM(DO)
          }
        }

        function eM(OO, DO, MO) {
          var TO;
          AO((null === (TO = MO.url) || void 0 === TO ? void 0 : TO.length) > 0, OO, "invalid-continue-uri"), AO("undefined" === typeof MO.dynamicLinkDomain || MO.dynamicLinkDomain.length > 0, OO, "invalid-dynamic-link-domain"), DO.continueUrl = MO.url, DO.dynamicLinkDomain = MO.dynamicLinkDomain, DO.canHandleCodeInApp = MO.handleCodeInApp, MO.iOS && (AO(MO.iOS.bundleId.length > 0, OO, "missing-ios-bundle-id"), DO.iOSBundleId = MO.iOS.bundleId), MO.android && (AO(MO.android.packageName.length > 0, OO, "missing-android-pkg-name"), DO.androidInstallApp = MO.android.installApp, DO.androidMinimumVersionCode = MO.android.minimumVersion, DO.androidPackageName = MO.android.packageName)
        }
        async function yM(OO, DO, MO) {
          var TO;
          const SO = YD(OO),
            HO = {
              requestType: "PASSWORD_RESET",
              email: DO,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (TO = SO._getRecaptchaConfig()) || void 0 === TO ? void 0 : TO.emailPasswordEnabled) {
            const OO = await eD(SO, HO, "getOobCode", !0);
            MO && eM(SO, OO, MO), await BD(SO, OO)
          } else MO && eM(SO, HO, MO), await BD(SO, HO).catch((async OO => {
            if ("auth/missing-recaptcha-token" !== OO.code) return Promise.reject(OO);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const OO = await eD(SO, HO, "getOobCode", !0);
              MO && eM(SO, OO, MO), await BD(SO, OO)
            }
          }))
        }
        async function iM(OO, DO, MO) {
          await hD((0, TO.G)(OO), {
            oobCode: DO,
            newPassword: MO
          })
        }
        async function YM(OO, DO) {
          await async function(OO, DO) {
            return qO(OO, "POST", "/v1/accounts:update", dO(OO, DO))
          }((0, TO.G)(OO), {
            oobCode: DO
          })
        }
        async function WM(OO, DO) {
          const MO = (0, TO.G)(OO),
            SO = await hD(MO, {
              oobCode: DO
            }),
            HO = SO.requestType;
          switch (AO(HO, MO, "internal-error"), HO) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              AO(SO.newEmail, MO, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              AO(SO.mfaInfo, MO, "internal-error");
            default:
              AO(SO.email, MO, "internal-error")
          }
          let IO = null;
          return SO.mfaInfo && (IO = AM._fromServerResponse(YD(MO), SO.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === SO.requestType ? SO.newEmail : SO.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === SO.requestType ? SO.email : SO.newEmail) || null,
              multiFactorInfo: IO
            },
            operation: HO
          }
        }
        async function fM(OO, DO) {
          const {
            data: MO
          } = await WM((0, TO.G)(OO), DO);
          return MO.email
        }
        async function NM(OO, DO, MO) {
          var TO;
          const SO = YD(OO),
            HO = {
              returnSecureToken: !0,
              email: DO,
              password: MO,
              clientType: "CLIENT_TYPE_WEB"
            };
          let IO;
          if (null === (TO = SO._getRecaptchaConfig()) || void 0 === TO ? void 0 : TO.emailPasswordEnabled) {
            const OO = await eD(SO, HO, "signUpPassword");
            IO = aM(SO, OO)
          } else IO = aM(SO, HO).catch((async OO => {
            if ("auth/missing-recaptcha-token" === OO.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const OO = await eD(SO, HO, "signUpPassword");
              return aM(SO, OO)
            }
            return Promise.reject(OO)
          }));
          const uO = await IO.catch((OO => Promise.reject(OO))),
            kO = await QM._fromIdTokenResponse(SO, "signIn", uO);
          return await SO._updateCurrentUser(kO.user), kO
        }

        function lM(OO, DO, MO) {
          return ZM((0, TO.G)(OO), nD.credential(DO, MO))
        }
        async function dM(OO, DO, MO) {
          var TO;
          const SO = YD(OO),
            HO = {
              requestType: "EMAIL_SIGNIN",
              email: DO,
              clientType: "CLIENT_TYPE_WEB"
            };

          function IO(OO, DO) {
            AO(DO.handleCodeInApp, SO, "argument-error"), DO && eM(SO, OO, DO)
          }
          if (null === (TO = SO._getRecaptchaConfig()) || void 0 === TO ? void 0 : TO.emailPasswordEnabled) {
            const OO = await eD(SO, HO, "getOobCode", !0);
            IO(OO, MO), await mD(SO, OO)
          } else IO(HO, MO), await mD(SO, HO).catch((async OO => {
            if ("auth/missing-recaptcha-token" !== OO.code) return Promise.reject(OO);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const OO = await eD(SO, HO, "getOobCode", !0);
              IO(OO, MO), await mD(SO, OO)
            }
          }))
        }

        function qM(OO, DO) {
          const MO = bD.parseLink(DO);
          return "EMAIL_SIGNIN" === (null === MO || void 0 === MO ? void 0 : MO.operation)
        }
        async function hM(OO, DO, MO) {
          const SO = (0, TO.G)(OO),
            HO = nD.credentialWithLink(DO, MO || eO());
          return AO(HO._tenantId === (SO.tenantId || null), SO, "tenant-id-mismatch"), ZM(SO, HO)
        }
        async function rM(OO, DO) {
          const MO = {
              identifier: DO,
              continueUri: yO() ? eO() : "http://localhost"
            },
            {
              signinMethods: SO
            } = await async function(OO, DO) {
              return qO(OO, "POST", "/v1/accounts:createAuthUri", dO(OO, DO))
            }((0, TO.G)(OO), MO);
          return SO || []
        }
        async function cM(OO, DO) {
          const MO = (0, TO.G)(OO),
            SO = {
              requestType: "VERIFY_EMAIL",
              idToken: await OO.getIdToken()
            };
          DO && eM(MO.auth, SO, DO);
          const {
            email: HO
          } = await async function(OO, DO) {
            return JD(OO, DO)
          }(MO.auth, SO);
          HO !== OO.email && await OO.reload()
        }
        async function JM(OO, DO, MO) {
          const SO = (0, TO.G)(OO),
            HO = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await OO.getIdToken(),
              newEmail: DO
            };
          MO && eM(SO.auth, HO, MO);
          const {
            email: IO
          } = await async function(OO, DO) {
            return JD(OO, DO)
          }(SO.auth, HO);
          IO !== OO.email && await OO.reload()
        }
        async function BM(OO, DO) {
          let {
            displayName: MO,
            photoURL: SO
          } = DO;
          if (void 0 === MO && void 0 === SO) return;
          const HO = (0, TO.G)(OO),
            IO = {
              idToken: await HO.getIdToken(),
              displayName: MO,
              photoUrl: SO,
              returnSecureToken: !0
            },
            uO = await VO(HO, async function(OO, DO) {
              return qO(OO, "POST", "/v1/accounts:update", DO)
            }(HO.auth, IO));
          HO.displayName = uO.displayName || null, HO.photoURL = uO.photoUrl || null;
          const kO = HO.providerData.find((OO => {
            let {
              providerId: DO
            } = OO;
            return "password" === DO
          }));
          kO && (kO.displayName = HO.displayName, kO.photoURL = HO.photoURL), await HO._updateTokensIfNecessary(uO)
        }

        function mM(OO, DO) {
          return tM((0, TO.G)(OO), DO, null)
        }

        function FM(OO, DO) {
          return tM((0, TO.G)(OO), null, DO)
        }
        async function tM(OO, DO, MO) {
          const {
            auth: TO
          } = OO, SO = {
            idToken: await OO.getIdToken(),
            returnSecureToken: !0
          };
          DO && (SO.email = DO), MO && (SO.password = MO);
          const HO = await VO(OO, rD(TO, SO));
          await OO._updateTokensIfNecessary(HO, !0)
        }
        class oM {
          constructor(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = OO, this.providerId = DO, this.profile = MO
          }
        }
        class vM extends oM {
          constructor(OO, DO, MO, TO) {
            super(OO, DO, MO), this.username = TO
          }
        }
        class VM extends oM {
          constructor(OO, DO) {
            super(OO, "facebook.com", DO)
          }
        }
        class bM extends vM {
          constructor(OO, DO) {
            super(OO, "github.com", DO, "string" === typeof(null === DO || void 0 === DO ? void 0 : DO.login) ? null === DO || void 0 === DO ? void 0 : DO.login : null)
          }
        }
        class GM extends oM {
          constructor(OO, DO) {
            super(OO, "google.com", DO)
          }
        }
        class nM extends vM {
          constructor(OO, DO, MO) {
            super(OO, "twitter.com", DO, MO)
          }
        }

        function OT(OO) {
          const {
            user: DO,
            _tokenResponse: MO
          } = OO;
          return DO.isAnonymous && !MO ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(OO) {
            var DO, MO;
            if (!OO) return null;
            const {
              providerId: TO
            } = OO, SO = OO.rawUserInfo ? JSON.parse(OO.rawUserInfo) : {}, HO = OO.isNewUser || "identitytoolkit#SignupNewUserResponse" === OO.kind;
            if (!TO && (null === OO || void 0 === OO ? void 0 : OO.idToken)) {
              const TO = null === (MO = null === (DO = vO(OO.idToken)) || void 0 === DO ? void 0 : DO.firebase) || void 0 === MO ? void 0 : MO.sign_in_provider;
              if (TO) return new oM(HO, "anonymous" !== TO && "custom" !== TO ? TO : null)
            }
            if (!TO) return null;
            switch (TO) {
              case "facebook.com":
                return new VM(HO, SO);
              case "github.com":
                return new bM(HO, SO);
              case "google.com":
                return new GM(HO, SO);
              case "twitter.com":
                return new nM(HO, SO, OO.screenName || null);
              case "custom":
              case "anonymous":
                return new oM(HO, null);
              default:
                return new oM(HO, TO, SO)
            }
          }(MO)
        }

        function DT(OO, DO) {
          return (0, TO.G)(OO).setPersistence(DO)
        }

        function MT(OO) {
          return YD(OO).initializeRecaptchaConfig()
        }

        function TT(OO, DO, MO, SO) {
          return (0, TO.G)(OO).onIdTokenChanged(DO, MO, SO)
        }

        function ST(OO, DO, MO) {
          return (0, TO.G)(OO).beforeAuthStateChanged(DO, MO)
        }

        function HT(OO, DO, MO, SO) {
          return (0, TO.G)(OO).onAuthStateChanged(DO, MO, SO)
        }

        function IT(OO) {
          (0, TO.G)(OO).useDeviceLanguage()
        }

        function uT(OO, DO) {
          return (0, TO.G)(OO).updateCurrentUser(DO)
        }

        function kT(OO) {
          return (0, TO.G)(OO).signOut()
        }
        async function aT(OO) {
          return (0, TO.G)(OO).delete()
        }
        class QT {
          constructor(OO, DO, MO) {
            this.type = OO, this.credential = DO, this.auth = MO
          }
          static _fromIdtoken(OO, DO) {
            return new QT("enroll", OO, DO)
          }
          static _fromMfaPendingCredential(OO) {
            return new QT("signin", OO)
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
            var DO, MO;
            if (null === OO || void 0 === OO ? void 0 : OO.multiFactorSession) {
              if (null === (DO = OO.multiFactorSession) || void 0 === DO ? void 0 : DO.pendingCredential) return QT._fromMfaPendingCredential(OO.multiFactorSession.pendingCredential);
              if (null === (MO = OO.multiFactorSession) || void 0 === MO ? void 0 : MO.idToken) return QT._fromIdtoken(OO.multiFactorSession.idToken)
            }
            return null
          }
        }
        class LT {
          constructor(OO, DO, MO) {
            this.session = OO, this.hints = DO, this.signInResolver = MO
          }
          static _fromError(OO, DO) {
            const MO = YD(OO),
              TO = DO.customData._serverResponse,
              SO = (TO.mfaInfo || []).map((OO => AM._fromServerResponse(MO, OO)));
            AO(TO.mfaPendingCredential, MO, "internal-error");
            const HO = QT._fromMfaPendingCredential(TO.mfaPendingCredential);
            return new LT(HO, SO, (async OO => {
              const SO = await OO._process(MO, HO);
              delete TO.mfaInfo, delete TO.mfaPendingCredential;
              const IO = Object.assign(Object.assign({}, TO), {
                idToken: SO.idToken,
                refreshToken: SO.refreshToken
              });
              switch (DO.operationType) {
                case "signIn":
                  const OO = await QM._fromIdTokenResponse(MO, DO.operationType, IO);
                  return await MO._updateCurrentUser(OO.user), OO;
                case "reauthenticate":
                  return AO(DO.user, MO, "internal-error"), QM._forOperation(DO.user, DO.operationType, IO);
                default:
                  CO(MO, "internal-error")
              }
            }))
          }
          async resolveSignIn(OO) {
            const DO = OO;
            return this.signInResolver(DO)
          }
        }

        function gT(OO, DO) {
          var MO;
          const SO = (0, TO.G)(OO),
            HO = DO;
          return AO(DO.customData.operationType, SO, "argument-error"), AO(null === (MO = HO.customData._serverResponse) || void 0 === MO ? void 0 : MO.mfaPendingCredential, SO, "argument-error"), LT._fromError(SO, HO)
        }
        class zT {
          constructor(OO) {
            this.user = OO, this.enrolledFactors = [], OO._onReload((DO => {
              DO.mfaInfo && (this.enrolledFactors = DO.mfaInfo.map((DO => AM._fromServerResponse(OO.auth, DO))))
            }))
          }
          static _fromUser(OO) {
            return new zT(OO)
          }
          async getSession() {
            return QT._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(OO, DO) {
            const MO = OO,
              TO = await this.getSession(),
              SO = await VO(this.user, MO._process(this.user.auth, TO, DO));
            return await this.user._updateTokensIfNecessary(SO), this.user.reload()
          }
          async unenroll(OO) {
            const DO = "string" === typeof OO ? OO : OO.uid,
              MO = await this.user.getIdToken();
            try {
              const OO = await VO(this.user, (TO = this.user.auth, SO = {
                idToken: MO,
                mfaEnrollmentId: DO
              }, qO(TO, "POST", "/v2/accounts/mfaEnrollment:withdraw", dO(TO, SO))));
              this.enrolledFactors = this.enrolledFactors.filter((OO => {
                let {
                  uid: MO
                } = OO;
                return MO !== DO
              })), await this.user._updateTokensIfNecessary(OO), await this.user.reload()
            } catch (HO) {
              throw HO
            }
            var TO, SO
          }
        }
        const ET = new WeakMap;

        function PT(OO) {
          const DO = (0, TO.G)(OO);
          return ET.has(DO) || ET.set(DO, zT._fromUser(DO)), ET.get(DO)
        }
        const xT = "__sak";
        class XT {
          constructor(OO, DO) {
            this.storageRetriever = OO, this.type = DO
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(xT, "1"), this.storage.removeItem(xT), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (OO) {
              return Promise.resolve(!1)
            }
          }
          _set(OO, DO) {
            return this.storage.setItem(OO, JSON.stringify(DO)), Promise.resolve()
          }
          _get(OO) {
            const DO = this.storage.getItem(OO);
            return Promise.resolve(DO ? JSON.parse(DO) : null)
          }
          _remove(OO) {
            return this.storage.removeItem(OO), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class pT extends XT {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (OO, DO) => this.onStorageEvent(OO, DO), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const OO = (0, TO.H)();
              return gD(OO) || pD(OO)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (OO) {
                return !1
              }
            }(), this.fallbackToPolling = wD(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(OO) {
            for (const DO of Object.keys(this.listeners)) {
              const MO = this.storage.getItem(DO),
                TO = this.localCache[DO];
              MO !== TO && OO(DO, TO, MO)
            }
          }
          onStorageEvent(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!OO.key) return void this.forAllChangedKeys(((OO, DO, MO) => {
              this.notifyListeners(OO, MO)
            }));
            const MO = OO.key;
            if (DO ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const TO = this.storage.getItem(MO);
              if (OO.newValue !== TO) null !== OO.newValue ? this.storage.setItem(MO, OO.newValue) : this.storage.removeItem(MO);
              else if (this.localCache[MO] === OO.newValue && !DO) return
            }
            const SO = () => {
                const OO = this.storage.getItem(MO);
                (DO || this.localCache[MO] !== OO) && this.notifyListeners(MO, OO)
              },
              HO = this.storage.getItem(MO);
            (0, TO.S)() && 10 === document.documentMode && HO !== OO.newValue && OO.newValue !== OO.oldValue ? setTimeout(SO, 10) : SO()
          }
          notifyListeners(OO, DO) {
            this.localCache[OO] = DO;
            const MO = this.listeners[OO];
            if (MO)
              for (const TO of Array.from(MO)) TO(DO ? JSON.parse(DO) : DO)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((OO, DO, MO) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: OO,
                  oldValue: DO,
                  newValue: MO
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
          _addListener(OO, DO) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[OO] || (this.listeners[OO] = new Set, this.localCache[OO] = this.storage.getItem(OO)), this.listeners[OO].add(DO)
          }
          _removeListener(OO, DO) {
            this.listeners[OO] && (this.listeners[OO].delete(DO), 0 === this.listeners[OO].size && delete this.listeners[OO]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(OO, DO) {
            await super._set(OO, DO), this.localCache[OO] = JSON.stringify(DO)
          }
          async _get(OO) {
            const DO = await super._get(OO);
            return this.localCache[OO] = JSON.stringify(DO), DO
          }
          async _remove(OO) {
            await super._remove(OO), delete this.localCache[OO]
          }
        }
        pT.type = "LOCAL";
        const wT = pT;
        class CT extends XT {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(OO, DO) {}
          _removeListener(OO, DO) {}
        }
        CT.type = "SESSION";
        const ZT = CT;
        class KT {
          constructor(OO) {
            this.eventTarget = OO, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(OO) {
            const DO = this.receivers.find((DO => DO.isListeningto(OO)));
            if (DO) return DO;
            const MO = new KT(OO);
            return this.receivers.push(MO), MO
          }
          isListeningto(OO) {
            return this.eventTarget === OO
          }
          async handleEvent(OO) {
            const DO = OO,
              {
                eventId: MO,
                eventType: TO,
                data: SO
              } = DO.data,
              HO = this.handlersMap[TO];
            if (!(null === HO || void 0 === HO ? void 0 : HO.size)) return;
            DO.ports[0].postMessage({
              status: "ack",
              eventId: MO,
              eventType: TO
            });
            const IO = Array.from(HO).map((async OO => OO(DO.origin, SO))),
              uO = await
            function(OO) {
              return Promise.all(OO.map((async OO => {
                try {
                  return {
                    fulfilled: !0,
                    value: await OO
                  }
                } catch (DO) {
                  return {
                    fulfilled: !1,
                    reason: DO
                  }
                }
              })))
            }(IO);
            DO.ports[0].postMessage({
              status: "done",
              eventId: MO,
              eventType: TO,
              response: uO
            })
          }
          _subscribe(OO, DO) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[OO] || (this.handlersMap[OO] = new Set), this.handlersMap[OO].add(DO)
          }
          _unsubscribe(OO, DO) {
            this.handlersMap[OO] && DO && this.handlersMap[OO].delete(DO), DO && 0 !== this.handlersMap[OO].size || delete this.handlersMap[OO], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function UT() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            MO = "";
          for (let TO = 0; TO < DO; TO++) MO += Math.floor(10 * Math.random());
          return OO + MO
        }
        KT.receivers = [];
        class sT {
          constructor(OO) {
            this.target = OO, this.handlers = new Set
          }
          removeMessageHandler(OO) {
            OO.messageChannel && (OO.messageChannel.port1.removeEventListener("message", OO.GL), OO.messageChannel.port1.close()), this.handlers.delete(OO)
          }
          async _send(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const TO = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!TO) throw new Error("connection_unavailable");
            let SO, HO;
            return new Promise(((IO, uO) => {
              const kO = UT("", 20);
              TO.port1.start();
              const aO = setTimeout((() => {
                uO(new Error("unsupported_event"))
              }), MO);
              HO = {
                messageChannel: TO,
                GL(OO) {
                  const DO = OO;
                  if (DO.data.eventId === kO) switch (DO.data.status) {
                    case "ack":
                      clearTimeout(aO), SO = setTimeout((() => {
                        uO(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(SO), IO(DO.data.response);
                      break;
                    default:
                      clearTimeout(aO), clearTimeout(SO), uO(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(HO), TO.port1.addEventListener("message", HO.GL), this.target.postMessage({
                eventType: OO,
                eventId: kO,
                data: DO
              }, [TO.port2])
            })).finally((() => {
              HO && this.removeMessageHandler(HO)
            }))
          }
        }

        function AT() {
          return window
        }

        function RT() {
          return "undefined" !== typeof AT().WorkerGlobalScope && "function" === typeof AT().importScripts
        }
        const jT = "firebaseLocalStorageDb",
          eT = "firebaseLocalStorage",
          yT = "fbase_key";
        class iT {
          constructor(OO) {
            this.request = OO
          }
          toPromise() {
            return new Promise(((OO, DO) => {
              this.request.addEventListener("success", (() => {
                OO(this.request.result)
              })), this.request.addEventListener("error", (() => {
                DO(this.request.error)
              }))
            }))
          }
        }

        function YT(OO, DO) {
          return OO.transaction([eT], DO ? "readwrite" : "readonly").objectStore(eT)
        }

        function WT() {
          const OO = indexedDB.open(jT, 1);
          return new Promise(((DO, MO) => {
            OO.addEventListener("error", (() => {
              MO(OO.error)
            })), OO.addEventListener("upgradeneeded", (() => {
              const DO = OO.result;
              try {
                DO.createObjectStore(eT, {
                  keyPath: yT
                })
              } catch (TO) {
                MO(TO)
              }
            })), OO.addEventListener("success", (async () => {
              const MO = OO.result;
              MO.objectStoreNames.contains(eT) ? DO(MO) : (MO.close(), await
                function() {
                  const OO = indexedDB.deleteDatabase(jT);
                  return new iT(OO).toPromise()
                }(), DO(await WT()))
            }))
          }))
        }
        async function fT(OO, DO, MO) {
          const TO = YT(OO, !0).put({
            [yT]: DO,
            value: MO
          });
          return new iT(TO).toPromise()
        }

        function NT(OO, DO) {
          const MO = YT(OO, !0).delete(DO);
          return new iT(MO).toPromise()
        }
        class lT {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await WT()), this.db
          }
          async _withRetries(OO) {
            let DO = 0;
            for (;;) try {
              const DO = await this._openDb();
              return await OO(DO)
            } catch (MO) {
              if (DO++ > 3) throw MO;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return RT() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = KT._getInstance(RT() ? self : null), this.receiver._subscribe("keyChanged", (async (OO, DO) => ({
              keyProcessed: (await this._poll()).includes(DO.key)
            }))), this.receiver._subscribe("ping", (async (OO, DO) => ["keyChanged"]))
          }
          async initializeSender() {
            var OO, DO;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (OO) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new sT(this.activeServiceWorker);
            const MO = await this.sender._send("ping", {}, 800);
            MO && (null === (OO = MO[0]) || void 0 === OO ? void 0 : OO.fulfilled) && (null === (DO = MO[0]) || void 0 === DO ? void 0 : DO.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(OO) {
            if (this.sender && this.activeServiceWorker && function() {
                var OO;
                return (null === (OO = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === OO ? void 0 : OO.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: OO
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (DO) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const OO = await WT();
              return await fT(OO, xT, "1"), await NT(OO, xT), !0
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
          async _set(OO, DO) {
            return this._withPendingWrite((async () => (await this._withRetries((MO => fT(MO, OO, DO))), this.localCache[OO] = DO, this.notifyServiceWorker(OO))))
          }
          async _get(OO) {
            const DO = await this._withRetries((DO => async function(OO, DO) {
              const MO = YT(OO, !1).get(DO),
                TO = await new iT(MO).toPromise();
              return void 0 === TO ? null : TO.value
            }(DO, OO)));
            return this.localCache[OO] = DO, DO
          }
          async _remove(OO) {
            return this._withPendingWrite((async () => (await this._withRetries((DO => NT(DO, OO))), delete this.localCache[OO], this.notifyServiceWorker(OO))))
          }
          async _poll() {
            const OO = await this._withRetries((OO => {
              const DO = YT(OO, !1).getAll();
              return new iT(DO).toPromise()
            }));
            if (!OO) return [];
            if (0 !== this.pendingWrites) return [];
            const DO = [],
              MO = new Set;
            for (const {
                fbase_key: TO,
                value: SO
              }
              of OO) MO.add(TO), JSON.stringify(this.localCache[TO]) !== JSON.stringify(SO) && (this.notifyListeners(TO, SO), DO.push(TO));
            for (const TO of Object.keys(this.localCache)) this.localCache[TO] && !MO.has(TO) && (this.notifyListeners(TO, null), DO.push(TO));
            return DO
          }
          notifyListeners(OO, DO) {
            this.localCache[OO] = DO;
            const MO = this.listeners[OO];
            if (MO)
              for (const TO of Array.from(MO)) TO(DO)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(OO, DO) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[OO] || (this.listeners[OO] = new Set, this._get(OO)), this.listeners[OO].add(DO)
          }
          _removeListener(OO, DO) {
            this.listeners[OO] && (this.listeners[OO].delete(DO), 0 === this.listeners[OO].size && delete this.listeners[OO]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        lT.type = "LOCAL";
        const dT = lT;
        const qT = 1e12;
        class hT {
          constructor(OO) {
            this.auth = OO, this.counter = qT, this._widgets = new Map
          }
          render(OO, DO) {
            const MO = this.counter;
            return this._widgets.set(MO, new rT(OO, this.auth.name, DO || {})), this.counter++, MO
          }
          reset(OO) {
            var DO;
            const MO = OO || qT;
            null === (DO = this._widgets.get(MO)) || void 0 === DO || DO.delete(), this._widgets.delete(MO)
          }
          getResponse(OO) {
            var DO;
            const MO = OO || qT;
            return (null === (DO = this._widgets.get(MO)) || void 0 === DO ? void 0 : DO.getResponse()) || ""
          }
          async execute(OO) {
            var DO;
            const MO = OO || qT;
            return null === (DO = this._widgets.get(MO)) || void 0 === DO || DO.execute(), ""
          }
        }
        class rT {
          constructor(OO, DO, MO) {
            this.params = MO, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const TO = "string" === typeof OO ? document.getElementById(OO) : OO;
            AO(TO, "argument-error", {
              appName: DO
            }), this.container = TO, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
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
                const DO = [],
                  MO = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let TO = 0; TO < OO; TO++) DO.push(MO.charAt(Math.floor(Math.random() * MO.length)));
                return DO.join("")
              }(50);
              const {
                callback: OO,
                "expired-callback": DO
              } = this.params;
              if (OO) try {
                OO(this.responseToken)
              } catch (MO) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, DO) try {
                  DO()
                } catch (MO) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const cT = RD("rcb"),
          JT = new YO(3e4, 6e4);
        class BT {
          constructor() {
            var OO;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (OO = AT().grecaptcha) || void 0 === OO ? void 0 : OO.render)
          }
          load(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return AO(function(OO) {
              return OO.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(OO)
            }(DO), OO, "argument-error"), this.shouldResolveImmediately(DO) && KD(AT().grecaptcha) ? Promise.resolve(AT().grecaptcha) : new Promise(((MO, SO) => {
              const HO = AT().setTimeout((() => {
                SO(ZO(OO, "network-request-failed"))
              }), JT.get());
              AT()[cT] = () => {
                AT().clearTimeout(HO), delete AT()[cT];
                const TO = AT().grecaptcha;
                if (!TO || !KD(TO)) return void SO(ZO(OO, "internal-error"));
                const IO = TO.render;
                TO.render = (OO, DO) => {
                  const MO = IO(OO, DO);
                  return this.counter++, MO
                }, this.hostLanguage = DO, MO(TO)
              };
              AD(`https://www.google.com/recaptcha/api.js??${(0,TO.cb)({onload:cT,render:"explicit",hl:DO})}`).catch((() => {
                clearTimeout(HO), SO(ZO(OO, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(OO) {
            var DO;
            return !!(null === (DO = AT().grecaptcha) || void 0 === DO ? void 0 : DO.render) && (OO === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class mT {
          async load(OO) {
            return new hT(OO)
          }
          clearedOneInstance() {}
        }
        const FT = "recaptcha",
          tT = {
            theme: "light",
            type: "image"
          };
        class oT {
          constructor(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, tT),
              MO = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = DO, this.type = FT, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = YD(MO), this.isInvisible = "invisible" === this.parameters.size, AO("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const TO = "string" === typeof OO ? document.getElementById(OO) : OO;
            AO(TO, this.auth, "argument-error"), this.container = TO, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new mT : new BT, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const OO = await this.render(),
              DO = this.getAssertedRecaptcha(),
              MO = DO.getResponse(OO);
            return MO || new Promise((MO => {
              const TO = OO => {
                OO && (this.tokenChangeListeners.delete(TO), MO(OO))
              };
              this.tokenChangeListeners.add(TO), this.isInvisible && DO.execute(OO)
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
            AO(!this.parameters.sitekey, this.auth, "argument-error"), AO(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), AO("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(OO) {
            return DO => {
              if (this.tokenChangeListeners.forEach((OO => OO(DO))), "function" === typeof OO) OO(DO);
              else if ("string" === typeof OO) {
                const MO = AT()[OO];
                "function" === typeof MO && MO(DO)
              }
            }
          }
          assertNotDestroyed() {
            AO(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let OO = this.container;
              if (!this.isInvisible) {
                const DO = document.createElement("div");
                OO.appendChild(DO), OO = DO
              }
              this.widgetId = this.getAssertedRecaptcha().render(OO, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            AO(yO() && !RT(), this.auth, "internal-error"), await
            function() {
              let OO = null;
              return new Promise((DO => {
                "complete" !== document.readyState ? (OO = () => DO(), window.addEventListener("load", OO)) : DO()
              })).catch((DO => {
                throw OO && window.removeEventListener("load", OO), DO
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const OO = await async function(OO) {
              return (await qO(OO, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            AO(OO, this.auth, "internal-error"), this.parameters.sitekey = OO
          }
          getAssertedRecaptcha() {
            return AO(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class vT {
          constructor(OO, DO) {
            this.verificationId = OO, this.onConfirmation = DO
          }
          confirm(OO) {
            const DO = VD._fromVerification(this.verificationId, OO);
            return this.onConfirmation(DO)
          }
        }
        async function VT(OO, DO, MO) {
          const SO = YD(OO),
            HO = await nT(SO, DO, (0, TO.G)(MO));
          return new vT(HO, (OO => ZM(SO, OO)))
        }
        async function bT(OO, DO, MO) {
          const SO = (0, TO.G)(OO);
          await pM(!1, SO, "phone");
          const HO = await nT(SO.auth, DO, (0, TO.G)(MO));
          return new vT(HO, (OO => KM(SO, OO)))
        }
        async function GT(OO, DO, MO) {
          const SO = (0, TO.G)(OO),
            HO = await nT(SO.auth, DO, (0, TO.G)(MO));
          return new vT(HO, (OO => UM(SO, OO)))
        }
        async function nT(OO, DO, MO) {
          var TO;
          const SO = await MO.verify();
          try {
            let HO;
            if (AO("string" === typeof SO, OO, "argument-error"), AO(MO.type === FT, OO, "argument-error"), HO = "string" === typeof DO ? {
                phoneNumber: DO
              } : DO, "session" in HO) {
              const DO = HO.session;
              if ("phoneNumber" in HO) {
                AO("enroll" === DO.type, OO, "internal-error");
                const MO = await
                function(OO, DO) {
                  return qO(OO, "POST", "/v2/accounts/mfaEnrollment:start", dO(OO, DO))
                }(OO, {
                  idToken: DO.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: HO.phoneNumber,
                    recaptchaToken: SO
                  }
                });
                return MO.phoneSessionInfo.sessionInfo
              } {
                AO("signin" === DO.type, OO, "internal-error");
                const MO = (null === (TO = HO.multiFactorHint) || void 0 === TO ? void 0 : TO.uid) || HO.multiFactorUid;
                AO(MO, OO, "missing-multi-factor-info");
                const IO = await
                function(OO, DO) {
                  return qO(OO, "POST", "/v2/accounts/mfaSignIn:start", dO(OO, DO))
                }(OO, {
                  mfaPendingCredential: DO.credential,
                  mfaEnrollmentId: MO,
                  phoneSignInInfo: {
                    recaptchaToken: SO
                  }
                });
                return IO.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: DO
              } = await async function(OO, DO) {
                return qO(OO, "POST", "/v1/accounts:sendVerificationCode", dO(OO, DO))
              }(OO, {
                phoneNumber: HO.phoneNumber,
                recaptchaToken: SO
              });
              return DO
            }
          } finally {
            MO._reset()
          }
        }
        async function OS(OO, DO) {
          await XM((0, TO.G)(OO), DO)
        }
        class DS {
          constructor(OO) {
            this.providerId = DS.PROVIDER_ID, this.auth = YD(OO)
          }
          verifyPhoneNumber(OO, DO) {
            return nT(this.auth, OO, (0, TO.G)(DO))
          }
          static credential(OO, DO) {
            return VD._fromVerification(OO, DO)
          }
          static credentialFromResult(OO) {
            const DO = OO;
            return DS.credentialFromTaggedObject(DO)
          }
          static credentialFromError(OO) {
            return DS.credentialFromTaggedObject(OO.customData || {})
          }
          static credentialFromTaggedObject(OO) {
            let {
              _tokenResponse: DO
            } = OO;
            if (!DO) return null;
            const {
              phoneNumber: MO,
              temporaryProof: TO
            } = DO;
            return MO && TO ? VD._fromTokenResponse(MO, TO) : null
          }
        }

        function MS(OO, DO) {
          return DO ? HD(DO) : (AO(OO._popupRedirectResolver, OO, "argument-error"), OO._popupRedirectResolver)
        }
        DS.PROVIDER_ID = "phone", DS.PHONE_SIGN_IN_METHOD = "phone";
        class TS extends qD {
          constructor(OO) {
            super("custom", "custom"), this.params = OO
          }
          _getIdTokenResponse(OO) {
            return tD(OO, this._buildIdpRequest())
          }
          _linkToIdToken(OO, DO) {
            return tD(OO, this._buildIdpRequest(DO))
          }
          _getReauthenticationResolver(OO) {
            return tD(OO, this._buildIdpRequest())
          }
          _buildIdpRequest(OO) {
            const DO = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return OO && (DO.idToken = OO), DO
          }
        }

        function SS(OO) {
          return CM(OO.auth, new TS(OO), OO.bypassAuthState)
        }

        function HS(OO) {
          const {
            auth: DO,
            user: MO
          } = OO;
          return AO(MO, DO, "internal-error"), wM(MO, new TS(OO), OO.bypassAuthState)
        }
        async function IS(OO) {
          const {
            auth: DO,
            user: MO
          } = OO;
          return AO(MO, DO, "internal-error"), XM(MO, new TS(OO), OO.bypassAuthState)
        }
        class uS {
          constructor(OO, DO, MO, TO) {
            let SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = OO, this.resolver = MO, this.user = TO, this.bypassAuthState = SO, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(DO) ? DO : [DO]
          }
          execute() {
            return new Promise((async (OO, DO) => {
              this.pendingPromise = {
                resolve: OO,
                reject: DO
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (MO) {
                this.reject(MO)
              }
            }))
          }
          async onAuthEvent(OO) {
            const {
              urlResponse: DO,
              sessionId: MO,
              postBody: TO,
              tenantId: SO,
              error: HO,
              type: IO
            } = OO;
            if (HO) return void this.reject(HO);
            const uO = {
              auth: this.auth,
              requestUri: DO,
              sessionId: MO,
              tenantId: SO || void 0,
              postBody: TO || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(IO)(uO))
            } catch (kO) {
              this.reject(kO)
            }
          }
          onError(OO) {
            this.reject(OO)
          }
          getIdpTask(OO) {
            switch (OO) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return SS;
              case "linkViaPopup":
              case "linkViaRedirect":
                return IS;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return HS;
              default:
                CO(this.auth, "internal-error")
            }
          }
          resolve(OO) {
            jO(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(OO), this.unregisterAndCleanUp()
          }
          reject(OO) {
            jO(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(OO), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const kS = new YO(2e3, 1e4);
        async function aS(OO, DO, MO) {
          const TO = YD(OO);
          UO(OO, DO, OM);
          const SO = MS(TO, MO);
          return new gS(TO, "signInViaPopup", DO, SO).executeNotNull()
        }
        async function QS(OO, DO, MO) {
          const SO = (0, TO.G)(OO);
          UO(SO.auth, DO, OM);
          const HO = MS(SO.auth, MO);
          return new gS(SO.auth, "reauthViaPopup", DO, HO, SO).executeNotNull()
        }
        async function LS(OO, DO, MO) {
          const SO = (0, TO.G)(OO);
          UO(SO.auth, DO, OM);
          const HO = MS(SO.auth, MO);
          return new gS(SO.auth, "linkViaPopup", DO, HO, SO).executeNotNull()
        }
        class gS extends uS {
          constructor(OO, DO, MO, TO, SO) {
            super(OO, DO, TO, SO), this.provider = MO, this.authWindow = null, this.pollId = null, gS.currentPopupAction && gS.currentPopupAction.cancel(), gS.currentPopupAction = this
          }
          async executeNotNull() {
            const OO = await this.execute();
            return AO(OO, this.auth, "internal-error"), OO
          }
          async onExecution() {
            jO(1 === this.filter.length, "Popup operations only handle one event");
            const OO = UT();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], OO), this.authWindow.associatedEvent = OO, this.resolver._originValidation(this.auth).catch((OO => {
              this.reject(OO)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (OO => {
              OO || this.reject(ZO(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var OO;
            return (null === (OO = this.authWindow) || void 0 === OO ? void 0 : OO.associatedEvent) || null
          }
          cancel() {
            this.reject(ZO(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, gS.currentPopupAction = null
          }
          pollUserCancellation() {
            const OO = () => {
              var DO, MO;
              (null === (MO = null === (DO = this.authWindow) || void 0 === DO ? void 0 : DO.window) || void 0 === MO ? void 0 : MO.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(ZO(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(OO, kS.get())
            };
            OO()
          }
        }
        gS.currentPopupAction = null;
        const zS = "pendingRedirect",
          ES = new Map;
        class PS extends uS {
          constructor(OO, DO) {
            super(OO, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], DO, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let OO = ES.get(this.auth._key());
            if (!OO) {
              try {
                const DO = await async function(OO, DO) {
                  const MO = wS(DO),
                    TO = pS(OO);
                  if (!await TO._isAvailable()) return !1;
                  const SO = "true" === await TO._get(MO);
                  return await TO._remove(MO), SO
                }(this.resolver, this.auth) ? await super.execute() : null;
                OO = () => Promise.resolve(DO)
              } catch (DO) {
                OO = () => Promise.reject(DO)
              }
              ES.set(this.auth._key(), OO)
            }
            return this.bypassAuthState || ES.set(this.auth._key(), (() => Promise.resolve(null))), OO()
          }
          async onAuthEvent(OO) {
            if ("signInViaRedirect" === OO.type) return super.onAuthEvent(OO);
            if ("unknown" !== OO.type) {
              if (OO.eventId) {
                const DO = await this.auth._redirectUserForId(OO.eventId);
                if (DO) return this.user = DO, super.onAuthEvent(OO);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function xS(OO, DO) {
          return pS(OO)._set(wS(DO), "true")
        }

        function XS(OO, DO) {
          ES.set(OO._key(), DO)
        }

        function pS(OO) {
          return HD(OO._redirectPersistence)
        }

        function wS(OO) {
          return kD(zS, OO.config.apiKey, OO.name)
        }

        function CS(OO, DO, MO) {
          return async function(OO, DO, MO) {
            const TO = YD(OO);
            UO(OO, DO, OM), await TO._initializationPromise;
            const SO = MS(TO, MO);
            return await xS(SO, TO), SO._openRedirect(TO, DO, "signInViaRedirect")
          }(OO, DO, MO)
        }

        function ZS(OO, DO, MO) {
          return async function(OO, DO, MO) {
            const SO = (0, TO.G)(OO);
            UO(SO.auth, DO, OM), await SO.auth._initializationPromise;
            const HO = MS(SO.auth, MO);
            await xS(HO, SO.auth);
            const IO = await AS(SO);
            return HO._openRedirect(SO.auth, DO, "reauthViaRedirect", IO)
          }(OO, DO, MO)
        }

        function KS(OO, DO, MO) {
          return async function(OO, DO, MO) {
            const SO = (0, TO.G)(OO);
            UO(SO.auth, DO, OM), await SO.auth._initializationPromise;
            const HO = MS(SO.auth, MO);
            await pM(!1, SO, DO.providerId), await xS(HO, SO.auth);
            const IO = await AS(SO);
            return HO._openRedirect(SO.auth, DO, "linkViaRedirect", IO)
          }(OO, DO, MO)
        }
        async function US(OO, DO) {
          return await YD(OO)._initializationPromise, sS(OO, DO, !1)
        }
        async function sS(OO, DO) {
          let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const TO = YD(OO),
            SO = MS(TO, DO),
            HO = new PS(TO, SO, MO),
            IO = await HO.execute();
          return IO && !MO && (delete IO.user._redirectEventId, await TO._persistUserIfCurrent(IO.user), await TO._setRedirectUser(null, DO)), IO
        }
        async function AS(OO) {
          const DO = UT(`${OO.uid}:::`);
          return OO._redirectEventId = DO, await OO.auth._setRedirectUser(OO), await OO.auth._persistUserIfCurrent(OO), DO
        }
        class RS {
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
            let DO = !1;
            return this.consumers.forEach((MO => {
              this.isEventForConsumer(OO, MO) && (DO = !0, this.sendToConsumer(OO, MO), this.saveEventToCache(OO))
            })), this.hasHandledPotentialRedirect || ! function(OO) {
              switch (OO.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return eS(OO);
                default:
                  return !1
              }
            }(OO) || (this.hasHandledPotentialRedirect = !0, DO || (this.queuedRedirectEvent = OO, DO = !0)), DO
          }
          sendToConsumer(OO, DO) {
            var MO;
            if (OO.error && !eS(OO)) {
              const TO = (null === (MO = OO.error.code) || void 0 === MO ? void 0 : MO.split("auth/")[1]) || "internal-error";
              DO.onError(ZO(this.auth, TO))
            } else DO.onAuthEvent(OO)
          }
          isEventForConsumer(OO, DO) {
            const MO = null === DO.eventId || !!OO.eventId && OO.eventId === DO.eventId;
            return DO.filter.includes(OO.type) && MO
          }
          hasEventBeenHandled(OO) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(jS(OO))
          }
          saveEventToCache(OO) {
            this.cachedEventUids.add(jS(OO)), this.lastProcessedEventTime = Date.now()
          }
        }

        function jS(OO) {
          return [OO.type, OO.eventId, OO.sessionId, OO.tenantId].filter((OO => OO)).join("-")
        }

        function eS(OO) {
          let {
            type: DO,
            error: MO
          } = OO;
          return "unknown" === DO && "auth/no-auth-event" === (null === MO || void 0 === MO ? void 0 : MO.code)
        }
        const yS = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          iS = /^https?/;
        async function YS(OO) {
          if (OO.config.emulator) return;
          const {
            authorizedDomains: DO
          } = await async function(OO) {
            return qO(OO, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(OO);
          for (const TO of DO) try {
            if (WS(TO)) return
          } catch (MO) {}
          CO(OO, "unauthorized-domain")
        }

        function WS(OO) {
          const DO = eO(),
            {
              protocol: MO,
              hostname: TO
            } = new URL(DO);
          if (OO.startsWith("chrome-extension://")) {
            const SO = new URL(OO);
            return "" === SO.hostname && "" === TO ? "chrome-extension:" === MO && OO.replace("chrome-extension://", "") === DO.replace("chrome-extension://", "") : "chrome-extension:" === MO && SO.hostname === TO
          }
          if (!iS.test(MO)) return !1;
          if (yS.test(OO)) return TO === OO;
          const SO = OO.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + SO + "|" + SO + ")$", "i").test(TO)
        }
        const fS = new YO(3e4, 6e4);

        function NS() {
          const OO = AT().___jsl;
          if (null === OO || void 0 === OO ? void 0 : OO.H)
            for (const DO of Object.keys(OO.H))
              if (OO.H[DO].r = OO.H[DO].r || [], OO.H[DO].L = OO.H[DO].L || [], OO.H[DO].r = [...OO.H[DO].L], OO.CP)
                for (let MO = 0; MO < OO.CP.length; MO++) OO.CP[MO] = null
        }
        let lS = null;

        function dS(OO) {
          return lS = lS || function(OO) {
            return new Promise(((DO, MO) => {
              var TO, SO, HO;

              function IO() {
                NS(), gapi.load("gapi.iframes", {
                  callback: () => {
                    DO(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    NS(), MO(ZO(OO, "network-request-failed"))
                  },
                  timeout: fS.get()
                })
              }
              if (null === (SO = null === (TO = AT().gapi) || void 0 === TO ? void 0 : TO.iframes) || void 0 === SO ? void 0 : SO.Iframe) DO(gapi.iframes.getContext());
              else {
                if (!(null === (HO = AT().gapi) || void 0 === HO ? void 0 : HO.load)) {
                  const DO = RD("iframefcb");
                  return AT()[DO] = () => {
                    gapi.load ? IO() : MO(ZO(OO, "network-request-failed"))
                  }, AD(`https://apis.google.com/js/api.js?onload=${DO}`).catch((OO => MO(OO)))
                }
                IO()
              }
            })).catch((OO => {
              throw lS = null, OO
            }))
          }(OO), lS
        }
        const qS = new YO(5e3, 15e3),
          hS = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          rS = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function cS(OO) {
          const DO = OO.config;
          AO(DO.authDomain, OO, "auth-domain-config-required");
          const MO = DO.emulator ? WO(DO, "emulator/auth/iframe") : `https://${OO.config.authDomain}/__/auth/iframe`,
            HO = {
              apiKey: DO.apiKey,
              appName: OO.name,
              v: SO.c
            },
            IO = rS.get(OO.config.apiHost);
          IO && (HO.eid = IO);
          const uO = OO._getFrameworks();
          return uO.length && (HO.fw = uO.join(",")), `${MO}?${(0,TO.cb)(HO).slice(1)}`
        }
        const JS = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class BS {
          constructor(OO) {
            this.window = OO, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (OO) {}
          }
        }

        function mS(OO, DO, MO) {
          let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const IO = Math.max((window.screen.availHeight - HO) / 2, 0).toString(),
            uO = Math.max((window.screen.availWidth - SO) / 2, 0).toString();
          let kO = "";
          const aO = Object.assign(Object.assign({}, JS), {
              width: SO.toString(),
              height: HO.toString(),
              top: IO,
              left: uO
            }),
            QO = (0, TO.H)().toLowerCase();
          MO && (kO = zD(QO) ? "_blank" : MO), LD(QO) && (DO = DO || "http://localhost", aO.scrollbars = "yes");
          const LO = Object.entries(aO).reduce(((OO, DO) => {
            let [MO, TO] = DO;
            return `${OO}${MO}=${TO},`
          }), "");
          if (function() {
              var OO;
              return pD(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.H)()) && !!(null === (OO = window.navigator) || void 0 === OO ? void 0 : OO.standalone)
            }(QO) && "_self" !== kO) return function(OO, DO) {
            const MO = document.createElement("a");
            MO.href = OO, MO.target = DO;
            const TO = document.createEvent("MouseEvent");
            TO.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), MO.dispatchEvent(TO)
          }(DO || "", kO), new BS(null);
          const gO = window.open(DO || "", kO, LO);
          AO(gO, OO, "popup-blocked");
          try {
            gO.focus()
          } catch (zO) {}
          return new BS(gO)
        }
        const FS = "__/auth/handler",
          tS = "emulator/auth/handler",
          oS = encodeURIComponent("fac");
        async function vS(OO, DO, MO, HO, IO, uO) {
            AO(OO.config.authDomain, OO, "auth-domain-config-required"), AO(OO.config.apiKey, OO, "invalid-api-key");
            const kO = {
              apiKey: OO.config.apiKey,
              appName: OO.name,
              authType: MO,
              redirectUrl: HO,
              v: SO.c,
              eventId: IO
            };
            if (DO instanceof OM) {
              DO.setDefaultLanguage(OO.languageCode), kO.providerId = DO.providerId || "", (0, TO.P)(DO.getCustomParameters()) || (kO.customParameters = JSON.stringify(DO.getCustomParameters()));
              for (const [OO, DO] of Object.entries(uO || {})) kO[OO] = DO
            }
            if (DO instanceof DM) {
              const OO = DO.getScopes().filter((OO => "" !== OO));
              OO.length > 0 && (kO.scopes = OO.join(","))
            }
            OO.tenantId && (kO.tid = OO.tenantId);
            const aO = kO;
            for (const TO of Object.keys(aO)) void 0 === aO[TO] && delete aO[TO];
            const QO = await OO._getAppCheckToken(),
              LO = QO ? `#${oS}=${encodeURIComponent(QO)}` : "";
            return `${function(OO){let{config:DO}=OO;if(!DO.emulator)return`
            https: //${DO.authDomain}/${FS}`;return WO(DO,tS)}(OO)}?${(0,TO.cb)(aO).slice(1)}${LO}`}const VS="webStorageSupport";const bS=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ZT,this._completeRedirectFn=sS,this._overrideRedirectResult=XS}async _openPopup(OO,DO,MO,TO){var SO;jO(null===(SO=this.eventManagers[OO._key()])||void 0===SO?void 0:SO.manager,"_initialize() not called before _openPopup()");return mS(OO,await vS(OO,DO,MO,eO(),TO),UT())}async _openRedirect(OO,DO,MO,TO){await this._originValidation(OO);return function(OO){AT().location.href=OO}(await vS(OO,DO,MO,eO(),TO)),new Promise((()=>{}))}_initialize(OO){const DO=OO._key();if(this.eventManagers[DO]){const{manager:OO,promise:MO}=this.eventManagers[DO];return OO?Promise.resolve(OO):(jO(MO,"If manager is not set, promise should be"),MO)}const MO=this.initAndGetManager(OO);return this.eventManagers[DO]={promise:MO},MO.catch((()=>{delete this.eventManagers[DO]})),MO}async initAndGetManager(OO){const DO=await async function(OO){const DO=await dS(OO),MO=AT().gapi;return AO(MO,OO,"internal-error"),DO.open({where:document.body,url:cS(OO),messageHandlersFilter:MO.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:hS,dontclear:!0},(DO=>new Promise((async(MO,TO)=>{await DO.restyle({setHideOnLeave:!1});const SO=ZO(OO,"network-request-failed"),HO=AT().setTimeout((()=>{TO(SO)}),qS.get());function IO(){AT().clearTimeout(HO),MO(DO)}DO.ping(IO).then(IO,(()=>{TO(SO)}))}))))}(OO),MO=new RS(OO);return DO.register("authEvent",(DO=>{AO(null===DO||void 0===DO?void 0:DO.authEvent,OO,"invalid-auth-event");return{status:MO.onEvent(DO.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[OO._key()]={manager:MO},this.iframes[OO._key()]=DO,MO}_isIframeWebStorageSupported(OO,DO){this.iframes[OO._key()].send(VS,{type:VS},(MO=>{var TO;const SO=null===(TO=null===MO||void 0===MO?void 0:MO[0])||void 0===TO?void 0:TO[VS];void 0!==SO&&DO(!!SO),CO(OO,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(OO){const DO=OO._key();return this.originValidationPromises[DO]||(this.originValidationPromises[DO]=YS(OO)),this.originValidationPromises[DO]}get _shouldInitProactively(){return wD()||gD()||pD()}};class GS{constructor(OO){this.factorId=OO}_process(OO,DO,MO){switch(DO.type){case"enroll":return this._finalizeEnroll(OO,DO.credential,MO);case"signin":return this._finalizeSignIn(OO,DO.credential);default:return RO("unexpected MultiFactorSessionType")}}}class nS extends GS{constructor(OO){super("phone"),this.credential=OO}static _fromCredential(OO){return new nS(OO)}_finalizeEnroll(OO,DO,MO){return function(OO,DO){return qO(OO,"POST","/v2/accounts/mfaEnrollment:finalize",dO(OO,DO))}(OO,{idToken:DO,displayName:MO,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(OO,DO){return function(OO,DO){return qO(OO,"POST","/v2/accounts/mfaSignIn:finalize",dO(OO,DO))}(OO,{mfaPendingCredential:DO,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class OH{constructor(){}static assertion(OO){return nS._fromCredential(OO)}}OH.FACTOR_ID="phone";class DH{static assertionForEnrollment(OO,DO){return MH._fromSecret(OO,DO)}static assertionForSignIn(OO,DO){return MH._fromEnrollmentId(OO,DO)}static async generateSecret(OO){const DO=OO;AO("undefined"!==typeof DO.auth,"internal-error");const MO=await(TO=DO.auth,SO={idToken:DO.credential,totpEnrollmentInfo:{}},qO(TO,"POST","/v2/accounts/mfaEnrollment:start",dO(TO,SO)));var TO,SO;return TH._fromStartTotpMfaEnrollmentResponse(MO,DO.auth)}}DH.FACTOR_ID="totp";class MH extends GS{constructor(OO,DO,MO){super("totp"),this.otp=OO,this.enrollmentId=DO,this.secret=MO}static _fromSecret(OO,DO){return new MH(DO,void 0,OO)}static _fromEnrollmentId(OO,DO){return new MH(DO,OO)}async _finalizeEnroll(OO,DO,MO){return AO("undefined"!==typeof this.secret,OO,"argument-error"),function(OO,DO){return qO(OO,"POST","/v2/accounts/mfaEnrollment:finalize",dO(OO,DO))}(OO,{idToken:DO,displayName:MO,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(OO,DO){AO(void 0!==this.enrollmentId&&void 0!==this.otp,OO,"argument-error");const MO={verificationCode:this.otp};return function(OO,DO){return qO(OO,"POST","/v2/accounts/mfaSignIn:finalize",dO(OO,DO))}(OO,{mfaPendingCredential:DO,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:MO})}}class TH{constructor(OO,DO,MO,TO,SO,HO,IO){this.sessionInfo=HO,this.auth=IO,this.secretKey=OO,this.hashingAlgorithm=DO,this.codeLength=MO,this.codeIntervalSeconds=TO,this.enrollmentCompletionDeadline=SO}static _fromStartTotpMfaEnrollmentResponse(OO,DO){return new TH(OO.totpSessionInfo.sharedSecretKey,OO.totpSessionInfo.hashingAlgorithm,OO.totpSessionInfo.verificationCodeLength,OO.totpSessionInfo.periodSec,new Date(OO.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),OO.totpSessionInfo.sessionInfo,DO)}_makeTotpVerificationInfo(OO){return{sessionInfo:this.sessionInfo,verificationCode:OO}}generateQrCodeUrl(OO,DO){var MO;let TO=!1;return(SH(OO)||SH(DO))&&(TO=!0),TO&&(SH(OO)&&(OO=(null===(MO=this.auth.currentUser)||void 0===MO?void 0:MO.email)||"unknownuser"),SH(DO)&&(DO=this.auth.name)),`otpauth://totp/${DO}:${OO}?secret=${this.secretKey}&issuer=${DO}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function SH(OO){return"undefined"===typeof OO||0===(null===OO||void 0===OO?void 0:OO.length)}var HH="@firebase/auth",IH="0.23.2";class uH{constructor(OO){this.auth=OO,this.internalListeners=new Map}getUid(){var OO;return this.assertAuthConfigured(),(null===(OO=this.auth.currentUser)||void 0===OO?void 0:OO.uid)||null}async getToken(OO){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(OO)}}addAuthTokenListener(OO){if(this.assertAuthConfigured(),this.internalListeners.has(OO))return;const DO=this.auth.onIdTokenChanged((DO=>{OO((null===DO||void 0===DO?void 0:DO.stsTokenManager.accessToken)||null)}));this.internalListeners.set(OO,DO),this.updateProactiveRefresh()}removeAuthTokenListener(OO){this.assertAuthConfigured();const DO=this.internalListeners.get(OO);DO&&(this.internalListeners.delete(OO),DO(),this.updateProactiveRefresh())}assertAuthConfigured(){AO(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const kH=(0,TO.F)("authIdTokenMaxAge")||300;let aH=null;const QH=OO=>async DO=>{const MO=DO&&await DO.getIdTokenResult(),TO=MO&&((new Date).getTime()-Date.parse(MO.issuedAtTime))/1e3;if(TO&&TO>kH)return;const SO=null===MO||void 0===MO?void 0:MO.token;aH!==SO&&(aH=SO,await fetch(OO,{method:SO?"POST":"DELETE",headers:SO?{Authorization:`Bearer ${SO}`}:{}}))};function LH(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,SO.I)();const DO=(0,SO.v)(OO,"auth");if(DO.isInitialized())return DO.getImmediate();const MO=fD(OO,{popupRedirectResolver:bS,persistence:[dT,wT,ZT]}),HO=(0,TO.F)("authTokenSyncURL");if(HO){const OO=QH(HO);ST(MO,OO,(()=>OO(MO.currentUser))),TT(MO,(DO=>OO(DO)))}const IO=(0,TO.B)("auth");return IO&&ND(MO,`http://${IO}`),MO}var gH;gH="Browser",(0,SO.z)(new uO.f("auth",((OO,DO)=>{let{options:MO}=DO;const TO=OO.getProvider("app").getImmediate(),SO=OO.getProvider("heartbeat"),HO=OO.getProvider("app-check-internal"),{apiKey:IO,authDomain:uO}=TO.options;AO(IO&&!IO.includes(":"),"invalid-api-key",{appName:TO.name});const kO={apiKey:IO,authDomain:uO,clientPlatform:gH,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:CD(gH)},aO=new iD(TO,SO,HO,kO);return function(OO,DO){const MO=(null===DO||void 0===DO?void 0:DO.persistence)||[],TO=(Array.isArray(MO)?MO:[MO]).map(HD);(null===DO||void 0===DO?void 0:DO.errorMap)&&OO._updateErrorMap(DO.errorMap),OO._initializeWithPersistence(TO,null===DO||void 0===DO?void 0:DO.popupRedirectResolver)}(aO,MO),aO}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((OO,DO,MO)=>{OO.getProvider("auth-internal").initialize()}))),(0,SO.z)(new uO.f("auth-internal",(OO=>(OO=>new uH(OO))(YD(OO.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,SO.O)(HH,IH,function(OO){switch(OO){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(gH)),(0,SO.O)(HH,IH,"esm2017")}};Object.freeze(modules);for(const OO in modules)Object.freeze(modules[OO]);