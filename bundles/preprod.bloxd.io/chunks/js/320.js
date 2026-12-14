/*! For license information please see li2brt.320.9f2ffbae.chunk.js.LICENSE.txt */
export const id = 320;
export const ids = [320];
export const modules = {
    41813: (TT, wT, NT) => {
        NT.r(wT), NT.d(wT, {
          ActionCodeOperation: () => mT,
          ActionCodeURL: () => Qw,
          AuthCredential: () => zw,
          AuthErrorCodes: () => ST,
          EmailAuthCredential: () => Ow,
          EmailAuthProvider: () => TN,
          FacebookAuthProvider: () => yN,
          FactorId: () => GT,
          GithubAuthProvider: () => xN,
          GoogleAuthProvider: () => rN,
          OAuthCredential: () => Zw,
          OAuthProvider: () => dN,
          OperationType: () => hT,
          PhoneAuthCredential: () => tw,
          PhoneAuthProvider: () => yy,
          PhoneMultiFactorGenerator: () => dr,
          ProviderId: () => oT,
          RecaptchaVerifier: () => td,
          SAMLAuthProvider: () => GN,
          SignInMethod: () => VT,
          TotpMultiFactorGenerator: () => yr,
          TotpSecret: () => xr,
          TwitterAuthProvider: () => oN,
          applyActionCode: () => iN,
          beforeAuthStateChanged: () => rd,
          browserLocalPersistence: () => Md,
          browserPopupRedirectResolver: () => Tr,
          browserSessionPersistence: () => fd,
          checkActionCode: () => cN,
          confirmPasswordReset: () => EN,
          connectAuthEmulator: () => jw,
          createUserWithEmailAndPassword: () => jN,
          debugErrorMap: () => BT,
          deleteUser: () => Vd,
          fetchSignInMethodsForEmail: () => aN,
          getAdditionalUserInfo: () => wd,
          getAuth: () => Br,
          getIdToken: () => JT,
          getIdTokenResult: () => OT,
          getMultiFactorResolver: () => Wd,
          getRedirectResult: () => ly,
          inMemoryPersistence: () => Yw,
          indexedDBLocalPersistence: () => zd,
          initializeAuth: () => Kw,
          initializeRecaptchaConfig: () => dd,
          isSignInWithEmailLink: () => zN,
          linkWithCredential: () => kN,
          linkWithPhoneNumber: () => Ty,
          linkWithPopup: () => By,
          linkWithRedirect: () => Uy,
          multiFactor: () => Rd,
          onAuthStateChanged: () => xd,
          onIdTokenChanged: () => yd,
          parseActionCodeURL: () => Hw,
          prodErrorMap: () => FT,
          reauthenticateWithCredential: () => XN,
          reauthenticateWithPhoneNumber: () => wy,
          reauthenticateWithPopup: () => Wy,
          reauthenticateWithRedirect: () => Xy,
          reload: () => Tw,
          sendEmailVerification: () => pN,
          sendPasswordResetEmail: () => LN,
          sendSignInLinkToEmail: () => qN,
          setPersistence: () => Nd,
          signInAnonymously: () => WN,
          signInWithCredential: () => fN,
          signInWithCustomToken: () => UN,
          signInWithEmailAndPassword: () => PN,
          signInWithEmailLink: () => sN,
          signInWithPhoneNumber: () => Hd,
          signInWithPopup: () => my,
          signInWithRedirect: () => ky,
          signOut: () => od,
          unlink: () => SN,
          updateCurrentUser: () => Gd,
          updateEmail: () => JN,
          updatePassword: () => ON,
          updatePhoneNumber: () => dy,
          updateProfile: () => vN,
          useDeviceLanguage: () => Yd,
          verifyBeforeUpdateEmail: () => nN,
          verifyPasswordResetCode: () => KN
        });
        var dT = NT(41794),
          yT = NT(41778);

        function rT(TT, wT) {
          var NT = {};
          for (var dT in TT) Object.prototype.hasOwnProperty.call(TT, dT) && wT.indexOf(dT) < 0 && (NT[dT] = TT[dT]);
          if (null != TT && "function" === typeof Object.getOwnPropertySymbols) {
            var yT = 0;
            for (dT = Object.getOwnPropertySymbols(TT); yT < dT.length; yT++) wT.indexOf(dT[yT]) < 0 && Object.prototype.propertyIsEnumerable.call(TT, dT[yT]) && (NT[dT[yT]] = TT[dT[yT]])
          }
          return NT
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var xT = NT(41800),
          YT = NT(41785);
        const GT = {
            PHONE: "phone",
            TOTP: "totp"
          },
          oT = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          VT = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          hT = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          mT = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function WT() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const BT = function() {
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
          FT = WT,
          RT = new dT.h("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          ST = {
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
          AT = new xT.c("@firebase/auth");

        function DT(TT) {
          if (AT.logLevel <= xT.b.ERROR) {
            for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
            AT.error(`Auth (${yT.g}): ${TT}`, ...NT)
          }
        }

        function MT(TT) {
          for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
          throw XT(TT, ...NT)
        }

        function uT(TT) {
          for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
          return XT(TT, ...NT)
        }

        function fT(TT, wT, NT) {
          const yT = Object.assign(Object.assign({}, FT()), {
            [wT]: NT
          });
          return new dT.h("auth", "Firebase", yT).create(wT, {
            appName: TT.name
          })
        }

        function kT(TT, wT, NT) {
          if (!(wT instanceof NT)) throw NT.name !== wT.constructor.name && MT(TT, "argument-error"), fT(TT, "argument-error", `Type of ${wT.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function XT(TT) {
          for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
          if ("string" !== typeof TT) {
            const wT = NT[0],
              dT = [...NT.slice(1)];
            return dT[0] && (dT[0].appName = TT.name), TT._errorFactory.create(wT, ...dT)
          }
          return RT.create(TT, ...NT)
        }

        function UT(TT, wT) {
          if (!TT) {
            for (var NT = arguments.length, dT = new Array(NT > 2 ? NT - 2 : 0), yT = 2; yT < NT; yT++) dT[yT - 2] = arguments[yT];
            throw XT(wT, ...dT)
          }
        }

        function lT(TT) {
          const wT = "INTERNAL ASSERTION FAILED: " + TT;
          throw DT(wT), new Error(wT)
        }

        function bT(TT, wT) {
          TT || lT(wT)
        }

        function gT() {
          var TT;
          return "undefined" !== typeof self && (null === (TT = self.location) || void 0 === TT ? void 0 : TT.href) || ""
        }

        function eT() {
          return "http:" === LT() || "https:" === LT()
        }

        function LT() {
          var TT;
          return "undefined" !== typeof self && (null === (TT = self.location) || void 0 === TT ? void 0 : TT.protocol) || null
        }
        class ET {
          constructor(TT, wT) {
            this.shortDelay = TT, this.longDelay = wT, bT(wT > TT, "Short delay should be less than long delay!"), this.isMobile = (0, dT.Z)() || (0, dT._)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (eT() || (0, dT.Q)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function iT(TT, wT) {
          bT(TT.emulator, "Emulator should always be set here");
          const {
            url: NT
          } = TT.emulator;
          return wT ? `${NT}${wT.startsWith("/")?wT.slice(1):wT}` : NT
        }
        class cT {
          static initialize(TT, wT, NT) {
            this.fetchImpl = TT, wT && (this.headersImpl = wT), NT && (this.responseImpl = NT)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void lT("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void lT("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void lT("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const KT = {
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
          jT = new ET(3e4, 6e4);

        function PT(TT, wT) {
          return TT.tenantId && !wT.tenantId ? Object.assign(Object.assign({}, wT), {
            tenantId: TT.tenantId
          }) : wT
        }
        async function qT(TT, wT, NT, yT) {
          return zT(TT, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let rT = {},
              xT = {};
            yT && ("GET" === wT ? xT = yT : rT = {
              body: JSON.stringify(yT)
            });
            const YT = (0, dT.cb)(Object.assign({
                key: TT.config.apiKey
              }, xT)).slice(1),
              GT = await TT._getAdditionalHeaders();
            return GT["Content-Type"] = "application/json", TT.languageCode && (GT["X-Firebase-Locale"] = TT.languageCode), cT.fetch()(aT(TT, TT.config.apiHost, NT, YT), Object.assign({
              method: wT,
              headers: GT,
              referrerPolicy: "no-referrer"
            }, rT))
          }))
        }
        async function zT(TT, wT, NT) {
          TT._canInitEmulator = !1;
          const yT = Object.assign(Object.assign({}, KT), wT);
          try {
            const wT = new pT(TT),
              dT = await Promise.race([NT(), wT.promise]);
            wT.clearNetworkTimeout();
            const rT = await dT.json();
            if ("needConfirmation" in rT) throw nT(TT, "account-exists-with-different-credential", rT);
            if (dT.ok && !("errorMessage" in rT)) return rT;
            {
              const wT = dT.ok ? rT.errorMessage : rT.error.message,
                [NT, xT] = wT.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === NT) throw nT(TT, "credential-already-in-use", rT);
              if ("EMAIL_EXISTS" === NT) throw nT(TT, "email-already-in-use", rT);
              if ("USER_DISABLED" === NT) throw nT(TT, "user-disabled", rT);
              const YT = yT[NT] || NT.toLowerCase().replace(/[_\s]+/g, "-");
              if (xT) throw fT(TT, YT, xT);
              MT(TT, YT)
            }
          } catch (rT) {
            if (rT instanceof dT.i) throw rT;
            MT(TT, "network-request-failed", {
              message: String(rT)
            })
          }
        }
        async function sT(TT, wT, NT, dT) {
          let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const rT = await qT(TT, wT, NT, dT, yT);
          return "mfaPendingCredential" in rT && MT(TT, "multi-factor-auth-required", {
            _serverResponse: rT
          }), rT
        }

        function aT(TT, wT, NT, dT) {
          const yT = `${wT}${NT}?${dT}`;
          return TT.config.emulator ? iT(TT.config, yT) : `${TT.config.apiScheme}://${yT}`
        }
        class pT {
          constructor(TT) {
            this.auth = TT, this.timer = null, this.promise = new Promise(((TT, wT) => {
              this.timer = setTimeout((() => wT(uT(this.auth, "network-request-failed"))), jT.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function nT(TT, wT, NT) {
          const dT = {
            appName: TT.name
          };
          NT.email && (dT.email = NT.email), NT.phoneNumber && (dT.phoneNumber = NT.phoneNumber);
          const yT = uT(TT, wT, dT);
          return yT.customData._tokenResponse = NT, yT
        }

        function vT(TT) {
          if (TT) try {
            const wT = new Date(Number(TT));
            if (!isNaN(wT.getTime())) return wT.toUTCString()
          } catch (wT) {}
        }

        function JT(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, dT.J)(TT).getIdToken(wT)
        }
        async function OT(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const NT = (0, dT.J)(TT),
            yT = await NT.getIdToken(wT),
            rT = ZT(yT);
          UT(rT && rT.exp && rT.auth_time && rT.iat, NT.auth, "internal-error");
          const xT = "object" === typeof rT.firebase ? rT.firebase : void 0,
            YT = null === xT || void 0 === xT ? void 0 : xT.sign_in_provider;
          return {
            claims: rT,
            token: yT,
            authTime: vT(CT(rT.auth_time)),
            issuedAtTime: vT(CT(rT.iat)),
            expirationTime: vT(CT(rT.exp)),
            signInProvider: YT || null,
            signInSecondFactor: (null === xT || void 0 === xT ? void 0 : xT.sign_in_second_factor) || null
          }
        }

        function CT(TT) {
          return 1e3 * Number(TT)
        }

        function ZT(TT) {
          const [wT, NT, yT] = TT.split(".");
          if (void 0 === wT || void 0 === NT || void 0 === yT) return DT("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const TT = (0, dT.q)(NT);
            return TT ? JSON.parse(TT) : (DT("Failed to decode base64 JWT payload"), null)
          } catch (rT) {
            return DT("Caught error parsing JWT payload as JSON", null === rT || void 0 === rT ? void 0 : rT.toString()), null
          }
        }
        async function IT(TT, wT) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return wT;
          try {
            return await wT
          } catch (NT) {
            throw NT instanceof dT.i && function(TT) {
              let {
                code: wT
              } = TT;
              return "auth/user-disabled" === wT || "auth/user-token-expired" === wT
            }(NT) && TT.auth.currentUser === TT && await TT.auth.signOut(), NT
          }
        }
        class tT {
          constructor(TT) {
            this.user = TT, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(TT) {
            var wT;
            if (TT) {
              const TT = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), TT
            } {
              this.errorBackoff = 3e4;
              const TT = (null !== (wT = this.user.stsTokenManager.expirationTime) && void 0 !== wT ? wT : 0) - Date.now() - 3e5;
              return Math.max(0, TT)
            }
          }
          schedule() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const wT = this.getInterval(TT);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), wT)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (TT) {
              return void("auth/network-request-failed" === (null === TT || void 0 === TT ? void 0 : TT.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class QT {
          constructor(TT, wT) {
            this.createdAt = TT, this.lastLoginAt = wT, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = vT(this.lastLoginAt), this.creationTime = vT(this.createdAt)
          }
          _copy(TT) {
            this.createdAt = TT.createdAt, this.lastLoginAt = TT.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function HT(TT) {
          var wT;
          const NT = TT.auth,
            dT = await TT.getIdToken(),
            yT = await IT(TT, async function(TT, wT) {
              return qT(TT, "POST", "/v1/accounts:lookup", wT)
            }(NT, {
              idToken: dT
            }));
          UT(null === yT || void 0 === yT ? void 0 : yT.users.length, NT, "internal-error");
          const xT = yT.users[0];
          TT._notifyReloadListener(xT);
          const YT = (null === (wT = xT.providerUserInfo) || void 0 === wT ? void 0 : wT.length) ? xT.providerUserInfo.map((TT => {
            var {
              providerId: wT
            } = TT, NT = rT(TT, ["providerId"]);
            return {
              providerId: wT,
              uid: NT.rawId || "",
              displayName: NT.displayName || null,
              email: NT.email || null,
              phoneNumber: NT.phoneNumber || null,
              photoURL: NT.photoUrl || null
            }
          })) : [];
          const GT = (oT = TT.providerData, VT = YT, [...oT.filter((TT => !VT.some((wT => wT.providerId === TT.providerId)))), ...VT]);
          var oT, VT;
          const hT = TT.isAnonymous,
            mT = !(TT.email && xT.passwordHash) && !(null === GT || void 0 === GT ? void 0 : GT.length),
            WT = !!hT && mT,
            BT = {
              uid: xT.localId,
              displayName: xT.displayName || null,
              photoURL: xT.photoUrl || null,
              email: xT.email || null,
              emailVerified: xT.emailVerified || !1,
              phoneNumber: xT.phoneNumber || null,
              tenantId: xT.tenantId || null,
              providerData: GT,
              metadata: new QT(xT.createdAt, xT.lastLoginAt),
              isAnonymous: WT
            };
          Object.assign(TT, BT)
        }
        async function Tw(TT) {
          const wT = (0, dT.J)(TT);
          await HT(wT), await wT.auth._persistUserIfCurrent(wT), wT.auth._notifyListenersIfCurrent(wT)
        }
        class ww {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(TT) {
            UT(TT.idToken, "internal-error"), UT("undefined" !== typeof TT.idToken, "internal-error"), UT("undefined" !== typeof TT.refreshToken, "internal-error");
            const wT = "expiresIn" in TT && "undefined" !== typeof TT.expiresIn ? Number(TT.expiresIn) : function(TT) {
              const wT = ZT(TT);
              return UT(wT, "internal-error"), UT("undefined" !== typeof wT.exp, "internal-error"), UT("undefined" !== typeof wT.iat, "internal-error"), Number(wT.exp) - Number(wT.iat)
            }(TT.idToken);
            this.updateTokensAndExpiration(TT.idToken, TT.refreshToken, wT)
          }
          async getToken(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return UT(!this.accessToken || this.refreshToken, TT, "user-token-expired"), wT || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(TT, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(TT, wT) {
            const {
              accessToken: NT,
              refreshToken: yT,
              expiresIn: rT
            } = await async function(TT, wT) {
              const NT = await zT(TT, {}, (async () => {
                const NT = (0, dT.cb)({
                    grant_type: "refresh_token",
                    refresh_token: wT
                  }).slice(1),
                  {
                    tokenApiHost: yT,
                    apiKey: rT
                  } = TT.config,
                  xT = aT(TT, yT, "/v1/token", `key=${rT}`),
                  YT = await TT._getAdditionalHeaders();
                return YT["Content-Type"] = "application/x-www-form-urlencoded", cT.fetch()(xT, {
                  method: "POST",
                  headers: YT,
                  body: NT
                })
              }));
              return {
                accessToken: NT.access_token,
                expiresIn: NT.expires_in,
                refreshToken: NT.refresh_token
              }
            }(TT, wT);
            this.updateTokensAndExpiration(NT, yT, Number(rT))
          }
          updateTokensAndExpiration(TT, wT, NT) {
            this.refreshToken = wT || null, this.accessToken = TT || null, this.expirationTime = Date.now() + 1e3 * NT
          }
          static fromJSON(TT, wT) {
            const {
              refreshToken: NT,
              accessToken: dT,
              expirationTime: yT
            } = wT, rT = new ww;
            return NT && (UT("string" === typeof NT, "internal-error", {
              appName: TT
            }), rT.refreshToken = NT), dT && (UT("string" === typeof dT, "internal-error", {
              appName: TT
            }), rT.accessToken = dT), yT && (UT("number" === typeof yT, "internal-error", {
              appName: TT
            }), rT.expirationTime = yT), rT
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(TT) {
            this.accessToken = TT.accessToken, this.refreshToken = TT.refreshToken, this.expirationTime = TT.expirationTime
          }
          _clone() {
            return Object.assign(new ww, this.toJSON())
          }
          _performRefresh() {
            return lT("not implemented")
          }
        }

        function Nw(TT, wT) {
          UT("string" === typeof TT || "undefined" === typeof TT, "internal-error", {
            appName: wT
          })
        }
        class dw {
          constructor(TT) {
            var {
              uid: wT,
              auth: NT,
              stsTokenManager: dT
            } = TT, yT = rT(TT, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new tT(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = wT, this.auth = NT, this.stsTokenManager = dT, this.accessToken = dT.accessToken, this.displayName = yT.displayName || null, this.email = yT.email || null, this.emailVerified = yT.emailVerified || !1, this.phoneNumber = yT.phoneNumber || null, this.photoURL = yT.photoURL || null, this.isAnonymous = yT.isAnonymous || !1, this.tenantId = yT.tenantId || null, this.providerData = yT.providerData ? [...yT.providerData] : [], this.metadata = new QT(yT.createdAt || void 0, yT.lastLoginAt || void 0)
          }
          async getIdToken(TT) {
            const wT = await IT(this, this.stsTokenManager.getToken(this.auth, TT));
            return UT(wT, this.auth, "internal-error"), this.accessToken !== wT && (this.accessToken = wT, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), wT
          }
          getIdTokenResult(TT) {
            return OT(this, TT)
          }
          reload() {
            return Tw(this)
          }
          _assign(TT) {
            this !== TT && (UT(this.uid === TT.uid, this.auth, "internal-error"), this.displayName = TT.displayName, this.photoURL = TT.photoURL, this.email = TT.email, this.emailVerified = TT.emailVerified, this.phoneNumber = TT.phoneNumber, this.isAnonymous = TT.isAnonymous, this.tenantId = TT.tenantId, this.providerData = TT.providerData.map((TT => Object.assign({}, TT))), this.metadata._copy(TT.metadata), this.stsTokenManager._assign(TT.stsTokenManager))
          }
          _clone(TT) {
            const wT = new dw(Object.assign(Object.assign({}, this), {
              auth: TT,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return wT.metadata._copy(this.metadata), wT
          }
          _onReload(TT) {
            UT(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = TT, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(TT) {
            this.reloadListener ? this.reloadListener(TT) : this.reloadUserInfo = TT
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              NT = !1;
            TT.idToken && TT.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(TT), NT = !0), wT && await HT(this), await this.auth._persistUserIfCurrent(this), NT && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const TT = await this.getIdToken();
            return await IT(this, async function(TT, wT) {
              return qT(TT, "POST", "/v1/accounts:delete", wT)
            }(this.auth, {
              idToken: TT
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
              providerData: this.providerData.map((TT => Object.assign({}, TT))),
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
          static _fromJSON(TT, wT) {
            var NT, dT, yT, rT, xT, YT, GT, oT;
            const VT = null !== (NT = wT.displayName) && void 0 !== NT ? NT : void 0,
              hT = null !== (dT = wT.email) && void 0 !== dT ? dT : void 0,
              mT = null !== (yT = wT.phoneNumber) && void 0 !== yT ? yT : void 0,
              WT = null !== (rT = wT.photoURL) && void 0 !== rT ? rT : void 0,
              BT = null !== (xT = wT.tenantId) && void 0 !== xT ? xT : void 0,
              FT = null !== (YT = wT._redirectEventId) && void 0 !== YT ? YT : void 0,
              RT = null !== (GT = wT.createdAt) && void 0 !== GT ? GT : void 0,
              ST = null !== (oT = wT.lastLoginAt) && void 0 !== oT ? oT : void 0,
              {
                uid: AT,
                emailVerified: DT,
                isAnonymous: MT,
                providerData: uT,
                stsTokenManager: fT
              } = wT;
            UT(AT && fT, TT, "internal-error");
            const kT = ww.fromJSON(this.name, fT);
            UT("string" === typeof AT, TT, "internal-error"), Nw(VT, TT.name), Nw(hT, TT.name), UT("boolean" === typeof DT, TT, "internal-error"), UT("boolean" === typeof MT, TT, "internal-error"), Nw(mT, TT.name), Nw(WT, TT.name), Nw(BT, TT.name), Nw(FT, TT.name), Nw(RT, TT.name), Nw(ST, TT.name);
            const XT = new dw({
              uid: AT,
              auth: TT,
              email: hT,
              emailVerified: DT,
              displayName: VT,
              isAnonymous: MT,
              photoURL: WT,
              phoneNumber: mT,
              tenantId: BT,
              stsTokenManager: kT,
              createdAt: RT,
              lastLoginAt: ST
            });
            return uT && Array.isArray(uT) && (XT.providerData = uT.map((TT => Object.assign({}, TT)))), FT && (XT._redirectEventId = FT), XT
          }
          static async _fromIdTokenResponse(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const dT = new ww;
            dT.updateFromServerResponse(wT);
            const yT = new dw({
              uid: wT.localId,
              auth: TT,
              stsTokenManager: dT,
              isAnonymous: NT
            });
            return await HT(yT), yT
          }
        }
        const yw = new Map;

        function rw(TT) {
          bT(TT instanceof Function, "Expected a class definition");
          let wT = yw.get(TT);
          return wT ? (bT(wT instanceof TT, "Instance stored in cache mismatched with class"), wT) : (wT = new TT, yw.set(TT, wT), wT)
        }
        class xw {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(TT, wT) {
            this.storage[TT] = wT
          }
          async _get(TT) {
            const wT = this.storage[TT];
            return void 0 === wT ? null : wT
          }
          async _remove(TT) {
            delete this.storage[TT]
          }
          _addListener(TT, wT) {}
          _removeListener(TT, wT) {}
        }
        xw.type = "NONE";
        const Yw = xw;

        function Gw(TT, wT, NT) {
          return `firebase:${TT}:${wT}:${NT}`
        }
        class ow {
          constructor(TT, wT, NT) {
            this.persistence = TT, this.auth = wT, this.userKey = NT;
            const {
              config: dT,
              name: yT
            } = this.auth;
            this.fullUserKey = Gw(this.userKey, dT.apiKey, yT), this.fullPersistenceKey = Gw("persistence", dT.apiKey, yT), this.boundEventHandler = wT._onStorageEvent.bind(wT), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(TT) {
            return this.persistence._set(this.fullUserKey, TT.toJSON())
          }
          async getCurrentUser() {
            const TT = await this.persistence._get(this.fullUserKey);
            return TT ? dw._fromJSON(this.auth, TT) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(TT) {
            if (this.persistence === TT) return;
            const wT = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = TT, wT ? this.setCurrentUser(wT) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!wT.length) return new ow(rw(Yw), TT, NT);
            const dT = (await Promise.all(wT.map((async TT => {
              if (await TT._isAvailable()) return TT
            })))).filter((TT => TT));
            let yT = dT[0] || rw(Yw);
            const rT = Gw(NT, TT.config.apiKey, TT.name);
            let xT = null;
            for (const oT of wT) try {
              const wT = await oT._get(rT);
              if (wT) {
                const NT = dw._fromJSON(TT, wT);
                oT !== yT && (xT = NT), yT = oT;
                break
              }
            } catch (GT) {}
            const YT = dT.filter((TT => TT._shouldAllowMigration));
            return yT._shouldAllowMigration && YT.length ? (yT = YT[0], xT && await yT._set(rT, xT.toJSON()), await Promise.all(wT.map((async TT => {
              if (TT !== yT) try {
                await TT._remove(rT)
              } catch (GT) {}
            }))), new ow(yT, TT, NT)) : new ow(yT, TT, NT)
          }
        }

        function Vw(TT) {
          const wT = TT.toLowerCase();
          if (wT.includes("opera/") || wT.includes("opr/") || wT.includes("opios/")) return "Opera";
          if (Bw(wT)) return "IEMobile";
          if (wT.includes("msie") || wT.includes("trident/")) return "IE";
          if (wT.includes("edge/")) return "Edge";
          if (hw(wT)) return "Firefox";
          if (wT.includes("silk/")) return "Silk";
          if (Rw(wT)) return "Blackberry";
          if (Sw(wT)) return "Webos";
          if (mw(wT)) return "Safari";
          if ((wT.includes("chrome/") || Ww(wT)) && !wT.includes("edge/")) return "Chrome";
          if (Fw(wT)) return "Android";
          {
            const wT = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              NT = TT.match(wT);
            if (2 === (null === NT || void 0 === NT ? void 0 : NT.length)) return NT[1]
          }
          return "Other"
        }

        function hw() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
          return /firefox\//i.test(TT)
        }

        function mw() {
          const TT = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)()).toLowerCase();
          return TT.includes("safari/") && !TT.includes("chrome/") && !TT.includes("crios/") && !TT.includes("android")
        }

        function Ww() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
          return /crios\//i.test(TT)
        }

        function Bw() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
          return /iemobile/i.test(TT)
        }

        function Fw() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
          return /android/i.test(TT)
        }

        function Rw() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
          return /blackberry/i.test(TT)
        }

        function Sw() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
          return /webos/i.test(TT)
        }

        function Aw() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
          return /iphone|ipad|ipod/i.test(TT) || /macintosh/i.test(TT) && /mobile/i.test(TT)
        }

        function Dw() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
          return Aw(TT) || Fw(TT) || Sw(TT) || Rw(TT) || /windows phone/i.test(TT) || Bw(TT)
        }

        function Mw(TT) {
          let wT, NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (TT) {
            case "Browser":
              wT = Vw((0, dT.N)());
              break;
            case "Worker":
              wT = `${Vw((0,dT.N)())}-${TT}`;
              break;
            default:
              wT = TT
          }
          const rT = NT.length ? NT.join(",") : "FirebaseCore-web";
          return `${wT}/JsCore/${yT.g}/${rT}`
        }
        async function uw(TT, wT) {
          return qT(TT, "GET", "/v2/recaptchaConfig", PT(TT, wT))
        }

        function fw(TT) {
          return void 0 !== TT && void 0 !== TT.getResponse
        }

        function kw(TT) {
          return void 0 !== TT && void 0 !== TT.enterprise
        }
        class Xw {
          constructor(TT) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === TT.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = TT.recaptchaKey.split("/")[3], this.emailPasswordEnabled = TT.recaptchaEnforcementState.some((TT => "EMAIL_PASSWORD_PROVIDER" === TT.provider && "OFF" !== TT.enforcementState))
          }
        }

        function Uw(TT) {
          return new Promise(((wT, NT) => {
            const dT = document.createElement("script");
            dT.setAttribute("src", TT), dT.onload = wT, dT.onerror = TT => {
                const wT = uT("internal-error");
                wT.customData = TT, NT(wT)
              }, dT.type = "text/javascript", dT.charset = "UTF-8",
              function() {
                var TT, wT;
                return null !== (wT = null === (TT = document.getElementsByTagName("head")) || void 0 === TT ? void 0 : TT[0]) && void 0 !== wT ? wT : document
              }().appendChild(dT)
          }))
        }

        function lw(TT) {
          return `__${TT}${Math.floor(1e6*Math.random())}`
        }
        class bw {
          constructor(TT) {
            this.type = "recaptcha-enterprise", this.auth = Ew(TT)
          }
          async verify() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function NT(wT, NT, dT) {
              const yT = window.grecaptcha;
              kw(yT) ? yT.enterprise.ready((() => {
                yT.enterprise.execute(wT, {
                  action: TT
                }).then((TT => {
                  NT(TT)
                })).catch((() => {
                  NT("NO_RECAPTCHA")
                }))
              })) : dT(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((TT, dT) => {
              (async function(TT) {
                if (!wT) {
                  if (null == TT.tenantId && null != TT._agentRecaptchaConfig) return TT._agentRecaptchaConfig.siteKey;
                  if (null != TT.tenantId && void 0 !== TT._tenantRecaptchaConfigs[TT.tenantId]) return TT._tenantRecaptchaConfigs[TT.tenantId].siteKey
                }
                return new Promise((async (wT, NT) => {
                  uw(TT, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((dT => {
                    if (void 0 !== dT.recaptchaKey) {
                      const NT = new Xw(dT);
                      return null == TT.tenantId ? TT._agentRecaptchaConfig = NT : TT._tenantRecaptchaConfigs[TT.tenantId] = NT, wT(NT.siteKey)
                    }
                    NT(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((TT => {
                    NT(TT)
                  }))
                }))
              })(this.auth).then((yT => {
                if (!wT && kw(window.grecaptcha)) NT(yT, TT, dT);
                else {
                  if ("undefined" === typeof window) return void dT(new Error("RecaptchaVerifier is only supported in browser"));
                  Uw("https://www.google.com/recaptcha/enterprise.js?render=" + yT).then((() => {
                    NT(yT, TT, dT)
                  })).catch((TT => {
                    dT(TT)
                  }))
                }
              })).catch((TT => {
                dT(TT)
              }))
            }))
          }
        }
        async function gw(TT, wT, NT) {
          let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const yT = new bw(TT);
          let rT;
          try {
            rT = await yT.verify(NT)
          } catch (YT) {
            rT = await yT.verify(NT, !0)
          }
          const xT = Object.assign({}, wT);
          return dT ? Object.assign(xT, {
            captchaResp: rT
          }) : Object.assign(xT, {
            captchaResponse: rT
          }), Object.assign(xT, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(xT, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), xT
        }
        class ew {
          constructor(TT) {
            this.auth = TT, this.queue = []
          }
          pushCallback(TT, wT) {
            const NT = wT => new Promise(((NT, dT) => {
              try {
                NT(TT(wT))
              } catch (yT) {
                dT(yT)
              }
            }));
            NT.onAbort = wT, this.queue.push(NT);
            const dT = this.queue.length - 1;
            return () => {
              this.queue[dT] = () => Promise.resolve()
            }
          }
          async runMiddleware(TT) {
            if (this.auth.currentUser === TT) return;
            const wT = [];
            try {
              for (const NT of this.queue) await NT(TT), NT.onAbort && wT.push(NT.onAbort)
            } catch (NT) {
              wT.reverse();
              for (const TT of wT) try {
                TT()
              } catch (dT) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === NT || void 0 === NT ? void 0 : NT.message
              })
            }
          }
        }
        class Lw {
          constructor(TT, wT, NT, dT) {
            this.app = TT, this.heartbeatServiceProvider = wT, this.appCheckServiceProvider = NT, this.config = dT, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new iw(this), this.idTokenSubscription = new iw(this), this.beforeStateQueue = new ew(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = RT, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = TT.name, this.clientVersion = dT.sdkClientVersion
          }
          _initializeWithPersistence(TT, wT) {
            return wT && (this._popupRedirectResolver = rw(wT)), this._initializationPromise = this.queue((async () => {
              var NT, dT;
              if (!this._deleted && (this.persistenceManager = await ow.create(this, TT), !this._deleted)) {
                if (null === (NT = this._popupRedirectResolver) || void 0 === NT ? void 0 : NT._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (yT) {}
                await this.initializeCurrentUser(wT), this.lastNotifiedUid = (null === (dT = this.currentUser) || void 0 === dT ? void 0 : dT.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const TT = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || TT ? this.currentUser && TT && this.currentUser.uid === TT.uid ? (this._currentUser._assign(TT), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(TT, !0) : void 0
          }
          async initializeCurrentUser(TT) {
            var wT;
            const NT = await this.assertedPersistence.getCurrentUser();
            let dT = NT,
              yT = !1;
            if (TT && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const NT = null === (wT = this.redirectUser) || void 0 === wT ? void 0 : wT._redirectEventId,
                rT = null === dT || void 0 === dT ? void 0 : dT._redirectEventId,
                xT = await this.tryRedirectSignIn(TT);
              NT && NT !== rT || !(null === xT || void 0 === xT ? void 0 : xT.user) || (dT = xT.user, yT = !0)
            }
            if (!dT) return this.directlySetCurrentUser(null);
            if (!dT._redirectEventId) {
              if (yT) try {
                await this.beforeStateQueue.runMiddleware(dT)
              } catch (rT) {
                dT = NT, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(rT)))
              }
              return dT ? this.reloadAndSetCurrentUserOrClear(dT) : this.directlySetCurrentUser(null)
            }
            return UT(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === dT._redirectEventId ? this.directlySetCurrentUser(dT) : this.reloadAndSetCurrentUserOrClear(dT)
          }
          async tryRedirectSignIn(TT) {
            let wT = null;
            try {
              wT = await this._popupRedirectResolver._completeRedirectFn(this, TT, !0)
            } catch (NT) {
              await this._setRedirectUser(null)
            }
            return wT
          }
          async reloadAndSetCurrentUserOrClear(TT) {
            try {
              await HT(TT)
            } catch (wT) {
              if ("auth/network-request-failed" !== (null === wT || void 0 === wT ? void 0 : wT.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(TT)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const TT = navigator;
              return TT.languages && TT.languages[0] || TT.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(TT) {
            const wT = TT ? (0, dT.J)(TT) : null;
            return wT && UT(wT.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(wT && wT._clone(this))
          }
          async _updateCurrentUser(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return TT && UT(this.tenantId === TT.tenantId, this, "tenant-id-mismatch"), wT || await this.beforeStateQueue.runMiddleware(TT), this.queue((async () => {
              await this.directlySetCurrentUser(TT), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(TT) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(rw(TT))
            }))
          }
          async initializeRecaptchaConfig() {
            const TT = await uw(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              wT = new Xw(TT);
            if (null == this.tenantId ? this._agentRecaptchaConfig = wT : this._tenantRecaptchaConfigs[this.tenantId] = wT, wT.emailPasswordEnabled) {
              new bw(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(TT) {
            this._errorFactory = new dT.h("auth", "Firebase", TT())
          }
          onAuthStateChanged(TT, wT, NT) {
            return this.registerStateListener(this.authStateSubscription, TT, wT, NT)
          }
          beforeAuthStateChanged(TT, wT) {
            return this.beforeStateQueue.pushCallback(TT, wT)
          }
          onIdTokenChanged(TT, wT, NT) {
            return this.registerStateListener(this.idTokenSubscription, TT, wT, NT)
          }
          toJSON() {
            var TT;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (TT = this._currentUser) || void 0 === TT ? void 0 : TT.toJSON()
            }
          }
          async _setRedirectUser(TT, wT) {
            const NT = await this.getOrInitRedirectPersistenceManager(wT);
            return null === TT ? NT.removeCurrentUser() : NT.setCurrentUser(TT)
          }
          async getOrInitRedirectPersistenceManager(TT) {
            if (!this.redirectPersistenceManager) {
              const wT = TT && rw(TT) || this._popupRedirectResolver;
              UT(wT, this, "argument-error"), this.redirectPersistenceManager = await ow.create(this, [rw(wT._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(TT) {
            var wT, NT;
            return this._isInitialized && await this.queue((async () => {})), (null === (wT = this._currentUser) || void 0 === wT ? void 0 : wT._redirectEventId) === TT ? this._currentUser : (null === (NT = this.redirectUser) || void 0 === NT ? void 0 : NT._redirectEventId) === TT ? this.redirectUser : null
          }
          async _persistUserIfCurrent(TT) {
            if (TT === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(TT)))
          }
          _notifyListenersIfCurrent(TT) {
            TT === this.currentUser && this.notifyAuthListeners()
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
            var TT, wT;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const NT = null !== (wT = null === (TT = this.currentUser) || void 0 === TT ? void 0 : TT.uid) && void 0 !== wT ? wT : null;
            this.lastNotifiedUid !== NT && (this.lastNotifiedUid = NT, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(TT, wT, NT, dT) {
            if (this._deleted) return () => {};
            const yT = "function" === typeof wT ? wT : wT.next.bind(wT),
              rT = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return UT(rT, this, "internal-error"), rT.then((() => yT(this.currentUser))), "function" === typeof wT ? TT.addObserver(wT, NT, dT) : TT.addObserver(wT)
          }
          async directlySetCurrentUser(TT) {
            this.currentUser && this.currentUser !== TT && this._currentUser._stopProactiveRefresh(), TT && this.isProactiveRefreshEnabled && TT._startProactiveRefresh(), this.currentUser = TT, TT ? await this.assertedPersistence.setCurrentUser(TT) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(TT) {
            return this.operations = this.operations.then(TT, TT), this.operations
          }
          get assertedPersistence() {
            return UT(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(TT) {
            TT && !this.frameworks.includes(TT) && (this.frameworks.push(TT), this.frameworks.sort(), this.clientVersion = Mw(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var TT;
            const wT = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (wT["X-Firebase-gmpid"] = this.app.options.appId);
            const NT = await (null === (TT = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === TT ? void 0 : TT.getHeartbeatsHeader());
            NT && (wT["X-Firebase-Client"] = NT);
            const dT = await this._getAppCheckToken();
            return dT && (wT["X-Firebase-AppCheck"] = dT), wT
          }
          async _getAppCheckToken() {
            var TT;
            const wT = await (null === (TT = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === TT ? void 0 : TT.getToken());
            return (null === wT || void 0 === wT ? void 0 : wT.error) && function(TT) {
              if (AT.logLevel <= xT.b.WARN) {
                for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
                AT.warn(`Auth (${yT.g}): ${TT}`, ...NT)
              }
            }(`Error while retrieving App Check token: ${wT.error}`), null === wT || void 0 === wT ? void 0 : wT.token
          }
        }

        function Ew(TT) {
          return (0, dT.J)(TT)
        }
        class iw {
          constructor(TT) {
            this.auth = TT, this.observer = null, this.addObserver = (0, dT.x)((TT => this.observer = TT))
          }
          get next() {
            return UT(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function Kw(TT, wT) {
          const NT = (0, yT.w)(TT, "auth");
          if (NT.isInitialized()) {
            const TT = NT.getImmediate(),
              yT = NT.getOptions();
            if ((0, dT.z)(yT, null !== wT && void 0 !== wT ? wT : {})) return TT;
            MT(TT, "already-initialized")
          }
          return NT.initialize({
            options: wT
          })
        }

        function jw(TT, wT, NT) {
          const dT = Ew(TT);
          UT(dT._canInitEmulator, dT, "emulator-config-failed"), UT(/^https?:\/\//.test(wT), dT, "invalid-emulator-scheme");
          const yT = !!(null === NT || void 0 === NT ? void 0 : NT.disableWarnings),
            rT = Pw(wT),
            {
              host: xT,
              port: YT
            } = function(TT) {
              const wT = Pw(TT),
                NT = /(\/\/)?([^?#/]+)/.exec(TT.substr(wT.length));
              if (!NT) return {
                host: "",
                port: null
              };
              const dT = NT[2].split("@").pop() || "",
                yT = /^(\[[^\]]+\])(:|$)/.exec(dT);
              if (yT) {
                const TT = yT[1];
                return {
                  host: TT,
                  port: qw(dT.substr(TT.length + 1))
                }
              } {
                const [TT, wT] = dT.split(":");
                return {
                  host: TT,
                  port: qw(wT)
                }
              }
            }(wT),
            GT = null === YT ? "" : `:${YT}`;
          dT.config.emulator = {
            url: `${rT}//${xT}${GT}/`
          }, dT.settings.appVerificationDisabledForTesting = !0, dT.emulatorConfig = Object.freeze({
            host: xT,
            port: YT,
            protocol: rT.replace(":", ""),
            options: Object.freeze({
              disableWarnings: yT
            })
          }), yT || function() {
            function TT() {
              const TT = document.createElement("p"),
                wT = TT.style;
              TT.innerText = "Running in emulator mode. Do not use with production credentials.", wT.position = "fixed", wT.width = "100%", wT.backgroundColor = "#ffffff", wT.border = ".1em solid #000000", wT.color = "#b50000", wT.bottom = "0px", wT.left = "0px", wT.margin = "0px", wT.zIndex = "10000", wT.textAlign = "center", TT.classList.add("firebase-emulator-warning"), document.body.appendChild(TT)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", TT) : TT())
          }()
        }

        function Pw(TT) {
          const wT = TT.indexOf(":");
          return wT < 0 ? "" : TT.substr(0, wT + 1)
        }

        function qw(TT) {
          if (!TT) return null;
          const wT = Number(TT);
          return isNaN(wT) ? null : wT
        }
        class zw {
          constructor(TT, wT) {
            this.providerId = TT, this.signInMethod = wT
          }
          toJSON() {
            return lT("not implemented")
          }
          _getIdTokenResponse(TT) {
            return lT("not implemented")
          }
          _linkToIdToken(TT, wT) {
            return lT("not implemented")
          }
          _getReauthenticationResolver(TT) {
            return lT("not implemented")
          }
        }
        async function sw(TT, wT) {
          return qT(TT, "POST", "/v1/accounts:resetPassword", PT(TT, wT))
        }
        async function aw(TT, wT) {
          return qT(TT, "POST", "/v1/accounts:update", wT)
        }
        async function pw(TT, wT) {
          return sT(TT, "POST", "/v1/accounts:signInWithPassword", PT(TT, wT))
        }
        async function nw(TT, wT) {
          return qT(TT, "POST", "/v1/accounts:sendOobCode", PT(TT, wT))
        }
        async function vw(TT, wT) {
          return nw(TT, wT)
        }
        async function Jw(TT, wT) {
          return nw(TT, wT)
        }
        class Ow extends zw {
          constructor(TT, wT, NT) {
            let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", NT), this._email = TT, this._password = wT, this._tenantId = dT
          }
          static _fromEmailAndPassword(TT, wT) {
            return new Ow(TT, wT, "password")
          }
          static _fromEmailAndCode(TT, wT) {
            return new Ow(TT, wT, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(TT) {
            const wT = "string" === typeof TT ? JSON.parse(TT) : TT;
            if ((null === wT || void 0 === wT ? void 0 : wT.email) && (null === wT || void 0 === wT ? void 0 : wT.password)) {
              if ("password" === wT.signInMethod) return this._fromEmailAndPassword(wT.email, wT.password);
              if ("emailLink" === wT.signInMethod) return this._fromEmailAndCode(wT.email, wT.password, wT.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(TT) {
            var wT;
            switch (this.signInMethod) {
              case "password":
                const NT = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (wT = TT._getRecaptchaConfig()) || void 0 === wT ? void 0 : wT.emailPasswordEnabled) {
                  const wT = await gw(TT, NT, "signInWithPassword");
                  return pw(TT, wT)
                }
                return pw(TT, NT).catch((async wT => {
                  if ("auth/missing-recaptcha-token" === wT.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const wT = await gw(TT, NT, "signInWithPassword");
                    return pw(TT, wT)
                  }
                  return Promise.reject(wT)
                }));
              case "emailLink":
                return async function(TT, wT) {
                  return sT(TT, "POST", "/v1/accounts:signInWithEmailLink", PT(TT, wT))
                }(TT, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                MT(TT, "internal-error")
            }
          }
          async _linkToIdToken(TT, wT) {
            switch (this.signInMethod) {
              case "password":
                return aw(TT, {
                  idToken: wT,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(TT, wT) {
                  return sT(TT, "POST", "/v1/accounts:signInWithEmailLink", PT(TT, wT))
                }(TT, {
                  idToken: wT,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                MT(TT, "internal-error")
            }
          }
          _getReauthenticationResolver(TT) {
            return this._getIdTokenResponse(TT)
          }
        }
        async function Cw(TT, wT) {
          return sT(TT, "POST", "/v1/accounts:signInWithIdp", PT(TT, wT))
        }
        class Zw extends zw {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(TT) {
            const wT = new Zw(TT.providerId, TT.signInMethod);
            return TT.idToken || TT.accessToken ? (TT.idToken && (wT.idToken = TT.idToken), TT.accessToken && (wT.accessToken = TT.accessToken), TT.nonce && !TT.pendingToken && (wT.nonce = TT.nonce), TT.pendingToken && (wT.pendingToken = TT.pendingToken)) : TT.oauthToken && TT.oauthTokenSecret ? (wT.accessToken = TT.oauthToken, wT.secret = TT.oauthTokenSecret) : MT("argument-error"), wT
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
          static fromJSON(TT) {
            const wT = "string" === typeof TT ? JSON.parse(TT) : TT,
              {
                providerId: NT,
                signInMethod: dT
              } = wT,
              yT = rT(wT, ["providerId", "signInMethod"]);
            if (!NT || !dT) return null;
            const xT = new Zw(NT, dT);
            return xT.idToken = yT.idToken || void 0, xT.accessToken = yT.accessToken || void 0, xT.secret = yT.secret, xT.nonce = yT.nonce, xT.pendingToken = yT.pendingToken || null, xT
          }
          _getIdTokenResponse(TT) {
            return Cw(TT, this.buildRequest())
          }
          _linkToIdToken(TT, wT) {
            const NT = this.buildRequest();
            return NT.idToken = wT, Cw(TT, NT)
          }
          _getReauthenticationResolver(TT) {
            const wT = this.buildRequest();
            return wT.autoCreate = !1, Cw(TT, wT)
          }
          buildRequest() {
            const TT = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) TT.pendingToken = this.pendingToken;
            else {
              const wT = {};
              this.idToken && (wT.id_token = this.idToken), this.accessToken && (wT.access_token = this.accessToken), this.secret && (wT.oauth_token_secret = this.secret), wT.providerId = this.providerId, this.nonce && !this.pendingToken && (wT.nonce = this.nonce), TT.postBody = (0, dT.cb)(wT)
            }
            return TT
          }
        }
        const Iw = {
          USER_NOT_FOUND: "user-not-found"
        };
        class tw extends zw {
          constructor(TT) {
            super("phone", "phone"), this.params = TT
          }
          static _fromVerification(TT, wT) {
            return new tw({
              verificationId: TT,
              verificationCode: wT
            })
          }
          static _fromTokenResponse(TT, wT) {
            return new tw({
              phoneNumber: TT,
              temporaryProof: wT
            })
          }
          _getIdTokenResponse(TT) {
            return async function(TT, wT) {
              return sT(TT, "POST", "/v1/accounts:signInWithPhoneNumber", PT(TT, wT))
            }(TT, this._makeVerificationRequest())
          }
          _linkToIdToken(TT, wT) {
            return async function(TT, wT) {
              const NT = await sT(TT, "POST", "/v1/accounts:signInWithPhoneNumber", PT(TT, wT));
              if (NT.temporaryProof) throw nT(TT, "account-exists-with-different-credential", NT);
              return NT
            }(TT, Object.assign({
              idToken: wT
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(TT) {
            return async function(TT, wT) {
              return sT(TT, "POST", "/v1/accounts:signInWithPhoneNumber", PT(TT, Object.assign(Object.assign({}, wT), {
                operation: "REAUTH"
              })), Iw)
            }(TT, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: TT,
              phoneNumber: wT,
              verificationId: NT,
              verificationCode: dT
            } = this.params;
            return TT && wT ? {
              temporaryProof: TT,
              phoneNumber: wT
            } : {
              sessionInfo: NT,
              code: dT
            }
          }
          toJSON() {
            const TT = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (TT.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (TT.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (TT.verificationCode = this.params.verificationCode), this.params.verificationId && (TT.verificationId = this.params.verificationId), TT
          }
          static fromJSON(TT) {
            "string" === typeof TT && (TT = JSON.parse(TT));
            const {
              verificationId: wT,
              verificationCode: NT,
              phoneNumber: dT,
              temporaryProof: yT
            } = TT;
            return NT || wT || dT || yT ? new tw({
              verificationId: wT,
              verificationCode: NT,
              phoneNumber: dT,
              temporaryProof: yT
            }) : null
          }
        }
        class Qw {
          constructor(TT) {
            var wT, NT, yT, rT, xT, YT;
            const GT = (0, dT.ab)((0, dT.D)(TT)),
              oT = null !== (wT = GT.apiKey) && void 0 !== wT ? wT : null,
              VT = null !== (NT = GT.oobCode) && void 0 !== NT ? NT : null,
              hT = function(TT) {
                switch (TT) {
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
              }(null !== (yT = GT.mode) && void 0 !== yT ? yT : null);
            UT(oT && VT && hT, "argument-error"), this.apiKey = oT, this.operation = hT, this.code = VT, this.continueUrl = null !== (rT = GT.continueUrl) && void 0 !== rT ? rT : null, this.languageCode = null !== (xT = GT.languageCode) && void 0 !== xT ? xT : null, this.tenantId = null !== (YT = GT.tenantId) && void 0 !== YT ? YT : null
          }
          static parseLink(TT) {
            const wT = function(TT) {
              const wT = (0, dT.ab)((0, dT.D)(TT)).link,
                NT = wT ? (0, dT.ab)((0, dT.D)(wT)).deep_link_id : null,
                yT = (0, dT.ab)((0, dT.D)(TT)).deep_link_id;
              return (yT ? (0, dT.ab)((0, dT.D)(yT)).link : null) || yT || NT || wT || TT
            }(TT);
            try {
              return new Qw(wT)
            } catch (NT) {
              return null
            }
          }
        }

        function Hw(TT) {
          return Qw.parseLink(TT)
        }
        class TN {
          constructor() {
            this.providerId = TN.PROVIDER_ID
          }
          static credential(TT, wT) {
            return Ow._fromEmailAndPassword(TT, wT)
          }
          static credentialWithLink(TT, wT) {
            const NT = Qw.parseLink(wT);
            return UT(NT, "argument-error"), Ow._fromEmailAndCode(TT, NT.code, NT.tenantId)
          }
        }
        TN.PROVIDER_ID = "password", TN.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", TN.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class wN {
          constructor(TT) {
            this.providerId = TT, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(TT) {
            this.defaultLanguageCode = TT
          }
          setCustomParameters(TT) {
            return this.customParameters = TT, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class NN extends wN {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(TT) {
            return this.scopes.includes(TT) || this.scopes.push(TT), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class dN extends NN {
          static credentialFromJSON(TT) {
            const wT = "string" === typeof TT ? JSON.parse(TT) : TT;
            return UT("providerId" in wT && "signInMethod" in wT, "argument-error"), Zw._fromParams(wT)
          }
          credential(TT) {
            return this._credential(Object.assign(Object.assign({}, TT), {
              nonce: TT.rawNonce
            }))
          }
          _credential(TT) {
            return UT(TT.idToken || TT.accessToken, "argument-error"), Zw._fromParams(Object.assign(Object.assign({}, TT), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(TT) {
            return dN.oauthCredentialFromTaggedObject(TT)
          }
          static credentialFromError(TT) {
            return dN.oauthCredentialFromTaggedObject(TT.customData || {})
          }
          static oauthCredentialFromTaggedObject(TT) {
            let {
              _tokenResponse: wT
            } = TT;
            if (!wT) return null;
            const {
              oauthIdToken: NT,
              oauthAccessToken: dT,
              oauthTokenSecret: yT,
              pendingToken: rT,
              nonce: xT,
              providerId: YT
            } = wT;
            if (!dT && !yT && !NT && !rT) return null;
            if (!YT) return null;
            try {
              return new dN(YT)._credential({
                idToken: NT,
                accessToken: dT,
                nonce: xT,
                pendingToken: rT
              })
            } catch (GT) {
              return null
            }
          }
        }
        class yN extends NN {
          constructor() {
            super("facebook.com")
          }
          static credential(TT) {
            return Zw._fromParams({
              providerId: yN.PROVIDER_ID,
              signInMethod: yN.FACEBOOK_SIGN_IN_METHOD,
              accessToken: TT
            })
          }
          static credentialFromResult(TT) {
            return yN.credentialFromTaggedObject(TT)
          }
          static credentialFromError(TT) {
            return yN.credentialFromTaggedObject(TT.customData || {})
          }
          static credentialFromTaggedObject(TT) {
            let {
              _tokenResponse: wT
            } = TT;
            if (!wT || !("oauthAccessToken" in wT)) return null;
            if (!wT.oauthAccessToken) return null;
            try {
              return yN.credential(wT.oauthAccessToken)
            } catch (NT) {
              return null
            }
          }
        }
        yN.FACEBOOK_SIGN_IN_METHOD = "facebook.com", yN.PROVIDER_ID = "facebook.com";
        class rN extends NN {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(TT, wT) {
            return Zw._fromParams({
              providerId: rN.PROVIDER_ID,
              signInMethod: rN.GOOGLE_SIGN_IN_METHOD,
              idToken: TT,
              accessToken: wT
            })
          }
          static credentialFromResult(TT) {
            return rN.credentialFromTaggedObject(TT)
          }
          static credentialFromError(TT) {
            return rN.credentialFromTaggedObject(TT.customData || {})
          }
          static credentialFromTaggedObject(TT) {
            let {
              _tokenResponse: wT
            } = TT;
            if (!wT) return null;
            const {
              oauthIdToken: NT,
              oauthAccessToken: dT
            } = wT;
            if (!NT && !dT) return null;
            try {
              return rN.credential(NT, dT)
            } catch (yT) {
              return null
            }
          }
        }
        rN.GOOGLE_SIGN_IN_METHOD = "google.com", rN.PROVIDER_ID = "google.com";
        class xN extends NN {
          constructor() {
            super("github.com")
          }
          static credential(TT) {
            return Zw._fromParams({
              providerId: xN.PROVIDER_ID,
              signInMethod: xN.GITHUB_SIGN_IN_METHOD,
              accessToken: TT
            })
          }
          static credentialFromResult(TT) {
            return xN.credentialFromTaggedObject(TT)
          }
          static credentialFromError(TT) {
            return xN.credentialFromTaggedObject(TT.customData || {})
          }
          static credentialFromTaggedObject(TT) {
            let {
              _tokenResponse: wT
            } = TT;
            if (!wT || !("oauthAccessToken" in wT)) return null;
            if (!wT.oauthAccessToken) return null;
            try {
              return xN.credential(wT.oauthAccessToken)
            } catch (NT) {
              return null
            }
          }
        }
        xN.GITHUB_SIGN_IN_METHOD = "github.com", xN.PROVIDER_ID = "github.com";
        class YN extends zw {
          constructor(TT, wT) {
            super(TT, TT), this.pendingToken = wT
          }
          _getIdTokenResponse(TT) {
            return Cw(TT, this.buildRequest())
          }
          _linkToIdToken(TT, wT) {
            const NT = this.buildRequest();
            return NT.idToken = wT, Cw(TT, NT)
          }
          _getReauthenticationResolver(TT) {
            const wT = this.buildRequest();
            return wT.autoCreate = !1, Cw(TT, wT)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(TT) {
            const wT = "string" === typeof TT ? JSON.parse(TT) : TT,
              {
                providerId: NT,
                signInMethod: dT,
                pendingToken: yT
              } = wT;
            return NT && dT && yT && NT === dT ? new YN(NT, yT) : null
          }
          static _create(TT, wT) {
            return new YN(TT, wT)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class GN extends wN {
          constructor(TT) {
            UT(TT.startsWith("saml."), "argument-error"), super(TT)
          }
          static credentialFromResult(TT) {
            return GN.samlCredentialFromTaggedObject(TT)
          }
          static credentialFromError(TT) {
            return GN.samlCredentialFromTaggedObject(TT.customData || {})
          }
          static credentialFromJSON(TT) {
            const wT = YN.fromJSON(TT);
            return UT(wT, "argument-error"), wT
          }
          static samlCredentialFromTaggedObject(TT) {
            let {
              _tokenResponse: wT
            } = TT;
            if (!wT) return null;
            const {
              pendingToken: NT,
              providerId: dT
            } = wT;
            if (!NT || !dT) return null;
            try {
              return YN._create(dT, NT)
            } catch (yT) {
              return null
            }
          }
        }
        class oN extends NN {
          constructor() {
            super("twitter.com")
          }
          static credential(TT, wT) {
            return Zw._fromParams({
              providerId: oN.PROVIDER_ID,
              signInMethod: oN.TWITTER_SIGN_IN_METHOD,
              oauthToken: TT,
              oauthTokenSecret: wT
            })
          }
          static credentialFromResult(TT) {
            return oN.credentialFromTaggedObject(TT)
          }
          static credentialFromError(TT) {
            return oN.credentialFromTaggedObject(TT.customData || {})
          }
          static credentialFromTaggedObject(TT) {
            let {
              _tokenResponse: wT
            } = TT;
            if (!wT) return null;
            const {
              oauthAccessToken: NT,
              oauthTokenSecret: dT
            } = wT;
            if (!NT || !dT) return null;
            try {
              return oN.credential(NT, dT)
            } catch (yT) {
              return null
            }
          }
        }
        async function VN(TT, wT) {
          return sT(TT, "POST", "/v1/accounts:signUp", PT(TT, wT))
        }
        oN.TWITTER_SIGN_IN_METHOD = "twitter.com", oN.PROVIDER_ID = "twitter.com";
        class hN {
          constructor(TT) {
            this.user = TT.user, this.providerId = TT.providerId, this._tokenResponse = TT._tokenResponse, this.operationType = TT.operationType
          }
          static async _fromIdTokenResponse(TT, wT, NT) {
            let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const yT = await dw._fromIdTokenResponse(TT, NT, dT),
              rT = mN(NT);
            return new hN({
              user: yT,
              providerId: rT,
              _tokenResponse: NT,
              operationType: wT
            })
          }
          static async _forOperation(TT, wT, NT) {
            await TT._updateTokensIfNecessary(NT, !0);
            const dT = mN(NT);
            return new hN({
              user: TT,
              providerId: dT,
              _tokenResponse: NT,
              operationType: wT
            })
          }
        }

        function mN(TT) {
          return TT.providerId ? TT.providerId : "phoneNumber" in TT ? "phone" : null
        }
        async function WN(TT) {
          var wT;
          const NT = Ew(TT);
          if (await NT._initializationPromise, null === (wT = NT.currentUser) || void 0 === wT ? void 0 : wT.isAnonymous) return new hN({
            user: NT.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const dT = await VN(NT, {
              returnSecureToken: !0
            }),
            yT = await hN._fromIdTokenResponse(NT, "signIn", dT, !0);
          return await NT._updateCurrentUser(yT.user), yT
        }
        class BN extends dT.i {
          constructor(TT, wT, NT, dT) {
            var yT;
            super(wT.code, wT.message), this.operationType = NT, this.user = dT, Object.setPrototypeOf(this, BN.prototype), this.customData = {
              appName: TT.name,
              tenantId: null !== (yT = TT.tenantId) && void 0 !== yT ? yT : void 0,
              _serverResponse: wT.customData._serverResponse,
              operationType: NT
            }
          }
          static _fromErrorAndOperation(TT, wT, NT, dT) {
            return new BN(TT, wT, NT, dT)
          }
        }

        function FN(TT, wT, NT, dT) {
          return ("reauthenticate" === wT ? NT._getReauthenticationResolver(TT) : NT._getIdTokenResponse(TT)).catch((NT => {
            if ("auth/multi-factor-auth-required" === NT.code) throw BN._fromErrorAndOperation(TT, NT, wT, dT);
            throw NT
          }))
        }

        function RN(TT) {
          return new Set(TT.map((TT => {
            let {
              providerId: wT
            } = TT;
            return wT
          })).filter((TT => !!TT)))
        }
        async function SN(TT, wT) {
          const NT = (0, dT.J)(TT);
          await DN(!0, NT, wT);
          const {
            providerUserInfo: yT
          } = await async function(TT, wT) {
            return qT(TT, "POST", "/v1/accounts:update", wT)
          }(NT.auth, {
            idToken: await NT.getIdToken(),
            deleteProvider: [wT]
          }), rT = RN(yT || []);
          return NT.providerData = NT.providerData.filter((TT => rT.has(TT.providerId))), rT.has("phone") || (NT.phoneNumber = null), await NT.auth._persistUserIfCurrent(NT), NT
        }
        async function AN(TT, wT) {
          let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const dT = await IT(TT, wT._linkToIdToken(TT.auth, await TT.getIdToken()), NT);
          return hN._forOperation(TT, "link", dT)
        }
        async function DN(TT, wT, NT) {
          await HT(wT);
          const dT = !1 === TT ? "provider-already-linked" : "no-such-provider";
          UT(RN(wT.providerData).has(NT) === TT, wT.auth, dT)
        }
        async function MN(TT, wT) {
          let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: dT
          } = TT, yT = "reauthenticate";
          try {
            const rT = await IT(TT, FN(dT, yT, wT, TT), NT);
            UT(rT.idToken, dT, "internal-error");
            const xT = ZT(rT.idToken);
            UT(xT, dT, "internal-error");
            const {
              sub: YT
            } = xT;
            return UT(TT.uid === YT, dT, "user-mismatch"), hN._forOperation(TT, yT, rT)
          } catch (rT) {
            throw "auth/user-not-found" === (null === rT || void 0 === rT ? void 0 : rT.code) && MT(dT, "user-mismatch"), rT
          }
        }
        async function uN(TT, wT) {
          let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const dT = "signIn",
            yT = await FN(TT, dT, wT),
            rT = await hN._fromIdTokenResponse(TT, dT, yT);
          return NT || await TT._updateCurrentUser(rT.user), rT
        }
        async function fN(TT, wT) {
          return uN(Ew(TT), wT)
        }
        async function kN(TT, wT) {
          const NT = (0, dT.J)(TT);
          return await DN(!1, NT, wT.providerId), AN(NT, wT)
        }
        async function XN(TT, wT) {
          return MN((0, dT.J)(TT), wT)
        }
        async function UN(TT, wT) {
          const NT = Ew(TT),
            dT = await async function(TT, wT) {
              return sT(TT, "POST", "/v1/accounts:signInWithCustomToken", PT(TT, wT))
            }(NT, {
              token: wT,
              returnSecureToken: !0
            }), yT = await hN._fromIdTokenResponse(NT, "signIn", dT);
          return await NT._updateCurrentUser(yT.user), yT
        }
        class lN {
          constructor(TT, wT) {
            this.factorId = TT, this.uid = wT.mfaEnrollmentId, this.enrollmentTime = new Date(wT.enrolledAt).toUTCString(), this.displayName = wT.displayName
          }
          static _fromServerResponse(TT, wT) {
            return "phoneInfo" in wT ? bN._fromServerResponse(TT, wT) : "totpInfo" in wT ? gN._fromServerResponse(TT, wT) : MT(TT, "internal-error")
          }
        }
        class bN extends lN {
          constructor(TT) {
            super("phone", TT), this.phoneNumber = TT.phoneInfo
          }
          static _fromServerResponse(TT, wT) {
            return new bN(wT)
          }
        }
        class gN extends lN {
          constructor(TT) {
            super("totp", TT)
          }
          static _fromServerResponse(TT, wT) {
            return new gN(wT)
          }
        }

        function eN(TT, wT, NT) {
          var dT;
          UT((null === (dT = NT.url) || void 0 === dT ? void 0 : dT.length) > 0, TT, "invalid-continue-uri"), UT("undefined" === typeof NT.dynamicLinkDomain || NT.dynamicLinkDomain.length > 0, TT, "invalid-dynamic-link-domain"), wT.continueUrl = NT.url, wT.dynamicLinkDomain = NT.dynamicLinkDomain, wT.canHandleCodeInApp = NT.handleCodeInApp, NT.iOS && (UT(NT.iOS.bundleId.length > 0, TT, "missing-ios-bundle-id"), wT.iOSBundleId = NT.iOS.bundleId), NT.android && (UT(NT.android.packageName.length > 0, TT, "missing-android-pkg-name"), wT.androidInstallApp = NT.android.installApp, wT.androidMinimumVersionCode = NT.android.minimumVersion, wT.androidPackageName = NT.android.packageName)
        }
        async function LN(TT, wT, NT) {
          var dT;
          const yT = Ew(TT),
            rT = {
              requestType: "PASSWORD_RESET",
              email: wT,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (dT = yT._getRecaptchaConfig()) || void 0 === dT ? void 0 : dT.emailPasswordEnabled) {
            const TT = await gw(yT, rT, "getOobCode", !0);
            NT && eN(yT, TT, NT), await vw(yT, TT)
          } else NT && eN(yT, rT, NT), await vw(yT, rT).catch((async TT => {
            if ("auth/missing-recaptcha-token" !== TT.code) return Promise.reject(TT);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const TT = await gw(yT, rT, "getOobCode", !0);
              NT && eN(yT, TT, NT), await vw(yT, TT)
            }
          }))
        }
        async function EN(TT, wT, NT) {
          await sw((0, dT.J)(TT), {
            oobCode: wT,
            newPassword: NT
          })
        }
        async function iN(TT, wT) {
          await async function(TT, wT) {
            return qT(TT, "POST", "/v1/accounts:update", PT(TT, wT))
          }((0, dT.J)(TT), {
            oobCode: wT
          })
        }
        async function cN(TT, wT) {
          const NT = (0, dT.J)(TT),
            yT = await sw(NT, {
              oobCode: wT
            }),
            rT = yT.requestType;
          switch (UT(rT, NT, "internal-error"), rT) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              UT(yT.newEmail, NT, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              UT(yT.mfaInfo, NT, "internal-error");
            default:
              UT(yT.email, NT, "internal-error")
          }
          let xT = null;
          return yT.mfaInfo && (xT = lN._fromServerResponse(Ew(NT), yT.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === yT.requestType ? yT.newEmail : yT.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === yT.requestType ? yT.email : yT.newEmail) || null,
              multiFactorInfo: xT
            },
            operation: rT
          }
        }
        async function KN(TT, wT) {
          const {
            data: NT
          } = await cN((0, dT.J)(TT), wT);
          return NT.email
        }
        async function jN(TT, wT, NT) {
          var dT;
          const yT = Ew(TT),
            rT = {
              returnSecureToken: !0,
              email: wT,
              password: NT,
              clientType: "CLIENT_TYPE_WEB"
            };
          let xT;
          if (null === (dT = yT._getRecaptchaConfig()) || void 0 === dT ? void 0 : dT.emailPasswordEnabled) {
            const TT = await gw(yT, rT, "signUpPassword");
            xT = VN(yT, TT)
          } else xT = VN(yT, rT).catch((async TT => {
            if ("auth/missing-recaptcha-token" === TT.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const TT = await gw(yT, rT, "signUpPassword");
              return VN(yT, TT)
            }
            return Promise.reject(TT)
          }));
          const YT = await xT.catch((TT => Promise.reject(TT))),
            GT = await hN._fromIdTokenResponse(yT, "signIn", YT);
          return await yT._updateCurrentUser(GT.user), GT
        }

        function PN(TT, wT, NT) {
          return fN((0, dT.J)(TT), TN.credential(wT, NT))
        }
        async function qN(TT, wT, NT) {
          var dT;
          const yT = Ew(TT),
            rT = {
              requestType: "EMAIL_SIGNIN",
              email: wT,
              clientType: "CLIENT_TYPE_WEB"
            };

          function xT(TT, wT) {
            UT(wT.handleCodeInApp, yT, "argument-error"), wT && eN(yT, TT, wT)
          }
          if (null === (dT = yT._getRecaptchaConfig()) || void 0 === dT ? void 0 : dT.emailPasswordEnabled) {
            const TT = await gw(yT, rT, "getOobCode", !0);
            xT(TT, NT), await Jw(yT, TT)
          } else xT(rT, NT), await Jw(yT, rT).catch((async TT => {
            if ("auth/missing-recaptcha-token" !== TT.code) return Promise.reject(TT);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const TT = await gw(yT, rT, "getOobCode", !0);
              xT(TT, NT), await Jw(yT, TT)
            }
          }))
        }

        function zN(TT, wT) {
          const NT = Qw.parseLink(wT);
          return "EMAIL_SIGNIN" === (null === NT || void 0 === NT ? void 0 : NT.operation)
        }
        async function sN(TT, wT, NT) {
          const yT = (0, dT.J)(TT),
            rT = TN.credentialWithLink(wT, NT || gT());
          return UT(rT._tenantId === (yT.tenantId || null), yT, "tenant-id-mismatch"), fN(yT, rT)
        }
        async function aN(TT, wT) {
          const NT = {
              identifier: wT,
              continueUri: eT() ? gT() : "http://localhost"
            },
            {
              signinMethods: yT
            } = await async function(TT, wT) {
              return qT(TT, "POST", "/v1/accounts:createAuthUri", PT(TT, wT))
            }((0, dT.J)(TT), NT);
          return yT || []
        }
        async function pN(TT, wT) {
          const NT = (0, dT.J)(TT),
            yT = {
              requestType: "VERIFY_EMAIL",
              idToken: await TT.getIdToken()
            };
          wT && eN(NT.auth, yT, wT);
          const {
            email: rT
          } = await async function(TT, wT) {
            return nw(TT, wT)
          }(NT.auth, yT);
          rT !== TT.email && await TT.reload()
        }
        async function nN(TT, wT, NT) {
          const yT = (0, dT.J)(TT),
            rT = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await TT.getIdToken(),
              newEmail: wT
            };
          NT && eN(yT.auth, rT, NT);
          const {
            email: xT
          } = await async function(TT, wT) {
            return nw(TT, wT)
          }(yT.auth, rT);
          xT !== TT.email && await TT.reload()
        }
        async function vN(TT, wT) {
          let {
            displayName: NT,
            photoURL: yT
          } = wT;
          if (void 0 === NT && void 0 === yT) return;
          const rT = (0, dT.J)(TT),
            xT = {
              idToken: await rT.getIdToken(),
              displayName: NT,
              photoUrl: yT,
              returnSecureToken: !0
            },
            YT = await IT(rT, async function(TT, wT) {
              return qT(TT, "POST", "/v1/accounts:update", wT)
            }(rT.auth, xT));
          rT.displayName = YT.displayName || null, rT.photoURL = YT.photoUrl || null;
          const GT = rT.providerData.find((TT => {
            let {
              providerId: wT
            } = TT;
            return "password" === wT
          }));
          GT && (GT.displayName = rT.displayName, GT.photoURL = rT.photoURL), await rT._updateTokensIfNecessary(YT)
        }

        function JN(TT, wT) {
          return CN((0, dT.J)(TT), wT, null)
        }

        function ON(TT, wT) {
          return CN((0, dT.J)(TT), null, wT)
        }
        async function CN(TT, wT, NT) {
          const {
            auth: dT
          } = TT, yT = {
            idToken: await TT.getIdToken(),
            returnSecureToken: !0
          };
          wT && (yT.email = wT), NT && (yT.password = NT);
          const rT = await IT(TT, aw(dT, yT));
          await TT._updateTokensIfNecessary(rT, !0)
        }
        class ZN {
          constructor(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = TT, this.providerId = wT, this.profile = NT
          }
        }
        class IN extends ZN {
          constructor(TT, wT, NT, dT) {
            super(TT, wT, NT), this.username = dT
          }
        }
        class tN extends ZN {
          constructor(TT, wT) {
            super(TT, "facebook.com", wT)
          }
        }
        class QN extends IN {
          constructor(TT, wT) {
            super(TT, "github.com", wT, "string" === typeof(null === wT || void 0 === wT ? void 0 : wT.login) ? null === wT || void 0 === wT ? void 0 : wT.login : null)
          }
        }
        class HN extends ZN {
          constructor(TT, wT) {
            super(TT, "google.com", wT)
          }
        }
        class Td extends IN {
          constructor(TT, wT, NT) {
            super(TT, "twitter.com", wT, NT)
          }
        }

        function wd(TT) {
          const {
            user: wT,
            _tokenResponse: NT
          } = TT;
          return wT.isAnonymous && !NT ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(TT) {
            var wT, NT;
            if (!TT) return null;
            const {
              providerId: dT
            } = TT, yT = TT.rawUserInfo ? JSON.parse(TT.rawUserInfo) : {}, rT = TT.isNewUser || "identitytoolkit#SignupNewUserResponse" === TT.kind;
            if (!dT && (null === TT || void 0 === TT ? void 0 : TT.idToken)) {
              const dT = null === (NT = null === (wT = ZT(TT.idToken)) || void 0 === wT ? void 0 : wT.firebase) || void 0 === NT ? void 0 : NT.sign_in_provider;
              if (dT) return new ZN(rT, "anonymous" !== dT && "custom" !== dT ? dT : null)
            }
            if (!dT) return null;
            switch (dT) {
              case "facebook.com":
                return new tN(rT, yT);
              case "github.com":
                return new QN(rT, yT);
              case "google.com":
                return new HN(rT, yT);
              case "twitter.com":
                return new Td(rT, yT, TT.screenName || null);
              case "custom":
              case "anonymous":
                return new ZN(rT, null);
              default:
                return new ZN(rT, dT, yT)
            }
          }(NT)
        }

        function Nd(TT, wT) {
          return (0, dT.J)(TT).setPersistence(wT)
        }

        function dd(TT) {
          return Ew(TT).initializeRecaptchaConfig()
        }

        function yd(TT, wT, NT, yT) {
          return (0, dT.J)(TT).onIdTokenChanged(wT, NT, yT)
        }

        function rd(TT, wT, NT) {
          return (0, dT.J)(TT).beforeAuthStateChanged(wT, NT)
        }

        function xd(TT, wT, NT, yT) {
          return (0, dT.J)(TT).onAuthStateChanged(wT, NT, yT)
        }

        function Yd(TT) {
          (0, dT.J)(TT).useDeviceLanguage()
        }

        function Gd(TT, wT) {
          return (0, dT.J)(TT).updateCurrentUser(wT)
        }

        function od(TT) {
          return (0, dT.J)(TT).signOut()
        }
        async function Vd(TT) {
          return (0, dT.J)(TT).delete()
        }
        class hd {
          constructor(TT, wT, NT) {
            this.type = TT, this.credential = wT, this.auth = NT
          }
          static _fromIdtoken(TT, wT) {
            return new hd("enroll", TT, wT)
          }
          static _fromMfaPendingCredential(TT) {
            return new hd("signin", TT)
          }
          toJSON() {
            const TT = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [TT]: this.credential
              }
            }
          }
          static fromJSON(TT) {
            var wT, NT;
            if (null === TT || void 0 === TT ? void 0 : TT.multiFactorSession) {
              if (null === (wT = TT.multiFactorSession) || void 0 === wT ? void 0 : wT.pendingCredential) return hd._fromMfaPendingCredential(TT.multiFactorSession.pendingCredential);
              if (null === (NT = TT.multiFactorSession) || void 0 === NT ? void 0 : NT.idToken) return hd._fromIdtoken(TT.multiFactorSession.idToken)
            }
            return null
          }
        }
        class md {
          constructor(TT, wT, NT) {
            this.session = TT, this.hints = wT, this.signInResolver = NT
          }
          static _fromError(TT, wT) {
            const NT = Ew(TT),
              dT = wT.customData._serverResponse,
              yT = (dT.mfaInfo || []).map((TT => lN._fromServerResponse(NT, TT)));
            UT(dT.mfaPendingCredential, NT, "internal-error");
            const rT = hd._fromMfaPendingCredential(dT.mfaPendingCredential);
            return new md(rT, yT, (async TT => {
              const yT = await TT._process(NT, rT);
              delete dT.mfaInfo, delete dT.mfaPendingCredential;
              const xT = Object.assign(Object.assign({}, dT), {
                idToken: yT.idToken,
                refreshToken: yT.refreshToken
              });
              switch (wT.operationType) {
                case "signIn":
                  const TT = await hN._fromIdTokenResponse(NT, wT.operationType, xT);
                  return await NT._updateCurrentUser(TT.user), TT;
                case "reauthenticate":
                  return UT(wT.user, NT, "internal-error"), hN._forOperation(wT.user, wT.operationType, xT);
                default:
                  MT(NT, "internal-error")
              }
            }))
          }
          async resolveSignIn(TT) {
            const wT = TT;
            return this.signInResolver(wT)
          }
        }

        function Wd(TT, wT) {
          var NT;
          const yT = (0, dT.J)(TT),
            rT = wT;
          return UT(wT.customData.operationType, yT, "argument-error"), UT(null === (NT = rT.customData._serverResponse) || void 0 === NT ? void 0 : NT.mfaPendingCredential, yT, "argument-error"), md._fromError(yT, rT)
        }
        class Bd {
          constructor(TT) {
            this.user = TT, this.enrolledFactors = [], TT._onReload((wT => {
              wT.mfaInfo && (this.enrolledFactors = wT.mfaInfo.map((wT => lN._fromServerResponse(TT.auth, wT))))
            }))
          }
          static _fromUser(TT) {
            return new Bd(TT)
          }
          async getSession() {
            return hd._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(TT, wT) {
            const NT = TT,
              dT = await this.getSession(),
              yT = await IT(this.user, NT._process(this.user.auth, dT, wT));
            return await this.user._updateTokensIfNecessary(yT), this.user.reload()
          }
          async unenroll(TT) {
            const wT = "string" === typeof TT ? TT : TT.uid,
              NT = await this.user.getIdToken();
            try {
              const TT = await IT(this.user, (dT = this.user.auth, yT = {
                idToken: NT,
                mfaEnrollmentId: wT
              }, qT(dT, "POST", "/v2/accounts/mfaEnrollment:withdraw", PT(dT, yT))));
              this.enrolledFactors = this.enrolledFactors.filter((TT => {
                let {
                  uid: NT
                } = TT;
                return NT !== wT
              })), await this.user._updateTokensIfNecessary(TT), await this.user.reload()
            } catch (rT) {
              throw rT
            }
            var dT, yT
          }
        }
        const Fd = new WeakMap;

        function Rd(TT) {
          const wT = (0, dT.J)(TT);
          return Fd.has(wT) || Fd.set(wT, Bd._fromUser(wT)), Fd.get(wT)
        }
        const Sd = "__sak";
        class Ad {
          constructor(TT, wT) {
            this.storageRetriever = TT, this.type = wT
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Sd, "1"), this.storage.removeItem(Sd), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (TT) {
              return Promise.resolve(!1)
            }
          }
          _set(TT, wT) {
            return this.storage.setItem(TT, JSON.stringify(wT)), Promise.resolve()
          }
          _get(TT) {
            const wT = this.storage.getItem(TT);
            return Promise.resolve(wT ? JSON.parse(wT) : null)
          }
          _remove(TT) {
            return this.storage.removeItem(TT), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Dd extends Ad {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (TT, wT) => this.onStorageEvent(TT, wT), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const TT = (0, dT.N)();
              return mw(TT) || Aw(TT)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (TT) {
                return !1
              }
            }(), this.fallbackToPolling = Dw(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(TT) {
            for (const wT of Object.keys(this.listeners)) {
              const NT = this.storage.getItem(wT),
                dT = this.localCache[wT];
              NT !== dT && TT(wT, dT, NT)
            }
          }
          onStorageEvent(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!TT.key) return void this.forAllChangedKeys(((TT, wT, NT) => {
              this.notifyListeners(TT, NT)
            }));
            const NT = TT.key;
            if (wT ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const dT = this.storage.getItem(NT);
              if (TT.newValue !== dT) null !== TT.newValue ? this.storage.setItem(NT, TT.newValue) : this.storage.removeItem(NT);
              else if (this.localCache[NT] === TT.newValue && !wT) return
            }
            const yT = () => {
                const TT = this.storage.getItem(NT);
                (wT || this.localCache[NT] !== TT) && this.notifyListeners(NT, TT)
              },
              rT = this.storage.getItem(NT);
            (0, dT.U)() && 10 === document.documentMode && rT !== TT.newValue && TT.newValue !== TT.oldValue ? setTimeout(yT, 10) : yT()
          }
          notifyListeners(TT, wT) {
            this.localCache[TT] = wT;
            const NT = this.listeners[TT];
            if (NT)
              for (const dT of Array.from(NT)) dT(wT ? JSON.parse(wT) : wT)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((TT, wT, NT) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: TT,
                  oldValue: wT,
                  newValue: NT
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
          _addListener(TT, wT) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[TT] || (this.listeners[TT] = new Set, this.localCache[TT] = this.storage.getItem(TT)), this.listeners[TT].add(wT)
          }
          _removeListener(TT, wT) {
            this.listeners[TT] && (this.listeners[TT].delete(wT), 0 === this.listeners[TT].size && delete this.listeners[TT]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(TT, wT) {
            await super._set(TT, wT), this.localCache[TT] = JSON.stringify(wT)
          }
          async _get(TT) {
            const wT = await super._get(TT);
            return this.localCache[TT] = JSON.stringify(wT), wT
          }
          async _remove(TT) {
            await super._remove(TT), delete this.localCache[TT]
          }
        }
        Dd.type = "LOCAL";
        const Md = Dd;
        class ud extends Ad {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(TT, wT) {}
          _removeListener(TT, wT) {}
        }
        ud.type = "SESSION";
        const fd = ud;
        class kd {
          constructor(TT) {
            this.eventTarget = TT, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(TT) {
            const wT = this.receivers.find((wT => wT.isListeningto(TT)));
            if (wT) return wT;
            const NT = new kd(TT);
            return this.receivers.push(NT), NT
          }
          isListeningto(TT) {
            return this.eventTarget === TT
          }
          async handleEvent(TT) {
            const wT = TT,
              {
                eventId: NT,
                eventType: dT,
                data: yT
              } = wT.data,
              rT = this.handlersMap[dT];
            if (!(null === rT || void 0 === rT ? void 0 : rT.size)) return;
            wT.ports[0].postMessage({
              status: "ack",
              eventId: NT,
              eventType: dT
            });
            const xT = Array.from(rT).map((async TT => TT(wT.origin, yT))),
              YT = await
            function(TT) {
              return Promise.all(TT.map((async TT => {
                try {
                  return {
                    fulfilled: !0,
                    value: await TT
                  }
                } catch (wT) {
                  return {
                    fulfilled: !1,
                    reason: wT
                  }
                }
              })))
            }(xT);
            wT.ports[0].postMessage({
              status: "done",
              eventId: NT,
              eventType: dT,
              response: YT
            })
          }
          _subscribe(TT, wT) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[TT] || (this.handlersMap[TT] = new Set), this.handlersMap[TT].add(wT)
          }
          _unsubscribe(TT, wT) {
            this.handlersMap[TT] && wT && this.handlersMap[TT].delete(wT), wT && 0 !== this.handlersMap[TT].size || delete this.handlersMap[TT], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Xd() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            NT = "";
          for (let dT = 0; dT < wT; dT++) NT += Math.floor(10 * Math.random());
          return TT + NT
        }
        kd.receivers = [];
        class Ud {
          constructor(TT) {
            this.target = TT, this.handlers = new Set
          }
          removeMessageHandler(TT) {
            TT.messageChannel && (TT.messageChannel.port1.removeEventListener("message", TT.Sm), TT.messageChannel.port1.close()), this.handlers.delete(TT)
          }
          async _send(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const dT = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!dT) throw new Error("connection_unavailable");
            let yT, rT;
            return new Promise(((xT, YT) => {
              const GT = Xd("", 20);
              dT.port1.start();
              const oT = setTimeout((() => {
                YT(new Error("unsupported_event"))
              }), NT);
              rT = {
                messageChannel: dT,
                Sm(TT) {
                  const wT = TT;
                  if (wT.data.eventId === GT) switch (wT.data.status) {
                    case "ack":
                      clearTimeout(oT), yT = setTimeout((() => {
                        YT(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(yT), xT(wT.data.response);
                      break;
                    default:
                      clearTimeout(oT), clearTimeout(yT), YT(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(rT), dT.port1.addEventListener("message", rT.Sm), this.target.postMessage({
                eventType: TT,
                eventId: GT,
                data: wT
              }, [dT.port2])
            })).finally((() => {
              rT && this.removeMessageHandler(rT)
            }))
          }
        }

        function ld() {
          return window
        }

        function bd() {
          return "undefined" !== typeof ld().WorkerGlobalScope && "function" === typeof ld().importScripts
        }
        const gd = "firebaseLocalStorageDb",
          ed = "firebaseLocalStorage",
          Ld = "fbase_key";
        class Ed {
          constructor(TT) {
            this.request = TT
          }
          toPromise() {
            return new Promise(((TT, wT) => {
              this.request.addEventListener("success", (() => {
                TT(this.request.result)
              })), this.request.addEventListener("error", (() => {
                wT(this.request.error)
              }))
            }))
          }
        }

        function cd(TT, wT) {
          return TT.transaction([ed], wT ? "readwrite" : "readonly").objectStore(ed)
        }

        function Kd() {
          const TT = indexedDB.open(gd, 1);
          return new Promise(((wT, NT) => {
            TT.addEventListener("error", (() => {
              NT(TT.error)
            })), TT.addEventListener("upgradeneeded", (() => {
              const wT = TT.result;
              try {
                wT.createObjectStore(ed, {
                  keyPath: Ld
                })
              } catch (dT) {
                NT(dT)
              }
            })), TT.addEventListener("success", (async () => {
              const NT = TT.result;
              NT.objectStoreNames.contains(ed) ? wT(NT) : (NT.close(), await
                function() {
                  const TT = indexedDB.deleteDatabase(gd);
                  return new Ed(TT).toPromise()
                }(), wT(await Kd()))
            }))
          }))
        }
        async function jd(TT, wT, NT) {
          const dT = cd(TT, !0).put({
            [Ld]: wT,
            value: NT
          });
          return new Ed(dT).toPromise()
        }

        function Pd(TT, wT) {
          const NT = cd(TT, !0).delete(wT);
          return new Ed(NT).toPromise()
        }
        class qd {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await Kd()), this.db
          }
          async _withRetries(TT) {
            let wT = 0;
            for (;;) try {
              const wT = await this._openDb();
              return await TT(wT)
            } catch (NT) {
              if (wT++ > 3) throw NT;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return bd() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = kd._getInstance(bd() ? self : null), this.receiver._subscribe("keyChanged", (async (TT, wT) => ({
              keyProcessed: (await this._poll()).includes(wT.key)
            }))), this.receiver._subscribe("ping", (async (TT, wT) => ["keyChanged"]))
          }
          async initializeSender() {
            var TT, wT;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (TT) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Ud(this.activeServiceWorker);
            const NT = await this.sender._send("ping", {}, 800);
            NT && (null === (TT = NT[0]) || void 0 === TT ? void 0 : TT.fulfilled) && (null === (wT = NT[0]) || void 0 === wT ? void 0 : wT.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(TT) {
            if (this.sender && this.activeServiceWorker && function() {
                var TT;
                return (null === (TT = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === TT ? void 0 : TT.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: TT
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (wT) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const TT = await Kd();
              return await jd(TT, Sd, "1"), await Pd(TT, Sd), !0
            } catch (TT) {}
            return !1
          }
          async _withPendingWrite(TT) {
            this.pendingWrites++;
            try {
              await TT()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(TT, wT) {
            return this._withPendingWrite((async () => (await this._withRetries((NT => jd(NT, TT, wT))), this.localCache[TT] = wT, this.notifyServiceWorker(TT))))
          }
          async _get(TT) {
            const wT = await this._withRetries((wT => async function(TT, wT) {
              const NT = cd(TT, !1).get(wT),
                dT = await new Ed(NT).toPromise();
              return void 0 === dT ? null : dT.value
            }(wT, TT)));
            return this.localCache[TT] = wT, wT
          }
          async _remove(TT) {
            return this._withPendingWrite((async () => (await this._withRetries((wT => Pd(wT, TT))), delete this.localCache[TT], this.notifyServiceWorker(TT))))
          }
          async _poll() {
            const TT = await this._withRetries((TT => {
              const wT = cd(TT, !1).getAll();
              return new Ed(wT).toPromise()
            }));
            if (!TT) return [];
            if (0 !== this.pendingWrites) return [];
            const wT = [],
              NT = new Set;
            for (const {
                fbase_key: dT,
                value: yT
              }
              of TT) NT.add(dT), JSON.stringify(this.localCache[dT]) !== JSON.stringify(yT) && (this.notifyListeners(dT, yT), wT.push(dT));
            for (const dT of Object.keys(this.localCache)) this.localCache[dT] && !NT.has(dT) && (this.notifyListeners(dT, null), wT.push(dT));
            return wT
          }
          notifyListeners(TT, wT) {
            this.localCache[TT] = wT;
            const NT = this.listeners[TT];
            if (NT)
              for (const dT of Array.from(NT)) dT(wT)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(TT, wT) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[TT] || (this.listeners[TT] = new Set, this._get(TT)), this.listeners[TT].add(wT)
          }
          _removeListener(TT, wT) {
            this.listeners[TT] && (this.listeners[TT].delete(wT), 0 === this.listeners[TT].size && delete this.listeners[TT]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        qd.type = "LOCAL";
        const zd = qd;
        const sd = 1e12;
        class pd {
          constructor(TT) {
            this.auth = TT, this.counter = sd, this._widgets = new Map
          }
          render(TT, wT) {
            const NT = this.counter;
            return this._widgets.set(NT, new nd(TT, this.auth.name, wT || {})), this.counter++, NT
          }
          reset(TT) {
            var wT;
            const NT = TT || sd;
            null === (wT = this._widgets.get(NT)) || void 0 === wT || wT.delete(), this._widgets.delete(NT)
          }
          getResponse(TT) {
            var wT;
            const NT = TT || sd;
            return (null === (wT = this._widgets.get(NT)) || void 0 === wT ? void 0 : wT.getResponse()) || ""
          }
          async execute(TT) {
            var wT;
            const NT = TT || sd;
            return null === (wT = this._widgets.get(NT)) || void 0 === wT || wT.execute(), ""
          }
        }
        class nd {
          constructor(TT, wT, NT) {
            this.params = NT, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const dT = "string" === typeof TT ? document.getElementById(TT) : TT;
            UT(dT, "argument-error", {
              appName: wT
            }), this.container = dT, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(TT) {
                const wT = [],
                  NT = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let dT = 0; dT < TT; dT++) wT.push(NT.charAt(Math.floor(Math.random() * NT.length)));
                return wT.join("")
              }(50);
              const {
                callback: TT,
                "expired-callback": wT
              } = this.params;
              if (TT) try {
                TT(this.responseToken)
              } catch (NT) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, wT) try {
                  wT()
                } catch (NT) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const vd = lw("rcb"),
          Jd = new ET(3e4, 6e4);
        class Od {
          constructor() {
            var TT;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (TT = ld().grecaptcha) || void 0 === TT ? void 0 : TT.render)
          }
          load(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return UT(function(TT) {
              return TT.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(TT)
            }(wT), TT, "argument-error"), this.shouldResolveImmediately(wT) && fw(ld().grecaptcha) ? Promise.resolve(ld().grecaptcha) : new Promise(((NT, yT) => {
              const rT = ld().setTimeout((() => {
                yT(uT(TT, "network-request-failed"))
              }), Jd.get());
              ld()[vd] = () => {
                ld().clearTimeout(rT), delete ld()[vd];
                const dT = ld().grecaptcha;
                if (!dT || !fw(dT)) return void yT(uT(TT, "internal-error"));
                const xT = dT.render;
                dT.render = (TT, wT) => {
                  const NT = xT(TT, wT);
                  return this.counter++, NT
                }, this.hostLanguage = wT, NT(dT)
              };
              Uw(`https://www.google.com/recaptcha/api.js??${(0,dT.cb)({onload:vd,render:"explicit",hl:wT})}`).catch((() => {
                clearTimeout(rT), yT(uT(TT, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(TT) {
            var wT;
            return !!(null === (wT = ld().grecaptcha) || void 0 === wT ? void 0 : wT.render) && (TT === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Cd {
          async load(TT) {
            return new pd(TT)
          }
          clearedOneInstance() {}
        }
        const Zd = "recaptcha",
          Id = {
            theme: "light",
            type: "image"
          };
        class td {
          constructor(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Id),
              NT = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = wT, this.type = Zd, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Ew(NT), this.isInvisible = "invisible" === this.parameters.size, UT("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const dT = "string" === typeof TT ? document.getElementById(TT) : TT;
            UT(dT, this.auth, "argument-error"), this.container = dT, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Cd : new Od, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const TT = await this.render(),
              wT = this.getAssertedRecaptcha(),
              NT = wT.getResponse(TT);
            return NT || new Promise((NT => {
              const dT = TT => {
                TT && (this.tokenChangeListeners.delete(dT), NT(TT))
              };
              this.tokenChangeListeners.add(dT), this.isInvisible && wT.execute(TT)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (TT) {
              return Promise.reject(TT)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((TT => {
              throw this.renderPromise = null, TT
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((TT => {
              this.container.removeChild(TT)
            }))
          }
          validateStartingState() {
            UT(!this.parameters.sitekey, this.auth, "argument-error"), UT(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), UT("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(TT) {
            return wT => {
              if (this.tokenChangeListeners.forEach((TT => TT(wT))), "function" === typeof TT) TT(wT);
              else if ("string" === typeof TT) {
                const NT = ld()[TT];
                "function" === typeof NT && NT(wT)
              }
            }
          }
          assertNotDestroyed() {
            UT(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let TT = this.container;
              if (!this.isInvisible) {
                const wT = document.createElement("div");
                TT.appendChild(wT), TT = wT
              }
              this.widgetId = this.getAssertedRecaptcha().render(TT, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            UT(eT() && !bd(), this.auth, "internal-error"), await
            function() {
              let TT = null;
              return new Promise((wT => {
                "complete" !== document.readyState ? (TT = () => wT(), window.addEventListener("load", TT)) : wT()
              })).catch((wT => {
                throw TT && window.removeEventListener("load", TT), wT
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const TT = await async function(TT) {
              return (await qT(TT, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            UT(TT, this.auth, "internal-error"), this.parameters.sitekey = TT
          }
          getAssertedRecaptcha() {
            return UT(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Qd {
          constructor(TT, wT) {
            this.verificationId = TT, this.onConfirmation = wT
          }
          confirm(TT) {
            const wT = tw._fromVerification(this.verificationId, TT);
            return this.onConfirmation(wT)
          }
        }
        async function Hd(TT, wT, NT) {
          const yT = Ew(TT),
            rT = await Ny(yT, wT, (0, dT.J)(NT));
          return new Qd(rT, (TT => fN(yT, TT)))
        }
        async function Ty(TT, wT, NT) {
          const yT = (0, dT.J)(TT);
          await DN(!1, yT, "phone");
          const rT = await Ny(yT.auth, wT, (0, dT.J)(NT));
          return new Qd(rT, (TT => kN(yT, TT)))
        }
        async function wy(TT, wT, NT) {
          const yT = (0, dT.J)(TT),
            rT = await Ny(yT.auth, wT, (0, dT.J)(NT));
          return new Qd(rT, (TT => XN(yT, TT)))
        }
        async function Ny(TT, wT, NT) {
          var dT;
          const yT = await NT.verify();
          try {
            let rT;
            if (UT("string" === typeof yT, TT, "argument-error"), UT(NT.type === Zd, TT, "argument-error"), rT = "string" === typeof wT ? {
                phoneNumber: wT
              } : wT, "session" in rT) {
              const wT = rT.session;
              if ("phoneNumber" in rT) {
                UT("enroll" === wT.type, TT, "internal-error");
                const NT = await
                function(TT, wT) {
                  return qT(TT, "POST", "/v2/accounts/mfaEnrollment:start", PT(TT, wT))
                }(TT, {
                  idToken: wT.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: rT.phoneNumber,
                    recaptchaToken: yT
                  }
                });
                return NT.phoneSessionInfo.sessionInfo
              } {
                UT("signin" === wT.type, TT, "internal-error");
                const NT = (null === (dT = rT.multiFactorHint) || void 0 === dT ? void 0 : dT.uid) || rT.multiFactorUid;
                UT(NT, TT, "missing-multi-factor-info");
                const xT = await
                function(TT, wT) {
                  return qT(TT, "POST", "/v2/accounts/mfaSignIn:start", PT(TT, wT))
                }(TT, {
                  mfaPendingCredential: wT.credential,
                  mfaEnrollmentId: NT,
                  phoneSignInInfo: {
                    recaptchaToken: yT
                  }
                });
                return xT.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: wT
              } = await async function(TT, wT) {
                return qT(TT, "POST", "/v1/accounts:sendVerificationCode", PT(TT, wT))
              }(TT, {
                phoneNumber: rT.phoneNumber,
                recaptchaToken: yT
              });
              return wT
            }
          } finally {
            NT._reset()
          }
        }
        async function dy(TT, wT) {
          await AN((0, dT.J)(TT), wT)
        }
        class yy {
          constructor(TT) {
            this.providerId = yy.PROVIDER_ID, this.auth = Ew(TT)
          }
          verifyPhoneNumber(TT, wT) {
            return Ny(this.auth, TT, (0, dT.J)(wT))
          }
          static credential(TT, wT) {
            return tw._fromVerification(TT, wT)
          }
          static credentialFromResult(TT) {
            const wT = TT;
            return yy.credentialFromTaggedObject(wT)
          }
          static credentialFromError(TT) {
            return yy.credentialFromTaggedObject(TT.customData || {})
          }
          static credentialFromTaggedObject(TT) {
            let {
              _tokenResponse: wT
            } = TT;
            if (!wT) return null;
            const {
              phoneNumber: NT,
              temporaryProof: dT
            } = wT;
            return NT && dT ? tw._fromTokenResponse(NT, dT) : null
          }
        }

        function ry(TT, wT) {
          return wT ? rw(wT) : (UT(TT._popupRedirectResolver, TT, "argument-error"), TT._popupRedirectResolver)
        }
        yy.PROVIDER_ID = "phone", yy.PHONE_SIGN_IN_METHOD = "phone";
        class xy extends zw {
          constructor(TT) {
            super("custom", "custom"), this.params = TT
          }
          _getIdTokenResponse(TT) {
            return Cw(TT, this._buildIdpRequest())
          }
          _linkToIdToken(TT, wT) {
            return Cw(TT, this._buildIdpRequest(wT))
          }
          _getReauthenticationResolver(TT) {
            return Cw(TT, this._buildIdpRequest())
          }
          _buildIdpRequest(TT) {
            const wT = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return TT && (wT.idToken = TT), wT
          }
        }

        function Yy(TT) {
          return uN(TT.auth, new xy(TT), TT.bypassAuthState)
        }

        function Gy(TT) {
          const {
            auth: wT,
            user: NT
          } = TT;
          return UT(NT, wT, "internal-error"), MN(NT, new xy(TT), TT.bypassAuthState)
        }
        async function oy(TT) {
          const {
            auth: wT,
            user: NT
          } = TT;
          return UT(NT, wT, "internal-error"), AN(NT, new xy(TT), TT.bypassAuthState)
        }
        class Vy {
          constructor(TT, wT, NT, dT) {
            let yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = TT, this.resolver = NT, this.user = dT, this.bypassAuthState = yT, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(wT) ? wT : [wT]
          }
          execute() {
            return new Promise((async (TT, wT) => {
              this.pendingPromise = {
                resolve: TT,
                reject: wT
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (NT) {
                this.reject(NT)
              }
            }))
          }
          async onAuthEvent(TT) {
            const {
              urlResponse: wT,
              sessionId: NT,
              postBody: dT,
              tenantId: yT,
              error: rT,
              type: xT
            } = TT;
            if (rT) return void this.reject(rT);
            const YT = {
              auth: this.auth,
              requestUri: wT,
              sessionId: NT,
              tenantId: yT || void 0,
              postBody: dT || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(xT)(YT))
            } catch (GT) {
              this.reject(GT)
            }
          }
          onError(TT) {
            this.reject(TT)
          }
          getIdpTask(TT) {
            switch (TT) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return Yy;
              case "linkViaPopup":
              case "linkViaRedirect":
                return oy;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Gy;
              default:
                MT(this.auth, "internal-error")
            }
          }
          resolve(TT) {
            bT(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(TT), this.unregisterAndCleanUp()
          }
          reject(TT) {
            bT(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(TT), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const hy = new ET(2e3, 1e4);
        async function my(TT, wT, NT) {
          const dT = Ew(TT);
          kT(TT, wT, wN);
          const yT = ry(dT, NT);
          return new Fy(dT, "signInViaPopup", wT, yT).executeNotNull()
        }
        async function Wy(TT, wT, NT) {
          const yT = (0, dT.J)(TT);
          kT(yT.auth, wT, wN);
          const rT = ry(yT.auth, NT);
          return new Fy(yT.auth, "reauthViaPopup", wT, rT, yT).executeNotNull()
        }
        async function By(TT, wT, NT) {
          const yT = (0, dT.J)(TT);
          kT(yT.auth, wT, wN);
          const rT = ry(yT.auth, NT);
          return new Fy(yT.auth, "linkViaPopup", wT, rT, yT).executeNotNull()
        }
        class Fy extends Vy {
          constructor(TT, wT, NT, dT, yT) {
            super(TT, wT, dT, yT), this.provider = NT, this.authWindow = null, this.pollId = null, Fy.currentPopupAction && Fy.currentPopupAction.cancel(), Fy.currentPopupAction = this
          }
          async executeNotNull() {
            const TT = await this.execute();
            return UT(TT, this.auth, "internal-error"), TT
          }
          async onExecution() {
            bT(1 === this.filter.length, "Popup operations only handle one event");
            const TT = Xd();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], TT), this.authWindow.associatedEvent = TT, this.resolver._originValidation(this.auth).catch((TT => {
              this.reject(TT)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (TT => {
              TT || this.reject(uT(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var TT;
            return (null === (TT = this.authWindow) || void 0 === TT ? void 0 : TT.associatedEvent) || null
          }
          cancel() {
            this.reject(uT(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Fy.currentPopupAction = null
          }
          pollUserCancellation() {
            const TT = () => {
              var wT, NT;
              (null === (NT = null === (wT = this.authWindow) || void 0 === wT ? void 0 : wT.window) || void 0 === NT ? void 0 : NT.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(uT(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(TT, hy.get())
            };
            TT()
          }
        }
        Fy.currentPopupAction = null;
        const Ry = "pendingRedirect",
          Sy = new Map;
        class Ay extends Vy {
          constructor(TT, wT) {
            super(TT, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], wT, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let TT = Sy.get(this.auth._key());
            if (!TT) {
              try {
                const wT = await async function(TT, wT) {
                  const NT = fy(wT),
                    dT = uy(TT);
                  if (!await dT._isAvailable()) return !1;
                  const yT = "true" === await dT._get(NT);
                  return await dT._remove(NT), yT
                }(this.resolver, this.auth) ? await super.execute() : null;
                TT = () => Promise.resolve(wT)
              } catch (wT) {
                TT = () => Promise.reject(wT)
              }
              Sy.set(this.auth._key(), TT)
            }
            return this.bypassAuthState || Sy.set(this.auth._key(), (() => Promise.resolve(null))), TT()
          }
          async onAuthEvent(TT) {
            if ("signInViaRedirect" === TT.type) return super.onAuthEvent(TT);
            if ("unknown" !== TT.type) {
              if (TT.eventId) {
                const wT = await this.auth._redirectUserForId(TT.eventId);
                if (wT) return this.user = wT, super.onAuthEvent(TT);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Dy(TT, wT) {
          return uy(TT)._set(fy(wT), "true")
        }

        function My(TT, wT) {
          Sy.set(TT._key(), wT)
        }

        function uy(TT) {
          return rw(TT._redirectPersistence)
        }

        function fy(TT) {
          return Gw(Ry, TT.config.apiKey, TT.name)
        }

        function ky(TT, wT, NT) {
          return async function(TT, wT, NT) {
            const dT = Ew(TT);
            kT(TT, wT, wN), await dT._initializationPromise;
            const yT = ry(dT, NT);
            return await Dy(yT, dT), yT._openRedirect(dT, wT, "signInViaRedirect")
          }(TT, wT, NT)
        }

        function Xy(TT, wT, NT) {
          return async function(TT, wT, NT) {
            const yT = (0, dT.J)(TT);
            kT(yT.auth, wT, wN), await yT.auth._initializationPromise;
            const rT = ry(yT.auth, NT);
            await Dy(rT, yT.auth);
            const xT = await gy(yT);
            return rT._openRedirect(yT.auth, wT, "reauthViaRedirect", xT)
          }(TT, wT, NT)
        }

        function Uy(TT, wT, NT) {
          return async function(TT, wT, NT) {
            const yT = (0, dT.J)(TT);
            kT(yT.auth, wT, wN), await yT.auth._initializationPromise;
            const rT = ry(yT.auth, NT);
            await DN(!1, yT, wT.providerId), await Dy(rT, yT.auth);
            const xT = await gy(yT);
            return rT._openRedirect(yT.auth, wT, "linkViaRedirect", xT)
          }(TT, wT, NT)
        }
        async function ly(TT, wT) {
          return await Ew(TT)._initializationPromise, by(TT, wT, !1)
        }
        async function by(TT, wT) {
          let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const dT = Ew(TT),
            yT = ry(dT, wT),
            rT = new Ay(dT, yT, NT),
            xT = await rT.execute();
          return xT && !NT && (delete xT.user._redirectEventId, await dT._persistUserIfCurrent(xT.user), await dT._setRedirectUser(null, wT)), xT
        }
        async function gy(TT) {
          const wT = Xd(`${TT.uid}:::`);
          return TT._redirectEventId = wT, await TT.auth._setRedirectUser(TT), await TT.auth._persistUserIfCurrent(TT), wT
        }
        class ey {
          constructor(TT) {
            this.auth = TT, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(TT) {
            this.consumers.add(TT), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, TT) && (this.sendToConsumer(this.queuedRedirectEvent, TT), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(TT) {
            this.consumers.delete(TT)
          }
          onEvent(TT) {
            if (this.hasEventBeenHandled(TT)) return !1;
            let wT = !1;
            return this.consumers.forEach((NT => {
              this.isEventForConsumer(TT, NT) && (wT = !0, this.sendToConsumer(TT, NT), this.saveEventToCache(TT))
            })), this.hasHandledPotentialRedirect || ! function(TT) {
              switch (TT.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Ey(TT);
                default:
                  return !1
              }
            }(TT) || (this.hasHandledPotentialRedirect = !0, wT || (this.queuedRedirectEvent = TT, wT = !0)), wT
          }
          sendToConsumer(TT, wT) {
            var NT;
            if (TT.error && !Ey(TT)) {
              const dT = (null === (NT = TT.error.code) || void 0 === NT ? void 0 : NT.split("auth/")[1]) || "internal-error";
              wT.onError(uT(this.auth, dT))
            } else wT.onAuthEvent(TT)
          }
          isEventForConsumer(TT, wT) {
            const NT = null === wT.eventId || !!TT.eventId && TT.eventId === wT.eventId;
            return wT.filter.includes(TT.type) && NT
          }
          hasEventBeenHandled(TT) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ly(TT))
          }
          saveEventToCache(TT) {
            this.cachedEventUids.add(Ly(TT)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Ly(TT) {
          return [TT.type, TT.eventId, TT.sessionId, TT.tenantId].filter((TT => TT)).join("-")
        }

        function Ey(TT) {
          let {
            type: wT,
            error: NT
          } = TT;
          return "unknown" === wT && "auth/no-auth-event" === (null === NT || void 0 === NT ? void 0 : NT.code)
        }
        const iy = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          cy = /^https?/;
        async function Ky(TT) {
          if (TT.config.emulator) return;
          const {
            authorizedDomains: wT
          } = await async function(TT) {
            return qT(TT, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(TT);
          for (const dT of wT) try {
            if (jy(dT)) return
          } catch (NT) {}
          MT(TT, "unauthorized-domain")
        }

        function jy(TT) {
          const wT = gT(),
            {
              protocol: NT,
              hostname: dT
            } = new URL(wT);
          if (TT.startsWith("chrome-extension://")) {
            const yT = new URL(TT);
            return "" === yT.hostname && "" === dT ? "chrome-extension:" === NT && TT.replace("chrome-extension://", "") === wT.replace("chrome-extension://", "") : "chrome-extension:" === NT && yT.hostname === dT
          }
          if (!cy.test(NT)) return !1;
          if (iy.test(TT)) return dT === TT;
          const yT = TT.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + yT + "|" + yT + ")$", "i").test(dT)
        }
        const Py = new ET(3e4, 6e4);

        function qy() {
          const TT = ld().___jsl;
          if (null === TT || void 0 === TT ? void 0 : TT.H)
            for (const wT of Object.keys(TT.H))
              if (TT.H[wT].r = TT.H[wT].r || [], TT.H[wT].L = TT.H[wT].L || [], TT.H[wT].r = [...TT.H[wT].L], TT.CP)
                for (let NT = 0; NT < TT.CP.length; NT++) TT.CP[NT] = null
        }
        let zy = null;

        function sy(TT) {
          return zy = zy || function(TT) {
            return new Promise(((wT, NT) => {
              var dT, yT, rT;

              function xT() {
                qy(), gapi.load("gapi.iframes", {
                  callback: () => {
                    wT(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    qy(), NT(uT(TT, "network-request-failed"))
                  },
                  timeout: Py.get()
                })
              }
              if (null === (yT = null === (dT = ld().gapi) || void 0 === dT ? void 0 : dT.iframes) || void 0 === yT ? void 0 : yT.Iframe) wT(gapi.iframes.getContext());
              else {
                if (!(null === (rT = ld().gapi) || void 0 === rT ? void 0 : rT.load)) {
                  const wT = lw("iframefcb");
                  return ld()[wT] = () => {
                    gapi.load ? xT() : NT(uT(TT, "network-request-failed"))
                  }, Uw(`https://apis.google.com/js/api.js?onload=${wT}`).catch((TT => NT(TT)))
                }
                xT()
              }
            })).catch((TT => {
              throw zy = null, TT
            }))
          }(TT), zy
        }
        const ay = new ET(5e3, 15e3),
          py = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          ny = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function vy(TT) {
          const wT = TT.config;
          UT(wT.authDomain, TT, "auth-domain-config-required");
          const NT = wT.emulator ? iT(wT, "emulator/auth/iframe") : `https://${TT.config.authDomain}/__/auth/iframe`,
            rT = {
              apiKey: wT.apiKey,
              appName: TT.name,
              v: yT.g
            },
            xT = ny.get(TT.config.apiHost);
          xT && (rT.eid = xT);
          const YT = TT._getFrameworks();
          return YT.length && (rT.fw = YT.join(",")), `${NT}?${(0,dT.cb)(rT).slice(1)}`
        }
        const Jy = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Oy {
          constructor(TT) {
            this.window = TT, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (TT) {}
          }
        }

        function Cy(TT, wT, NT) {
          let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const xT = Math.max((window.screen.availHeight - rT) / 2, 0).toString(),
            YT = Math.max((window.screen.availWidth - yT) / 2, 0).toString();
          let GT = "";
          const oT = Object.assign(Object.assign({}, Jy), {
              width: yT.toString(),
              height: rT.toString(),
              top: xT,
              left: YT
            }),
            VT = (0, dT.N)().toLowerCase();
          NT && (GT = Ww(VT) ? "_blank" : NT), hw(VT) && (wT = wT || "http://localhost", oT.scrollbars = "yes");
          const hT = Object.entries(oT).reduce(((TT, wT) => {
            let [NT, dT] = wT;
            return `${TT}${NT}=${dT},`
          }), "");
          if (function() {
              var TT;
              return Aw(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)()) && !!(null === (TT = window.navigator) || void 0 === TT ? void 0 : TT.standalone)
            }(VT) && "_self" !== GT) return function(TT, wT) {
            const NT = document.createElement("a");
            NT.href = TT, NT.target = wT;
            const dT = document.createEvent("MouseEvent");
            dT.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), NT.dispatchEvent(dT)
          }(wT || "", GT), new Oy(null);
          const mT = window.open(wT || "", GT, hT);
          UT(mT, TT, "popup-blocked");
          try {
            mT.focus()
          } catch (WT) {}
          return new Oy(mT)
        }
        const Zy = "__/auth/handler",
          Iy = "emulator/auth/handler",
          ty = encodeURIComponent("fac");
        async function Qy(TT, wT, NT, rT, xT, YT) {
            UT(TT.config.authDomain, TT, "auth-domain-config-required"), UT(TT.config.apiKey, TT, "invalid-api-key");
            const GT = {
              apiKey: TT.config.apiKey,
              appName: TT.name,
              authType: NT,
              redirectUrl: rT,
              v: yT.g,
              eventId: xT
            };
            if (wT instanceof wN) {
              wT.setDefaultLanguage(TT.languageCode), GT.providerId = wT.providerId || "", (0, dT.S)(wT.getCustomParameters()) || (GT.customParameters = JSON.stringify(wT.getCustomParameters()));
              for (const [TT, wT] of Object.entries(YT || {})) GT[TT] = wT
            }
            if (wT instanceof NN) {
              const TT = wT.getScopes().filter((TT => "" !== TT));
              TT.length > 0 && (GT.scopes = TT.join(","))
            }
            TT.tenantId && (GT.tid = TT.tenantId);
            const oT = GT;
            for (const dT of Object.keys(oT)) void 0 === oT[dT] && delete oT[dT];
            const VT = await TT._getAppCheckToken(),
              hT = VT ? `#${ty}=${encodeURIComponent(VT)}` : "";
            return `${function(TT){let{config:wT}=TT;if(!wT.emulator)return`
            https: //${wT.authDomain}/${Zy}`;return iT(wT,Iy)}(TT)}?${(0,dT.cb)(oT).slice(1)}${hT}`}const Hy="webStorageSupport";const Tr=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=fd,this._completeRedirectFn=by,this._overrideRedirectResult=My}async _openPopup(TT,wT,NT,dT){var yT;bT(null===(yT=this.eventManagers[TT._key()])||void 0===yT?void 0:yT.manager,"_initialize() not called before _openPopup()");return Cy(TT,await Qy(TT,wT,NT,gT(),dT),Xd())}async _openRedirect(TT,wT,NT,dT){await this._originValidation(TT);return function(TT){ld().location.href=TT}(await Qy(TT,wT,NT,gT(),dT)),new Promise((()=>{}))}_initialize(TT){const wT=TT._key();if(this.eventManagers[wT]){const{manager:TT,promise:NT}=this.eventManagers[wT];return TT?Promise.resolve(TT):(bT(NT,"If manager is not set, promise should be"),NT)}const NT=this.initAndGetManager(TT);return this.eventManagers[wT]={promise:NT},NT.catch((()=>{delete this.eventManagers[wT]})),NT}async initAndGetManager(TT){const wT=await async function(TT){const wT=await sy(TT),NT=ld().gapi;return UT(NT,TT,"internal-error"),wT.open({where:document.body,url:vy(TT),messageHandlersFilter:NT.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:py,dontclear:!0},(wT=>new Promise((async(NT,dT)=>{await wT.restyle({setHideOnLeave:!1});const yT=uT(TT,"network-request-failed"),rT=ld().setTimeout((()=>{dT(yT)}),ay.get());function xT(){ld().clearTimeout(rT),NT(wT)}wT.ping(xT).then(xT,(()=>{dT(yT)}))}))))}(TT),NT=new ey(TT);return wT.register("authEvent",(wT=>{UT(null===wT||void 0===wT?void 0:wT.authEvent,TT,"invalid-auth-event");return{status:NT.onEvent(wT.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[TT._key()]={manager:NT},this.iframes[TT._key()]=wT,NT}_isIframeWebStorageSupported(TT,wT){this.iframes[TT._key()].send(Hy,{type:Hy},(NT=>{var dT;const yT=null===(dT=null===NT||void 0===NT?void 0:NT[0])||void 0===dT?void 0:dT[Hy];void 0!==yT&&wT(!!yT),MT(TT,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(TT){const wT=TT._key();return this.originValidationPromises[wT]||(this.originValidationPromises[wT]=Ky(TT)),this.originValidationPromises[wT]}get _shouldInitProactively(){return Dw()||mw()||Aw()}};class wr{constructor(TT){this.factorId=TT}_process(TT,wT,NT){switch(wT.type){case"enroll":return this._finalizeEnroll(TT,wT.credential,NT);case"signin":return this._finalizeSignIn(TT,wT.credential);default:return lT("unexpected MultiFactorSessionType")}}}class Nr extends wr{constructor(TT){super("phone"),this.credential=TT}static _fromCredential(TT){return new Nr(TT)}_finalizeEnroll(TT,wT,NT){return function(TT,wT){return qT(TT,"POST","/v2/accounts/mfaEnrollment:finalize",PT(TT,wT))}(TT,{idToken:wT,displayName:NT,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(TT,wT){return function(TT,wT){return qT(TT,"POST","/v2/accounts/mfaSignIn:finalize",PT(TT,wT))}(TT,{mfaPendingCredential:wT,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class dr{constructor(){}static assertion(TT){return Nr._fromCredential(TT)}}dr.FACTOR_ID="phone";class yr{static assertionForEnrollment(TT,wT){return rr._fromSecret(TT,wT)}static assertionForSignIn(TT,wT){return rr._fromEnrollmentId(TT,wT)}static async generateSecret(TT){const wT=TT;UT("undefined"!==typeof wT.auth,"internal-error");const NT=await(dT=wT.auth,yT={idToken:wT.credential,totpEnrollmentInfo:{}},qT(dT,"POST","/v2/accounts/mfaEnrollment:start",PT(dT,yT)));var dT,yT;return xr._fromStartTotpMfaEnrollmentResponse(NT,wT.auth)}}yr.FACTOR_ID="totp";class rr extends wr{constructor(TT,wT,NT){super("totp"),this.otp=TT,this.enrollmentId=wT,this.secret=NT}static _fromSecret(TT,wT){return new rr(wT,void 0,TT)}static _fromEnrollmentId(TT,wT){return new rr(wT,TT)}async _finalizeEnroll(TT,wT,NT){return UT("undefined"!==typeof this.secret,TT,"argument-error"),function(TT,wT){return qT(TT,"POST","/v2/accounts/mfaEnrollment:finalize",PT(TT,wT))}(TT,{idToken:wT,displayName:NT,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(TT,wT){UT(void 0!==this.enrollmentId&&void 0!==this.otp,TT,"argument-error");const NT={verificationCode:this.otp};return function(TT,wT){return qT(TT,"POST","/v2/accounts/mfaSignIn:finalize",PT(TT,wT))}(TT,{mfaPendingCredential:wT,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:NT})}}class xr{constructor(TT,wT,NT,dT,yT,rT,xT){this.sessionInfo=rT,this.auth=xT,this.secretKey=TT,this.hashingAlgorithm=wT,this.codeLength=NT,this.codeIntervalSeconds=dT,this.enrollmentCompletionDeadline=yT}static _fromStartTotpMfaEnrollmentResponse(TT,wT){return new xr(TT.totpSessionInfo.sharedSecretKey,TT.totpSessionInfo.hashingAlgorithm,TT.totpSessionInfo.verificationCodeLength,TT.totpSessionInfo.periodSec,new Date(TT.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),TT.totpSessionInfo.sessionInfo,wT)}_makeTotpVerificationInfo(TT){return{sessionInfo:this.sessionInfo,verificationCode:TT}}generateQrCodeUrl(TT,wT){var NT;let dT=!1;return(Yr(TT)||Yr(wT))&&(dT=!0),dT&&(Yr(TT)&&(TT=(null===(NT=this.auth.currentUser)||void 0===NT?void 0:NT.email)||"unknownuser"),Yr(wT)&&(wT=this.auth.name)),`otpauth://totp/${wT}:${TT}?secret=${this.secretKey}&issuer=${wT}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Yr(TT){return"undefined"===typeof TT||0===(null===TT||void 0===TT?void 0:TT.length)}var Gr="@firebase/auth",or="0.23.2";class Vr{constructor(TT){this.auth=TT,this.internalListeners=new Map}getUid(){var TT;return this.assertAuthConfigured(),(null===(TT=this.auth.currentUser)||void 0===TT?void 0:TT.uid)||null}async getToken(TT){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(TT)}}addAuthTokenListener(TT){if(this.assertAuthConfigured(),this.internalListeners.has(TT))return;const wT=this.auth.onIdTokenChanged((wT=>{TT((null===wT||void 0===wT?void 0:wT.stsTokenManager.accessToken)||null)}));this.internalListeners.set(TT,wT),this.updateProactiveRefresh()}removeAuthTokenListener(TT){this.assertAuthConfigured();const wT=this.internalListeners.get(TT);wT&&(this.internalListeners.delete(TT),wT(),this.updateProactiveRefresh())}assertAuthConfigured(){UT(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const hr=(0,dT.I)("authIdTokenMaxAge")||300;let mr=null;const Wr=TT=>async wT=>{const NT=wT&&await wT.getIdTokenResult(),dT=NT&&((new Date).getTime()-Date.parse(NT.issuedAtTime))/1e3;if(dT&&dT>hr)return;const yT=null===NT||void 0===NT?void 0:NT.token;mr!==yT&&(mr=yT,await fetch(TT,{method:yT?"POST":"DELETE",headers:yT?{Authorization:`Bearer ${yT}`}:{}}))};function Br(){let TT=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,yT.G)();const wT=(0,yT.w)(TT,"auth");if(wT.isInitialized())return wT.getImmediate();const NT=Kw(TT,{popupRedirectResolver:Tr,persistence:[zd,Md,fd]}),rT=(0,dT.I)("authTokenSyncURL");if(rT){const TT=Wr(rT);rd(NT,TT,(()=>TT(NT.currentUser))),yd(NT,(wT=>TT(wT)))}const xT=(0,dT.H)("auth");return xT&&jw(NT,`http://${xT}`),NT}var Fr;Fr="Browser",(0,yT.y)(new YT.i("auth",((TT,wT)=>{let{options:NT}=wT;const dT=TT.getProvider("app").getImmediate(),yT=TT.getProvider("heartbeat"),rT=TT.getProvider("app-check-internal"),{apiKey:xT,authDomain:YT}=dT.options;UT(xT&&!xT.includes(":"),"invalid-api-key",{appName:dT.name});const GT={apiKey:xT,authDomain:YT,clientPlatform:Fr,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Mw(Fr)},oT=new Lw(dT,yT,rT,GT);return function(TT,wT){const NT=(null===wT||void 0===wT?void 0:wT.persistence)||[],dT=(Array.isArray(NT)?NT:[NT]).map(rw);(null===wT||void 0===wT?void 0:wT.errorMap)&&TT._updateErrorMap(wT.errorMap),TT._initializeWithPersistence(dT,null===wT||void 0===wT?void 0:wT.popupRedirectResolver)}(oT,NT),oT}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((TT,wT,NT)=>{TT.getProvider("auth-internal").initialize()}))),(0,yT.y)(new YT.i("auth-internal",(TT=>(TT=>new Vr(TT))(Ew(TT.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,yT.O)(Gr,or,function(TT){switch(TT){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Fr)),(0,yT.O)(Gr,or,"esm2017")}};Object.freeze(modules);for(const TT in modules)Object.freeze(modules[TT]);