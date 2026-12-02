/*! For license information please see e4gpbt.321.cf6c5a40.chunk.js.LICENSE.txt */
export const id = 321;
export const ids = [321];
export const modules = {
    43846: (VV, XV, PV) => {
        PV.r(XV), PV.d(XV, {
          ActionCodeOperation: () => bV,
          ActionCodeURL: () => xX,
          AuthCredential: () => BX,
          AuthErrorCodes: () => nV,
          EmailAuthCredential: () => NX,
          EmailAuthProvider: () => mX,
          FacebookAuthProvider: () => tP,
          FactorId: () => gV,
          GithubAuthProvider: () => fP,
          GoogleAuthProvider: () => pP,
          OAuthCredential: () => MX,
          OAuthProvider: () => PP,
          OperationType: () => cV,
          PhoneAuthCredential: () => yX,
          PhoneAuthProvider: () => Pp,
          PhoneMultiFactorGenerator: () => Pf,
          ProviderId: () => jV,
          RecaptchaVerifier: () => At,
          SAMLAuthProvider: () => SP,
          SignInMethod: () => ZV,
          TotpMultiFactorGenerator: () => tf,
          TotpSecret: () => ff,
          TwitterAuthProvider: () => gP,
          applyActionCode: () => aP,
          beforeAuthStateChanged: () => pt,
          browserLocalPersistence: () => st,
          browserPopupRedirectResolver: () => mp,
          browserSessionPersistence: () => Ut,
          checkActionCode: () => iP,
          confirmPasswordReset: () => dP,
          connectAuthEmulator: () => uX,
          createUserWithEmailAndPassword: () => uP,
          debugErrorMap: () => LV,
          deleteUser: () => jt,
          fetchSignInMethodsForEmail: () => oP,
          getAdditionalUserInfo: () => Vt,
          getAuth: () => Lf,
          getIdToken: () => NV,
          getIdTokenResult: () => RV,
          getMultiFactorResolver: () => bt,
          getRedirectResult: () => Ep,
          inMemoryPersistence: () => SX,
          indexedDBLocalPersistence: () => Bt,
          initializeAuth: () => zX,
          initializeRecaptchaConfig: () => Pt,
          isSignInWithEmailLink: () => BP,
          linkWithCredential: () => CP,
          linkWithPhoneNumber: () => Ht,
          linkWithPopup: () => bp,
          linkWithRedirect: () => lp,
          multiFactor: () => Tt,
          onAuthStateChanged: () => ft,
          onIdTokenChanged: () => tt,
          parseActionCodeURL: () => HX,
          prodErrorMap: () => TV,
          reauthenticateWithCredential: () => lP,
          reauthenticateWithPhoneNumber: () => mt,
          reauthenticateWithPopup: () => cp,
          reauthenticateWithRedirect: () => Cp,
          reload: () => VX,
          sendEmailVerification: () => hP,
          sendPasswordResetEmail: () => WP,
          sendSignInLinkToEmail: () => DP,
          setPersistence: () => Xt,
          signInAnonymously: () => bP,
          signInWithCredential: () => UP,
          signInWithCustomToken: () => EP,
          signInWithEmailAndPassword: () => vP,
          signInWithEmailLink: () => QP,
          signInWithPhoneNumber: () => xt,
          signInWithPopup: () => Zp,
          signInWithRedirect: () => Up,
          signOut: () => gt,
          unlink: () => wP,
          updateCurrentUser: () => St,
          updateEmail: () => JP,
          updatePassword: () => NP,
          updatePhoneNumber: () => Xp,
          updateProfile: () => GP,
          useDeviceLanguage: () => It,
          verifyBeforeUpdateEmail: () => qP,
          verifyPasswordResetCode: () => zP
        });
        var tV = PV(43829),
          pV = PV(43821);

        function fV(VV, XV) {
          var PV = {};
          for (var tV in VV) Object.prototype.hasOwnProperty.call(VV, tV) && XV.indexOf(tV) < 0 && (PV[tV] = VV[tV]);
          if (null != VV && "function" === typeof Object.getOwnPropertySymbols) {
            var pV = 0;
            for (tV = Object.getOwnPropertySymbols(VV); pV < tV.length; pV++) XV.indexOf(tV[pV]) < 0 && Object.prototype.propertyIsEnumerable.call(VV, tV[pV]) && (PV[tV[pV]] = VV[tV[pV]])
          }
          return PV
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var IV = PV(43836),
          SV = PV(43825);
        const gV = {
            PHONE: "phone",
            TOTP: "totp"
          },
          jV = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          ZV = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          cV = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          bV = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function kV() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const LV = function() {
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
          TV = kV,
          wV = new tV.i("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          nV = {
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
          eV = new IV.f("@firebase/auth");

        function sV(VV) {
          if (eV.logLevel <= IV.e.ERROR) {
            for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
            eV.error(`Auth (${pV.e}): ${VV}`, ...PV)
          }
        }

        function YV(VV) {
          for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
          throw EV(VV, ...PV)
        }

        function UV(VV) {
          for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
          return EV(VV, ...PV)
        }

        function CV(VV, XV, PV) {
          const pV = Object.assign(Object.assign({}, TV()), {
            [XV]: PV
          });
          return new tV.i("auth", "Firebase", pV).create(XV, {
            appName: VV.name
          })
        }

        function lV(VV, XV, PV) {
          if (!(XV instanceof PV)) throw PV.name !== XV.constructor.name && YV(VV, "argument-error"), CV(VV, "argument-error", `Type of ${XV.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function EV(VV) {
          for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
          if ("string" !== typeof VV) {
            const XV = PV[0],
              tV = [...PV.slice(1)];
            return tV[0] && (tV[0].appName = VV.name), VV._errorFactory.create(XV, ...tV)
          }
          return wV.create(VV, ...PV)
        }

        function OV(VV, XV) {
          if (!VV) {
            for (var PV = arguments.length, tV = new Array(PV > 2 ? PV - 2 : 0), pV = 2; pV < PV; pV++) tV[pV - 2] = arguments[pV];
            throw EV(XV, ...tV)
          }
        }

        function FV(VV) {
          const XV = "INTERNAL ASSERTION FAILED: " + VV;
          throw sV(XV), new Error(XV)
        }

        function KV(VV, XV) {
          VV || FV(XV)
        }

        function rV() {
          var VV;
          return "undefined" !== typeof self && (null === (VV = self.location) || void 0 === VV ? void 0 : VV.href) || ""
        }

        function WV() {
          return "http:" === dV() || "https:" === dV()
        }

        function dV() {
          var VV;
          return "undefined" !== typeof self && (null === (VV = self.location) || void 0 === VV ? void 0 : VV.protocol) || null
        }
        class aV {
          constructor(VV, XV) {
            this.shortDelay = VV, this.longDelay = XV, KV(XV > VV, "Short delay should be less than long delay!"), this.isMobile = (0, tV.bb)() || (0, tV.eb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (WV() || (0, tV.Q)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function iV(VV, XV) {
          KV(VV.emulator, "Emulator should always be set here");
          const {
            url: PV
          } = VV.emulator;
          return XV ? `${PV}${XV.startsWith("/")?XV.slice(1):XV}` : PV
        }
        class zV {
          static initialize(VV, XV, PV) {
            this.fetchImpl = VV, XV && (this.headersImpl = XV), PV && (this.responseImpl = PV)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void FV("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void FV("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void FV("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const uV = {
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
          vV = new aV(3e4, 6e4);

        function DV(VV, XV) {
          return VV.tenantId && !XV.tenantId ? Object.assign(Object.assign({}, XV), {
            tenantId: VV.tenantId
          }) : XV
        }
        async function BV(VV, XV, PV, pV) {
          return QV(VV, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let fV = {},
              IV = {};
            pV && ("GET" === XV ? IV = pV : fV = {
              body: JSON.stringify(pV)
            });
            const SV = (0, tV.jb)(Object.assign({
                key: VV.config.apiKey
              }, IV)).slice(1),
              gV = await VV._getAdditionalHeaders();
            return gV["Content-Type"] = "application/json", VV.languageCode && (gV["X-Firebase-Locale"] = VV.languageCode), zV.fetch()(hV(VV, VV.config.apiHost, PV, SV), Object.assign({
              method: XV,
              headers: gV,
              referrerPolicy: "no-referrer"
            }, fV))
          }))
        }
        async function QV(VV, XV, PV) {
          VV._canInitEmulator = !1;
          const pV = Object.assign(Object.assign({}, uV), XV);
          try {
            const XV = new qV(VV),
              tV = await Promise.race([PV(), XV.promise]);
            XV.clearNetworkTimeout();
            const fV = await tV.json();
            if ("needConfirmation" in fV) throw GV(VV, "account-exists-with-different-credential", fV);
            if (tV.ok && !("errorMessage" in fV)) return fV;
            {
              const XV = tV.ok ? fV.errorMessage : fV.error.message,
                [PV, IV] = XV.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === PV) throw GV(VV, "credential-already-in-use", fV);
              if ("EMAIL_EXISTS" === PV) throw GV(VV, "email-already-in-use", fV);
              if ("USER_DISABLED" === PV) throw GV(VV, "user-disabled", fV);
              const SV = pV[PV] || PV.toLowerCase().replace(/[_\s]+/g, "-");
              if (IV) throw CV(VV, SV, IV);
              YV(VV, SV)
            }
          } catch (fV) {
            if (fV instanceof tV.j) throw fV;
            YV(VV, "network-request-failed", {
              message: String(fV)
            })
          }
        }
        async function oV(VV, XV, PV, tV) {
          let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const fV = await BV(VV, XV, PV, tV, pV);
          return "mfaPendingCredential" in fV && YV(VV, "multi-factor-auth-required", {
            _serverResponse: fV
          }), fV
        }

        function hV(VV, XV, PV, tV) {
          const pV = `${XV}${PV}?${tV}`;
          return VV.config.emulator ? iV(VV.config, pV) : `${VV.config.apiScheme}://${pV}`
        }
        class qV {
          constructor(VV) {
            this.auth = VV, this.timer = null, this.promise = new Promise(((VV, XV) => {
              this.timer = setTimeout((() => XV(UV(this.auth, "network-request-failed"))), vV.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function GV(VV, XV, PV) {
          const tV = {
            appName: VV.name
          };
          PV.email && (tV.email = PV.email), PV.phoneNumber && (tV.phoneNumber = PV.phoneNumber);
          const pV = UV(VV, XV, tV);
          return pV.customData._tokenResponse = PV, pV
        }

        function JV(VV) {
          if (VV) try {
            const XV = new Date(Number(VV));
            if (!isNaN(XV.getTime())) return XV.toUTCString()
          } catch (XV) {}
        }

        function NV(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, tV.L)(VV).getIdToken(XV)
        }
        async function RV(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const PV = (0, tV.L)(VV),
            pV = await PV.getIdToken(XV),
            fV = AV(pV);
          OV(fV && fV.exp && fV.auth_time && fV.iat, PV.auth, "internal-error");
          const IV = "object" === typeof fV.firebase ? fV.firebase : void 0,
            SV = null === IV || void 0 === IV ? void 0 : IV.sign_in_provider;
          return {
            claims: fV,
            token: pV,
            authTime: JV(MV(fV.auth_time)),
            issuedAtTime: JV(MV(fV.iat)),
            expirationTime: JV(MV(fV.exp)),
            signInProvider: SV || null,
            signInSecondFactor: (null === IV || void 0 === IV ? void 0 : IV.sign_in_second_factor) || null
          }
        }

        function MV(VV) {
          return 1e3 * Number(VV)
        }

        function AV(VV) {
          const [XV, PV, pV] = VV.split(".");
          if (void 0 === XV || void 0 === PV || void 0 === pV) return sV("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const VV = (0, tV.n)(PV);
            return VV ? JSON.parse(VV) : (sV("Failed to decode base64 JWT payload"), null)
          } catch (fV) {
            return sV("Caught error parsing JWT payload as JSON", null === fV || void 0 === fV ? void 0 : fV.toString()), null
          }
        }
        async function yV(VV, XV) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return XV;
          try {
            return await XV
          } catch (PV) {
            throw PV instanceof tV.j && function(VV) {
              let {
                code: XV
              } = VV;
              return "auth/user-disabled" === XV || "auth/user-token-expired" === XV
            }(PV) && VV.auth.currentUser === VV && await VV.auth.signOut(), PV
          }
        }
        class xV {
          constructor(VV) {
            this.user = VV, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(VV) {
            var XV;
            if (VV) {
              const VV = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), VV
            } {
              this.errorBackoff = 3e4;
              const VV = (null !== (XV = this.user.stsTokenManager.expirationTime) && void 0 !== XV ? XV : 0) - Date.now() - 3e5;
              return Math.max(0, VV)
            }
          }
          schedule() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const XV = this.getInterval(VV);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), XV)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (VV) {
              return void("auth/network-request-failed" === (null === VV || void 0 === VV ? void 0 : VV.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class HV {
          constructor(VV, XV) {
            this.createdAt = VV, this.lastLoginAt = XV, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = JV(this.lastLoginAt), this.creationTime = JV(this.createdAt)
          }
          _copy(VV) {
            this.createdAt = VV.createdAt, this.lastLoginAt = VV.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function mV(VV) {
          var XV;
          const PV = VV.auth,
            tV = await VV.getIdToken(),
            pV = await yV(VV, async function(VV, XV) {
              return BV(VV, "POST", "/v1/accounts:lookup", XV)
            }(PV, {
              idToken: tV
            }));
          OV(null === pV || void 0 === pV ? void 0 : pV.users.length, PV, "internal-error");
          const IV = pV.users[0];
          VV._notifyReloadListener(IV);
          const SV = (null === (XV = IV.providerUserInfo) || void 0 === XV ? void 0 : XV.length) ? IV.providerUserInfo.map((VV => {
            var {
              providerId: XV
            } = VV, PV = fV(VV, ["providerId"]);
            return {
              providerId: XV,
              uid: PV.rawId || "",
              displayName: PV.displayName || null,
              email: PV.email || null,
              phoneNumber: PV.phoneNumber || null,
              photoURL: PV.photoUrl || null
            }
          })) : [];
          const gV = (jV = VV.providerData, ZV = SV, [...jV.filter((VV => !ZV.some((XV => XV.providerId === VV.providerId)))), ...ZV]);
          var jV, ZV;
          const cV = VV.isAnonymous,
            bV = !(VV.email && IV.passwordHash) && !(null === gV || void 0 === gV ? void 0 : gV.length),
            kV = !!cV && bV,
            LV = {
              uid: IV.localId,
              displayName: IV.displayName || null,
              photoURL: IV.photoUrl || null,
              email: IV.email || null,
              emailVerified: IV.emailVerified || !1,
              phoneNumber: IV.phoneNumber || null,
              tenantId: IV.tenantId || null,
              providerData: gV,
              metadata: new HV(IV.createdAt, IV.lastLoginAt),
              isAnonymous: kV
            };
          Object.assign(VV, LV)
        }
        async function VX(VV) {
          const XV = (0, tV.L)(VV);
          await mV(XV), await XV.auth._persistUserIfCurrent(XV), XV.auth._notifyListenersIfCurrent(XV)
        }
        class XX {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(VV) {
            OV(VV.idToken, "internal-error"), OV("undefined" !== typeof VV.idToken, "internal-error"), OV("undefined" !== typeof VV.refreshToken, "internal-error");
            const XV = "expiresIn" in VV && "undefined" !== typeof VV.expiresIn ? Number(VV.expiresIn) : function(VV) {
              const XV = AV(VV);
              return OV(XV, "internal-error"), OV("undefined" !== typeof XV.exp, "internal-error"), OV("undefined" !== typeof XV.iat, "internal-error"), Number(XV.exp) - Number(XV.iat)
            }(VV.idToken);
            this.updateTokensAndExpiration(VV.idToken, VV.refreshToken, XV)
          }
          async getToken(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return OV(!this.accessToken || this.refreshToken, VV, "user-token-expired"), XV || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(VV, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(VV, XV) {
            const {
              accessToken: PV,
              refreshToken: pV,
              expiresIn: fV
            } = await async function(VV, XV) {
              const PV = await QV(VV, {}, (async () => {
                const PV = (0, tV.jb)({
                    grant_type: "refresh_token",
                    refresh_token: XV
                  }).slice(1),
                  {
                    tokenApiHost: pV,
                    apiKey: fV
                  } = VV.config,
                  IV = hV(VV, pV, "/v1/token", `key=${fV}`),
                  SV = await VV._getAdditionalHeaders();
                return SV["Content-Type"] = "application/x-www-form-urlencoded", zV.fetch()(IV, {
                  method: "POST",
                  headers: SV,
                  body: PV
                })
              }));
              return {
                accessToken: PV.access_token,
                expiresIn: PV.expires_in,
                refreshToken: PV.refresh_token
              }
            }(VV, XV);
            this.updateTokensAndExpiration(PV, pV, Number(fV))
          }
          updateTokensAndExpiration(VV, XV, PV) {
            this.refreshToken = XV || null, this.accessToken = VV || null, this.expirationTime = Date.now() + 1e3 * PV
          }
          static fromJSON(VV, XV) {
            const {
              refreshToken: PV,
              accessToken: tV,
              expirationTime: pV
            } = XV, fV = new XX;
            return PV && (OV("string" === typeof PV, "internal-error", {
              appName: VV
            }), fV.refreshToken = PV), tV && (OV("string" === typeof tV, "internal-error", {
              appName: VV
            }), fV.accessToken = tV), pV && (OV("number" === typeof pV, "internal-error", {
              appName: VV
            }), fV.expirationTime = pV), fV
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(VV) {
            this.accessToken = VV.accessToken, this.refreshToken = VV.refreshToken, this.expirationTime = VV.expirationTime
          }
          _clone() {
            return Object.assign(new XX, this.toJSON())
          }
          _performRefresh() {
            return FV("not implemented")
          }
        }

        function PX(VV, XV) {
          OV("string" === typeof VV || "undefined" === typeof VV, "internal-error", {
            appName: XV
          })
        }
        class tX {
          constructor(VV) {
            var {
              uid: XV,
              auth: PV,
              stsTokenManager: tV
            } = VV, pV = fV(VV, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new xV(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = XV, this.auth = PV, this.stsTokenManager = tV, this.accessToken = tV.accessToken, this.displayName = pV.displayName || null, this.email = pV.email || null, this.emailVerified = pV.emailVerified || !1, this.phoneNumber = pV.phoneNumber || null, this.photoURL = pV.photoURL || null, this.isAnonymous = pV.isAnonymous || !1, this.tenantId = pV.tenantId || null, this.providerData = pV.providerData ? [...pV.providerData] : [], this.metadata = new HV(pV.createdAt || void 0, pV.lastLoginAt || void 0)
          }
          async getIdToken(VV) {
            const XV = await yV(this, this.stsTokenManager.getToken(this.auth, VV));
            return OV(XV, this.auth, "internal-error"), this.accessToken !== XV && (this.accessToken = XV, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), XV
          }
          getIdTokenResult(VV) {
            return RV(this, VV)
          }
          reload() {
            return VX(this)
          }
          _assign(VV) {
            this !== VV && (OV(this.uid === VV.uid, this.auth, "internal-error"), this.displayName = VV.displayName, this.photoURL = VV.photoURL, this.email = VV.email, this.emailVerified = VV.emailVerified, this.phoneNumber = VV.phoneNumber, this.isAnonymous = VV.isAnonymous, this.tenantId = VV.tenantId, this.providerData = VV.providerData.map((VV => Object.assign({}, VV))), this.metadata._copy(VV.metadata), this.stsTokenManager._assign(VV.stsTokenManager))
          }
          _clone(VV) {
            const XV = new tX(Object.assign(Object.assign({}, this), {
              auth: VV,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return XV.metadata._copy(this.metadata), XV
          }
          _onReload(VV) {
            OV(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = VV, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(VV) {
            this.reloadListener ? this.reloadListener(VV) : this.reloadUserInfo = VV
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              PV = !1;
            VV.idToken && VV.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(VV), PV = !0), XV && await mV(this), await this.auth._persistUserIfCurrent(this), PV && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const VV = await this.getIdToken();
            return await yV(this, async function(VV, XV) {
              return BV(VV, "POST", "/v1/accounts:delete", XV)
            }(this.auth, {
              idToken: VV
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
              providerData: this.providerData.map((VV => Object.assign({}, VV))),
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
          static _fromJSON(VV, XV) {
            var PV, tV, pV, fV, IV, SV, gV, jV;
            const ZV = null !== (PV = XV.displayName) && void 0 !== PV ? PV : void 0,
              cV = null !== (tV = XV.email) && void 0 !== tV ? tV : void 0,
              bV = null !== (pV = XV.phoneNumber) && void 0 !== pV ? pV : void 0,
              kV = null !== (fV = XV.photoURL) && void 0 !== fV ? fV : void 0,
              LV = null !== (IV = XV.tenantId) && void 0 !== IV ? IV : void 0,
              TV = null !== (SV = XV._redirectEventId) && void 0 !== SV ? SV : void 0,
              wV = null !== (gV = XV.createdAt) && void 0 !== gV ? gV : void 0,
              nV = null !== (jV = XV.lastLoginAt) && void 0 !== jV ? jV : void 0,
              {
                uid: eV,
                emailVerified: sV,
                isAnonymous: YV,
                providerData: UV,
                stsTokenManager: CV
              } = XV;
            OV(eV && CV, VV, "internal-error");
            const lV = XX.fromJSON(this.name, CV);
            OV("string" === typeof eV, VV, "internal-error"), PX(ZV, VV.name), PX(cV, VV.name), OV("boolean" === typeof sV, VV, "internal-error"), OV("boolean" === typeof YV, VV, "internal-error"), PX(bV, VV.name), PX(kV, VV.name), PX(LV, VV.name), PX(TV, VV.name), PX(wV, VV.name), PX(nV, VV.name);
            const EV = new tX({
              uid: eV,
              auth: VV,
              email: cV,
              emailVerified: sV,
              displayName: ZV,
              isAnonymous: YV,
              photoURL: kV,
              phoneNumber: bV,
              tenantId: LV,
              stsTokenManager: lV,
              createdAt: wV,
              lastLoginAt: nV
            });
            return UV && Array.isArray(UV) && (EV.providerData = UV.map((VV => Object.assign({}, VV)))), TV && (EV._redirectEventId = TV), EV
          }
          static async _fromIdTokenResponse(VV, XV) {
            let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const tV = new XX;
            tV.updateFromServerResponse(XV);
            const pV = new tX({
              uid: XV.localId,
              auth: VV,
              stsTokenManager: tV,
              isAnonymous: PV
            });
            return await mV(pV), pV
          }
        }
        const pX = new Map;

        function fX(VV) {
          KV(VV instanceof Function, "Expected a class definition");
          let XV = pX.get(VV);
          return XV ? (KV(XV instanceof VV, "Instance stored in cache mismatched with class"), XV) : (XV = new VV, pX.set(VV, XV), XV)
        }
        class IX {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(VV, XV) {
            this.storage[VV] = XV
          }
          async _get(VV) {
            const XV = this.storage[VV];
            return void 0 === XV ? null : XV
          }
          async _remove(VV) {
            delete this.storage[VV]
          }
          _addListener(VV, XV) {}
          _removeListener(VV, XV) {}
        }
        IX.type = "NONE";
        const SX = IX;

        function gX(VV, XV, PV) {
          return `firebase:${VV}:${XV}:${PV}`
        }
        class jX {
          constructor(VV, XV, PV) {
            this.persistence = VV, this.auth = XV, this.userKey = PV;
            const {
              config: tV,
              name: pV
            } = this.auth;
            this.fullUserKey = gX(this.userKey, tV.apiKey, pV), this.fullPersistenceKey = gX("persistence", tV.apiKey, pV), this.boundEventHandler = XV._onStorageEvent.bind(XV), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(VV) {
            return this.persistence._set(this.fullUserKey, VV.toJSON())
          }
          async getCurrentUser() {
            const VV = await this.persistence._get(this.fullUserKey);
            return VV ? tX._fromJSON(this.auth, VV) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(VV) {
            if (this.persistence === VV) return;
            const XV = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = VV, XV ? this.setCurrentUser(XV) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(VV, XV) {
            let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!XV.length) return new jX(fX(SX), VV, PV);
            const tV = (await Promise.all(XV.map((async VV => {
              if (await VV._isAvailable()) return VV
            })))).filter((VV => VV));
            let pV = tV[0] || fX(SX);
            const fV = gX(PV, VV.config.apiKey, VV.name);
            let IV = null;
            for (const jV of XV) try {
              const XV = await jV._get(fV);
              if (XV) {
                const PV = tX._fromJSON(VV, XV);
                jV !== pV && (IV = PV), pV = jV;
                break
              }
            } catch (gV) {}
            const SV = tV.filter((VV => VV._shouldAllowMigration));
            return pV._shouldAllowMigration && SV.length ? (pV = SV[0], IV && await pV._set(fV, IV.toJSON()), await Promise.all(XV.map((async VV => {
              if (VV !== pV) try {
                await VV._remove(fV)
              } catch (gV) {}
            }))), new jX(pV, VV, PV)) : new jX(pV, VV, PV)
          }
        }

        function ZX(VV) {
          const XV = VV.toLowerCase();
          if (XV.includes("opera/") || XV.includes("opr/") || XV.includes("opios/")) return "Opera";
          if (LX(XV)) return "IEMobile";
          if (XV.includes("msie") || XV.includes("trident/")) return "IE";
          if (XV.includes("edge/")) return "Edge";
          if (cX(XV)) return "Firefox";
          if (XV.includes("silk/")) return "Silk";
          if (wX(XV)) return "Blackberry";
          if (nX(XV)) return "Webos";
          if (bX(XV)) return "Safari";
          if ((XV.includes("chrome/") || kX(XV)) && !XV.includes("edge/")) return "Chrome";
          if (TX(XV)) return "Android";
          {
            const XV = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              PV = VV.match(XV);
            if (2 === (null === PV || void 0 === PV ? void 0 : PV.length)) return PV[1]
          }
          return "Other"
        }

        function cX() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.O)();
          return /firefox\//i.test(VV)
        }

        function bX() {
          const VV = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.O)()).toLowerCase();
          return VV.includes("safari/") && !VV.includes("chrome/") && !VV.includes("crios/") && !VV.includes("android")
        }

        function kX() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.O)();
          return /crios\//i.test(VV)
        }

        function LX() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.O)();
          return /iemobile/i.test(VV)
        }

        function TX() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.O)();
          return /android/i.test(VV)
        }

        function wX() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.O)();
          return /blackberry/i.test(VV)
        }

        function nX() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.O)();
          return /webos/i.test(VV)
        }

        function eX() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.O)();
          return /iphone|ipad|ipod/i.test(VV) || /macintosh/i.test(VV) && /mobile/i.test(VV)
        }

        function sX() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.O)();
          return eX(VV) || TX(VV) || nX(VV) || wX(VV) || /windows phone/i.test(VV) || LX(VV)
        }

        function YX(VV) {
          let XV, PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (VV) {
            case "Browser":
              XV = ZX((0, tV.O)());
              break;
            case "Worker":
              XV = `${ZX((0,tV.O)())}-${VV}`;
              break;
            default:
              XV = VV
          }
          const fV = PV.length ? PV.join(",") : "FirebaseCore-web";
          return `${XV}/JsCore/${pV.e}/${fV}`
        }
        async function UX(VV, XV) {
          return BV(VV, "GET", "/v2/recaptchaConfig", DV(VV, XV))
        }

        function CX(VV) {
          return void 0 !== VV && void 0 !== VV.getResponse
        }

        function lX(VV) {
          return void 0 !== VV && void 0 !== VV.enterprise
        }
        class EX {
          constructor(VV) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === VV.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = VV.recaptchaKey.split("/")[3], this.emailPasswordEnabled = VV.recaptchaEnforcementState.some((VV => "EMAIL_PASSWORD_PROVIDER" === VV.provider && "OFF" !== VV.enforcementState))
          }
        }

        function OX(VV) {
          return new Promise(((XV, PV) => {
            const tV = document.createElement("script");
            tV.setAttribute("src", VV), tV.onload = XV, tV.onerror = VV => {
                const XV = UV("internal-error");
                XV.customData = VV, PV(XV)
              }, tV.type = "text/javascript", tV.charset = "UTF-8",
              function() {
                var VV, XV;
                return null !== (XV = null === (VV = document.getElementsByTagName("head")) || void 0 === VV ? void 0 : VV[0]) && void 0 !== XV ? XV : document
              }().appendChild(tV)
          }))
        }

        function FX(VV) {
          return `__${VV}${Math.floor(1e6*Math.random())}`
        }
        class KX {
          constructor(VV) {
            this.type = "recaptcha-enterprise", this.auth = aX(VV)
          }
          async verify() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function PV(XV, PV, tV) {
              const pV = window.grecaptcha;
              lX(pV) ? pV.enterprise.ready((() => {
                pV.enterprise.execute(XV, {
                  action: VV
                }).then((VV => {
                  PV(VV)
                })).catch((() => {
                  PV("NO_RECAPTCHA")
                }))
              })) : tV(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((VV, tV) => {
              (async function(VV) {
                if (!XV) {
                  if (null == VV.tenantId && null != VV._agentRecaptchaConfig) return VV._agentRecaptchaConfig.siteKey;
                  if (null != VV.tenantId && void 0 !== VV._tenantRecaptchaConfigs[VV.tenantId]) return VV._tenantRecaptchaConfigs[VV.tenantId].siteKey
                }
                return new Promise((async (XV, PV) => {
                  UX(VV, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((tV => {
                    if (void 0 !== tV.recaptchaKey) {
                      const PV = new EX(tV);
                      return null == VV.tenantId ? VV._agentRecaptchaConfig = PV : VV._tenantRecaptchaConfigs[VV.tenantId] = PV, XV(PV.siteKey)
                    }
                    PV(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((VV => {
                    PV(VV)
                  }))
                }))
              })(this.auth).then((pV => {
                if (!XV && lX(window.grecaptcha)) PV(pV, VV, tV);
                else {
                  if ("undefined" === typeof window) return void tV(new Error("RecaptchaVerifier is only supported in browser"));
                  OX("https://www.google.com/recaptcha/enterprise.js?render=" + pV).then((() => {
                    PV(pV, VV, tV)
                  })).catch((VV => {
                    tV(VV)
                  }))
                }
              })).catch((VV => {
                tV(VV)
              }))
            }))
          }
        }
        async function rX(VV, XV, PV) {
          let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const pV = new KX(VV);
          let fV;
          try {
            fV = await pV.verify(PV)
          } catch (SV) {
            fV = await pV.verify(PV, !0)
          }
          const IV = Object.assign({}, XV);
          return tV ? Object.assign(IV, {
            captchaResp: fV
          }) : Object.assign(IV, {
            captchaResponse: fV
          }), Object.assign(IV, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(IV, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), IV
        }
        class WX {
          constructor(VV) {
            this.auth = VV, this.queue = []
          }
          pushCallback(VV, XV) {
            const PV = XV => new Promise(((PV, tV) => {
              try {
                PV(VV(XV))
              } catch (pV) {
                tV(pV)
              }
            }));
            PV.onAbort = XV, this.queue.push(PV);
            const tV = this.queue.length - 1;
            return () => {
              this.queue[tV] = () => Promise.resolve()
            }
          }
          async runMiddleware(VV) {
            if (this.auth.currentUser === VV) return;
            const XV = [];
            try {
              for (const PV of this.queue) await PV(VV), PV.onAbort && XV.push(PV.onAbort)
            } catch (PV) {
              XV.reverse();
              for (const VV of XV) try {
                VV()
              } catch (tV) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === PV || void 0 === PV ? void 0 : PV.message
              })
            }
          }
        }
        class dX {
          constructor(VV, XV, PV, tV) {
            this.app = VV, this.heartbeatServiceProvider = XV, this.appCheckServiceProvider = PV, this.config = tV, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new iX(this), this.idTokenSubscription = new iX(this), this.beforeStateQueue = new WX(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = wV, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = VV.name, this.clientVersion = tV.sdkClientVersion
          }
          _initializeWithPersistence(VV, XV) {
            return XV && (this._popupRedirectResolver = fX(XV)), this._initializationPromise = this.queue((async () => {
              var PV, tV;
              if (!this._deleted && (this.persistenceManager = await jX.create(this, VV), !this._deleted)) {
                if (null === (PV = this._popupRedirectResolver) || void 0 === PV ? void 0 : PV._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (pV) {}
                await this.initializeCurrentUser(XV), this.lastNotifiedUid = (null === (tV = this.currentUser) || void 0 === tV ? void 0 : tV.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const VV = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || VV ? this.currentUser && VV && this.currentUser.uid === VV.uid ? (this._currentUser._assign(VV), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(VV, !0) : void 0
          }
          async initializeCurrentUser(VV) {
            var XV;
            const PV = await this.assertedPersistence.getCurrentUser();
            let tV = PV,
              pV = !1;
            if (VV && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const PV = null === (XV = this.redirectUser) || void 0 === XV ? void 0 : XV._redirectEventId,
                fV = null === tV || void 0 === tV ? void 0 : tV._redirectEventId,
                IV = await this.tryRedirectSignIn(VV);
              PV && PV !== fV || !(null === IV || void 0 === IV ? void 0 : IV.user) || (tV = IV.user, pV = !0)
            }
            if (!tV) return this.directlySetCurrentUser(null);
            if (!tV._redirectEventId) {
              if (pV) try {
                await this.beforeStateQueue.runMiddleware(tV)
              } catch (fV) {
                tV = PV, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(fV)))
              }
              return tV ? this.reloadAndSetCurrentUserOrClear(tV) : this.directlySetCurrentUser(null)
            }
            return OV(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === tV._redirectEventId ? this.directlySetCurrentUser(tV) : this.reloadAndSetCurrentUserOrClear(tV)
          }
          async tryRedirectSignIn(VV) {
            let XV = null;
            try {
              XV = await this._popupRedirectResolver._completeRedirectFn(this, VV, !0)
            } catch (PV) {
              await this._setRedirectUser(null)
            }
            return XV
          }
          async reloadAndSetCurrentUserOrClear(VV) {
            try {
              await mV(VV)
            } catch (XV) {
              if ("auth/network-request-failed" !== (null === XV || void 0 === XV ? void 0 : XV.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(VV)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const VV = navigator;
              return VV.languages && VV.languages[0] || VV.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(VV) {
            const XV = VV ? (0, tV.L)(VV) : null;
            return XV && OV(XV.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(XV && XV._clone(this))
          }
          async _updateCurrentUser(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return VV && OV(this.tenantId === VV.tenantId, this, "tenant-id-mismatch"), XV || await this.beforeStateQueue.runMiddleware(VV), this.queue((async () => {
              await this.directlySetCurrentUser(VV), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(VV) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(fX(VV))
            }))
          }
          async initializeRecaptchaConfig() {
            const VV = await UX(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              XV = new EX(VV);
            if (null == this.tenantId ? this._agentRecaptchaConfig = XV : this._tenantRecaptchaConfigs[this.tenantId] = XV, XV.emailPasswordEnabled) {
              new KX(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(VV) {
            this._errorFactory = new tV.i("auth", "Firebase", VV())
          }
          onAuthStateChanged(VV, XV, PV) {
            return this.registerStateListener(this.authStateSubscription, VV, XV, PV)
          }
          beforeAuthStateChanged(VV, XV) {
            return this.beforeStateQueue.pushCallback(VV, XV)
          }
          onIdTokenChanged(VV, XV, PV) {
            return this.registerStateListener(this.idTokenSubscription, VV, XV, PV)
          }
          toJSON() {
            var VV;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (VV = this._currentUser) || void 0 === VV ? void 0 : VV.toJSON()
            }
          }
          async _setRedirectUser(VV, XV) {
            const PV = await this.getOrInitRedirectPersistenceManager(XV);
            return null === VV ? PV.removeCurrentUser() : PV.setCurrentUser(VV)
          }
          async getOrInitRedirectPersistenceManager(VV) {
            if (!this.redirectPersistenceManager) {
              const XV = VV && fX(VV) || this._popupRedirectResolver;
              OV(XV, this, "argument-error"), this.redirectPersistenceManager = await jX.create(this, [fX(XV._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(VV) {
            var XV, PV;
            return this._isInitialized && await this.queue((async () => {})), (null === (XV = this._currentUser) || void 0 === XV ? void 0 : XV._redirectEventId) === VV ? this._currentUser : (null === (PV = this.redirectUser) || void 0 === PV ? void 0 : PV._redirectEventId) === VV ? this.redirectUser : null
          }
          async _persistUserIfCurrent(VV) {
            if (VV === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(VV)))
          }
          _notifyListenersIfCurrent(VV) {
            VV === this.currentUser && this.notifyAuthListeners()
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
            var VV, XV;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const PV = null !== (XV = null === (VV = this.currentUser) || void 0 === VV ? void 0 : VV.uid) && void 0 !== XV ? XV : null;
            this.lastNotifiedUid !== PV && (this.lastNotifiedUid = PV, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(VV, XV, PV, tV) {
            if (this._deleted) return () => {};
            const pV = "function" === typeof XV ? XV : XV.next.bind(XV),
              fV = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return OV(fV, this, "internal-error"), fV.then((() => pV(this.currentUser))), "function" === typeof XV ? VV.addObserver(XV, PV, tV) : VV.addObserver(XV)
          }
          async directlySetCurrentUser(VV) {
            this.currentUser && this.currentUser !== VV && this._currentUser._stopProactiveRefresh(), VV && this.isProactiveRefreshEnabled && VV._startProactiveRefresh(), this.currentUser = VV, VV ? await this.assertedPersistence.setCurrentUser(VV) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(VV) {
            return this.operations = this.operations.then(VV, VV), this.operations
          }
          get assertedPersistence() {
            return OV(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(VV) {
            VV && !this.frameworks.includes(VV) && (this.frameworks.push(VV), this.frameworks.sort(), this.clientVersion = YX(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var VV;
            const XV = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (XV["X-Firebase-gmpid"] = this.app.options.appId);
            const PV = await (null === (VV = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === VV ? void 0 : VV.getHeartbeatsHeader());
            PV && (XV["X-Firebase-Client"] = PV);
            const tV = await this._getAppCheckToken();
            return tV && (XV["X-Firebase-AppCheck"] = tV), XV
          }
          async _getAppCheckToken() {
            var VV;
            const XV = await (null === (VV = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === VV ? void 0 : VV.getToken());
            return (null === XV || void 0 === XV ? void 0 : XV.error) && function(VV) {
              if (eV.logLevel <= IV.e.WARN) {
                for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
                eV.warn(`Auth (${pV.e}): ${VV}`, ...PV)
              }
            }(`Error while retrieving App Check token: ${XV.error}`), null === XV || void 0 === XV ? void 0 : XV.token
          }
        }

        function aX(VV) {
          return (0, tV.L)(VV)
        }
        class iX {
          constructor(VV) {
            this.auth = VV, this.observer = null, this.addObserver = (0, tV.y)((VV => this.observer = VV))
          }
          get next() {
            return OV(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function zX(VV, XV) {
          const PV = (0, pV.t)(VV, "auth");
          if (PV.isInitialized()) {
            const VV = PV.getImmediate(),
              pV = PV.getOptions();
            if ((0, tV.A)(pV, null !== XV && void 0 !== XV ? XV : {})) return VV;
            YV(VV, "already-initialized")
          }
          return PV.initialize({
            options: XV
          })
        }

        function uX(VV, XV, PV) {
          const tV = aX(VV);
          OV(tV._canInitEmulator, tV, "emulator-config-failed"), OV(/^https?:\/\//.test(XV), tV, "invalid-emulator-scheme");
          const pV = !!(null === PV || void 0 === PV ? void 0 : PV.disableWarnings),
            fV = vX(XV),
            {
              host: IV,
              port: SV
            } = function(VV) {
              const XV = vX(VV),
                PV = /(\/\/)?([^?#/]+)/.exec(VV.substr(XV.length));
              if (!PV) return {
                host: "",
                port: null
              };
              const tV = PV[2].split("@").pop() || "",
                pV = /^(\[[^\]]+\])(:|$)/.exec(tV);
              if (pV) {
                const VV = pV[1];
                return {
                  host: VV,
                  port: DX(tV.substr(VV.length + 1))
                }
              } {
                const [VV, XV] = tV.split(":");
                return {
                  host: VV,
                  port: DX(XV)
                }
              }
            }(XV),
            gV = null === SV ? "" : `:${SV}`;
          tV.config.emulator = {
            url: `${fV}//${IV}${gV}/`
          }, tV.settings.appVerificationDisabledForTesting = !0, tV.emulatorConfig = Object.freeze({
            host: IV,
            port: SV,
            protocol: fV.replace(":", ""),
            options: Object.freeze({
              disableWarnings: pV
            })
          }), pV || function() {
            function VV() {
              const VV = document.createElement("p"),
                XV = VV.style;
              VV.innerText = "Running in emulator mode. Do not use with production credentials.", XV.position = "fixed", XV.width = "100%", XV.backgroundColor = "#ffffff", XV.border = ".1em solid #000000", XV.color = "#b50000", XV.bottom = "0px", XV.left = "0px", XV.margin = "0px", XV.zIndex = "10000", XV.textAlign = "center", VV.classList.add("firebase-emulator-warning"), document.body.appendChild(VV)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", VV) : VV())
          }()
        }

        function vX(VV) {
          const XV = VV.indexOf(":");
          return XV < 0 ? "" : VV.substr(0, XV + 1)
        }

        function DX(VV) {
          if (!VV) return null;
          const XV = Number(VV);
          return isNaN(XV) ? null : XV
        }
        class BX {
          constructor(VV, XV) {
            this.providerId = VV, this.signInMethod = XV
          }
          toJSON() {
            return FV("not implemented")
          }
          _getIdTokenResponse(VV) {
            return FV("not implemented")
          }
          _linkToIdToken(VV, XV) {
            return FV("not implemented")
          }
          _getReauthenticationResolver(VV) {
            return FV("not implemented")
          }
        }
        async function QX(VV, XV) {
          return BV(VV, "POST", "/v1/accounts:resetPassword", DV(VV, XV))
        }
        async function oX(VV, XV) {
          return BV(VV, "POST", "/v1/accounts:update", XV)
        }
        async function hX(VV, XV) {
          return oV(VV, "POST", "/v1/accounts:signInWithPassword", DV(VV, XV))
        }
        async function qX(VV, XV) {
          return BV(VV, "POST", "/v1/accounts:sendOobCode", DV(VV, XV))
        }
        async function GX(VV, XV) {
          return qX(VV, XV)
        }
        async function JX(VV, XV) {
          return qX(VV, XV)
        }
        class NX extends BX {
          constructor(VV, XV, PV) {
            let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", PV), this._email = VV, this._password = XV, this._tenantId = tV
          }
          static _fromEmailAndPassword(VV, XV) {
            return new NX(VV, XV, "password")
          }
          static _fromEmailAndCode(VV, XV) {
            return new NX(VV, XV, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(VV) {
            const XV = "string" === typeof VV ? JSON.parse(VV) : VV;
            if ((null === XV || void 0 === XV ? void 0 : XV.email) && (null === XV || void 0 === XV ? void 0 : XV.password)) {
              if ("password" === XV.signInMethod) return this._fromEmailAndPassword(XV.email, XV.password);
              if ("emailLink" === XV.signInMethod) return this._fromEmailAndCode(XV.email, XV.password, XV.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(VV) {
            var XV;
            switch (this.signInMethod) {
              case "password":
                const PV = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (XV = VV._getRecaptchaConfig()) || void 0 === XV ? void 0 : XV.emailPasswordEnabled) {
                  const XV = await rX(VV, PV, "signInWithPassword");
                  return hX(VV, XV)
                }
                return hX(VV, PV).catch((async XV => {
                  if ("auth/missing-recaptcha-token" === XV.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const XV = await rX(VV, PV, "signInWithPassword");
                    return hX(VV, XV)
                  }
                  return Promise.reject(XV)
                }));
              case "emailLink":
                return async function(VV, XV) {
                  return oV(VV, "POST", "/v1/accounts:signInWithEmailLink", DV(VV, XV))
                }(VV, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                YV(VV, "internal-error")
            }
          }
          async _linkToIdToken(VV, XV) {
            switch (this.signInMethod) {
              case "password":
                return oX(VV, {
                  idToken: XV,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(VV, XV) {
                  return oV(VV, "POST", "/v1/accounts:signInWithEmailLink", DV(VV, XV))
                }(VV, {
                  idToken: XV,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                YV(VV, "internal-error")
            }
          }
          _getReauthenticationResolver(VV) {
            return this._getIdTokenResponse(VV)
          }
        }
        async function RX(VV, XV) {
          return oV(VV, "POST", "/v1/accounts:signInWithIdp", DV(VV, XV))
        }
        class MX extends BX {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(VV) {
            const XV = new MX(VV.providerId, VV.signInMethod);
            return VV.idToken || VV.accessToken ? (VV.idToken && (XV.idToken = VV.idToken), VV.accessToken && (XV.accessToken = VV.accessToken), VV.nonce && !VV.pendingToken && (XV.nonce = VV.nonce), VV.pendingToken && (XV.pendingToken = VV.pendingToken)) : VV.oauthToken && VV.oauthTokenSecret ? (XV.accessToken = VV.oauthToken, XV.secret = VV.oauthTokenSecret) : YV("argument-error"), XV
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
          static fromJSON(VV) {
            const XV = "string" === typeof VV ? JSON.parse(VV) : VV,
              {
                providerId: PV,
                signInMethod: tV
              } = XV,
              pV = fV(XV, ["providerId", "signInMethod"]);
            if (!PV || !tV) return null;
            const IV = new MX(PV, tV);
            return IV.idToken = pV.idToken || void 0, IV.accessToken = pV.accessToken || void 0, IV.secret = pV.secret, IV.nonce = pV.nonce, IV.pendingToken = pV.pendingToken || null, IV
          }
          _getIdTokenResponse(VV) {
            return RX(VV, this.buildRequest())
          }
          _linkToIdToken(VV, XV) {
            const PV = this.buildRequest();
            return PV.idToken = XV, RX(VV, PV)
          }
          _getReauthenticationResolver(VV) {
            const XV = this.buildRequest();
            return XV.autoCreate = !1, RX(VV, XV)
          }
          buildRequest() {
            const VV = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) VV.pendingToken = this.pendingToken;
            else {
              const XV = {};
              this.idToken && (XV.id_token = this.idToken), this.accessToken && (XV.access_token = this.accessToken), this.secret && (XV.oauth_token_secret = this.secret), XV.providerId = this.providerId, this.nonce && !this.pendingToken && (XV.nonce = this.nonce), VV.postBody = (0, tV.jb)(XV)
            }
            return VV
          }
        }
        const AX = {
          USER_NOT_FOUND: "user-not-found"
        };
        class yX extends BX {
          constructor(VV) {
            super("phone", "phone"), this.params = VV
          }
          static _fromVerification(VV, XV) {
            return new yX({
              verificationId: VV,
              verificationCode: XV
            })
          }
          static _fromTokenResponse(VV, XV) {
            return new yX({
              phoneNumber: VV,
              temporaryProof: XV
            })
          }
          _getIdTokenResponse(VV) {
            return async function(VV, XV) {
              return oV(VV, "POST", "/v1/accounts:signInWithPhoneNumber", DV(VV, XV))
            }(VV, this._makeVerificationRequest())
          }
          _linkToIdToken(VV, XV) {
            return async function(VV, XV) {
              const PV = await oV(VV, "POST", "/v1/accounts:signInWithPhoneNumber", DV(VV, XV));
              if (PV.temporaryProof) throw GV(VV, "account-exists-with-different-credential", PV);
              return PV
            }(VV, Object.assign({
              idToken: XV
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(VV) {
            return async function(VV, XV) {
              return oV(VV, "POST", "/v1/accounts:signInWithPhoneNumber", DV(VV, Object.assign(Object.assign({}, XV), {
                operation: "REAUTH"
              })), AX)
            }(VV, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: VV,
              phoneNumber: XV,
              verificationId: PV,
              verificationCode: tV
            } = this.params;
            return VV && XV ? {
              temporaryProof: VV,
              phoneNumber: XV
            } : {
              sessionInfo: PV,
              code: tV
            }
          }
          toJSON() {
            const VV = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (VV.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (VV.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (VV.verificationCode = this.params.verificationCode), this.params.verificationId && (VV.verificationId = this.params.verificationId), VV
          }
          static fromJSON(VV) {
            "string" === typeof VV && (VV = JSON.parse(VV));
            const {
              verificationId: XV,
              verificationCode: PV,
              phoneNumber: tV,
              temporaryProof: pV
            } = VV;
            return PV || XV || tV || pV ? new yX({
              verificationId: XV,
              verificationCode: PV,
              phoneNumber: tV,
              temporaryProof: pV
            }) : null
          }
        }
        class xX {
          constructor(VV) {
            var XV, PV, pV, fV, IV, SV;
            const gV = (0, tV.ib)((0, tV.C)(VV)),
              jV = null !== (XV = gV.apiKey) && void 0 !== XV ? XV : null,
              ZV = null !== (PV = gV.oobCode) && void 0 !== PV ? PV : null,
              cV = function(VV) {
                switch (VV) {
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
              }(null !== (pV = gV.mode) && void 0 !== pV ? pV : null);
            OV(jV && ZV && cV, "argument-error"), this.apiKey = jV, this.operation = cV, this.code = ZV, this.continueUrl = null !== (fV = gV.continueUrl) && void 0 !== fV ? fV : null, this.languageCode = null !== (IV = gV.languageCode) && void 0 !== IV ? IV : null, this.tenantId = null !== (SV = gV.tenantId) && void 0 !== SV ? SV : null
          }
          static parseLink(VV) {
            const XV = function(VV) {
              const XV = (0, tV.ib)((0, tV.C)(VV)).link,
                PV = XV ? (0, tV.ib)((0, tV.C)(XV)).deep_link_id : null,
                pV = (0, tV.ib)((0, tV.C)(VV)).deep_link_id;
              return (pV ? (0, tV.ib)((0, tV.C)(pV)).link : null) || pV || PV || XV || VV
            }(VV);
            try {
              return new xX(XV)
            } catch (PV) {
              return null
            }
          }
        }

        function HX(VV) {
          return xX.parseLink(VV)
        }
        class mX {
          constructor() {
            this.providerId = mX.PROVIDER_ID
          }
          static credential(VV, XV) {
            return NX._fromEmailAndPassword(VV, XV)
          }
          static credentialWithLink(VV, XV) {
            const PV = xX.parseLink(XV);
            return OV(PV, "argument-error"), NX._fromEmailAndCode(VV, PV.code, PV.tenantId)
          }
        }
        mX.PROVIDER_ID = "password", mX.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", mX.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class VP {
          constructor(VV) {
            this.providerId = VV, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(VV) {
            this.defaultLanguageCode = VV
          }
          setCustomParameters(VV) {
            return this.customParameters = VV, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class XP extends VP {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(VV) {
            return this.scopes.includes(VV) || this.scopes.push(VV), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class PP extends XP {
          static credentialFromJSON(VV) {
            const XV = "string" === typeof VV ? JSON.parse(VV) : VV;
            return OV("providerId" in XV && "signInMethod" in XV, "argument-error"), MX._fromParams(XV)
          }
          credential(VV) {
            return this._credential(Object.assign(Object.assign({}, VV), {
              nonce: VV.rawNonce
            }))
          }
          _credential(VV) {
            return OV(VV.idToken || VV.accessToken, "argument-error"), MX._fromParams(Object.assign(Object.assign({}, VV), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(VV) {
            return PP.oauthCredentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return PP.oauthCredentialFromTaggedObject(VV.customData || {})
          }
          static oauthCredentialFromTaggedObject(VV) {
            let {
              _tokenResponse: XV
            } = VV;
            if (!XV) return null;
            const {
              oauthIdToken: PV,
              oauthAccessToken: tV,
              oauthTokenSecret: pV,
              pendingToken: fV,
              nonce: IV,
              providerId: SV
            } = XV;
            if (!tV && !pV && !PV && !fV) return null;
            if (!SV) return null;
            try {
              return new PP(SV)._credential({
                idToken: PV,
                accessToken: tV,
                nonce: IV,
                pendingToken: fV
              })
            } catch (gV) {
              return null
            }
          }
        }
        class tP extends XP {
          constructor() {
            super("facebook.com")
          }
          static credential(VV) {
            return MX._fromParams({
              providerId: tP.PROVIDER_ID,
              signInMethod: tP.FACEBOOK_SIGN_IN_METHOD,
              accessToken: VV
            })
          }
          static credentialFromResult(VV) {
            return tP.credentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return tP.credentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromTaggedObject(VV) {
            let {
              _tokenResponse: XV
            } = VV;
            if (!XV || !("oauthAccessToken" in XV)) return null;
            if (!XV.oauthAccessToken) return null;
            try {
              return tP.credential(XV.oauthAccessToken)
            } catch (PV) {
              return null
            }
          }
        }
        tP.FACEBOOK_SIGN_IN_METHOD = "facebook.com", tP.PROVIDER_ID = "facebook.com";
        class pP extends XP {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(VV, XV) {
            return MX._fromParams({
              providerId: pP.PROVIDER_ID,
              signInMethod: pP.GOOGLE_SIGN_IN_METHOD,
              idToken: VV,
              accessToken: XV
            })
          }
          static credentialFromResult(VV) {
            return pP.credentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return pP.credentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromTaggedObject(VV) {
            let {
              _tokenResponse: XV
            } = VV;
            if (!XV) return null;
            const {
              oauthIdToken: PV,
              oauthAccessToken: tV
            } = XV;
            if (!PV && !tV) return null;
            try {
              return pP.credential(PV, tV)
            } catch (pV) {
              return null
            }
          }
        }
        pP.GOOGLE_SIGN_IN_METHOD = "google.com", pP.PROVIDER_ID = "google.com";
        class fP extends XP {
          constructor() {
            super("github.com")
          }
          static credential(VV) {
            return MX._fromParams({
              providerId: fP.PROVIDER_ID,
              signInMethod: fP.GITHUB_SIGN_IN_METHOD,
              accessToken: VV
            })
          }
          static credentialFromResult(VV) {
            return fP.credentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return fP.credentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromTaggedObject(VV) {
            let {
              _tokenResponse: XV
            } = VV;
            if (!XV || !("oauthAccessToken" in XV)) return null;
            if (!XV.oauthAccessToken) return null;
            try {
              return fP.credential(XV.oauthAccessToken)
            } catch (PV) {
              return null
            }
          }
        }
        fP.GITHUB_SIGN_IN_METHOD = "github.com", fP.PROVIDER_ID = "github.com";
        class IP extends BX {
          constructor(VV, XV) {
            super(VV, VV), this.pendingToken = XV
          }
          _getIdTokenResponse(VV) {
            return RX(VV, this.buildRequest())
          }
          _linkToIdToken(VV, XV) {
            const PV = this.buildRequest();
            return PV.idToken = XV, RX(VV, PV)
          }
          _getReauthenticationResolver(VV) {
            const XV = this.buildRequest();
            return XV.autoCreate = !1, RX(VV, XV)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(VV) {
            const XV = "string" === typeof VV ? JSON.parse(VV) : VV,
              {
                providerId: PV,
                signInMethod: tV,
                pendingToken: pV
              } = XV;
            return PV && tV && pV && PV === tV ? new IP(PV, pV) : null
          }
          static _create(VV, XV) {
            return new IP(VV, XV)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class SP extends VP {
          constructor(VV) {
            OV(VV.startsWith("saml."), "argument-error"), super(VV)
          }
          static credentialFromResult(VV) {
            return SP.samlCredentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return SP.samlCredentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromJSON(VV) {
            const XV = IP.fromJSON(VV);
            return OV(XV, "argument-error"), XV
          }
          static samlCredentialFromTaggedObject(VV) {
            let {
              _tokenResponse: XV
            } = VV;
            if (!XV) return null;
            const {
              pendingToken: PV,
              providerId: tV
            } = XV;
            if (!PV || !tV) return null;
            try {
              return IP._create(tV, PV)
            } catch (pV) {
              return null
            }
          }
        }
        class gP extends XP {
          constructor() {
            super("twitter.com")
          }
          static credential(VV, XV) {
            return MX._fromParams({
              providerId: gP.PROVIDER_ID,
              signInMethod: gP.TWITTER_SIGN_IN_METHOD,
              oauthToken: VV,
              oauthTokenSecret: XV
            })
          }
          static credentialFromResult(VV) {
            return gP.credentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return gP.credentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromTaggedObject(VV) {
            let {
              _tokenResponse: XV
            } = VV;
            if (!XV) return null;
            const {
              oauthAccessToken: PV,
              oauthTokenSecret: tV
            } = XV;
            if (!PV || !tV) return null;
            try {
              return gP.credential(PV, tV)
            } catch (pV) {
              return null
            }
          }
        }
        async function jP(VV, XV) {
          return oV(VV, "POST", "/v1/accounts:signUp", DV(VV, XV))
        }
        gP.TWITTER_SIGN_IN_METHOD = "twitter.com", gP.PROVIDER_ID = "twitter.com";
        class ZP {
          constructor(VV) {
            this.user = VV.user, this.providerId = VV.providerId, this._tokenResponse = VV._tokenResponse, this.operationType = VV.operationType
          }
          static async _fromIdTokenResponse(VV, XV, PV) {
            let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const pV = await tX._fromIdTokenResponse(VV, PV, tV),
              fV = cP(PV);
            return new ZP({
              user: pV,
              providerId: fV,
              _tokenResponse: PV,
              operationType: XV
            })
          }
          static async _forOperation(VV, XV, PV) {
            await VV._updateTokensIfNecessary(PV, !0);
            const tV = cP(PV);
            return new ZP({
              user: VV,
              providerId: tV,
              _tokenResponse: PV,
              operationType: XV
            })
          }
        }

        function cP(VV) {
          return VV.providerId ? VV.providerId : "phoneNumber" in VV ? "phone" : null
        }
        async function bP(VV) {
          var XV;
          const PV = aX(VV);
          if (await PV._initializationPromise, null === (XV = PV.currentUser) || void 0 === XV ? void 0 : XV.isAnonymous) return new ZP({
            user: PV.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const tV = await jP(PV, {
              returnSecureToken: !0
            }),
            pV = await ZP._fromIdTokenResponse(PV, "signIn", tV, !0);
          return await PV._updateCurrentUser(pV.user), pV
        }
        class kP extends tV.j {
          constructor(VV, XV, PV, tV) {
            var pV;
            super(XV.code, XV.message), this.operationType = PV, this.user = tV, Object.setPrototypeOf(this, kP.prototype), this.customData = {
              appName: VV.name,
              tenantId: null !== (pV = VV.tenantId) && void 0 !== pV ? pV : void 0,
              _serverResponse: XV.customData._serverResponse,
              operationType: PV
            }
          }
          static _fromErrorAndOperation(VV, XV, PV, tV) {
            return new kP(VV, XV, PV, tV)
          }
        }

        function LP(VV, XV, PV, tV) {
          return ("reauthenticate" === XV ? PV._getReauthenticationResolver(VV) : PV._getIdTokenResponse(VV)).catch((PV => {
            if ("auth/multi-factor-auth-required" === PV.code) throw kP._fromErrorAndOperation(VV, PV, XV, tV);
            throw PV
          }))
        }

        function TP(VV) {
          return new Set(VV.map((VV => {
            let {
              providerId: XV
            } = VV;
            return XV
          })).filter((VV => !!VV)))
        }
        async function wP(VV, XV) {
          const PV = (0, tV.L)(VV);
          await eP(!0, PV, XV);
          const {
            providerUserInfo: pV
          } = await async function(VV, XV) {
            return BV(VV, "POST", "/v1/accounts:update", XV)
          }(PV.auth, {
            idToken: await PV.getIdToken(),
            deleteProvider: [XV]
          }), fV = TP(pV || []);
          return PV.providerData = PV.providerData.filter((VV => fV.has(VV.providerId))), fV.has("phone") || (PV.phoneNumber = null), await PV.auth._persistUserIfCurrent(PV), PV
        }
        async function nP(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const tV = await yV(VV, XV._linkToIdToken(VV.auth, await VV.getIdToken()), PV);
          return ZP._forOperation(VV, "link", tV)
        }
        async function eP(VV, XV, PV) {
          await mV(XV);
          const tV = !1 === VV ? "provider-already-linked" : "no-such-provider";
          OV(TP(XV.providerData).has(PV) === VV, XV.auth, tV)
        }
        async function sP(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: tV
          } = VV, pV = "reauthenticate";
          try {
            const fV = await yV(VV, LP(tV, pV, XV, VV), PV);
            OV(fV.idToken, tV, "internal-error");
            const IV = AV(fV.idToken);
            OV(IV, tV, "internal-error");
            const {
              sub: SV
            } = IV;
            return OV(VV.uid === SV, tV, "user-mismatch"), ZP._forOperation(VV, pV, fV)
          } catch (fV) {
            throw "auth/user-not-found" === (null === fV || void 0 === fV ? void 0 : fV.code) && YV(tV, "user-mismatch"), fV
          }
        }
        async function YP(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const tV = "signIn",
            pV = await LP(VV, tV, XV),
            fV = await ZP._fromIdTokenResponse(VV, tV, pV);
          return PV || await VV._updateCurrentUser(fV.user), fV
        }
        async function UP(VV, XV) {
          return YP(aX(VV), XV)
        }
        async function CP(VV, XV) {
          const PV = (0, tV.L)(VV);
          return await eP(!1, PV, XV.providerId), nP(PV, XV)
        }
        async function lP(VV, XV) {
          return sP((0, tV.L)(VV), XV)
        }
        async function EP(VV, XV) {
          const PV = aX(VV),
            tV = await async function(VV, XV) {
              return oV(VV, "POST", "/v1/accounts:signInWithCustomToken", DV(VV, XV))
            }(PV, {
              token: XV,
              returnSecureToken: !0
            }), pV = await ZP._fromIdTokenResponse(PV, "signIn", tV);
          return await PV._updateCurrentUser(pV.user), pV
        }
        class OP {
          constructor(VV, XV) {
            this.factorId = VV, this.uid = XV.mfaEnrollmentId, this.enrollmentTime = new Date(XV.enrolledAt).toUTCString(), this.displayName = XV.displayName
          }
          static _fromServerResponse(VV, XV) {
            return "phoneInfo" in XV ? FP._fromServerResponse(VV, XV) : "totpInfo" in XV ? KP._fromServerResponse(VV, XV) : YV(VV, "internal-error")
          }
        }
        class FP extends OP {
          constructor(VV) {
            super("phone", VV), this.phoneNumber = VV.phoneInfo
          }
          static _fromServerResponse(VV, XV) {
            return new FP(XV)
          }
        }
        class KP extends OP {
          constructor(VV) {
            super("totp", VV)
          }
          static _fromServerResponse(VV, XV) {
            return new KP(XV)
          }
        }

        function rP(VV, XV, PV) {
          var tV;
          OV((null === (tV = PV.url) || void 0 === tV ? void 0 : tV.length) > 0, VV, "invalid-continue-uri"), OV("undefined" === typeof PV.dynamicLinkDomain || PV.dynamicLinkDomain.length > 0, VV, "invalid-dynamic-link-domain"), XV.continueUrl = PV.url, XV.dynamicLinkDomain = PV.dynamicLinkDomain, XV.canHandleCodeInApp = PV.handleCodeInApp, PV.iOS && (OV(PV.iOS.bundleId.length > 0, VV, "missing-ios-bundle-id"), XV.iOSBundleId = PV.iOS.bundleId), PV.android && (OV(PV.android.packageName.length > 0, VV, "missing-android-pkg-name"), XV.androidInstallApp = PV.android.installApp, XV.androidMinimumVersionCode = PV.android.minimumVersion, XV.androidPackageName = PV.android.packageName)
        }
        async function WP(VV, XV, PV) {
          var tV;
          const pV = aX(VV),
            fV = {
              requestType: "PASSWORD_RESET",
              email: XV,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (tV = pV._getRecaptchaConfig()) || void 0 === tV ? void 0 : tV.emailPasswordEnabled) {
            const VV = await rX(pV, fV, "getOobCode", !0);
            PV && rP(pV, VV, PV), await GX(pV, VV)
          } else PV && rP(pV, fV, PV), await GX(pV, fV).catch((async VV => {
            if ("auth/missing-recaptcha-token" !== VV.code) return Promise.reject(VV);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const VV = await rX(pV, fV, "getOobCode", !0);
              PV && rP(pV, VV, PV), await GX(pV, VV)
            }
          }))
        }
        async function dP(VV, XV, PV) {
          await QX((0, tV.L)(VV), {
            oobCode: XV,
            newPassword: PV
          })
        }
        async function aP(VV, XV) {
          await async function(VV, XV) {
            return BV(VV, "POST", "/v1/accounts:update", DV(VV, XV))
          }((0, tV.L)(VV), {
            oobCode: XV
          })
        }
        async function iP(VV, XV) {
          const PV = (0, tV.L)(VV),
            pV = await QX(PV, {
              oobCode: XV
            }),
            fV = pV.requestType;
          switch (OV(fV, PV, "internal-error"), fV) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              OV(pV.newEmail, PV, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              OV(pV.mfaInfo, PV, "internal-error");
            default:
              OV(pV.email, PV, "internal-error")
          }
          let IV = null;
          return pV.mfaInfo && (IV = OP._fromServerResponse(aX(PV), pV.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === pV.requestType ? pV.newEmail : pV.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === pV.requestType ? pV.email : pV.newEmail) || null,
              multiFactorInfo: IV
            },
            operation: fV
          }
        }
        async function zP(VV, XV) {
          const {
            data: PV
          } = await iP((0, tV.L)(VV), XV);
          return PV.email
        }
        async function uP(VV, XV, PV) {
          var tV;
          const pV = aX(VV),
            fV = {
              returnSecureToken: !0,
              email: XV,
              password: PV,
              clientType: "CLIENT_TYPE_WEB"
            };
          let IV;
          if (null === (tV = pV._getRecaptchaConfig()) || void 0 === tV ? void 0 : tV.emailPasswordEnabled) {
            const VV = await rX(pV, fV, "signUpPassword");
            IV = jP(pV, VV)
          } else IV = jP(pV, fV).catch((async VV => {
            if ("auth/missing-recaptcha-token" === VV.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const VV = await rX(pV, fV, "signUpPassword");
              return jP(pV, VV)
            }
            return Promise.reject(VV)
          }));
          const SV = await IV.catch((VV => Promise.reject(VV))),
            gV = await ZP._fromIdTokenResponse(pV, "signIn", SV);
          return await pV._updateCurrentUser(gV.user), gV
        }

        function vP(VV, XV, PV) {
          return UP((0, tV.L)(VV), mX.credential(XV, PV))
        }
        async function DP(VV, XV, PV) {
          var tV;
          const pV = aX(VV),
            fV = {
              requestType: "EMAIL_SIGNIN",
              email: XV,
              clientType: "CLIENT_TYPE_WEB"
            };

          function IV(VV, XV) {
            OV(XV.handleCodeInApp, pV, "argument-error"), XV && rP(pV, VV, XV)
          }
          if (null === (tV = pV._getRecaptchaConfig()) || void 0 === tV ? void 0 : tV.emailPasswordEnabled) {
            const VV = await rX(pV, fV, "getOobCode", !0);
            IV(VV, PV), await JX(pV, VV)
          } else IV(fV, PV), await JX(pV, fV).catch((async VV => {
            if ("auth/missing-recaptcha-token" !== VV.code) return Promise.reject(VV);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const VV = await rX(pV, fV, "getOobCode", !0);
              IV(VV, PV), await JX(pV, VV)
            }
          }))
        }

        function BP(VV, XV) {
          const PV = xX.parseLink(XV);
          return "EMAIL_SIGNIN" === (null === PV || void 0 === PV ? void 0 : PV.operation)
        }
        async function QP(VV, XV, PV) {
          const pV = (0, tV.L)(VV),
            fV = mX.credentialWithLink(XV, PV || rV());
          return OV(fV._tenantId === (pV.tenantId || null), pV, "tenant-id-mismatch"), UP(pV, fV)
        }
        async function oP(VV, XV) {
          const PV = {
              identifier: XV,
              continueUri: WV() ? rV() : "http://localhost"
            },
            {
              signinMethods: pV
            } = await async function(VV, XV) {
              return BV(VV, "POST", "/v1/accounts:createAuthUri", DV(VV, XV))
            }((0, tV.L)(VV), PV);
          return pV || []
        }
        async function hP(VV, XV) {
          const PV = (0, tV.L)(VV),
            pV = {
              requestType: "VERIFY_EMAIL",
              idToken: await VV.getIdToken()
            };
          XV && rP(PV.auth, pV, XV);
          const {
            email: fV
          } = await async function(VV, XV) {
            return qX(VV, XV)
          }(PV.auth, pV);
          fV !== VV.email && await VV.reload()
        }
        async function qP(VV, XV, PV) {
          const pV = (0, tV.L)(VV),
            fV = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await VV.getIdToken(),
              newEmail: XV
            };
          PV && rP(pV.auth, fV, PV);
          const {
            email: IV
          } = await async function(VV, XV) {
            return qX(VV, XV)
          }(pV.auth, fV);
          IV !== VV.email && await VV.reload()
        }
        async function GP(VV, XV) {
          let {
            displayName: PV,
            photoURL: pV
          } = XV;
          if (void 0 === PV && void 0 === pV) return;
          const fV = (0, tV.L)(VV),
            IV = {
              idToken: await fV.getIdToken(),
              displayName: PV,
              photoUrl: pV,
              returnSecureToken: !0
            },
            SV = await yV(fV, async function(VV, XV) {
              return BV(VV, "POST", "/v1/accounts:update", XV)
            }(fV.auth, IV));
          fV.displayName = SV.displayName || null, fV.photoURL = SV.photoUrl || null;
          const gV = fV.providerData.find((VV => {
            let {
              providerId: XV
            } = VV;
            return "password" === XV
          }));
          gV && (gV.displayName = fV.displayName, gV.photoURL = fV.photoURL), await fV._updateTokensIfNecessary(SV)
        }

        function JP(VV, XV) {
          return RP((0, tV.L)(VV), XV, null)
        }

        function NP(VV, XV) {
          return RP((0, tV.L)(VV), null, XV)
        }
        async function RP(VV, XV, PV) {
          const {
            auth: tV
          } = VV, pV = {
            idToken: await VV.getIdToken(),
            returnSecureToken: !0
          };
          XV && (pV.email = XV), PV && (pV.password = PV);
          const fV = await yV(VV, oX(tV, pV));
          await VV._updateTokensIfNecessary(fV, !0)
        }
        class MP {
          constructor(VV, XV) {
            let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = VV, this.providerId = XV, this.profile = PV
          }
        }
        class AP extends MP {
          constructor(VV, XV, PV, tV) {
            super(VV, XV, PV), this.username = tV
          }
        }
        class yP extends MP {
          constructor(VV, XV) {
            super(VV, "facebook.com", XV)
          }
        }
        class xP extends AP {
          constructor(VV, XV) {
            super(VV, "github.com", XV, "string" === typeof(null === XV || void 0 === XV ? void 0 : XV.login) ? null === XV || void 0 === XV ? void 0 : XV.login : null)
          }
        }
        class HP extends MP {
          constructor(VV, XV) {
            super(VV, "google.com", XV)
          }
        }
        class mP extends AP {
          constructor(VV, XV, PV) {
            super(VV, "twitter.com", XV, PV)
          }
        }

        function Vt(VV) {
          const {
            user: XV,
            _tokenResponse: PV
          } = VV;
          return XV.isAnonymous && !PV ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(VV) {
            var XV, PV;
            if (!VV) return null;
            const {
              providerId: tV
            } = VV, pV = VV.rawUserInfo ? JSON.parse(VV.rawUserInfo) : {}, fV = VV.isNewUser || "identitytoolkit#SignupNewUserResponse" === VV.kind;
            if (!tV && (null === VV || void 0 === VV ? void 0 : VV.idToken)) {
              const tV = null === (PV = null === (XV = AV(VV.idToken)) || void 0 === XV ? void 0 : XV.firebase) || void 0 === PV ? void 0 : PV.sign_in_provider;
              if (tV) return new MP(fV, "anonymous" !== tV && "custom" !== tV ? tV : null)
            }
            if (!tV) return null;
            switch (tV) {
              case "facebook.com":
                return new yP(fV, pV);
              case "github.com":
                return new xP(fV, pV);
              case "google.com":
                return new HP(fV, pV);
              case "twitter.com":
                return new mP(fV, pV, VV.screenName || null);
              case "custom":
              case "anonymous":
                return new MP(fV, null);
              default:
                return new MP(fV, tV, pV)
            }
          }(PV)
        }

        function Xt(VV, XV) {
          return (0, tV.L)(VV).setPersistence(XV)
        }

        function Pt(VV) {
          return aX(VV).initializeRecaptchaConfig()
        }

        function tt(VV, XV, PV, pV) {
          return (0, tV.L)(VV).onIdTokenChanged(XV, PV, pV)
        }

        function pt(VV, XV, PV) {
          return (0, tV.L)(VV).beforeAuthStateChanged(XV, PV)
        }

        function ft(VV, XV, PV, pV) {
          return (0, tV.L)(VV).onAuthStateChanged(XV, PV, pV)
        }

        function It(VV) {
          (0, tV.L)(VV).useDeviceLanguage()
        }

        function St(VV, XV) {
          return (0, tV.L)(VV).updateCurrentUser(XV)
        }

        function gt(VV) {
          return (0, tV.L)(VV).signOut()
        }
        async function jt(VV) {
          return (0, tV.L)(VV).delete()
        }
        class Zt {
          constructor(VV, XV, PV) {
            this.type = VV, this.credential = XV, this.auth = PV
          }
          static _fromIdtoken(VV, XV) {
            return new Zt("enroll", VV, XV)
          }
          static _fromMfaPendingCredential(VV) {
            return new Zt("signin", VV)
          }
          toJSON() {
            const VV = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [VV]: this.credential
              }
            }
          }
          static fromJSON(VV) {
            var XV, PV;
            if (null === VV || void 0 === VV ? void 0 : VV.multiFactorSession) {
              if (null === (XV = VV.multiFactorSession) || void 0 === XV ? void 0 : XV.pendingCredential) return Zt._fromMfaPendingCredential(VV.multiFactorSession.pendingCredential);
              if (null === (PV = VV.multiFactorSession) || void 0 === PV ? void 0 : PV.idToken) return Zt._fromIdtoken(VV.multiFactorSession.idToken)
            }
            return null
          }
        }
        class ct {
          constructor(VV, XV, PV) {
            this.session = VV, this.hints = XV, this.signInResolver = PV
          }
          static _fromError(VV, XV) {
            const PV = aX(VV),
              tV = XV.customData._serverResponse,
              pV = (tV.mfaInfo || []).map((VV => OP._fromServerResponse(PV, VV)));
            OV(tV.mfaPendingCredential, PV, "internal-error");
            const fV = Zt._fromMfaPendingCredential(tV.mfaPendingCredential);
            return new ct(fV, pV, (async VV => {
              const pV = await VV._process(PV, fV);
              delete tV.mfaInfo, delete tV.mfaPendingCredential;
              const IV = Object.assign(Object.assign({}, tV), {
                idToken: pV.idToken,
                refreshToken: pV.refreshToken
              });
              switch (XV.operationType) {
                case "signIn":
                  const VV = await ZP._fromIdTokenResponse(PV, XV.operationType, IV);
                  return await PV._updateCurrentUser(VV.user), VV;
                case "reauthenticate":
                  return OV(XV.user, PV, "internal-error"), ZP._forOperation(XV.user, XV.operationType, IV);
                default:
                  YV(PV, "internal-error")
              }
            }))
          }
          async resolveSignIn(VV) {
            const XV = VV;
            return this.signInResolver(XV)
          }
        }

        function bt(VV, XV) {
          var PV;
          const pV = (0, tV.L)(VV),
            fV = XV;
          return OV(XV.customData.operationType, pV, "argument-error"), OV(null === (PV = fV.customData._serverResponse) || void 0 === PV ? void 0 : PV.mfaPendingCredential, pV, "argument-error"), ct._fromError(pV, fV)
        }
        class kt {
          constructor(VV) {
            this.user = VV, this.enrolledFactors = [], VV._onReload((XV => {
              XV.mfaInfo && (this.enrolledFactors = XV.mfaInfo.map((XV => OP._fromServerResponse(VV.auth, XV))))
            }))
          }
          static _fromUser(VV) {
            return new kt(VV)
          }
          async getSession() {
            return Zt._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(VV, XV) {
            const PV = VV,
              tV = await this.getSession(),
              pV = await yV(this.user, PV._process(this.user.auth, tV, XV));
            return await this.user._updateTokensIfNecessary(pV), this.user.reload()
          }
          async unenroll(VV) {
            const XV = "string" === typeof VV ? VV : VV.uid,
              PV = await this.user.getIdToken();
            try {
              const VV = await yV(this.user, (tV = this.user.auth, pV = {
                idToken: PV,
                mfaEnrollmentId: XV
              }, BV(tV, "POST", "/v2/accounts/mfaEnrollment:withdraw", DV(tV, pV))));
              this.enrolledFactors = this.enrolledFactors.filter((VV => {
                let {
                  uid: PV
                } = VV;
                return PV !== XV
              })), await this.user._updateTokensIfNecessary(VV), await this.user.reload()
            } catch (fV) {
              throw fV
            }
            var tV, pV
          }
        }
        const Lt = new WeakMap;

        function Tt(VV) {
          const XV = (0, tV.L)(VV);
          return Lt.has(XV) || Lt.set(XV, kt._fromUser(XV)), Lt.get(XV)
        }
        const wt = "__sak";
        class nt {
          constructor(VV, XV) {
            this.storageRetriever = VV, this.type = XV
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(wt, "1"), this.storage.removeItem(wt), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (VV) {
              return Promise.resolve(!1)
            }
          }
          _set(VV, XV) {
            return this.storage.setItem(VV, JSON.stringify(XV)), Promise.resolve()
          }
          _get(VV) {
            const XV = this.storage.getItem(VV);
            return Promise.resolve(XV ? JSON.parse(XV) : null)
          }
          _remove(VV) {
            return this.storage.removeItem(VV), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class et extends nt {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (VV, XV) => this.onStorageEvent(VV, XV), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const VV = (0, tV.O)();
              return bX(VV) || eX(VV)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (VV) {
                return !1
              }
            }(), this.fallbackToPolling = sX(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(VV) {
            for (const XV of Object.keys(this.listeners)) {
              const PV = this.storage.getItem(XV),
                tV = this.localCache[XV];
              PV !== tV && VV(XV, tV, PV)
            }
          }
          onStorageEvent(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!VV.key) return void this.forAllChangedKeys(((VV, XV, PV) => {
              this.notifyListeners(VV, PV)
            }));
            const PV = VV.key;
            if (XV ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const tV = this.storage.getItem(PV);
              if (VV.newValue !== tV) null !== VV.newValue ? this.storage.setItem(PV, VV.newValue) : this.storage.removeItem(PV);
              else if (this.localCache[PV] === VV.newValue && !XV) return
            }
            const pV = () => {
                const VV = this.storage.getItem(PV);
                (XV || this.localCache[PV] !== VV) && this.notifyListeners(PV, VV)
              },
              fV = this.storage.getItem(PV);
            (0, tV.W)() && 10 === document.documentMode && fV !== VV.newValue && VV.newValue !== VV.oldValue ? setTimeout(pV, 10) : pV()
          }
          notifyListeners(VV, XV) {
            this.localCache[VV] = XV;
            const PV = this.listeners[VV];
            if (PV)
              for (const tV of Array.from(PV)) tV(XV ? JSON.parse(XV) : XV)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((VV, XV, PV) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: VV,
                  oldValue: XV,
                  newValue: PV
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
          _addListener(VV, XV) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[VV] || (this.listeners[VV] = new Set, this.localCache[VV] = this.storage.getItem(VV)), this.listeners[VV].add(XV)
          }
          _removeListener(VV, XV) {
            this.listeners[VV] && (this.listeners[VV].delete(XV), 0 === this.listeners[VV].size && delete this.listeners[VV]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(VV, XV) {
            await super._set(VV, XV), this.localCache[VV] = JSON.stringify(XV)
          }
          async _get(VV) {
            const XV = await super._get(VV);
            return this.localCache[VV] = JSON.stringify(XV), XV
          }
          async _remove(VV) {
            await super._remove(VV), delete this.localCache[VV]
          }
        }
        et.type = "LOCAL";
        const st = et;
        class Yt extends nt {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(VV, XV) {}
          _removeListener(VV, XV) {}
        }
        Yt.type = "SESSION";
        const Ut = Yt;
        class Ct {
          constructor(VV) {
            this.eventTarget = VV, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(VV) {
            const XV = this.receivers.find((XV => XV.isListeningto(VV)));
            if (XV) return XV;
            const PV = new Ct(VV);
            return this.receivers.push(PV), PV
          }
          isListeningto(VV) {
            return this.eventTarget === VV
          }
          async handleEvent(VV) {
            const XV = VV,
              {
                eventId: PV,
                eventType: tV,
                data: pV
              } = XV.data,
              fV = this.handlersMap[tV];
            if (!(null === fV || void 0 === fV ? void 0 : fV.size)) return;
            XV.ports[0].postMessage({
              status: "ack",
              eventId: PV,
              eventType: tV
            });
            const IV = Array.from(fV).map((async VV => VV(XV.origin, pV))),
              SV = await
            function(VV) {
              return Promise.all(VV.map((async VV => {
                try {
                  return {
                    fulfilled: !0,
                    value: await VV
                  }
                } catch (XV) {
                  return {
                    fulfilled: !1,
                    reason: XV
                  }
                }
              })))
            }(IV);
            XV.ports[0].postMessage({
              status: "done",
              eventId: PV,
              eventType: tV,
              response: SV
            })
          }
          _subscribe(VV, XV) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[VV] || (this.handlersMap[VV] = new Set), this.handlersMap[VV].add(XV)
          }
          _unsubscribe(VV, XV) {
            this.handlersMap[VV] && XV && this.handlersMap[VV].delete(XV), XV && 0 !== this.handlersMap[VV].size || delete this.handlersMap[VV], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function lt() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            PV = "";
          for (let tV = 0; tV < XV; tV++) PV += Math.floor(10 * Math.random());
          return VV + PV
        }
        Ct.receivers = [];
        class Et {
          constructor(VV) {
            this.target = VV, this.handlers = new Set
          }
          removeMessageHandler(VV) {
            VV.messageChannel && (VV.messageChannel.port1.removeEventListener("message", VV.Gw), VV.messageChannel.port1.close()), this.handlers.delete(VV)
          }
          async _send(VV, XV) {
            let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const tV = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!tV) throw new Error("connection_unavailable");
            let pV, fV;
            return new Promise(((IV, SV) => {
              const gV = lt("", 20);
              tV.port1.start();
              const jV = setTimeout((() => {
                SV(new Error("unsupported_event"))
              }), PV);
              fV = {
                messageChannel: tV,
                Gw(VV) {
                  const XV = VV;
                  if (XV.data.eventId === gV) switch (XV.data.status) {
                    case "ack":
                      clearTimeout(jV), pV = setTimeout((() => {
                        SV(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(pV), IV(XV.data.response);
                      break;
                    default:
                      clearTimeout(jV), clearTimeout(pV), SV(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(fV), tV.port1.addEventListener("message", fV.Gw), this.target.postMessage({
                eventType: VV,
                eventId: gV,
                data: XV
              }, [tV.port2])
            })).finally((() => {
              fV && this.removeMessageHandler(fV)
            }))
          }
        }

        function Ot() {
          return window
        }

        function Ft() {
          return "undefined" !== typeof Ot().WorkerGlobalScope && "function" === typeof Ot().importScripts
        }
        const Kt = "firebaseLocalStorageDb",
          rt = "firebaseLocalStorage",
          Wt = "fbase_key";
        class dt {
          constructor(VV) {
            this.request = VV
          }
          toPromise() {
            return new Promise(((VV, XV) => {
              this.request.addEventListener("success", (() => {
                VV(this.request.result)
              })), this.request.addEventListener("error", (() => {
                XV(this.request.error)
              }))
            }))
          }
        }

        function it(VV, XV) {
          return VV.transaction([rt], XV ? "readwrite" : "readonly").objectStore(rt)
        }

        function zt() {
          const VV = indexedDB.open(Kt, 1);
          return new Promise(((XV, PV) => {
            VV.addEventListener("error", (() => {
              PV(VV.error)
            })), VV.addEventListener("upgradeneeded", (() => {
              const XV = VV.result;
              try {
                XV.createObjectStore(rt, {
                  keyPath: Wt
                })
              } catch (tV) {
                PV(tV)
              }
            })), VV.addEventListener("success", (async () => {
              const PV = VV.result;
              PV.objectStoreNames.contains(rt) ? XV(PV) : (PV.close(), await
                function() {
                  const VV = indexedDB.deleteDatabase(Kt);
                  return new dt(VV).toPromise()
                }(), XV(await zt()))
            }))
          }))
        }
        async function ut(VV, XV, PV) {
          const tV = it(VV, !0).put({
            [Wt]: XV,
            value: PV
          });
          return new dt(tV).toPromise()
        }

        function vt(VV, XV) {
          const PV = it(VV, !0).delete(XV);
          return new dt(PV).toPromise()
        }
        class Dt {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await zt()), this.db
          }
          async _withRetries(VV) {
            let XV = 0;
            for (;;) try {
              const XV = await this._openDb();
              return await VV(XV)
            } catch (PV) {
              if (XV++ > 3) throw PV;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Ft() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Ct._getInstance(Ft() ? self : null), this.receiver._subscribe("keyChanged", (async (VV, XV) => ({
              keyProcessed: (await this._poll()).includes(XV.key)
            }))), this.receiver._subscribe("ping", (async (VV, XV) => ["keyChanged"]))
          }
          async initializeSender() {
            var VV, XV;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (VV) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Et(this.activeServiceWorker);
            const PV = await this.sender._send("ping", {}, 800);
            PV && (null === (VV = PV[0]) || void 0 === VV ? void 0 : VV.fulfilled) && (null === (XV = PV[0]) || void 0 === XV ? void 0 : XV.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(VV) {
            if (this.sender && this.activeServiceWorker && function() {
                var VV;
                return (null === (VV = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === VV ? void 0 : VV.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: VV
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (XV) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const VV = await zt();
              return await ut(VV, wt, "1"), await vt(VV, wt), !0
            } catch (VV) {}
            return !1
          }
          async _withPendingWrite(VV) {
            this.pendingWrites++;
            try {
              await VV()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(VV, XV) {
            return this._withPendingWrite((async () => (await this._withRetries((PV => ut(PV, VV, XV))), this.localCache[VV] = XV, this.notifyServiceWorker(VV))))
          }
          async _get(VV) {
            const XV = await this._withRetries((XV => async function(VV, XV) {
              const PV = it(VV, !1).get(XV),
                tV = await new dt(PV).toPromise();
              return void 0 === tV ? null : tV.value
            }(XV, VV)));
            return this.localCache[VV] = XV, XV
          }
          async _remove(VV) {
            return this._withPendingWrite((async () => (await this._withRetries((XV => vt(XV, VV))), delete this.localCache[VV], this.notifyServiceWorker(VV))))
          }
          async _poll() {
            const VV = await this._withRetries((VV => {
              const XV = it(VV, !1).getAll();
              return new dt(XV).toPromise()
            }));
            if (!VV) return [];
            if (0 !== this.pendingWrites) return [];
            const XV = [],
              PV = new Set;
            for (const {
                fbase_key: tV,
                value: pV
              }
              of VV) PV.add(tV), JSON.stringify(this.localCache[tV]) !== JSON.stringify(pV) && (this.notifyListeners(tV, pV), XV.push(tV));
            for (const tV of Object.keys(this.localCache)) this.localCache[tV] && !PV.has(tV) && (this.notifyListeners(tV, null), XV.push(tV));
            return XV
          }
          notifyListeners(VV, XV) {
            this.localCache[VV] = XV;
            const PV = this.listeners[VV];
            if (PV)
              for (const tV of Array.from(PV)) tV(XV)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(VV, XV) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[VV] || (this.listeners[VV] = new Set, this._get(VV)), this.listeners[VV].add(XV)
          }
          _removeListener(VV, XV) {
            this.listeners[VV] && (this.listeners[VV].delete(XV), 0 === this.listeners[VV].size && delete this.listeners[VV]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Dt.type = "LOCAL";
        const Bt = Dt;
        const Qt = 1e12;
        class ot {
          constructor(VV) {
            this.auth = VV, this.counter = Qt, this._widgets = new Map
          }
          render(VV, XV) {
            const PV = this.counter;
            return this._widgets.set(PV, new ht(VV, this.auth.name, XV || {})), this.counter++, PV
          }
          reset(VV) {
            var XV;
            const PV = VV || Qt;
            null === (XV = this._widgets.get(PV)) || void 0 === XV || XV.delete(), this._widgets.delete(PV)
          }
          getResponse(VV) {
            var XV;
            const PV = VV || Qt;
            return (null === (XV = this._widgets.get(PV)) || void 0 === XV ? void 0 : XV.getResponse()) || ""
          }
          async execute(VV) {
            var XV;
            const PV = VV || Qt;
            return null === (XV = this._widgets.get(PV)) || void 0 === XV || XV.execute(), ""
          }
        }
        class ht {
          constructor(VV, XV, PV) {
            this.params = PV, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const tV = "string" === typeof VV ? document.getElementById(VV) : VV;
            OV(tV, "argument-error", {
              appName: XV
            }), this.container = tV, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(VV) {
                const XV = [],
                  PV = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let tV = 0; tV < VV; tV++) XV.push(PV.charAt(Math.floor(Math.random() * PV.length)));
                return XV.join("")
              }(50);
              const {
                callback: VV,
                "expired-callback": XV
              } = this.params;
              if (VV) try {
                VV(this.responseToken)
              } catch (PV) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, XV) try {
                  XV()
                } catch (PV) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const qt = FX("rcb"),
          Gt = new aV(3e4, 6e4);
        class Jt {
          constructor() {
            var VV;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (VV = Ot().grecaptcha) || void 0 === VV ? void 0 : VV.render)
          }
          load(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return OV(function(VV) {
              return VV.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(VV)
            }(XV), VV, "argument-error"), this.shouldResolveImmediately(XV) && CX(Ot().grecaptcha) ? Promise.resolve(Ot().grecaptcha) : new Promise(((PV, pV) => {
              const fV = Ot().setTimeout((() => {
                pV(UV(VV, "network-request-failed"))
              }), Gt.get());
              Ot()[qt] = () => {
                Ot().clearTimeout(fV), delete Ot()[qt];
                const tV = Ot().grecaptcha;
                if (!tV || !CX(tV)) return void pV(UV(VV, "internal-error"));
                const IV = tV.render;
                tV.render = (VV, XV) => {
                  const PV = IV(VV, XV);
                  return this.counter++, PV
                }, this.hostLanguage = XV, PV(tV)
              };
              OX(`https://www.google.com/recaptcha/api.js??${(0,tV.jb)({onload:qt,render:"explicit",hl:XV})}`).catch((() => {
                clearTimeout(fV), pV(UV(VV, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(VV) {
            var XV;
            return !!(null === (XV = Ot().grecaptcha) || void 0 === XV ? void 0 : XV.render) && (VV === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Nt {
          async load(VV) {
            return new ot(VV)
          }
          clearedOneInstance() {}
        }
        const Rt = "recaptcha",
          Mt = {
            theme: "light",
            type: "image"
          };
        class At {
          constructor(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Mt),
              PV = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = XV, this.type = Rt, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = aX(PV), this.isInvisible = "invisible" === this.parameters.size, OV("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const tV = "string" === typeof VV ? document.getElementById(VV) : VV;
            OV(tV, this.auth, "argument-error"), this.container = tV, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Nt : new Jt, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const VV = await this.render(),
              XV = this.getAssertedRecaptcha(),
              PV = XV.getResponse(VV);
            return PV || new Promise((PV => {
              const tV = VV => {
                VV && (this.tokenChangeListeners.delete(tV), PV(VV))
              };
              this.tokenChangeListeners.add(tV), this.isInvisible && XV.execute(VV)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (VV) {
              return Promise.reject(VV)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((VV => {
              throw this.renderPromise = null, VV
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((VV => {
              this.container.removeChild(VV)
            }))
          }
          validateStartingState() {
            OV(!this.parameters.sitekey, this.auth, "argument-error"), OV(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), OV("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(VV) {
            return XV => {
              if (this.tokenChangeListeners.forEach((VV => VV(XV))), "function" === typeof VV) VV(XV);
              else if ("string" === typeof VV) {
                const PV = Ot()[VV];
                "function" === typeof PV && PV(XV)
              }
            }
          }
          assertNotDestroyed() {
            OV(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let VV = this.container;
              if (!this.isInvisible) {
                const XV = document.createElement("div");
                VV.appendChild(XV), VV = XV
              }
              this.widgetId = this.getAssertedRecaptcha().render(VV, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            OV(WV() && !Ft(), this.auth, "internal-error"), await
            function() {
              let VV = null;
              return new Promise((XV => {
                "complete" !== document.readyState ? (VV = () => XV(), window.addEventListener("load", VV)) : XV()
              })).catch((XV => {
                throw VV && window.removeEventListener("load", VV), XV
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const VV = await async function(VV) {
              return (await BV(VV, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            OV(VV, this.auth, "internal-error"), this.parameters.sitekey = VV
          }
          getAssertedRecaptcha() {
            return OV(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class yt {
          constructor(VV, XV) {
            this.verificationId = VV, this.onConfirmation = XV
          }
          confirm(VV) {
            const XV = yX._fromVerification(this.verificationId, VV);
            return this.onConfirmation(XV)
          }
        }
        async function xt(VV, XV, PV) {
          const pV = aX(VV),
            fV = await Vp(pV, XV, (0, tV.L)(PV));
          return new yt(fV, (VV => UP(pV, VV)))
        }
        async function Ht(VV, XV, PV) {
          const pV = (0, tV.L)(VV);
          await eP(!1, pV, "phone");
          const fV = await Vp(pV.auth, XV, (0, tV.L)(PV));
          return new yt(fV, (VV => CP(pV, VV)))
        }
        async function mt(VV, XV, PV) {
          const pV = (0, tV.L)(VV),
            fV = await Vp(pV.auth, XV, (0, tV.L)(PV));
          return new yt(fV, (VV => lP(pV, VV)))
        }
        async function Vp(VV, XV, PV) {
          var tV;
          const pV = await PV.verify();
          try {
            let fV;
            if (OV("string" === typeof pV, VV, "argument-error"), OV(PV.type === Rt, VV, "argument-error"), fV = "string" === typeof XV ? {
                phoneNumber: XV
              } : XV, "session" in fV) {
              const XV = fV.session;
              if ("phoneNumber" in fV) {
                OV("enroll" === XV.type, VV, "internal-error");
                const PV = await
                function(VV, XV) {
                  return BV(VV, "POST", "/v2/accounts/mfaEnrollment:start", DV(VV, XV))
                }(VV, {
                  idToken: XV.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: fV.phoneNumber,
                    recaptchaToken: pV
                  }
                });
                return PV.phoneSessionInfo.sessionInfo
              } {
                OV("signin" === XV.type, VV, "internal-error");
                const PV = (null === (tV = fV.multiFactorHint) || void 0 === tV ? void 0 : tV.uid) || fV.multiFactorUid;
                OV(PV, VV, "missing-multi-factor-info");
                const IV = await
                function(VV, XV) {
                  return BV(VV, "POST", "/v2/accounts/mfaSignIn:start", DV(VV, XV))
                }(VV, {
                  mfaPendingCredential: XV.credential,
                  mfaEnrollmentId: PV,
                  phoneSignInInfo: {
                    recaptchaToken: pV
                  }
                });
                return IV.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: XV
              } = await async function(VV, XV) {
                return BV(VV, "POST", "/v1/accounts:sendVerificationCode", DV(VV, XV))
              }(VV, {
                phoneNumber: fV.phoneNumber,
                recaptchaToken: pV
              });
              return XV
            }
          } finally {
            PV._reset()
          }
        }
        async function Xp(VV, XV) {
          await nP((0, tV.L)(VV), XV)
        }
        class Pp {
          constructor(VV) {
            this.providerId = Pp.PROVIDER_ID, this.auth = aX(VV)
          }
          verifyPhoneNumber(VV, XV) {
            return Vp(this.auth, VV, (0, tV.L)(XV))
          }
          static credential(VV, XV) {
            return yX._fromVerification(VV, XV)
          }
          static credentialFromResult(VV) {
            const XV = VV;
            return Pp.credentialFromTaggedObject(XV)
          }
          static credentialFromError(VV) {
            return Pp.credentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromTaggedObject(VV) {
            let {
              _tokenResponse: XV
            } = VV;
            if (!XV) return null;
            const {
              phoneNumber: PV,
              temporaryProof: tV
            } = XV;
            return PV && tV ? yX._fromTokenResponse(PV, tV) : null
          }
        }

        function tp(VV, XV) {
          return XV ? fX(XV) : (OV(VV._popupRedirectResolver, VV, "argument-error"), VV._popupRedirectResolver)
        }
        Pp.PROVIDER_ID = "phone", Pp.PHONE_SIGN_IN_METHOD = "phone";
        class pp extends BX {
          constructor(VV) {
            super("custom", "custom"), this.params = VV
          }
          _getIdTokenResponse(VV) {
            return RX(VV, this._buildIdpRequest())
          }
          _linkToIdToken(VV, XV) {
            return RX(VV, this._buildIdpRequest(XV))
          }
          _getReauthenticationResolver(VV) {
            return RX(VV, this._buildIdpRequest())
          }
          _buildIdpRequest(VV) {
            const XV = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return VV && (XV.idToken = VV), XV
          }
        }

        function fp(VV) {
          return YP(VV.auth, new pp(VV), VV.bypassAuthState)
        }

        function Ip(VV) {
          const {
            auth: XV,
            user: PV
          } = VV;
          return OV(PV, XV, "internal-error"), sP(PV, new pp(VV), VV.bypassAuthState)
        }
        async function Sp(VV) {
          const {
            auth: XV,
            user: PV
          } = VV;
          return OV(PV, XV, "internal-error"), nP(PV, new pp(VV), VV.bypassAuthState)
        }
        class gp {
          constructor(VV, XV, PV, tV) {
            let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = VV, this.resolver = PV, this.user = tV, this.bypassAuthState = pV, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(XV) ? XV : [XV]
          }
          execute() {
            return new Promise((async (VV, XV) => {
              this.pendingPromise = {
                resolve: VV,
                reject: XV
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (PV) {
                this.reject(PV)
              }
            }))
          }
          async onAuthEvent(VV) {
            const {
              urlResponse: XV,
              sessionId: PV,
              postBody: tV,
              tenantId: pV,
              error: fV,
              type: IV
            } = VV;
            if (fV) return void this.reject(fV);
            const SV = {
              auth: this.auth,
              requestUri: XV,
              sessionId: PV,
              tenantId: pV || void 0,
              postBody: tV || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(IV)(SV))
            } catch (gV) {
              this.reject(gV)
            }
          }
          onError(VV) {
            this.reject(VV)
          }
          getIdpTask(VV) {
            switch (VV) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return fp;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Sp;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Ip;
              default:
                YV(this.auth, "internal-error")
            }
          }
          resolve(VV) {
            KV(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(VV), this.unregisterAndCleanUp()
          }
          reject(VV) {
            KV(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(VV), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const jp = new aV(2e3, 1e4);
        async function Zp(VV, XV, PV) {
          const tV = aX(VV);
          lV(VV, XV, VP);
          const pV = tp(tV, PV);
          return new kp(tV, "signInViaPopup", XV, pV).executeNotNull()
        }
        async function cp(VV, XV, PV) {
          const pV = (0, tV.L)(VV);
          lV(pV.auth, XV, VP);
          const fV = tp(pV.auth, PV);
          return new kp(pV.auth, "reauthViaPopup", XV, fV, pV).executeNotNull()
        }
        async function bp(VV, XV, PV) {
          const pV = (0, tV.L)(VV);
          lV(pV.auth, XV, VP);
          const fV = tp(pV.auth, PV);
          return new kp(pV.auth, "linkViaPopup", XV, fV, pV).executeNotNull()
        }
        class kp extends gp {
          constructor(VV, XV, PV, tV, pV) {
            super(VV, XV, tV, pV), this.provider = PV, this.authWindow = null, this.pollId = null, kp.currentPopupAction && kp.currentPopupAction.cancel(), kp.currentPopupAction = this
          }
          async executeNotNull() {
            const VV = await this.execute();
            return OV(VV, this.auth, "internal-error"), VV
          }
          async onExecution() {
            KV(1 === this.filter.length, "Popup operations only handle one event");
            const VV = lt();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], VV), this.authWindow.associatedEvent = VV, this.resolver._originValidation(this.auth).catch((VV => {
              this.reject(VV)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (VV => {
              VV || this.reject(UV(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var VV;
            return (null === (VV = this.authWindow) || void 0 === VV ? void 0 : VV.associatedEvent) || null
          }
          cancel() {
            this.reject(UV(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, kp.currentPopupAction = null
          }
          pollUserCancellation() {
            const VV = () => {
              var XV, PV;
              (null === (PV = null === (XV = this.authWindow) || void 0 === XV ? void 0 : XV.window) || void 0 === PV ? void 0 : PV.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(UV(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(VV, jp.get())
            };
            VV()
          }
        }
        kp.currentPopupAction = null;
        const Lp = "pendingRedirect",
          Tp = new Map;
        class wp extends gp {
          constructor(VV, XV) {
            super(VV, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], XV, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let VV = Tp.get(this.auth._key());
            if (!VV) {
              try {
                const XV = await async function(VV, XV) {
                  const PV = Yp(XV),
                    tV = sp(VV);
                  if (!await tV._isAvailable()) return !1;
                  const pV = "true" === await tV._get(PV);
                  return await tV._remove(PV), pV
                }(this.resolver, this.auth) ? await super.execute() : null;
                VV = () => Promise.resolve(XV)
              } catch (XV) {
                VV = () => Promise.reject(XV)
              }
              Tp.set(this.auth._key(), VV)
            }
            return this.bypassAuthState || Tp.set(this.auth._key(), (() => Promise.resolve(null))), VV()
          }
          async onAuthEvent(VV) {
            if ("signInViaRedirect" === VV.type) return super.onAuthEvent(VV);
            if ("unknown" !== VV.type) {
              if (VV.eventId) {
                const XV = await this.auth._redirectUserForId(VV.eventId);
                if (XV) return this.user = XV, super.onAuthEvent(VV);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function np(VV, XV) {
          return sp(VV)._set(Yp(XV), "true")
        }

        function ep(VV, XV) {
          Tp.set(VV._key(), XV)
        }

        function sp(VV) {
          return fX(VV._redirectPersistence)
        }

        function Yp(VV) {
          return gX(Lp, VV.config.apiKey, VV.name)
        }

        function Up(VV, XV, PV) {
          return async function(VV, XV, PV) {
            const tV = aX(VV);
            lV(VV, XV, VP), await tV._initializationPromise;
            const pV = tp(tV, PV);
            return await np(pV, tV), pV._openRedirect(tV, XV, "signInViaRedirect")
          }(VV, XV, PV)
        }

        function Cp(VV, XV, PV) {
          return async function(VV, XV, PV) {
            const pV = (0, tV.L)(VV);
            lV(pV.auth, XV, VP), await pV.auth._initializationPromise;
            const fV = tp(pV.auth, PV);
            await np(fV, pV.auth);
            const IV = await Fp(pV);
            return fV._openRedirect(pV.auth, XV, "reauthViaRedirect", IV)
          }(VV, XV, PV)
        }

        function lp(VV, XV, PV) {
          return async function(VV, XV, PV) {
            const pV = (0, tV.L)(VV);
            lV(pV.auth, XV, VP), await pV.auth._initializationPromise;
            const fV = tp(pV.auth, PV);
            await eP(!1, pV, XV.providerId), await np(fV, pV.auth);
            const IV = await Fp(pV);
            return fV._openRedirect(pV.auth, XV, "linkViaRedirect", IV)
          }(VV, XV, PV)
        }
        async function Ep(VV, XV) {
          return await aX(VV)._initializationPromise, Op(VV, XV, !1)
        }
        async function Op(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const tV = aX(VV),
            pV = tp(tV, XV),
            fV = new wp(tV, pV, PV),
            IV = await fV.execute();
          return IV && !PV && (delete IV.user._redirectEventId, await tV._persistUserIfCurrent(IV.user), await tV._setRedirectUser(null, XV)), IV
        }
        async function Fp(VV) {
          const XV = lt(`${VV.uid}:::`);
          return VV._redirectEventId = XV, await VV.auth._setRedirectUser(VV), await VV.auth._persistUserIfCurrent(VV), XV
        }
        class Kp {
          constructor(VV) {
            this.auth = VV, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(VV) {
            this.consumers.add(VV), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, VV) && (this.sendToConsumer(this.queuedRedirectEvent, VV), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(VV) {
            this.consumers.delete(VV)
          }
          onEvent(VV) {
            if (this.hasEventBeenHandled(VV)) return !1;
            let XV = !1;
            return this.consumers.forEach((PV => {
              this.isEventForConsumer(VV, PV) && (XV = !0, this.sendToConsumer(VV, PV), this.saveEventToCache(VV))
            })), this.hasHandledPotentialRedirect || ! function(VV) {
              switch (VV.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Wp(VV);
                default:
                  return !1
              }
            }(VV) || (this.hasHandledPotentialRedirect = !0, XV || (this.queuedRedirectEvent = VV, XV = !0)), XV
          }
          sendToConsumer(VV, XV) {
            var PV;
            if (VV.error && !Wp(VV)) {
              const tV = (null === (PV = VV.error.code) || void 0 === PV ? void 0 : PV.split("auth/")[1]) || "internal-error";
              XV.onError(UV(this.auth, tV))
            } else XV.onAuthEvent(VV)
          }
          isEventForConsumer(VV, XV) {
            const PV = null === XV.eventId || !!VV.eventId && VV.eventId === XV.eventId;
            return XV.filter.includes(VV.type) && PV
          }
          hasEventBeenHandled(VV) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(rp(VV))
          }
          saveEventToCache(VV) {
            this.cachedEventUids.add(rp(VV)), this.lastProcessedEventTime = Date.now()
          }
        }

        function rp(VV) {
          return [VV.type, VV.eventId, VV.sessionId, VV.tenantId].filter((VV => VV)).join("-")
        }

        function Wp(VV) {
          let {
            type: XV,
            error: PV
          } = VV;
          return "unknown" === XV && "auth/no-auth-event" === (null === PV || void 0 === PV ? void 0 : PV.code)
        }
        const dp = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          ap = /^https?/;
        async function ip(VV) {
          if (VV.config.emulator) return;
          const {
            authorizedDomains: XV
          } = await async function(VV) {
            return BV(VV, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(VV);
          for (const tV of XV) try {
            if (zp(tV)) return
          } catch (PV) {}
          YV(VV, "unauthorized-domain")
        }

        function zp(VV) {
          const XV = rV(),
            {
              protocol: PV,
              hostname: tV
            } = new URL(XV);
          if (VV.startsWith("chrome-extension://")) {
            const pV = new URL(VV);
            return "" === pV.hostname && "" === tV ? "chrome-extension:" === PV && VV.replace("chrome-extension://", "") === XV.replace("chrome-extension://", "") : "chrome-extension:" === PV && pV.hostname === tV
          }
          if (!ap.test(PV)) return !1;
          if (dp.test(VV)) return tV === VV;
          const pV = VV.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + pV + "|" + pV + ")$", "i").test(tV)
        }
        const vp = new aV(3e4, 6e4);

        function Dp() {
          const VV = Ot().___jsl;
          if (null === VV || void 0 === VV ? void 0 : VV.H)
            for (const XV of Object.keys(VV.H))
              if (VV.H[XV].r = VV.H[XV].r || [], VV.H[XV].L = VV.H[XV].L || [], VV.H[XV].r = [...VV.H[XV].L], VV.CP)
                for (let PV = 0; PV < VV.CP.length; PV++) VV.CP[PV] = null
        }
        let Bp = null;

        function Qp(VV) {
          return Bp = Bp || function(VV) {
            return new Promise(((XV, PV) => {
              var tV, pV, fV;

              function IV() {
                Dp(), gapi.load("gapi.iframes", {
                  callback: () => {
                    XV(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Dp(), PV(UV(VV, "network-request-failed"))
                  },
                  timeout: vp.get()
                })
              }
              if (null === (pV = null === (tV = Ot().gapi) || void 0 === tV ? void 0 : tV.iframes) || void 0 === pV ? void 0 : pV.Iframe) XV(gapi.iframes.getContext());
              else {
                if (!(null === (fV = Ot().gapi) || void 0 === fV ? void 0 : fV.load)) {
                  const XV = FX("iframefcb");
                  return Ot()[XV] = () => {
                    gapi.load ? IV() : PV(UV(VV, "network-request-failed"))
                  }, OX(`https://apis.google.com/js/api.js?onload=${XV}`).catch((VV => PV(VV)))
                }
                IV()
              }
            })).catch((VV => {
              throw Bp = null, VV
            }))
          }(VV), Bp
        }
        const op = new aV(5e3, 15e3),
          hp = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          qp = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Gp(VV) {
          const XV = VV.config;
          OV(XV.authDomain, VV, "auth-domain-config-required");
          const PV = XV.emulator ? iV(XV, "emulator/auth/iframe") : `https://${VV.config.authDomain}/__/auth/iframe`,
            fV = {
              apiKey: XV.apiKey,
              appName: VV.name,
              v: pV.e
            },
            IV = qp.get(VV.config.apiHost);
          IV && (fV.eid = IV);
          const SV = VV._getFrameworks();
          return SV.length && (fV.fw = SV.join(",")), `${PV}?${(0,tV.jb)(fV).slice(1)}`
        }
        const Jp = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Np {
          constructor(VV) {
            this.window = VV, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (VV) {}
          }
        }

        function Rp(VV, XV, PV) {
          let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const IV = Math.max((window.screen.availHeight - fV) / 2, 0).toString(),
            SV = Math.max((window.screen.availWidth - pV) / 2, 0).toString();
          let gV = "";
          const jV = Object.assign(Object.assign({}, Jp), {
              width: pV.toString(),
              height: fV.toString(),
              top: IV,
              left: SV
            }),
            ZV = (0, tV.O)().toLowerCase();
          PV && (gV = kX(ZV) ? "_blank" : PV), cX(ZV) && (XV = XV || "http://localhost", jV.scrollbars = "yes");
          const cV = Object.entries(jV).reduce(((VV, XV) => {
            let [PV, tV] = XV;
            return `${VV}${PV}=${tV},`
          }), "");
          if (function() {
              var VV;
              return eX(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.O)()) && !!(null === (VV = window.navigator) || void 0 === VV ? void 0 : VV.standalone)
            }(ZV) && "_self" !== gV) return function(VV, XV) {
            const PV = document.createElement("a");
            PV.href = VV, PV.target = XV;
            const tV = document.createEvent("MouseEvent");
            tV.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), PV.dispatchEvent(tV)
          }(XV || "", gV), new Np(null);
          const bV = window.open(XV || "", gV, cV);
          OV(bV, VV, "popup-blocked");
          try {
            bV.focus()
          } catch (kV) {}
          return new Np(bV)
        }
        const Mp = "__/auth/handler",
          Ap = "emulator/auth/handler",
          yp = encodeURIComponent("fac");
        async function xp(VV, XV, PV, fV, IV, SV) {
            OV(VV.config.authDomain, VV, "auth-domain-config-required"), OV(VV.config.apiKey, VV, "invalid-api-key");
            const gV = {
              apiKey: VV.config.apiKey,
              appName: VV.name,
              authType: PV,
              redirectUrl: fV,
              v: pV.e,
              eventId: IV
            };
            if (XV instanceof VP) {
              XV.setDefaultLanguage(VV.languageCode), gV.providerId = XV.providerId || "", (0, tV.T)(XV.getCustomParameters()) || (gV.customParameters = JSON.stringify(XV.getCustomParameters()));
              for (const [VV, XV] of Object.entries(SV || {})) gV[VV] = XV
            }
            if (XV instanceof XP) {
              const VV = XV.getScopes().filter((VV => "" !== VV));
              VV.length > 0 && (gV.scopes = VV.join(","))
            }
            VV.tenantId && (gV.tid = VV.tenantId);
            const jV = gV;
            for (const tV of Object.keys(jV)) void 0 === jV[tV] && delete jV[tV];
            const ZV = await VV._getAppCheckToken(),
              cV = ZV ? `#${yp}=${encodeURIComponent(ZV)}` : "";
            return `${function(VV){let{config:XV}=VV;if(!XV.emulator)return`
            https: //${XV.authDomain}/${Mp}`;return iV(XV,Ap)}(VV)}?${(0,tV.jb)(jV).slice(1)}${cV}`}const Hp="webStorageSupport";const mp=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Ut,this._completeRedirectFn=Op,this._overrideRedirectResult=ep}async _openPopup(VV,XV,PV,tV){var pV;KV(null===(pV=this.eventManagers[VV._key()])||void 0===pV?void 0:pV.manager,"_initialize() not called before _openPopup()");return Rp(VV,await xp(VV,XV,PV,rV(),tV),lt())}async _openRedirect(VV,XV,PV,tV){await this._originValidation(VV);return function(VV){Ot().location.href=VV}(await xp(VV,XV,PV,rV(),tV)),new Promise((()=>{}))}_initialize(VV){const XV=VV._key();if(this.eventManagers[XV]){const{manager:VV,promise:PV}=this.eventManagers[XV];return VV?Promise.resolve(VV):(KV(PV,"If manager is not set, promise should be"),PV)}const PV=this.initAndGetManager(VV);return this.eventManagers[XV]={promise:PV},PV.catch((()=>{delete this.eventManagers[XV]})),PV}async initAndGetManager(VV){const XV=await async function(VV){const XV=await Qp(VV),PV=Ot().gapi;return OV(PV,VV,"internal-error"),XV.open({where:document.body,url:Gp(VV),messageHandlersFilter:PV.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:hp,dontclear:!0},(XV=>new Promise((async(PV,tV)=>{await XV.restyle({setHideOnLeave:!1});const pV=UV(VV,"network-request-failed"),fV=Ot().setTimeout((()=>{tV(pV)}),op.get());function IV(){Ot().clearTimeout(fV),PV(XV)}XV.ping(IV).then(IV,(()=>{tV(pV)}))}))))}(VV),PV=new Kp(VV);return XV.register("authEvent",(XV=>{OV(null===XV||void 0===XV?void 0:XV.authEvent,VV,"invalid-auth-event");return{status:PV.onEvent(XV.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[VV._key()]={manager:PV},this.iframes[VV._key()]=XV,PV}_isIframeWebStorageSupported(VV,XV){this.iframes[VV._key()].send(Hp,{type:Hp},(PV=>{var tV;const pV=null===(tV=null===PV||void 0===PV?void 0:PV[0])||void 0===tV?void 0:tV[Hp];void 0!==pV&&XV(!!pV),YV(VV,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(VV){const XV=VV._key();return this.originValidationPromises[XV]||(this.originValidationPromises[XV]=ip(VV)),this.originValidationPromises[XV]}get _shouldInitProactively(){return sX()||bX()||eX()}};class Vf{constructor(VV){this.factorId=VV}_process(VV,XV,PV){switch(XV.type){case"enroll":return this._finalizeEnroll(VV,XV.credential,PV);case"signin":return this._finalizeSignIn(VV,XV.credential);default:return FV("unexpected MultiFactorSessionType")}}}class Xf extends Vf{constructor(VV){super("phone"),this.credential=VV}static _fromCredential(VV){return new Xf(VV)}_finalizeEnroll(VV,XV,PV){return function(VV,XV){return BV(VV,"POST","/v2/accounts/mfaEnrollment:finalize",DV(VV,XV))}(VV,{idToken:XV,displayName:PV,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(VV,XV){return function(VV,XV){return BV(VV,"POST","/v2/accounts/mfaSignIn:finalize",DV(VV,XV))}(VV,{mfaPendingCredential:XV,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Pf{constructor(){}static assertion(VV){return Xf._fromCredential(VV)}}Pf.FACTOR_ID="phone";class tf{static assertionForEnrollment(VV,XV){return pf._fromSecret(VV,XV)}static assertionForSignIn(VV,XV){return pf._fromEnrollmentId(VV,XV)}static async generateSecret(VV){const XV=VV;OV("undefined"!==typeof XV.auth,"internal-error");const PV=await(tV=XV.auth,pV={idToken:XV.credential,totpEnrollmentInfo:{}},BV(tV,"POST","/v2/accounts/mfaEnrollment:start",DV(tV,pV)));var tV,pV;return ff._fromStartTotpMfaEnrollmentResponse(PV,XV.auth)}}tf.FACTOR_ID="totp";class pf extends Vf{constructor(VV,XV,PV){super("totp"),this.otp=VV,this.enrollmentId=XV,this.secret=PV}static _fromSecret(VV,XV){return new pf(XV,void 0,VV)}static _fromEnrollmentId(VV,XV){return new pf(XV,VV)}async _finalizeEnroll(VV,XV,PV){return OV("undefined"!==typeof this.secret,VV,"argument-error"),function(VV,XV){return BV(VV,"POST","/v2/accounts/mfaEnrollment:finalize",DV(VV,XV))}(VV,{idToken:XV,displayName:PV,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(VV,XV){OV(void 0!==this.enrollmentId&&void 0!==this.otp,VV,"argument-error");const PV={verificationCode:this.otp};return function(VV,XV){return BV(VV,"POST","/v2/accounts/mfaSignIn:finalize",DV(VV,XV))}(VV,{mfaPendingCredential:XV,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:PV})}}class ff{constructor(VV,XV,PV,tV,pV,fV,IV){this.sessionInfo=fV,this.auth=IV,this.secretKey=VV,this.hashingAlgorithm=XV,this.codeLength=PV,this.codeIntervalSeconds=tV,this.enrollmentCompletionDeadline=pV}static _fromStartTotpMfaEnrollmentResponse(VV,XV){return new ff(VV.totpSessionInfo.sharedSecretKey,VV.totpSessionInfo.hashingAlgorithm,VV.totpSessionInfo.verificationCodeLength,VV.totpSessionInfo.periodSec,new Date(VV.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),VV.totpSessionInfo.sessionInfo,XV)}_makeTotpVerificationInfo(VV){return{sessionInfo:this.sessionInfo,verificationCode:VV}}generateQrCodeUrl(VV,XV){var PV;let tV=!1;return(If(VV)||If(XV))&&(tV=!0),tV&&(If(VV)&&(VV=(null===(PV=this.auth.currentUser)||void 0===PV?void 0:PV.email)||"unknownuser"),If(XV)&&(XV=this.auth.name)),`otpauth://totp/${XV}:${VV}?secret=${this.secretKey}&issuer=${XV}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function If(VV){return"undefined"===typeof VV||0===(null===VV||void 0===VV?void 0:VV.length)}var Sf="@firebase/auth",gf="0.23.2";class jf{constructor(VV){this.auth=VV,this.internalListeners=new Map}getUid(){var VV;return this.assertAuthConfigured(),(null===(VV=this.auth.currentUser)||void 0===VV?void 0:VV.uid)||null}async getToken(VV){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(VV)}}addAuthTokenListener(VV){if(this.assertAuthConfigured(),this.internalListeners.has(VV))return;const XV=this.auth.onIdTokenChanged((XV=>{VV((null===XV||void 0===XV?void 0:XV.stsTokenManager.accessToken)||null)}));this.internalListeners.set(VV,XV),this.updateProactiveRefresh()}removeAuthTokenListener(VV){this.assertAuthConfigured();const XV=this.internalListeners.get(VV);XV&&(this.internalListeners.delete(VV),XV(),this.updateProactiveRefresh())}assertAuthConfigured(){OV(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Zf=(0,tV.K)("authIdTokenMaxAge")||300;let bf=null;const kf=VV=>async XV=>{const PV=XV&&await XV.getIdTokenResult(),tV=PV&&((new Date).getTime()-Date.parse(PV.issuedAtTime))/1e3;if(tV&&tV>Zf)return;const pV=null===PV||void 0===PV?void 0:PV.token;bf!==pV&&(bf=pV,await fetch(VV,{method:pV?"POST":"DELETE",headers:pV?{Authorization:`Bearer ${pV}`}:{}}))};function Lf(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,pV.D)();const XV=(0,pV.t)(VV,"auth");if(XV.isInitialized())return XV.getImmediate();const PV=zX(VV,{popupRedirectResolver:mp,persistence:[Bt,st,Ut]}),fV=(0,tV.K)("authTokenSyncURL");if(fV){const VV=kf(fV);pt(PV,VV,(()=>VV(PV.currentUser))),tt(PV,(XV=>VV(XV)))}const IV=(0,tV.H)("auth");return IV&&uX(PV,`http://${IV}`),PV}var Tf;Tf="Browser",(0,pV.w)(new SV.f("auth",((VV,XV)=>{let{options:PV}=XV;const tV=VV.getProvider("app").getImmediate(),pV=VV.getProvider("heartbeat"),fV=VV.getProvider("app-check-internal"),{apiKey:IV,authDomain:SV}=tV.options;OV(IV&&!IV.includes(":"),"invalid-api-key",{appName:tV.name});const gV={apiKey:IV,authDomain:SV,clientPlatform:Tf,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:YX(Tf)},jV=new dX(tV,pV,fV,gV);return function(VV,XV){const PV=(null===XV||void 0===XV?void 0:XV.persistence)||[],tV=(Array.isArray(PV)?PV:[PV]).map(fX);(null===XV||void 0===XV?void 0:XV.errorMap)&&VV._updateErrorMap(XV.errorMap),VV._initializeWithPersistence(tV,null===XV||void 0===XV?void 0:XV.popupRedirectResolver)}(jV,PV),jV}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((VV,XV,PV)=>{VV.getProvider("auth-internal").initialize()}))),(0,pV.w)(new SV.f("auth-internal",(VV=>(VV=>new jf(VV))(aX(VV.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,pV.K)(Sf,gf,function(VV){switch(VV){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Tf)),(0,pV.K)(Sf,gf,"esm2017")}};Object.freeze(modules);for(const VV in modules)Object.freeze(modules[VV]);