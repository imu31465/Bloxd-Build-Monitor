/*! For license information please see hvkwon.345.f335a27f.chunk.js.LICENSE.txt */
export const id = 345;
export const ids = [345];
export const modules = {
    45289: (NN, nN, eN) => {
        eN.r(nN), eN.d(nN, {
          ActionCodeOperation: () => dN,
          ActionCodeURL: () => Ne,
          AuthCredential: () => kn,
          AuthErrorCodes: () => hN,
          EmailAuthCredential: () => mn,
          EmailAuthProvider: () => ee,
          FacebookAuthProvider: () => ue,
          FactorId: () => HN,
          GithubAuthProvider: () => He,
          GoogleAuthProvider: () => Ke,
          OAuthCredential: () => zn,
          OAuthProvider: () => Ve,
          OperationType: () => rN,
          PhoneAuthCredential: () => An,
          PhoneAuthProvider: () => VO,
          PhoneMultiFactorGenerator: () => OV,
          ProviderId: () => FN,
          RecaptchaVerifier: () => qt,
          SAMLAuthProvider: () => fe,
          SignInMethod: () => fN,
          TotpMultiFactorGenerator: () => VV,
          TotpSecret: () => KV,
          TwitterAuthProvider: () => re,
          applyActionCode: () => De,
          beforeAuthStateChanged: () => Kt,
          browserLocalPersistence: () => Jt,
          browserPopupRedirectResolver: () => nV,
          browserSessionPersistence: () => wt,
          checkActionCode: () => pe,
          confirmPasswordReset: () => Me,
          connectAuthEmulator: () => vn,
          createUserWithEmailAndPassword: () => Ie,
          debugErrorMap: () => BN,
          deleteUser: () => dt,
          fetchSignInMethodsForEmail: () => le,
          getAdditionalUserInfo: () => tt,
          getAuth: () => jV,
          getIdToken: () => aN,
          getIdTokenResult: () => PN,
          getMultiFactorResolver: () => jt,
          getRedirectResult: () => GO,
          inMemoryPersistence: () => Kn,
          indexedDBLocalPersistence: () => kt,
          initializeAuth: () => pn,
          initializeRecaptchaConfig: () => Vt,
          isSignInWithEmailLink: () => Ue,
          linkWithCredential: () => Ze,
          linkWithPhoneNumber: () => nO,
          linkWithPopup: () => jO,
          linkWithRedirect: () => bO,
          multiFactor: () => Rt,
          onAuthStateChanged: () => Ht,
          onIdTokenChanged: () => ut,
          parseActionCodeURL: () => ne,
          prodErrorMap: () => jN,
          reauthenticateWithCredential: () => be,
          reauthenticateWithPhoneNumber: () => eO,
          reauthenticateWithPopup: () => BO,
          reauthenticateWithRedirect: () => ZO,
          reload: () => Nn,
          sendEmailVerification: () => xe,
          sendPasswordResetEmail: () => Ce,
          sendSignInLinkToEmail: () => ke,
          setPersistence: () => Ot,
          signInAnonymously: () => je,
          signInWithCredential: () => we,
          signInWithCustomToken: () => Ge,
          signInWithEmailAndPassword: () => Se,
          signInWithEmailLink: () => Qe,
          signInWithPhoneNumber: () => NO,
          signInWithPopup: () => LO,
          signInWithRedirect: () => wO,
          signOut: () => rt,
          unlink: () => Xe,
          updateCurrentUser: () => ft,
          updateEmail: () => Ee,
          updatePassword: () => me,
          updatePhoneNumber: () => OO,
          updateProfile: () => Pe,
          useDeviceLanguage: () => Ft,
          verifyBeforeUpdateEmail: () => ae,
          verifyPasswordResetCode: () => ve
        });
        var tN = eN(45273),
          ON = eN(45266);

        function VN(NN, nN) {
          var eN = {};
          for (var tN in NN) Object.prototype.hasOwnProperty.call(NN, tN) && nN.indexOf(tN) < 0 && (eN[tN] = NN[tN]);
          if (null != NN && "function" === typeof Object.getOwnPropertySymbols) {
            var ON = 0;
            for (tN = Object.getOwnPropertySymbols(NN); ON < tN.length; ON++) nN.indexOf(tN[ON]) < 0 && Object.prototype.propertyIsEnumerable.call(NN, tN[ON]) && (eN[tN[ON]] = NN[tN[ON]])
          }
          return eN
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var uN = eN(45279),
          KN = eN(45269);
        const HN = {
            PHONE: "phone",
            TOTP: "totp"
          },
          FN = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          fN = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          rN = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          dN = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function LN() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const BN = function() {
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
          jN = LN,
          TN = new tN.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          hN = {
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
          RN = new uN.h("@firebase/auth");

        function XN(NN) {
          if (RN.logLevel <= uN.d.ERROR) {
            for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
            RN.error(`Auth (${ON.e}): ${NN}`, ...eN)
          }
        }

        function YN(NN) {
          for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
          throw wN(NN, ...eN)
        }

        function gN(NN) {
          for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
          return wN(NN, ...eN)
        }

        function JN(NN, nN, eN) {
          const ON = Object.assign(Object.assign({}, jN()), {
            [nN]: eN
          });
          return new tN.f("auth", "Firebase", ON).create(nN, {
            appName: NN.name
          })
        }

        function iN(NN, nN, eN) {
          if (!(nN instanceof eN)) throw eN.name !== nN.constructor.name && YN(NN, "argument-error"), JN(NN, "argument-error", `Type of ${nN.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function wN(NN) {
          for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
          if ("string" !== typeof NN) {
            const nN = eN[0],
              tN = [...eN.slice(1)];
            return tN[0] && (tN[0].appName = NN.name), NN._errorFactory.create(nN, ...tN)
          }
          return TN.create(NN, ...eN)
        }

        function ZN(NN, nN) {
          if (!NN) {
            for (var eN = arguments.length, tN = new Array(eN > 2 ? eN - 2 : 0), ON = 2; ON < eN; ON++) tN[ON - 2] = arguments[ON];
            throw wN(nN, ...tN)
          }
        }

        function bN(NN) {
          const nN = "INTERNAL ASSERTION FAILED: " + NN;
          throw XN(nN), new Error(nN)
        }

        function GN(NN, nN) {
          NN || bN(nN)
        }

        function sN() {
          var NN;
          return "undefined" !== typeof self && (null === (NN = self.location) || void 0 === NN ? void 0 : NN.href) || ""
        }

        function cN() {
          return "http:" === oN() || "https:" === oN()
        }

        function oN() {
          var NN;
          return "undefined" !== typeof self && (null === (NN = self.location) || void 0 === NN ? void 0 : NN.protocol) || null
        }
        class yN {
          constructor(NN, nN) {
            this.shortDelay = NN, this.longDelay = nN, GN(nN > NN, "Short delay should be less than long delay!"), this.isMobile = (0, tN.V)() || (0, tN.Y)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (cN() || (0, tN.L)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function CN(NN, nN) {
          GN(NN.emulator, "Emulator should always be set here");
          const {
            url: eN
          } = NN.emulator;
          return nN ? `${eN}${nN.startsWith("/")?nN.slice(1):nN}` : eN
        }
        class MN {
          static initialize(NN, nN, eN) {
            this.fetchImpl = NN, nN && (this.headersImpl = nN), eN && (this.responseImpl = eN)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void bN("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void bN("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void bN("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const DN = {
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
          pN = new yN(3e4, 6e4);

        function vN(NN, nN) {
          return NN.tenantId && !nN.tenantId ? Object.assign(Object.assign({}, nN), {
            tenantId: NN.tenantId
          }) : nN
        }
        async function IN(NN, nN, eN, ON) {
          return SN(NN, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let VN = {},
              uN = {};
            ON && ("GET" === nN ? uN = ON : VN = {
              body: JSON.stringify(ON)
            });
            const KN = (0, tN.ab)(Object.assign({
                key: NN.config.apiKey
              }, uN)).slice(1),
              HN = await NN._getAdditionalHeaders();
            return HN["Content-Type"] = "application/json", NN.languageCode && (HN["X-Firebase-Locale"] = NN.languageCode), MN.fetch()(UN(NN, NN.config.apiHost, eN, KN), Object.assign({
              method: nN,
              headers: HN,
              referrerPolicy: "no-referrer"
            }, VN))
          }))
        }
        async function SN(NN, nN, eN) {
          NN._canInitEmulator = !1;
          const ON = Object.assign(Object.assign({}, DN), nN);
          try {
            const nN = new QN(NN),
              tN = await Promise.race([eN(), nN.promise]);
            nN.clearNetworkTimeout();
            const VN = await tN.json();
            if ("needConfirmation" in VN) throw lN(NN, "account-exists-with-different-credential", VN);
            if (tN.ok && !("errorMessage" in VN)) return VN;
            {
              const nN = tN.ok ? VN.errorMessage : VN.error.message,
                [eN, uN] = nN.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === eN) throw lN(NN, "credential-already-in-use", VN);
              if ("EMAIL_EXISTS" === eN) throw lN(NN, "email-already-in-use", VN);
              if ("USER_DISABLED" === eN) throw lN(NN, "user-disabled", VN);
              const KN = ON[eN] || eN.toLowerCase().replace(/[_\s]+/g, "-");
              if (uN) throw JN(NN, KN, uN);
              YN(NN, KN)
            }
          } catch (VN) {
            if (VN instanceof tN.g) throw VN;
            YN(NN, "network-request-failed", {
              message: String(VN)
            })
          }
        }
        async function kN(NN, nN, eN, tN) {
          let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const VN = await IN(NN, nN, eN, tN, ON);
          return "mfaPendingCredential" in VN && YN(NN, "multi-factor-auth-required", {
            _serverResponse: VN
          }), VN
        }

        function UN(NN, nN, eN, tN) {
          const ON = `${nN}${eN}?${tN}`;
          return NN.config.emulator ? CN(NN.config, ON) : `${NN.config.apiScheme}://${ON}`
        }
        class QN {
          constructor(NN) {
            this.auth = NN, this.timer = null, this.promise = new Promise(((NN, nN) => {
              this.timer = setTimeout((() => nN(gN(this.auth, "network-request-failed"))), pN.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function lN(NN, nN, eN) {
          const tN = {
            appName: NN.name
          };
          eN.email && (tN.email = eN.email), eN.phoneNumber && (tN.phoneNumber = eN.phoneNumber);
          const ON = gN(NN, nN, tN);
          return ON.customData._tokenResponse = eN, ON
        }

        function xN(NN) {
          if (NN) try {
            const nN = new Date(Number(NN));
            if (!isNaN(nN.getTime())) return nN.toUTCString()
          } catch (nN) {}
        }

        function aN(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, tN.E)(NN).getIdToken(nN)
        }
        async function PN(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const eN = (0, tN.E)(NN),
            ON = await eN.getIdToken(nN),
            VN = mN(ON);
          ZN(VN && VN.exp && VN.auth_time && VN.iat, eN.auth, "internal-error");
          const uN = "object" === typeof VN.firebase ? VN.firebase : void 0,
            KN = null === uN || void 0 === uN ? void 0 : uN.sign_in_provider;
          return {
            claims: VN,
            token: ON,
            authTime: xN(EN(VN.auth_time)),
            issuedAtTime: xN(EN(VN.iat)),
            expirationTime: xN(EN(VN.exp)),
            signInProvider: KN || null,
            signInSecondFactor: (null === uN || void 0 === uN ? void 0 : uN.sign_in_second_factor) || null
          }
        }

        function EN(NN) {
          return 1e3 * Number(NN)
        }

        function mN(NN) {
          const [nN, eN, ON] = NN.split(".");
          if (void 0 === nN || void 0 === eN || void 0 === ON) return XN("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const NN = (0, tN.l)(eN);
            return NN ? JSON.parse(NN) : (XN("Failed to decode base64 JWT payload"), null)
          } catch (VN) {
            return XN("Caught error parsing JWT payload as JSON", null === VN || void 0 === VN ? void 0 : VN.toString()), null
          }
        }
        async function WN(NN, nN) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return nN;
          try {
            return await nN
          } catch (eN) {
            throw eN instanceof tN.g && function(NN) {
              let {
                code: nN
              } = NN;
              return "auth/user-disabled" === nN || "auth/user-token-expired" === nN
            }(eN) && NN.auth.currentUser === NN && await NN.auth.signOut(), eN
          }
        }
        class zN {
          constructor(NN) {
            this.user = NN, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(NN) {
            var nN;
            if (NN) {
              const NN = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), NN
            } {
              this.errorBackoff = 3e4;
              const NN = (null !== (nN = this.user.stsTokenManager.expirationTime) && void 0 !== nN ? nN : 0) - Date.now() - 3e5;
              return Math.max(0, NN)
            }
          }
          schedule() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const nN = this.getInterval(NN);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), nN)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (NN) {
              return void("auth/network-request-failed" === (null === NN || void 0 === NN ? void 0 : NN.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class qN {
          constructor(NN, nN) {
            this.createdAt = NN, this.lastLoginAt = nN, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = xN(this.lastLoginAt), this.creationTime = xN(this.createdAt)
          }
          _copy(NN) {
            this.createdAt = NN.createdAt, this.lastLoginAt = NN.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function AN(NN) {
          var nN;
          const eN = NN.auth,
            tN = await NN.getIdToken(),
            ON = await WN(NN, async function(NN, nN) {
              return IN(NN, "POST", "/v1/accounts:lookup", nN)
            }(eN, {
              idToken: tN
            }));
          ZN(null === ON || void 0 === ON ? void 0 : ON.users.length, eN, "internal-error");
          const uN = ON.users[0];
          NN._notifyReloadListener(uN);
          const KN = (null === (nN = uN.providerUserInfo) || void 0 === nN ? void 0 : nN.length) ? uN.providerUserInfo.map((NN => {
            var {
              providerId: nN
            } = NN, eN = VN(NN, ["providerId"]);
            return {
              providerId: nN,
              uid: eN.rawId || "",
              displayName: eN.displayName || null,
              email: eN.email || null,
              phoneNumber: eN.phoneNumber || null,
              photoURL: eN.photoUrl || null
            }
          })) : [];
          const HN = (FN = NN.providerData, fN = KN, [...FN.filter((NN => !fN.some((nN => nN.providerId === NN.providerId)))), ...fN]);
          var FN, fN;
          const rN = NN.isAnonymous,
            dN = !(NN.email && uN.passwordHash) && !(null === HN || void 0 === HN ? void 0 : HN.length),
            LN = !!rN && dN,
            BN = {
              uid: uN.localId,
              displayName: uN.displayName || null,
              photoURL: uN.photoUrl || null,
              email: uN.email || null,
              emailVerified: uN.emailVerified || !1,
              phoneNumber: uN.phoneNumber || null,
              tenantId: uN.tenantId || null,
              providerData: HN,
              metadata: new qN(uN.createdAt, uN.lastLoginAt),
              isAnonymous: LN
            };
          Object.assign(NN, BN)
        }
        async function Nn(NN) {
          const nN = (0, tN.E)(NN);
          await AN(nN), await nN.auth._persistUserIfCurrent(nN), nN.auth._notifyListenersIfCurrent(nN)
        }
        class nn {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(NN) {
            ZN(NN.idToken, "internal-error"), ZN("undefined" !== typeof NN.idToken, "internal-error"), ZN("undefined" !== typeof NN.refreshToken, "internal-error");
            const nN = "expiresIn" in NN && "undefined" !== typeof NN.expiresIn ? Number(NN.expiresIn) : function(NN) {
              const nN = mN(NN);
              return ZN(nN, "internal-error"), ZN("undefined" !== typeof nN.exp, "internal-error"), ZN("undefined" !== typeof nN.iat, "internal-error"), Number(nN.exp) - Number(nN.iat)
            }(NN.idToken);
            this.updateTokensAndExpiration(NN.idToken, NN.refreshToken, nN)
          }
          async getToken(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return ZN(!this.accessToken || this.refreshToken, NN, "user-token-expired"), nN || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(NN, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(NN, nN) {
            const {
              accessToken: eN,
              refreshToken: ON,
              expiresIn: VN
            } = await async function(NN, nN) {
              const eN = await SN(NN, {}, (async () => {
                const eN = (0, tN.ab)({
                    grant_type: "refresh_token",
                    refresh_token: nN
                  }).slice(1),
                  {
                    tokenApiHost: ON,
                    apiKey: VN
                  } = NN.config,
                  uN = UN(NN, ON, "/v1/token", `key=${VN}`),
                  KN = await NN._getAdditionalHeaders();
                return KN["Content-Type"] = "application/x-www-form-urlencoded", MN.fetch()(uN, {
                  method: "POST",
                  headers: KN,
                  body: eN
                })
              }));
              return {
                accessToken: eN.access_token,
                expiresIn: eN.expires_in,
                refreshToken: eN.refresh_token
              }
            }(NN, nN);
            this.updateTokensAndExpiration(eN, ON, Number(VN))
          }
          updateTokensAndExpiration(NN, nN, eN) {
            this.refreshToken = nN || null, this.accessToken = NN || null, this.expirationTime = Date.now() + 1e3 * eN
          }
          static fromJSON(NN, nN) {
            const {
              refreshToken: eN,
              accessToken: tN,
              expirationTime: ON
            } = nN, VN = new nn;
            return eN && (ZN("string" === typeof eN, "internal-error", {
              appName: NN
            }), VN.refreshToken = eN), tN && (ZN("string" === typeof tN, "internal-error", {
              appName: NN
            }), VN.accessToken = tN), ON && (ZN("number" === typeof ON, "internal-error", {
              appName: NN
            }), VN.expirationTime = ON), VN
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(NN) {
            this.accessToken = NN.accessToken, this.refreshToken = NN.refreshToken, this.expirationTime = NN.expirationTime
          }
          _clone() {
            return Object.assign(new nn, this.toJSON())
          }
          _performRefresh() {
            return bN("not implemented")
          }
        }

        function en(NN, nN) {
          ZN("string" === typeof NN || "undefined" === typeof NN, "internal-error", {
            appName: nN
          })
        }
        class tn {
          constructor(NN) {
            var {
              uid: nN,
              auth: eN,
              stsTokenManager: tN
            } = NN, ON = VN(NN, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new zN(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = nN, this.auth = eN, this.stsTokenManager = tN, this.accessToken = tN.accessToken, this.displayName = ON.displayName || null, this.email = ON.email || null, this.emailVerified = ON.emailVerified || !1, this.phoneNumber = ON.phoneNumber || null, this.photoURL = ON.photoURL || null, this.isAnonymous = ON.isAnonymous || !1, this.tenantId = ON.tenantId || null, this.providerData = ON.providerData ? [...ON.providerData] : [], this.metadata = new qN(ON.createdAt || void 0, ON.lastLoginAt || void 0)
          }
          async getIdToken(NN) {
            const nN = await WN(this, this.stsTokenManager.getToken(this.auth, NN));
            return ZN(nN, this.auth, "internal-error"), this.accessToken !== nN && (this.accessToken = nN, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), nN
          }
          getIdTokenResult(NN) {
            return PN(this, NN)
          }
          reload() {
            return Nn(this)
          }
          _assign(NN) {
            this !== NN && (ZN(this.uid === NN.uid, this.auth, "internal-error"), this.displayName = NN.displayName, this.photoURL = NN.photoURL, this.email = NN.email, this.emailVerified = NN.emailVerified, this.phoneNumber = NN.phoneNumber, this.isAnonymous = NN.isAnonymous, this.tenantId = NN.tenantId, this.providerData = NN.providerData.map((NN => Object.assign({}, NN))), this.metadata._copy(NN.metadata), this.stsTokenManager._assign(NN.stsTokenManager))
          }
          _clone(NN) {
            const nN = new tn(Object.assign(Object.assign({}, this), {
              auth: NN,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return nN.metadata._copy(this.metadata), nN
          }
          _onReload(NN) {
            ZN(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = NN, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(NN) {
            this.reloadListener ? this.reloadListener(NN) : this.reloadUserInfo = NN
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              eN = !1;
            NN.idToken && NN.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(NN), eN = !0), nN && await AN(this), await this.auth._persistUserIfCurrent(this), eN && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const NN = await this.getIdToken();
            return await WN(this, async function(NN, nN) {
              return IN(NN, "POST", "/v1/accounts:delete", nN)
            }(this.auth, {
              idToken: NN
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
              providerData: this.providerData.map((NN => Object.assign({}, NN))),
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
          static _fromJSON(NN, nN) {
            var eN, tN, ON, VN, uN, KN, HN, FN;
            const fN = null !== (eN = nN.displayName) && void 0 !== eN ? eN : void 0,
              rN = null !== (tN = nN.email) && void 0 !== tN ? tN : void 0,
              dN = null !== (ON = nN.phoneNumber) && void 0 !== ON ? ON : void 0,
              LN = null !== (VN = nN.photoURL) && void 0 !== VN ? VN : void 0,
              BN = null !== (uN = nN.tenantId) && void 0 !== uN ? uN : void 0,
              jN = null !== (KN = nN._redirectEventId) && void 0 !== KN ? KN : void 0,
              TN = null !== (HN = nN.createdAt) && void 0 !== HN ? HN : void 0,
              hN = null !== (FN = nN.lastLoginAt) && void 0 !== FN ? FN : void 0,
              {
                uid: RN,
                emailVerified: XN,
                isAnonymous: YN,
                providerData: gN,
                stsTokenManager: JN
              } = nN;
            ZN(RN && JN, NN, "internal-error");
            const iN = nn.fromJSON(this.name, JN);
            ZN("string" === typeof RN, NN, "internal-error"), en(fN, NN.name), en(rN, NN.name), ZN("boolean" === typeof XN, NN, "internal-error"), ZN("boolean" === typeof YN, NN, "internal-error"), en(dN, NN.name), en(LN, NN.name), en(BN, NN.name), en(jN, NN.name), en(TN, NN.name), en(hN, NN.name);
            const wN = new tn({
              uid: RN,
              auth: NN,
              email: rN,
              emailVerified: XN,
              displayName: fN,
              isAnonymous: YN,
              photoURL: LN,
              phoneNumber: dN,
              tenantId: BN,
              stsTokenManager: iN,
              createdAt: TN,
              lastLoginAt: hN
            });
            return gN && Array.isArray(gN) && (wN.providerData = gN.map((NN => Object.assign({}, NN)))), jN && (wN._redirectEventId = jN), wN
          }
          static async _fromIdTokenResponse(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const tN = new nn;
            tN.updateFromServerResponse(nN);
            const ON = new tn({
              uid: nN.localId,
              auth: NN,
              stsTokenManager: tN,
              isAnonymous: eN
            });
            return await AN(ON), ON
          }
        }
        const On = new Map;

        function Vn(NN) {
          GN(NN instanceof Function, "Expected a class definition");
          let nN = On.get(NN);
          return nN ? (GN(nN instanceof NN, "Instance stored in cache mismatched with class"), nN) : (nN = new NN, On.set(NN, nN), nN)
        }
        class un {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(NN, nN) {
            this.storage[NN] = nN
          }
          async _get(NN) {
            const nN = this.storage[NN];
            return void 0 === nN ? null : nN
          }
          async _remove(NN) {
            delete this.storage[NN]
          }
          _addListener(NN, nN) {}
          _removeListener(NN, nN) {}
        }
        un.type = "NONE";
        const Kn = un;

        function Hn(NN, nN, eN) {
          return `firebase:${NN}:${nN}:${eN}`
        }
        class Fn {
          constructor(NN, nN, eN) {
            this.persistence = NN, this.auth = nN, this.userKey = eN;
            const {
              config: tN,
              name: ON
            } = this.auth;
            this.fullUserKey = Hn(this.userKey, tN.apiKey, ON), this.fullPersistenceKey = Hn("persistence", tN.apiKey, ON), this.boundEventHandler = nN._onStorageEvent.bind(nN), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(NN) {
            return this.persistence._set(this.fullUserKey, NN.toJSON())
          }
          async getCurrentUser() {
            const NN = await this.persistence._get(this.fullUserKey);
            return NN ? tn._fromJSON(this.auth, NN) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(NN) {
            if (this.persistence === NN) return;
            const nN = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = NN, nN ? this.setCurrentUser(nN) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!nN.length) return new Fn(Vn(Kn), NN, eN);
            const tN = (await Promise.all(nN.map((async NN => {
              if (await NN._isAvailable()) return NN
            })))).filter((NN => NN));
            let ON = tN[0] || Vn(Kn);
            const VN = Hn(eN, NN.config.apiKey, NN.name);
            let uN = null;
            for (const FN of nN) try {
              const nN = await FN._get(VN);
              if (nN) {
                const eN = tn._fromJSON(NN, nN);
                FN !== ON && (uN = eN), ON = FN;
                break
              }
            } catch (HN) {}
            const KN = tN.filter((NN => NN._shouldAllowMigration));
            return ON._shouldAllowMigration && KN.length ? (ON = KN[0], uN && await ON._set(VN, uN.toJSON()), await Promise.all(nN.map((async NN => {
              if (NN !== ON) try {
                await NN._remove(VN)
              } catch (HN) {}
            }))), new Fn(ON, NN, eN)) : new Fn(ON, NN, eN)
          }
        }

        function fn(NN) {
          const nN = NN.toLowerCase();
          if (nN.includes("opera/") || nN.includes("opr/") || nN.includes("opios/")) return "Opera";
          if (Bn(nN)) return "IEMobile";
          if (nN.includes("msie") || nN.includes("trident/")) return "IE";
          if (nN.includes("edge/")) return "Edge";
          if (rn(nN)) return "Firefox";
          if (nN.includes("silk/")) return "Silk";
          if (Tn(nN)) return "Blackberry";
          if (hn(nN)) return "Webos";
          if (dn(nN)) return "Safari";
          if ((nN.includes("chrome/") || Ln(nN)) && !nN.includes("edge/")) return "Chrome";
          if (jn(nN)) return "Android";
          {
            const nN = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              eN = NN.match(nN);
            if (2 === (null === eN || void 0 === eN ? void 0 : eN.length)) return eN[1]
          }
          return "Other"
        }

        function rn() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tN.I)();
          return /firefox\//i.test(NN)
        }

        function dn() {
          const NN = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tN.I)()).toLowerCase();
          return NN.includes("safari/") && !NN.includes("chrome/") && !NN.includes("crios/") && !NN.includes("android")
        }

        function Ln() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tN.I)();
          return /crios\//i.test(NN)
        }

        function Bn() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tN.I)();
          return /iemobile/i.test(NN)
        }

        function jn() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tN.I)();
          return /android/i.test(NN)
        }

        function Tn() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tN.I)();
          return /blackberry/i.test(NN)
        }

        function hn() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tN.I)();
          return /webos/i.test(NN)
        }

        function Rn() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tN.I)();
          return /iphone|ipad|ipod/i.test(NN) || /macintosh/i.test(NN) && /mobile/i.test(NN)
        }

        function Xn() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tN.I)();
          return Rn(NN) || jn(NN) || hn(NN) || Tn(NN) || /windows phone/i.test(NN) || Bn(NN)
        }

        function Yn(NN) {
          let nN, eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (NN) {
            case "Browser":
              nN = fn((0, tN.I)());
              break;
            case "Worker":
              nN = `${fn((0,tN.I)())}-${NN}`;
              break;
            default:
              nN = NN
          }
          const VN = eN.length ? eN.join(",") : "FirebaseCore-web";
          return `${nN}/JsCore/${ON.e}/${VN}`
        }
        async function gn(NN, nN) {
          return IN(NN, "GET", "/v2/recaptchaConfig", vN(NN, nN))
        }

        function Jn(NN) {
          return void 0 !== NN && void 0 !== NN.getResponse
        }

        function wn(NN) {
          return void 0 !== NN && void 0 !== NN.enterprise
        }
        class Zn {
          constructor(NN) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === NN.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = NN.recaptchaKey.split("/")[3], this.emailPasswordEnabled = NN.recaptchaEnforcementState.some((NN => "EMAIL_PASSWORD_PROVIDER" === NN.provider && "OFF" !== NN.enforcementState))
          }
        }

        function bn(NN) {
          return new Promise(((nN, eN) => {
            const tN = document.createElement("script");
            tN.setAttribute("src", NN), tN.onload = nN, tN.onerror = NN => {
                const nN = gN("internal-error");
                nN.customData = NN, eN(nN)
              }, tN.type = "text/javascript", tN.charset = "UTF-8",
              function() {
                var NN, nN;
                return null !== (nN = null === (NN = document.getElementsByTagName("head")) || void 0 === NN ? void 0 : NN[0]) && void 0 !== nN ? nN : document
              }().appendChild(tN)
          }))
        }

        function Gn(NN) {
          return `__${NN}${Math.floor(1e6*Math.random())}`
        }
        class sn {
          constructor(NN) {
            this.type = "recaptcha-enterprise", this.auth = Mn(NN)
          }
          async verify() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function eN(nN, eN, tN) {
              const ON = window.grecaptcha;
              wn(ON) ? ON.enterprise.ready((() => {
                ON.enterprise.execute(nN, {
                  action: NN
                }).then((NN => {
                  eN(NN)
                })).catch((() => {
                  eN("NO_RECAPTCHA")
                }))
              })) : tN(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((NN, tN) => {
              (async function(NN) {
                if (!nN) {
                  if (null == NN.tenantId && null != NN._agentRecaptchaConfig) return NN._agentRecaptchaConfig.siteKey;
                  if (null != NN.tenantId && void 0 !== NN._tenantRecaptchaConfigs[NN.tenantId]) return NN._tenantRecaptchaConfigs[NN.tenantId].siteKey
                }
                return new Promise((async (nN, eN) => {
                  gn(NN, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((tN => {
                    if (void 0 !== tN.recaptchaKey) {
                      const eN = new Zn(tN);
                      return null == NN.tenantId ? NN._agentRecaptchaConfig = eN : NN._tenantRecaptchaConfigs[NN.tenantId] = eN, nN(eN.siteKey)
                    }
                    eN(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((NN => {
                    eN(NN)
                  }))
                }))
              })(this.auth).then((ON => {
                if (!nN && wn(window.grecaptcha)) eN(ON, NN, tN);
                else {
                  if ("undefined" === typeof window) return void tN(new Error("RecaptchaVerifier is only supported in browser"));
                  bn("https://www.google.com/recaptcha/enterprise.js?render=" + ON).then((() => {
                    eN(ON, NN, tN)
                  })).catch((NN => {
                    tN(NN)
                  }))
                }
              })).catch((NN => {
                tN(NN)
              }))
            }))
          }
        }
        async function cn(NN, nN, eN) {
          let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const ON = new sn(NN);
          let VN;
          try {
            VN = await ON.verify(eN)
          } catch (KN) {
            VN = await ON.verify(eN, !0)
          }
          const uN = Object.assign({}, nN);
          return tN ? Object.assign(uN, {
            captchaResp: VN
          }) : Object.assign(uN, {
            captchaResponse: VN
          }), Object.assign(uN, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(uN, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), uN
        }
        class yn {
          constructor(NN) {
            this.auth = NN, this.queue = []
          }
          pushCallback(NN, nN) {
            const eN = nN => new Promise(((eN, tN) => {
              try {
                eN(NN(nN))
              } catch (ON) {
                tN(ON)
              }
            }));
            eN.onAbort = nN, this.queue.push(eN);
            const tN = this.queue.length - 1;
            return () => {
              this.queue[tN] = () => Promise.resolve()
            }
          }
          async runMiddleware(NN) {
            if (this.auth.currentUser === NN) return;
            const nN = [];
            try {
              for (const eN of this.queue) await eN(NN), eN.onAbort && nN.push(eN.onAbort)
            } catch (eN) {
              nN.reverse();
              for (const NN of nN) try {
                NN()
              } catch (tN) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === eN || void 0 === eN ? void 0 : eN.message
              })
            }
          }
        }
        class Cn {
          constructor(NN, nN, eN, tN) {
            this.app = NN, this.heartbeatServiceProvider = nN, this.appCheckServiceProvider = eN, this.config = tN, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Dn(this), this.idTokenSubscription = new Dn(this), this.beforeStateQueue = new yn(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = TN, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = NN.name, this.clientVersion = tN.sdkClientVersion
          }
          _initializeWithPersistence(NN, nN) {
            return nN && (this._popupRedirectResolver = Vn(nN)), this._initializationPromise = this.queue((async () => {
              var eN, tN;
              if (!this._deleted && (this.persistenceManager = await Fn.create(this, NN), !this._deleted)) {
                if (null === (eN = this._popupRedirectResolver) || void 0 === eN ? void 0 : eN._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (ON) {}
                await this.initializeCurrentUser(nN), this.lastNotifiedUid = (null === (tN = this.currentUser) || void 0 === tN ? void 0 : tN.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const NN = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || NN ? this.currentUser && NN && this.currentUser.uid === NN.uid ? (this._currentUser._assign(NN), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(NN, !0) : void 0
          }
          async initializeCurrentUser(NN) {
            var nN;
            const eN = await this.assertedPersistence.getCurrentUser();
            let tN = eN,
              ON = !1;
            if (NN && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const eN = null === (nN = this.redirectUser) || void 0 === nN ? void 0 : nN._redirectEventId,
                VN = null === tN || void 0 === tN ? void 0 : tN._redirectEventId,
                uN = await this.tryRedirectSignIn(NN);
              eN && eN !== VN || !(null === uN || void 0 === uN ? void 0 : uN.user) || (tN = uN.user, ON = !0)
            }
            if (!tN) return this.directlySetCurrentUser(null);
            if (!tN._redirectEventId) {
              if (ON) try {
                await this.beforeStateQueue.runMiddleware(tN)
              } catch (VN) {
                tN = eN, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(VN)))
              }
              return tN ? this.reloadAndSetCurrentUserOrClear(tN) : this.directlySetCurrentUser(null)
            }
            return ZN(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === tN._redirectEventId ? this.directlySetCurrentUser(tN) : this.reloadAndSetCurrentUserOrClear(tN)
          }
          async tryRedirectSignIn(NN) {
            let nN = null;
            try {
              nN = await this._popupRedirectResolver._completeRedirectFn(this, NN, !0)
            } catch (eN) {
              await this._setRedirectUser(null)
            }
            return nN
          }
          async reloadAndSetCurrentUserOrClear(NN) {
            try {
              await AN(NN)
            } catch (nN) {
              if ("auth/network-request-failed" !== (null === nN || void 0 === nN ? void 0 : nN.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(NN)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const NN = navigator;
              return NN.languages && NN.languages[0] || NN.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(NN) {
            const nN = NN ? (0, tN.E)(NN) : null;
            return nN && ZN(nN.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(nN && nN._clone(this))
          }
          async _updateCurrentUser(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return NN && ZN(this.tenantId === NN.tenantId, this, "tenant-id-mismatch"), nN || await this.beforeStateQueue.runMiddleware(NN), this.queue((async () => {
              await this.directlySetCurrentUser(NN), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(NN) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Vn(NN))
            }))
          }
          async initializeRecaptchaConfig() {
            const NN = await gn(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              nN = new Zn(NN);
            if (null == this.tenantId ? this._agentRecaptchaConfig = nN : this._tenantRecaptchaConfigs[this.tenantId] = nN, nN.emailPasswordEnabled) {
              new sn(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(NN) {
            this._errorFactory = new tN.f("auth", "Firebase", NN())
          }
          onAuthStateChanged(NN, nN, eN) {
            return this.registerStateListener(this.authStateSubscription, NN, nN, eN)
          }
          beforeAuthStateChanged(NN, nN) {
            return this.beforeStateQueue.pushCallback(NN, nN)
          }
          onIdTokenChanged(NN, nN, eN) {
            return this.registerStateListener(this.idTokenSubscription, NN, nN, eN)
          }
          toJSON() {
            var NN;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (NN = this._currentUser) || void 0 === NN ? void 0 : NN.toJSON()
            }
          }
          async _setRedirectUser(NN, nN) {
            const eN = await this.getOrInitRedirectPersistenceManager(nN);
            return null === NN ? eN.removeCurrentUser() : eN.setCurrentUser(NN)
          }
          async getOrInitRedirectPersistenceManager(NN) {
            if (!this.redirectPersistenceManager) {
              const nN = NN && Vn(NN) || this._popupRedirectResolver;
              ZN(nN, this, "argument-error"), this.redirectPersistenceManager = await Fn.create(this, [Vn(nN._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(NN) {
            var nN, eN;
            return this._isInitialized && await this.queue((async () => {})), (null === (nN = this._currentUser) || void 0 === nN ? void 0 : nN._redirectEventId) === NN ? this._currentUser : (null === (eN = this.redirectUser) || void 0 === eN ? void 0 : eN._redirectEventId) === NN ? this.redirectUser : null
          }
          async _persistUserIfCurrent(NN) {
            if (NN === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(NN)))
          }
          _notifyListenersIfCurrent(NN) {
            NN === this.currentUser && this.notifyAuthListeners()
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
            var NN, nN;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const eN = null !== (nN = null === (NN = this.currentUser) || void 0 === NN ? void 0 : NN.uid) && void 0 !== nN ? nN : null;
            this.lastNotifiedUid !== eN && (this.lastNotifiedUid = eN, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(NN, nN, eN, tN) {
            if (this._deleted) return () => {};
            const ON = "function" === typeof nN ? nN : nN.next.bind(nN),
              VN = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return ZN(VN, this, "internal-error"), VN.then((() => ON(this.currentUser))), "function" === typeof nN ? NN.addObserver(nN, eN, tN) : NN.addObserver(nN)
          }
          async directlySetCurrentUser(NN) {
            this.currentUser && this.currentUser !== NN && this._currentUser._stopProactiveRefresh(), NN && this.isProactiveRefreshEnabled && NN._startProactiveRefresh(), this.currentUser = NN, NN ? await this.assertedPersistence.setCurrentUser(NN) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(NN) {
            return this.operations = this.operations.then(NN, NN), this.operations
          }
          get assertedPersistence() {
            return ZN(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(NN) {
            NN && !this.frameworks.includes(NN) && (this.frameworks.push(NN), this.frameworks.sort(), this.clientVersion = Yn(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var NN;
            const nN = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (nN["X-Firebase-gmpid"] = this.app.options.appId);
            const eN = await (null === (NN = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === NN ? void 0 : NN.getHeartbeatsHeader());
            eN && (nN["X-Firebase-Client"] = eN);
            const tN = await this._getAppCheckToken();
            return tN && (nN["X-Firebase-AppCheck"] = tN), nN
          }
          async _getAppCheckToken() {
            var NN;
            const nN = await (null === (NN = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === NN ? void 0 : NN.getToken());
            return (null === nN || void 0 === nN ? void 0 : nN.error) && function(NN) {
              if (RN.logLevel <= uN.d.WARN) {
                for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
                RN.warn(`Auth (${ON.e}): ${NN}`, ...eN)
              }
            }(`Error while retrieving App Check token: ${nN.error}`), null === nN || void 0 === nN ? void 0 : nN.token
          }
        }

        function Mn(NN) {
          return (0, tN.E)(NN)
        }
        class Dn {
          constructor(NN) {
            this.auth = NN, this.observer = null, this.addObserver = (0, tN.r)((NN => this.observer = NN))
          }
          get next() {
            return ZN(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function pn(NN, nN) {
          const eN = (0, ON.D)(NN, "auth");
          if (eN.isInitialized()) {
            const NN = eN.getImmediate(),
              ON = eN.getOptions();
            if ((0, tN.u)(ON, null !== nN && void 0 !== nN ? nN : {})) return NN;
            YN(NN, "already-initialized")
          }
          return eN.initialize({
            options: nN
          })
        }

        function vn(NN, nN, eN) {
          const tN = Mn(NN);
          ZN(tN._canInitEmulator, tN, "emulator-config-failed"), ZN(/^https?:\/\//.test(nN), tN, "invalid-emulator-scheme");
          const ON = !!(null === eN || void 0 === eN ? void 0 : eN.disableWarnings),
            VN = In(nN),
            {
              host: uN,
              port: KN
            } = function(NN) {
              const nN = In(NN),
                eN = /(\/\/)?([^?#/]+)/.exec(NN.substr(nN.length));
              if (!eN) return {
                host: "",
                port: null
              };
              const tN = eN[2].split("@").pop() || "",
                ON = /^(\[[^\]]+\])(:|$)/.exec(tN);
              if (ON) {
                const NN = ON[1];
                return {
                  host: NN,
                  port: Sn(tN.substr(NN.length + 1))
                }
              } {
                const [NN, nN] = tN.split(":");
                return {
                  host: NN,
                  port: Sn(nN)
                }
              }
            }(nN),
            HN = null === KN ? "" : `:${KN}`;
          tN.config.emulator = {
            url: `${VN}//${uN}${HN}/`
          }, tN.settings.appVerificationDisabledForTesting = !0, tN.emulatorConfig = Object.freeze({
            host: uN,
            port: KN,
            protocol: VN.replace(":", ""),
            options: Object.freeze({
              disableWarnings: ON
            })
          }), ON || function() {
            function NN() {
              const NN = document.createElement("p"),
                nN = NN.style;
              NN.innerText = "Running in emulator mode. Do not use with production credentials.", nN.position = "fixed", nN.width = "100%", nN.backgroundColor = "#ffffff", nN.border = ".1em solid #000000", nN.color = "#b50000", nN.bottom = "0px", nN.left = "0px", nN.margin = "0px", nN.zIndex = "10000", nN.textAlign = "center", NN.classList.add("firebase-emulator-warning"), document.body.appendChild(NN)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", NN) : NN())
          }()
        }

        function In(NN) {
          const nN = NN.indexOf(":");
          return nN < 0 ? "" : NN.substr(0, nN + 1)
        }

        function Sn(NN) {
          if (!NN) return null;
          const nN = Number(NN);
          return isNaN(nN) ? null : nN
        }
        class kn {
          constructor(NN, nN) {
            this.providerId = NN, this.signInMethod = nN
          }
          toJSON() {
            return bN("not implemented")
          }
          _getIdTokenResponse(NN) {
            return bN("not implemented")
          }
          _linkToIdToken(NN, nN) {
            return bN("not implemented")
          }
          _getReauthenticationResolver(NN) {
            return bN("not implemented")
          }
        }
        async function Un(NN, nN) {
          return IN(NN, "POST", "/v1/accounts:resetPassword", vN(NN, nN))
        }
        async function Qn(NN, nN) {
          return IN(NN, "POST", "/v1/accounts:update", nN)
        }
        async function xn(NN, nN) {
          return kN(NN, "POST", "/v1/accounts:signInWithPassword", vN(NN, nN))
        }
        async function an(NN, nN) {
          return IN(NN, "POST", "/v1/accounts:sendOobCode", vN(NN, nN))
        }
        async function Pn(NN, nN) {
          return an(NN, nN)
        }
        async function En(NN, nN) {
          return an(NN, nN)
        }
        class mn extends kn {
          constructor(NN, nN, eN) {
            let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", eN), this._email = NN, this._password = nN, this._tenantId = tN
          }
          static _fromEmailAndPassword(NN, nN) {
            return new mn(NN, nN, "password")
          }
          static _fromEmailAndCode(NN, nN) {
            return new mn(NN, nN, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(NN) {
            const nN = "string" === typeof NN ? JSON.parse(NN) : NN;
            if ((null === nN || void 0 === nN ? void 0 : nN.email) && (null === nN || void 0 === nN ? void 0 : nN.password)) {
              if ("password" === nN.signInMethod) return this._fromEmailAndPassword(nN.email, nN.password);
              if ("emailLink" === nN.signInMethod) return this._fromEmailAndCode(nN.email, nN.password, nN.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(NN) {
            var nN;
            switch (this.signInMethod) {
              case "password":
                const eN = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (nN = NN._getRecaptchaConfig()) || void 0 === nN ? void 0 : nN.emailPasswordEnabled) {
                  const nN = await cn(NN, eN, "signInWithPassword");
                  return xn(NN, nN)
                }
                return xn(NN, eN).catch((async nN => {
                  if ("auth/missing-recaptcha-token" === nN.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const nN = await cn(NN, eN, "signInWithPassword");
                    return xn(NN, nN)
                  }
                  return Promise.reject(nN)
                }));
              case "emailLink":
                return async function(NN, nN) {
                  return kN(NN, "POST", "/v1/accounts:signInWithEmailLink", vN(NN, nN))
                }(NN, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                YN(NN, "internal-error")
            }
          }
          async _linkToIdToken(NN, nN) {
            switch (this.signInMethod) {
              case "password":
                return Qn(NN, {
                  idToken: nN,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(NN, nN) {
                  return kN(NN, "POST", "/v1/accounts:signInWithEmailLink", vN(NN, nN))
                }(NN, {
                  idToken: nN,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                YN(NN, "internal-error")
            }
          }
          _getReauthenticationResolver(NN) {
            return this._getIdTokenResponse(NN)
          }
        }
        async function Wn(NN, nN) {
          return kN(NN, "POST", "/v1/accounts:signInWithIdp", vN(NN, nN))
        }
        class zn extends kn {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(NN) {
            const nN = new zn(NN.providerId, NN.signInMethod);
            return NN.idToken || NN.accessToken ? (NN.idToken && (nN.idToken = NN.idToken), NN.accessToken && (nN.accessToken = NN.accessToken), NN.nonce && !NN.pendingToken && (nN.nonce = NN.nonce), NN.pendingToken && (nN.pendingToken = NN.pendingToken)) : NN.oauthToken && NN.oauthTokenSecret ? (nN.accessToken = NN.oauthToken, nN.secret = NN.oauthTokenSecret) : YN("argument-error"), nN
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
          static fromJSON(NN) {
            const nN = "string" === typeof NN ? JSON.parse(NN) : NN,
              {
                providerId: eN,
                signInMethod: tN
              } = nN,
              ON = VN(nN, ["providerId", "signInMethod"]);
            if (!eN || !tN) return null;
            const uN = new zn(eN, tN);
            return uN.idToken = ON.idToken || void 0, uN.accessToken = ON.accessToken || void 0, uN.secret = ON.secret, uN.nonce = ON.nonce, uN.pendingToken = ON.pendingToken || null, uN
          }
          _getIdTokenResponse(NN) {
            return Wn(NN, this.buildRequest())
          }
          _linkToIdToken(NN, nN) {
            const eN = this.buildRequest();
            return eN.idToken = nN, Wn(NN, eN)
          }
          _getReauthenticationResolver(NN) {
            const nN = this.buildRequest();
            return nN.autoCreate = !1, Wn(NN, nN)
          }
          buildRequest() {
            const NN = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) NN.pendingToken = this.pendingToken;
            else {
              const nN = {};
              this.idToken && (nN.id_token = this.idToken), this.accessToken && (nN.access_token = this.accessToken), this.secret && (nN.oauth_token_secret = this.secret), nN.providerId = this.providerId, this.nonce && !this.pendingToken && (nN.nonce = this.nonce), NN.postBody = (0, tN.ab)(nN)
            }
            return NN
          }
        }
        const qn = {
          USER_NOT_FOUND: "user-not-found"
        };
        class An extends kn {
          constructor(NN) {
            super("phone", "phone"), this.params = NN
          }
          static _fromVerification(NN, nN) {
            return new An({
              verificationId: NN,
              verificationCode: nN
            })
          }
          static _fromTokenResponse(NN, nN) {
            return new An({
              phoneNumber: NN,
              temporaryProof: nN
            })
          }
          _getIdTokenResponse(NN) {
            return async function(NN, nN) {
              return kN(NN, "POST", "/v1/accounts:signInWithPhoneNumber", vN(NN, nN))
            }(NN, this._makeVerificationRequest())
          }
          _linkToIdToken(NN, nN) {
            return async function(NN, nN) {
              const eN = await kN(NN, "POST", "/v1/accounts:signInWithPhoneNumber", vN(NN, nN));
              if (eN.temporaryProof) throw lN(NN, "account-exists-with-different-credential", eN);
              return eN
            }(NN, Object.assign({
              idToken: nN
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(NN) {
            return async function(NN, nN) {
              return kN(NN, "POST", "/v1/accounts:signInWithPhoneNumber", vN(NN, Object.assign(Object.assign({}, nN), {
                operation: "REAUTH"
              })), qn)
            }(NN, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: NN,
              phoneNumber: nN,
              verificationId: eN,
              verificationCode: tN
            } = this.params;
            return NN && nN ? {
              temporaryProof: NN,
              phoneNumber: nN
            } : {
              sessionInfo: eN,
              code: tN
            }
          }
          toJSON() {
            const NN = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (NN.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (NN.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (NN.verificationCode = this.params.verificationCode), this.params.verificationId && (NN.verificationId = this.params.verificationId), NN
          }
          static fromJSON(NN) {
            "string" === typeof NN && (NN = JSON.parse(NN));
            const {
              verificationId: nN,
              verificationCode: eN,
              phoneNumber: tN,
              temporaryProof: ON
            } = NN;
            return eN || nN || tN || ON ? new An({
              verificationId: nN,
              verificationCode: eN,
              phoneNumber: tN,
              temporaryProof: ON
            }) : null
          }
        }
        class Ne {
          constructor(NN) {
            var nN, eN, ON, VN, uN, KN;
            const HN = (0, tN._)((0, tN.x)(NN)),
              FN = null !== (nN = HN.apiKey) && void 0 !== nN ? nN : null,
              fN = null !== (eN = HN.oobCode) && void 0 !== eN ? eN : null,
              rN = function(NN) {
                switch (NN) {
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
              }(null !== (ON = HN.mode) && void 0 !== ON ? ON : null);
            ZN(FN && fN && rN, "argument-error"), this.apiKey = FN, this.operation = rN, this.code = fN, this.continueUrl = null !== (VN = HN.continueUrl) && void 0 !== VN ? VN : null, this.languageCode = null !== (uN = HN.languageCode) && void 0 !== uN ? uN : null, this.tenantId = null !== (KN = HN.tenantId) && void 0 !== KN ? KN : null
          }
          static parseLink(NN) {
            const nN = function(NN) {
              const nN = (0, tN._)((0, tN.x)(NN)).link,
                eN = nN ? (0, tN._)((0, tN.x)(nN)).deep_link_id : null,
                ON = (0, tN._)((0, tN.x)(NN)).deep_link_id;
              return (ON ? (0, tN._)((0, tN.x)(ON)).link : null) || ON || eN || nN || NN
            }(NN);
            try {
              return new Ne(nN)
            } catch (eN) {
              return null
            }
          }
        }

        function ne(NN) {
          return Ne.parseLink(NN)
        }
        class ee {
          constructor() {
            this.providerId = ee.PROVIDER_ID
          }
          static credential(NN, nN) {
            return mn._fromEmailAndPassword(NN, nN)
          }
          static credentialWithLink(NN, nN) {
            const eN = Ne.parseLink(nN);
            return ZN(eN, "argument-error"), mn._fromEmailAndCode(NN, eN.code, eN.tenantId)
          }
        }
        ee.PROVIDER_ID = "password", ee.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", ee.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class te {
          constructor(NN) {
            this.providerId = NN, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(NN) {
            this.defaultLanguageCode = NN
          }
          setCustomParameters(NN) {
            return this.customParameters = NN, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Oe extends te {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(NN) {
            return this.scopes.includes(NN) || this.scopes.push(NN), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class Ve extends Oe {
          static credentialFromJSON(NN) {
            const nN = "string" === typeof NN ? JSON.parse(NN) : NN;
            return ZN("providerId" in nN && "signInMethod" in nN, "argument-error"), zn._fromParams(nN)
          }
          credential(NN) {
            return this._credential(Object.assign(Object.assign({}, NN), {
              nonce: NN.rawNonce
            }))
          }
          _credential(NN) {
            return ZN(NN.idToken || NN.accessToken, "argument-error"), zn._fromParams(Object.assign(Object.assign({}, NN), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(NN) {
            return Ve.oauthCredentialFromTaggedObject(NN)
          }
          static credentialFromError(NN) {
            return Ve.oauthCredentialFromTaggedObject(NN.customData || {})
          }
          static oauthCredentialFromTaggedObject(NN) {
            let {
              _tokenResponse: nN
            } = NN;
            if (!nN) return null;
            const {
              oauthIdToken: eN,
              oauthAccessToken: tN,
              oauthTokenSecret: ON,
              pendingToken: VN,
              nonce: uN,
              providerId: KN
            } = nN;
            if (!tN && !ON && !eN && !VN) return null;
            if (!KN) return null;
            try {
              return new Ve(KN)._credential({
                idToken: eN,
                accessToken: tN,
                nonce: uN,
                pendingToken: VN
              })
            } catch (HN) {
              return null
            }
          }
        }
        class ue extends Oe {
          constructor() {
            super("facebook.com")
          }
          static credential(NN) {
            return zn._fromParams({
              providerId: ue.PROVIDER_ID,
              signInMethod: ue.FACEBOOK_SIGN_IN_METHOD,
              accessToken: NN
            })
          }
          static credentialFromResult(NN) {
            return ue.credentialFromTaggedObject(NN)
          }
          static credentialFromError(NN) {
            return ue.credentialFromTaggedObject(NN.customData || {})
          }
          static credentialFromTaggedObject(NN) {
            let {
              _tokenResponse: nN
            } = NN;
            if (!nN || !("oauthAccessToken" in nN)) return null;
            if (!nN.oauthAccessToken) return null;
            try {
              return ue.credential(nN.oauthAccessToken)
            } catch (eN) {
              return null
            }
          }
        }
        ue.FACEBOOK_SIGN_IN_METHOD = "facebook.com", ue.PROVIDER_ID = "facebook.com";
        class Ke extends Oe {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(NN, nN) {
            return zn._fromParams({
              providerId: Ke.PROVIDER_ID,
              signInMethod: Ke.GOOGLE_SIGN_IN_METHOD,
              idToken: NN,
              accessToken: nN
            })
          }
          static credentialFromResult(NN) {
            return Ke.credentialFromTaggedObject(NN)
          }
          static credentialFromError(NN) {
            return Ke.credentialFromTaggedObject(NN.customData || {})
          }
          static credentialFromTaggedObject(NN) {
            let {
              _tokenResponse: nN
            } = NN;
            if (!nN) return null;
            const {
              oauthIdToken: eN,
              oauthAccessToken: tN
            } = nN;
            if (!eN && !tN) return null;
            try {
              return Ke.credential(eN, tN)
            } catch (ON) {
              return null
            }
          }
        }
        Ke.GOOGLE_SIGN_IN_METHOD = "google.com", Ke.PROVIDER_ID = "google.com";
        class He extends Oe {
          constructor() {
            super("github.com")
          }
          static credential(NN) {
            return zn._fromParams({
              providerId: He.PROVIDER_ID,
              signInMethod: He.GITHUB_SIGN_IN_METHOD,
              accessToken: NN
            })
          }
          static credentialFromResult(NN) {
            return He.credentialFromTaggedObject(NN)
          }
          static credentialFromError(NN) {
            return He.credentialFromTaggedObject(NN.customData || {})
          }
          static credentialFromTaggedObject(NN) {
            let {
              _tokenResponse: nN
            } = NN;
            if (!nN || !("oauthAccessToken" in nN)) return null;
            if (!nN.oauthAccessToken) return null;
            try {
              return He.credential(nN.oauthAccessToken)
            } catch (eN) {
              return null
            }
          }
        }
        He.GITHUB_SIGN_IN_METHOD = "github.com", He.PROVIDER_ID = "github.com";
        class Fe extends kn {
          constructor(NN, nN) {
            super(NN, NN), this.pendingToken = nN
          }
          _getIdTokenResponse(NN) {
            return Wn(NN, this.buildRequest())
          }
          _linkToIdToken(NN, nN) {
            const eN = this.buildRequest();
            return eN.idToken = nN, Wn(NN, eN)
          }
          _getReauthenticationResolver(NN) {
            const nN = this.buildRequest();
            return nN.autoCreate = !1, Wn(NN, nN)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(NN) {
            const nN = "string" === typeof NN ? JSON.parse(NN) : NN,
              {
                providerId: eN,
                signInMethod: tN,
                pendingToken: ON
              } = nN;
            return eN && tN && ON && eN === tN ? new Fe(eN, ON) : null
          }
          static _create(NN, nN) {
            return new Fe(NN, nN)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class fe extends te {
          constructor(NN) {
            ZN(NN.startsWith("saml."), "argument-error"), super(NN)
          }
          static credentialFromResult(NN) {
            return fe.samlCredentialFromTaggedObject(NN)
          }
          static credentialFromError(NN) {
            return fe.samlCredentialFromTaggedObject(NN.customData || {})
          }
          static credentialFromJSON(NN) {
            const nN = Fe.fromJSON(NN);
            return ZN(nN, "argument-error"), nN
          }
          static samlCredentialFromTaggedObject(NN) {
            let {
              _tokenResponse: nN
            } = NN;
            if (!nN) return null;
            const {
              pendingToken: eN,
              providerId: tN
            } = nN;
            if (!eN || !tN) return null;
            try {
              return Fe._create(tN, eN)
            } catch (ON) {
              return null
            }
          }
        }
        class re extends Oe {
          constructor() {
            super("twitter.com")
          }
          static credential(NN, nN) {
            return zn._fromParams({
              providerId: re.PROVIDER_ID,
              signInMethod: re.TWITTER_SIGN_IN_METHOD,
              oauthToken: NN,
              oauthTokenSecret: nN
            })
          }
          static credentialFromResult(NN) {
            return re.credentialFromTaggedObject(NN)
          }
          static credentialFromError(NN) {
            return re.credentialFromTaggedObject(NN.customData || {})
          }
          static credentialFromTaggedObject(NN) {
            let {
              _tokenResponse: nN
            } = NN;
            if (!nN) return null;
            const {
              oauthAccessToken: eN,
              oauthTokenSecret: tN
            } = nN;
            if (!eN || !tN) return null;
            try {
              return re.credential(eN, tN)
            } catch (ON) {
              return null
            }
          }
        }
        async function de(NN, nN) {
          return kN(NN, "POST", "/v1/accounts:signUp", vN(NN, nN))
        }
        re.TWITTER_SIGN_IN_METHOD = "twitter.com", re.PROVIDER_ID = "twitter.com";
        class Le {
          constructor(NN) {
            this.user = NN.user, this.providerId = NN.providerId, this._tokenResponse = NN._tokenResponse, this.operationType = NN.operationType
          }
          static async _fromIdTokenResponse(NN, nN, eN) {
            let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const ON = await tn._fromIdTokenResponse(NN, eN, tN),
              VN = Be(eN);
            return new Le({
              user: ON,
              providerId: VN,
              _tokenResponse: eN,
              operationType: nN
            })
          }
          static async _forOperation(NN, nN, eN) {
            await NN._updateTokensIfNecessary(eN, !0);
            const tN = Be(eN);
            return new Le({
              user: NN,
              providerId: tN,
              _tokenResponse: eN,
              operationType: nN
            })
          }
        }

        function Be(NN) {
          return NN.providerId ? NN.providerId : "phoneNumber" in NN ? "phone" : null
        }
        async function je(NN) {
          var nN;
          const eN = Mn(NN);
          if (await eN._initializationPromise, null === (nN = eN.currentUser) || void 0 === nN ? void 0 : nN.isAnonymous) return new Le({
            user: eN.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const tN = await de(eN, {
              returnSecureToken: !0
            }),
            ON = await Le._fromIdTokenResponse(eN, "signIn", tN, !0);
          return await eN._updateCurrentUser(ON.user), ON
        }
        class Te extends tN.g {
          constructor(NN, nN, eN, tN) {
            var ON;
            super(nN.code, nN.message), this.operationType = eN, this.user = tN, Object.setPrototypeOf(this, Te.prototype), this.customData = {
              appName: NN.name,
              tenantId: null !== (ON = NN.tenantId) && void 0 !== ON ? ON : void 0,
              _serverResponse: nN.customData._serverResponse,
              operationType: eN
            }
          }
          static _fromErrorAndOperation(NN, nN, eN, tN) {
            return new Te(NN, nN, eN, tN)
          }
        }

        function he(NN, nN, eN, tN) {
          return ("reauthenticate" === nN ? eN._getReauthenticationResolver(NN) : eN._getIdTokenResponse(NN)).catch((eN => {
            if ("auth/multi-factor-auth-required" === eN.code) throw Te._fromErrorAndOperation(NN, eN, nN, tN);
            throw eN
          }))
        }

        function Re(NN) {
          return new Set(NN.map((NN => {
            let {
              providerId: nN
            } = NN;
            return nN
          })).filter((NN => !!NN)))
        }
        async function Xe(NN, nN) {
          const eN = (0, tN.E)(NN);
          await ge(!0, eN, nN);
          const {
            providerUserInfo: ON
          } = await async function(NN, nN) {
            return IN(NN, "POST", "/v1/accounts:update", nN)
          }(eN.auth, {
            idToken: await eN.getIdToken(),
            deleteProvider: [nN]
          }), VN = Re(ON || []);
          return eN.providerData = eN.providerData.filter((NN => VN.has(NN.providerId))), VN.has("phone") || (eN.phoneNumber = null), await eN.auth._persistUserIfCurrent(eN), eN
        }
        async function Ye(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const tN = await WN(NN, nN._linkToIdToken(NN.auth, await NN.getIdToken()), eN);
          return Le._forOperation(NN, "link", tN)
        }
        async function ge(NN, nN, eN) {
          await AN(nN);
          const tN = !1 === NN ? "provider-already-linked" : "no-such-provider";
          ZN(Re(nN.providerData).has(eN) === NN, nN.auth, tN)
        }
        async function Je(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: tN
          } = NN, ON = "reauthenticate";
          try {
            const VN = await WN(NN, he(tN, ON, nN, NN), eN);
            ZN(VN.idToken, tN, "internal-error");
            const uN = mN(VN.idToken);
            ZN(uN, tN, "internal-error");
            const {
              sub: KN
            } = uN;
            return ZN(NN.uid === KN, tN, "user-mismatch"), Le._forOperation(NN, ON, VN)
          } catch (VN) {
            throw "auth/user-not-found" === (null === VN || void 0 === VN ? void 0 : VN.code) && YN(tN, "user-mismatch"), VN
          }
        }
        async function ie(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const tN = "signIn",
            ON = await he(NN, tN, nN),
            VN = await Le._fromIdTokenResponse(NN, tN, ON);
          return eN || await NN._updateCurrentUser(VN.user), VN
        }
        async function we(NN, nN) {
          return ie(Mn(NN), nN)
        }
        async function Ze(NN, nN) {
          const eN = (0, tN.E)(NN);
          return await ge(!1, eN, nN.providerId), Ye(eN, nN)
        }
        async function be(NN, nN) {
          return Je((0, tN.E)(NN), nN)
        }
        async function Ge(NN, nN) {
          const eN = Mn(NN),
            tN = await async function(NN, nN) {
              return kN(NN, "POST", "/v1/accounts:signInWithCustomToken", vN(NN, nN))
            }(eN, {
              token: nN,
              returnSecureToken: !0
            }), ON = await Le._fromIdTokenResponse(eN, "signIn", tN);
          return await eN._updateCurrentUser(ON.user), ON
        }
        class se {
          constructor(NN, nN) {
            this.factorId = NN, this.uid = nN.mfaEnrollmentId, this.enrollmentTime = new Date(nN.enrolledAt).toUTCString(), this.displayName = nN.displayName
          }
          static _fromServerResponse(NN, nN) {
            return "phoneInfo" in nN ? ce._fromServerResponse(NN, nN) : "totpInfo" in nN ? oe._fromServerResponse(NN, nN) : YN(NN, "internal-error")
          }
        }
        class ce extends se {
          constructor(NN) {
            super("phone", NN), this.phoneNumber = NN.phoneInfo
          }
          static _fromServerResponse(NN, nN) {
            return new ce(nN)
          }
        }
        class oe extends se {
          constructor(NN) {
            super("totp", NN)
          }
          static _fromServerResponse(NN, nN) {
            return new oe(nN)
          }
        }

        function ye(NN, nN, eN) {
          var tN;
          ZN((null === (tN = eN.url) || void 0 === tN ? void 0 : tN.length) > 0, NN, "invalid-continue-uri"), ZN("undefined" === typeof eN.dynamicLinkDomain || eN.dynamicLinkDomain.length > 0, NN, "invalid-dynamic-link-domain"), nN.continueUrl = eN.url, nN.dynamicLinkDomain = eN.dynamicLinkDomain, nN.canHandleCodeInApp = eN.handleCodeInApp, eN.iOS && (ZN(eN.iOS.bundleId.length > 0, NN, "missing-ios-bundle-id"), nN.iOSBundleId = eN.iOS.bundleId), eN.android && (ZN(eN.android.packageName.length > 0, NN, "missing-android-pkg-name"), nN.androidInstallApp = eN.android.installApp, nN.androidMinimumVersionCode = eN.android.minimumVersion, nN.androidPackageName = eN.android.packageName)
        }
        async function Ce(NN, nN, eN) {
          var tN;
          const ON = Mn(NN),
            VN = {
              requestType: "PASSWORD_RESET",
              email: nN,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (tN = ON._getRecaptchaConfig()) || void 0 === tN ? void 0 : tN.emailPasswordEnabled) {
            const NN = await cn(ON, VN, "getOobCode", !0);
            eN && ye(ON, NN, eN), await Pn(ON, NN)
          } else eN && ye(ON, VN, eN), await Pn(ON, VN).catch((async NN => {
            if ("auth/missing-recaptcha-token" !== NN.code) return Promise.reject(NN);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const NN = await cn(ON, VN, "getOobCode", !0);
              eN && ye(ON, NN, eN), await Pn(ON, NN)
            }
          }))
        }
        async function Me(NN, nN, eN) {
          await Un((0, tN.E)(NN), {
            oobCode: nN,
            newPassword: eN
          })
        }
        async function De(NN, nN) {
          await async function(NN, nN) {
            return IN(NN, "POST", "/v1/accounts:update", vN(NN, nN))
          }((0, tN.E)(NN), {
            oobCode: nN
          })
        }
        async function pe(NN, nN) {
          const eN = (0, tN.E)(NN),
            ON = await Un(eN, {
              oobCode: nN
            }),
            VN = ON.requestType;
          switch (ZN(VN, eN, "internal-error"), VN) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              ZN(ON.newEmail, eN, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              ZN(ON.mfaInfo, eN, "internal-error");
            default:
              ZN(ON.email, eN, "internal-error")
          }
          let uN = null;
          return ON.mfaInfo && (uN = se._fromServerResponse(Mn(eN), ON.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === ON.requestType ? ON.newEmail : ON.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === ON.requestType ? ON.email : ON.newEmail) || null,
              multiFactorInfo: uN
            },
            operation: VN
          }
        }
        async function ve(NN, nN) {
          const {
            data: eN
          } = await pe((0, tN.E)(NN), nN);
          return eN.email
        }
        async function Ie(NN, nN, eN) {
          var tN;
          const ON = Mn(NN),
            VN = {
              returnSecureToken: !0,
              email: nN,
              password: eN,
              clientType: "CLIENT_TYPE_WEB"
            };
          let uN;
          if (null === (tN = ON._getRecaptchaConfig()) || void 0 === tN ? void 0 : tN.emailPasswordEnabled) {
            const NN = await cn(ON, VN, "signUpPassword");
            uN = de(ON, NN)
          } else uN = de(ON, VN).catch((async NN => {
            if ("auth/missing-recaptcha-token" === NN.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const NN = await cn(ON, VN, "signUpPassword");
              return de(ON, NN)
            }
            return Promise.reject(NN)
          }));
          const KN = await uN.catch((NN => Promise.reject(NN))),
            HN = await Le._fromIdTokenResponse(ON, "signIn", KN);
          return await ON._updateCurrentUser(HN.user), HN
        }

        function Se(NN, nN, eN) {
          return we((0, tN.E)(NN), ee.credential(nN, eN))
        }
        async function ke(NN, nN, eN) {
          var tN;
          const ON = Mn(NN),
            VN = {
              requestType: "EMAIL_SIGNIN",
              email: nN,
              clientType: "CLIENT_TYPE_WEB"
            };

          function uN(NN, nN) {
            ZN(nN.handleCodeInApp, ON, "argument-error"), nN && ye(ON, NN, nN)
          }
          if (null === (tN = ON._getRecaptchaConfig()) || void 0 === tN ? void 0 : tN.emailPasswordEnabled) {
            const NN = await cn(ON, VN, "getOobCode", !0);
            uN(NN, eN), await En(ON, NN)
          } else uN(VN, eN), await En(ON, VN).catch((async NN => {
            if ("auth/missing-recaptcha-token" !== NN.code) return Promise.reject(NN);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const NN = await cn(ON, VN, "getOobCode", !0);
              uN(NN, eN), await En(ON, NN)
            }
          }))
        }

        function Ue(NN, nN) {
          const eN = Ne.parseLink(nN);
          return "EMAIL_SIGNIN" === (null === eN || void 0 === eN ? void 0 : eN.operation)
        }
        async function Qe(NN, nN, eN) {
          const ON = (0, tN.E)(NN),
            VN = ee.credentialWithLink(nN, eN || sN());
          return ZN(VN._tenantId === (ON.tenantId || null), ON, "tenant-id-mismatch"), we(ON, VN)
        }
        async function le(NN, nN) {
          const eN = {
              identifier: nN,
              continueUri: cN() ? sN() : "http://localhost"
            },
            {
              signinMethods: ON
            } = await async function(NN, nN) {
              return IN(NN, "POST", "/v1/accounts:createAuthUri", vN(NN, nN))
            }((0, tN.E)(NN), eN);
          return ON || []
        }
        async function xe(NN, nN) {
          const eN = (0, tN.E)(NN),
            ON = {
              requestType: "VERIFY_EMAIL",
              idToken: await NN.getIdToken()
            };
          nN && ye(eN.auth, ON, nN);
          const {
            email: VN
          } = await async function(NN, nN) {
            return an(NN, nN)
          }(eN.auth, ON);
          VN !== NN.email && await NN.reload()
        }
        async function ae(NN, nN, eN) {
          const ON = (0, tN.E)(NN),
            VN = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await NN.getIdToken(),
              newEmail: nN
            };
          eN && ye(ON.auth, VN, eN);
          const {
            email: uN
          } = await async function(NN, nN) {
            return an(NN, nN)
          }(ON.auth, VN);
          uN !== NN.email && await NN.reload()
        }
        async function Pe(NN, nN) {
          let {
            displayName: eN,
            photoURL: ON
          } = nN;
          if (void 0 === eN && void 0 === ON) return;
          const VN = (0, tN.E)(NN),
            uN = {
              idToken: await VN.getIdToken(),
              displayName: eN,
              photoUrl: ON,
              returnSecureToken: !0
            },
            KN = await WN(VN, async function(NN, nN) {
              return IN(NN, "POST", "/v1/accounts:update", nN)
            }(VN.auth, uN));
          VN.displayName = KN.displayName || null, VN.photoURL = KN.photoUrl || null;
          const HN = VN.providerData.find((NN => {
            let {
              providerId: nN
            } = NN;
            return "password" === nN
          }));
          HN && (HN.displayName = VN.displayName, HN.photoURL = VN.photoURL), await VN._updateTokensIfNecessary(KN)
        }

        function Ee(NN, nN) {
          return We((0, tN.E)(NN), nN, null)
        }

        function me(NN, nN) {
          return We((0, tN.E)(NN), null, nN)
        }
        async function We(NN, nN, eN) {
          const {
            auth: tN
          } = NN, ON = {
            idToken: await NN.getIdToken(),
            returnSecureToken: !0
          };
          nN && (ON.email = nN), eN && (ON.password = eN);
          const VN = await WN(NN, Qn(tN, ON));
          await NN._updateTokensIfNecessary(VN, !0)
        }
        class ze {
          constructor(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = NN, this.providerId = nN, this.profile = eN
          }
        }
        class qe extends ze {
          constructor(NN, nN, eN, tN) {
            super(NN, nN, eN), this.username = tN
          }
        }
        class Ae extends ze {
          constructor(NN, nN) {
            super(NN, "facebook.com", nN)
          }
        }
        class Nt extends qe {
          constructor(NN, nN) {
            super(NN, "github.com", nN, "string" === typeof(null === nN || void 0 === nN ? void 0 : nN.login) ? null === nN || void 0 === nN ? void 0 : nN.login : null)
          }
        }
        class nt extends ze {
          constructor(NN, nN) {
            super(NN, "google.com", nN)
          }
        }
        class et extends qe {
          constructor(NN, nN, eN) {
            super(NN, "twitter.com", nN, eN)
          }
        }

        function tt(NN) {
          const {
            user: nN,
            _tokenResponse: eN
          } = NN;
          return nN.isAnonymous && !eN ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(NN) {
            var nN, eN;
            if (!NN) return null;
            const {
              providerId: tN
            } = NN, ON = NN.rawUserInfo ? JSON.parse(NN.rawUserInfo) : {}, VN = NN.isNewUser || "identitytoolkit#SignupNewUserResponse" === NN.kind;
            if (!tN && (null === NN || void 0 === NN ? void 0 : NN.idToken)) {
              const tN = null === (eN = null === (nN = mN(NN.idToken)) || void 0 === nN ? void 0 : nN.firebase) || void 0 === eN ? void 0 : eN.sign_in_provider;
              if (tN) return new ze(VN, "anonymous" !== tN && "custom" !== tN ? tN : null)
            }
            if (!tN) return null;
            switch (tN) {
              case "facebook.com":
                return new Ae(VN, ON);
              case "github.com":
                return new Nt(VN, ON);
              case "google.com":
                return new nt(VN, ON);
              case "twitter.com":
                return new et(VN, ON, NN.screenName || null);
              case "custom":
              case "anonymous":
                return new ze(VN, null);
              default:
                return new ze(VN, tN, ON)
            }
          }(eN)
        }

        function Ot(NN, nN) {
          return (0, tN.E)(NN).setPersistence(nN)
        }

        function Vt(NN) {
          return Mn(NN).initializeRecaptchaConfig()
        }

        function ut(NN, nN, eN, ON) {
          return (0, tN.E)(NN).onIdTokenChanged(nN, eN, ON)
        }

        function Kt(NN, nN, eN) {
          return (0, tN.E)(NN).beforeAuthStateChanged(nN, eN)
        }

        function Ht(NN, nN, eN, ON) {
          return (0, tN.E)(NN).onAuthStateChanged(nN, eN, ON)
        }

        function Ft(NN) {
          (0, tN.E)(NN).useDeviceLanguage()
        }

        function ft(NN, nN) {
          return (0, tN.E)(NN).updateCurrentUser(nN)
        }

        function rt(NN) {
          return (0, tN.E)(NN).signOut()
        }
        async function dt(NN) {
          return (0, tN.E)(NN).delete()
        }
        class Lt {
          constructor(NN, nN, eN) {
            this.type = NN, this.credential = nN, this.auth = eN
          }
          static _fromIdtoken(NN, nN) {
            return new Lt("enroll", NN, nN)
          }
          static _fromMfaPendingCredential(NN) {
            return new Lt("signin", NN)
          }
          toJSON() {
            const NN = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [NN]: this.credential
              }
            }
          }
          static fromJSON(NN) {
            var nN, eN;
            if (null === NN || void 0 === NN ? void 0 : NN.multiFactorSession) {
              if (null === (nN = NN.multiFactorSession) || void 0 === nN ? void 0 : nN.pendingCredential) return Lt._fromMfaPendingCredential(NN.multiFactorSession.pendingCredential);
              if (null === (eN = NN.multiFactorSession) || void 0 === eN ? void 0 : eN.idToken) return Lt._fromIdtoken(NN.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Bt {
          constructor(NN, nN, eN) {
            this.session = NN, this.hints = nN, this.signInResolver = eN
          }
          static _fromError(NN, nN) {
            const eN = Mn(NN),
              tN = nN.customData._serverResponse,
              ON = (tN.mfaInfo || []).map((NN => se._fromServerResponse(eN, NN)));
            ZN(tN.mfaPendingCredential, eN, "internal-error");
            const VN = Lt._fromMfaPendingCredential(tN.mfaPendingCredential);
            return new Bt(VN, ON, (async NN => {
              const ON = await NN._process(eN, VN);
              delete tN.mfaInfo, delete tN.mfaPendingCredential;
              const uN = Object.assign(Object.assign({}, tN), {
                idToken: ON.idToken,
                refreshToken: ON.refreshToken
              });
              switch (nN.operationType) {
                case "signIn":
                  const NN = await Le._fromIdTokenResponse(eN, nN.operationType, uN);
                  return await eN._updateCurrentUser(NN.user), NN;
                case "reauthenticate":
                  return ZN(nN.user, eN, "internal-error"), Le._forOperation(nN.user, nN.operationType, uN);
                default:
                  YN(eN, "internal-error")
              }
            }))
          }
          async resolveSignIn(NN) {
            const nN = NN;
            return this.signInResolver(nN)
          }
        }

        function jt(NN, nN) {
          var eN;
          const ON = (0, tN.E)(NN),
            VN = nN;
          return ZN(nN.customData.operationType, ON, "argument-error"), ZN(null === (eN = VN.customData._serverResponse) || void 0 === eN ? void 0 : eN.mfaPendingCredential, ON, "argument-error"), Bt._fromError(ON, VN)
        }
        class Tt {
          constructor(NN) {
            this.user = NN, this.enrolledFactors = [], NN._onReload((nN => {
              nN.mfaInfo && (this.enrolledFactors = nN.mfaInfo.map((nN => se._fromServerResponse(NN.auth, nN))))
            }))
          }
          static _fromUser(NN) {
            return new Tt(NN)
          }
          async getSession() {
            return Lt._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(NN, nN) {
            const eN = NN,
              tN = await this.getSession(),
              ON = await WN(this.user, eN._process(this.user.auth, tN, nN));
            return await this.user._updateTokensIfNecessary(ON), this.user.reload()
          }
          async unenroll(NN) {
            const nN = "string" === typeof NN ? NN : NN.uid,
              eN = await this.user.getIdToken();
            try {
              const NN = await WN(this.user, (tN = this.user.auth, ON = {
                idToken: eN,
                mfaEnrollmentId: nN
              }, IN(tN, "POST", "/v2/accounts/mfaEnrollment:withdraw", vN(tN, ON))));
              this.enrolledFactors = this.enrolledFactors.filter((NN => {
                let {
                  uid: eN
                } = NN;
                return eN !== nN
              })), await this.user._updateTokensIfNecessary(NN), await this.user.reload()
            } catch (VN) {
              throw VN
            }
            var tN, ON
          }
        }
        const ht = new WeakMap;

        function Rt(NN) {
          const nN = (0, tN.E)(NN);
          return ht.has(nN) || ht.set(nN, Tt._fromUser(nN)), ht.get(nN)
        }
        const Xt = "__sak";
        class Yt {
          constructor(NN, nN) {
            this.storageRetriever = NN, this.type = nN
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Xt, "1"), this.storage.removeItem(Xt), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (NN) {
              return Promise.resolve(!1)
            }
          }
          _set(NN, nN) {
            return this.storage.setItem(NN, JSON.stringify(nN)), Promise.resolve()
          }
          _get(NN) {
            const nN = this.storage.getItem(NN);
            return Promise.resolve(nN ? JSON.parse(nN) : null)
          }
          _remove(NN) {
            return this.storage.removeItem(NN), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class gt extends Yt {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (NN, nN) => this.onStorageEvent(NN, nN), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const NN = (0, tN.I)();
              return dn(NN) || Rn(NN)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (NN) {
                return !1
              }
            }(), this.fallbackToPolling = Xn(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(NN) {
            for (const nN of Object.keys(this.listeners)) {
              const eN = this.storage.getItem(nN),
                tN = this.localCache[nN];
              eN !== tN && NN(nN, tN, eN)
            }
          }
          onStorageEvent(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!NN.key) return void this.forAllChangedKeys(((NN, nN, eN) => {
              this.notifyListeners(NN, eN)
            }));
            const eN = NN.key;
            if (nN ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const tN = this.storage.getItem(eN);
              if (NN.newValue !== tN) null !== NN.newValue ? this.storage.setItem(eN, NN.newValue) : this.storage.removeItem(eN);
              else if (this.localCache[eN] === NN.newValue && !nN) return
            }
            const ON = () => {
                const NN = this.storage.getItem(eN);
                (nN || this.localCache[eN] !== NN) && this.notifyListeners(eN, NN)
              },
              VN = this.storage.getItem(eN);
            (0, tN.Q)() && 10 === document.documentMode && VN !== NN.newValue && NN.newValue !== NN.oldValue ? setTimeout(ON, 10) : ON()
          }
          notifyListeners(NN, nN) {
            this.localCache[NN] = nN;
            const eN = this.listeners[NN];
            if (eN)
              for (const tN of Array.from(eN)) tN(nN ? JSON.parse(nN) : nN)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((NN, nN, eN) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: NN,
                  oldValue: nN,
                  newValue: eN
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
          _addListener(NN, nN) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[NN] || (this.listeners[NN] = new Set, this.localCache[NN] = this.storage.getItem(NN)), this.listeners[NN].add(nN)
          }
          _removeListener(NN, nN) {
            this.listeners[NN] && (this.listeners[NN].delete(nN), 0 === this.listeners[NN].size && delete this.listeners[NN]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(NN, nN) {
            await super._set(NN, nN), this.localCache[NN] = JSON.stringify(nN)
          }
          async _get(NN) {
            const nN = await super._get(NN);
            return this.localCache[NN] = JSON.stringify(nN), nN
          }
          async _remove(NN) {
            await super._remove(NN), delete this.localCache[NN]
          }
        }
        gt.type = "LOCAL";
        const Jt = gt;
        class it extends Yt {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(NN, nN) {}
          _removeListener(NN, nN) {}
        }
        it.type = "SESSION";
        const wt = it;
        class Zt {
          constructor(NN) {
            this.eventTarget = NN, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(NN) {
            const nN = this.receivers.find((nN => nN.isListeningto(NN)));
            if (nN) return nN;
            const eN = new Zt(NN);
            return this.receivers.push(eN), eN
          }
          isListeningto(NN) {
            return this.eventTarget === NN
          }
          async handleEvent(NN) {
            const nN = NN,
              {
                eventId: eN,
                eventType: tN,
                data: ON
              } = nN.data,
              VN = this.handlersMap[tN];
            if (!(null === VN || void 0 === VN ? void 0 : VN.size)) return;
            nN.ports[0].postMessage({
              status: "ack",
              eventId: eN,
              eventType: tN
            });
            const uN = Array.from(VN).map((async NN => NN(nN.origin, ON))),
              KN = await
            function(NN) {
              return Promise.all(NN.map((async NN => {
                try {
                  return {
                    fulfilled: !0,
                    value: await NN
                  }
                } catch (nN) {
                  return {
                    fulfilled: !1,
                    reason: nN
                  }
                }
              })))
            }(uN);
            nN.ports[0].postMessage({
              status: "done",
              eventId: eN,
              eventType: tN,
              response: KN
            })
          }
          _subscribe(NN, nN) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[NN] || (this.handlersMap[NN] = new Set), this.handlersMap[NN].add(nN)
          }
          _unsubscribe(NN, nN) {
            this.handlersMap[NN] && nN && this.handlersMap[NN].delete(nN), nN && 0 !== this.handlersMap[NN].size || delete this.handlersMap[NN], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function bt() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            eN = "";
          for (let tN = 0; tN < nN; tN++) eN += Math.floor(10 * Math.random());
          return NN + eN
        }
        Zt.receivers = [];
        class Gt {
          constructor(NN) {
            this.target = NN, this.handlers = new Set
          }
          removeMessageHandler(NN) {
            NN.messageChannel && (NN.messageChannel.port1.removeEventListener("message", NN.ET), NN.messageChannel.port1.close()), this.handlers.delete(NN)
          }
          async _send(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const tN = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!tN) throw new Error("connection_unavailable");
            let ON, VN;
            return new Promise(((uN, KN) => {
              const HN = bt("", 20);
              tN.port1.start();
              const FN = setTimeout((() => {
                KN(new Error("unsupported_event"))
              }), eN);
              VN = {
                messageChannel: tN,
                ET(NN) {
                  const nN = NN;
                  if (nN.data.eventId === HN) switch (nN.data.status) {
                    case "ack":
                      clearTimeout(FN), ON = setTimeout((() => {
                        KN(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(ON), uN(nN.data.response);
                      break;
                    default:
                      clearTimeout(FN), clearTimeout(ON), KN(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(VN), tN.port1.addEventListener("message", VN.ET), this.target.postMessage({
                eventType: NN,
                eventId: HN,
                data: nN
              }, [tN.port2])
            })).finally((() => {
              VN && this.removeMessageHandler(VN)
            }))
          }
        }

        function st() {
          return window
        }

        function ct() {
          return "undefined" !== typeof st().WorkerGlobalScope && "function" === typeof st().importScripts
        }
        const ot = "firebaseLocalStorageDb",
          yt = "firebaseLocalStorage",
          Ct = "fbase_key";
        class Mt {
          constructor(NN) {
            this.request = NN
          }
          toPromise() {
            return new Promise(((NN, nN) => {
              this.request.addEventListener("success", (() => {
                NN(this.request.result)
              })), this.request.addEventListener("error", (() => {
                nN(this.request.error)
              }))
            }))
          }
        }

        function Dt(NN, nN) {
          return NN.transaction([yt], nN ? "readwrite" : "readonly").objectStore(yt)
        }

        function pt() {
          const NN = indexedDB.open(ot, 1);
          return new Promise(((nN, eN) => {
            NN.addEventListener("error", (() => {
              eN(NN.error)
            })), NN.addEventListener("upgradeneeded", (() => {
              const nN = NN.result;
              try {
                nN.createObjectStore(yt, {
                  keyPath: Ct
                })
              } catch (tN) {
                eN(tN)
              }
            })), NN.addEventListener("success", (async () => {
              const eN = NN.result;
              eN.objectStoreNames.contains(yt) ? nN(eN) : (eN.close(), await
                function() {
                  const NN = indexedDB.deleteDatabase(ot);
                  return new Mt(NN).toPromise()
                }(), nN(await pt()))
            }))
          }))
        }
        async function vt(NN, nN, eN) {
          const tN = Dt(NN, !0).put({
            [Ct]: nN,
            value: eN
          });
          return new Mt(tN).toPromise()
        }

        function It(NN, nN) {
          const eN = Dt(NN, !0).delete(nN);
          return new Mt(eN).toPromise()
        }
        class St {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await pt()), this.db
          }
          async _withRetries(NN) {
            let nN = 0;
            for (;;) try {
              const nN = await this._openDb();
              return await NN(nN)
            } catch (eN) {
              if (nN++ > 3) throw eN;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return ct() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Zt._getInstance(ct() ? self : null), this.receiver._subscribe("keyChanged", (async (NN, nN) => ({
              keyProcessed: (await this._poll()).includes(nN.key)
            }))), this.receiver._subscribe("ping", (async (NN, nN) => ["keyChanged"]))
          }
          async initializeSender() {
            var NN, nN;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (NN) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Gt(this.activeServiceWorker);
            const eN = await this.sender._send("ping", {}, 800);
            eN && (null === (NN = eN[0]) || void 0 === NN ? void 0 : NN.fulfilled) && (null === (nN = eN[0]) || void 0 === nN ? void 0 : nN.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(NN) {
            if (this.sender && this.activeServiceWorker && function() {
                var NN;
                return (null === (NN = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === NN ? void 0 : NN.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: NN
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (nN) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const NN = await pt();
              return await vt(NN, Xt, "1"), await It(NN, Xt), !0
            } catch (NN) {}
            return !1
          }
          async _withPendingWrite(NN) {
            this.pendingWrites++;
            try {
              await NN()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(NN, nN) {
            return this._withPendingWrite((async () => (await this._withRetries((eN => vt(eN, NN, nN))), this.localCache[NN] = nN, this.notifyServiceWorker(NN))))
          }
          async _get(NN) {
            const nN = await this._withRetries((nN => async function(NN, nN) {
              const eN = Dt(NN, !1).get(nN),
                tN = await new Mt(eN).toPromise();
              return void 0 === tN ? null : tN.value
            }(nN, NN)));
            return this.localCache[NN] = nN, nN
          }
          async _remove(NN) {
            return this._withPendingWrite((async () => (await this._withRetries((nN => It(nN, NN))), delete this.localCache[NN], this.notifyServiceWorker(NN))))
          }
          async _poll() {
            const NN = await this._withRetries((NN => {
              const nN = Dt(NN, !1).getAll();
              return new Mt(nN).toPromise()
            }));
            if (!NN) return [];
            if (0 !== this.pendingWrites) return [];
            const nN = [],
              eN = new Set;
            for (const {
                fbase_key: tN,
                value: ON
              }
              of NN) eN.add(tN), JSON.stringify(this.localCache[tN]) !== JSON.stringify(ON) && (this.notifyListeners(tN, ON), nN.push(tN));
            for (const tN of Object.keys(this.localCache)) this.localCache[tN] && !eN.has(tN) && (this.notifyListeners(tN, null), nN.push(tN));
            return nN
          }
          notifyListeners(NN, nN) {
            this.localCache[NN] = nN;
            const eN = this.listeners[NN];
            if (eN)
              for (const tN of Array.from(eN)) tN(nN)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(NN, nN) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[NN] || (this.listeners[NN] = new Set, this._get(NN)), this.listeners[NN].add(nN)
          }
          _removeListener(NN, nN) {
            this.listeners[NN] && (this.listeners[NN].delete(nN), 0 === this.listeners[NN].size && delete this.listeners[NN]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        St.type = "LOCAL";
        const kt = St;
        const Ut = 1e12;
        class Qt {
          constructor(NN) {
            this.auth = NN, this.counter = Ut, this._widgets = new Map
          }
          render(NN, nN) {
            const eN = this.counter;
            return this._widgets.set(eN, new lt(NN, this.auth.name, nN || {})), this.counter++, eN
          }
          reset(NN) {
            var nN;
            const eN = NN || Ut;
            null === (nN = this._widgets.get(eN)) || void 0 === nN || nN.delete(), this._widgets.delete(eN)
          }
          getResponse(NN) {
            var nN;
            const eN = NN || Ut;
            return (null === (nN = this._widgets.get(eN)) || void 0 === nN ? void 0 : nN.getResponse()) || ""
          }
          async execute(NN) {
            var nN;
            const eN = NN || Ut;
            return null === (nN = this._widgets.get(eN)) || void 0 === nN || nN.execute(), ""
          }
        }
        class lt {
          constructor(NN, nN, eN) {
            this.params = eN, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const tN = "string" === typeof NN ? document.getElementById(NN) : NN;
            ZN(tN, "argument-error", {
              appName: nN
            }), this.container = tN, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(NN) {
                const nN = [],
                  eN = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let tN = 0; tN < NN; tN++) nN.push(eN.charAt(Math.floor(Math.random() * eN.length)));
                return nN.join("")
              }(50);
              const {
                callback: NN,
                "expired-callback": nN
              } = this.params;
              if (NN) try {
                NN(this.responseToken)
              } catch (eN) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, nN) try {
                  nN()
                } catch (eN) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const xt = Gn("rcb"),
          Pt = new yN(3e4, 6e4);
        class Et {
          constructor() {
            var NN;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (NN = st().grecaptcha) || void 0 === NN ? void 0 : NN.render)
          }
          load(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return ZN(function(NN) {
              return NN.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(NN)
            }(nN), NN, "argument-error"), this.shouldResolveImmediately(nN) && Jn(st().grecaptcha) ? Promise.resolve(st().grecaptcha) : new Promise(((eN, ON) => {
              const VN = st().setTimeout((() => {
                ON(gN(NN, "network-request-failed"))
              }), Pt.get());
              st()[xt] = () => {
                st().clearTimeout(VN), delete st()[xt];
                const tN = st().grecaptcha;
                if (!tN || !Jn(tN)) return void ON(gN(NN, "internal-error"));
                const uN = tN.render;
                tN.render = (NN, nN) => {
                  const eN = uN(NN, nN);
                  return this.counter++, eN
                }, this.hostLanguage = nN, eN(tN)
              };
              bn(`https://www.google.com/recaptcha/api.js??${(0,tN.ab)({onload:xt,render:"explicit",hl:nN})}`).catch((() => {
                clearTimeout(VN), ON(gN(NN, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(NN) {
            var nN;
            return !!(null === (nN = st().grecaptcha) || void 0 === nN ? void 0 : nN.render) && (NN === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class mt {
          async load(NN) {
            return new Qt(NN)
          }
          clearedOneInstance() {}
        }
        const Wt = "recaptcha",
          zt = {
            theme: "light",
            type: "image"
          };
        class qt {
          constructor(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, zt),
              eN = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = nN, this.type = Wt, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Mn(eN), this.isInvisible = "invisible" === this.parameters.size, ZN("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const tN = "string" === typeof NN ? document.getElementById(NN) : NN;
            ZN(tN, this.auth, "argument-error"), this.container = tN, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new mt : new Et, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const NN = await this.render(),
              nN = this.getAssertedRecaptcha(),
              eN = nN.getResponse(NN);
            return eN || new Promise((eN => {
              const tN = NN => {
                NN && (this.tokenChangeListeners.delete(tN), eN(NN))
              };
              this.tokenChangeListeners.add(tN), this.isInvisible && nN.execute(NN)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (NN) {
              return Promise.reject(NN)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((NN => {
              throw this.renderPromise = null, NN
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((NN => {
              this.container.removeChild(NN)
            }))
          }
          validateStartingState() {
            ZN(!this.parameters.sitekey, this.auth, "argument-error"), ZN(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), ZN("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(NN) {
            return nN => {
              if (this.tokenChangeListeners.forEach((NN => NN(nN))), "function" === typeof NN) NN(nN);
              else if ("string" === typeof NN) {
                const eN = st()[NN];
                "function" === typeof eN && eN(nN)
              }
            }
          }
          assertNotDestroyed() {
            ZN(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let NN = this.container;
              if (!this.isInvisible) {
                const nN = document.createElement("div");
                NN.appendChild(nN), NN = nN
              }
              this.widgetId = this.getAssertedRecaptcha().render(NN, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            ZN(cN() && !ct(), this.auth, "internal-error"), await
            function() {
              let NN = null;
              return new Promise((nN => {
                "complete" !== document.readyState ? (NN = () => nN(), window.addEventListener("load", NN)) : nN()
              })).catch((nN => {
                throw NN && window.removeEventListener("load", NN), nN
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const NN = await async function(NN) {
              return (await IN(NN, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            ZN(NN, this.auth, "internal-error"), this.parameters.sitekey = NN
          }
          getAssertedRecaptcha() {
            return ZN(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class At {
          constructor(NN, nN) {
            this.verificationId = NN, this.onConfirmation = nN
          }
          confirm(NN) {
            const nN = An._fromVerification(this.verificationId, NN);
            return this.onConfirmation(nN)
          }
        }
        async function NO(NN, nN, eN) {
          const ON = Mn(NN),
            VN = await tO(ON, nN, (0, tN.E)(eN));
          return new At(VN, (NN => we(ON, NN)))
        }
        async function nO(NN, nN, eN) {
          const ON = (0, tN.E)(NN);
          await ge(!1, ON, "phone");
          const VN = await tO(ON.auth, nN, (0, tN.E)(eN));
          return new At(VN, (NN => Ze(ON, NN)))
        }
        async function eO(NN, nN, eN) {
          const ON = (0, tN.E)(NN),
            VN = await tO(ON.auth, nN, (0, tN.E)(eN));
          return new At(VN, (NN => be(ON, NN)))
        }
        async function tO(NN, nN, eN) {
          var tN;
          const ON = await eN.verify();
          try {
            let VN;
            if (ZN("string" === typeof ON, NN, "argument-error"), ZN(eN.type === Wt, NN, "argument-error"), VN = "string" === typeof nN ? {
                phoneNumber: nN
              } : nN, "session" in VN) {
              const nN = VN.session;
              if ("phoneNumber" in VN) {
                ZN("enroll" === nN.type, NN, "internal-error");
                const eN = await
                function(NN, nN) {
                  return IN(NN, "POST", "/v2/accounts/mfaEnrollment:start", vN(NN, nN))
                }(NN, {
                  idToken: nN.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: VN.phoneNumber,
                    recaptchaToken: ON
                  }
                });
                return eN.phoneSessionInfo.sessionInfo
              } {
                ZN("signin" === nN.type, NN, "internal-error");
                const eN = (null === (tN = VN.multiFactorHint) || void 0 === tN ? void 0 : tN.uid) || VN.multiFactorUid;
                ZN(eN, NN, "missing-multi-factor-info");
                const uN = await
                function(NN, nN) {
                  return IN(NN, "POST", "/v2/accounts/mfaSignIn:start", vN(NN, nN))
                }(NN, {
                  mfaPendingCredential: nN.credential,
                  mfaEnrollmentId: eN,
                  phoneSignInInfo: {
                    recaptchaToken: ON
                  }
                });
                return uN.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: nN
              } = await async function(NN, nN) {
                return IN(NN, "POST", "/v1/accounts:sendVerificationCode", vN(NN, nN))
              }(NN, {
                phoneNumber: VN.phoneNumber,
                recaptchaToken: ON
              });
              return nN
            }
          } finally {
            eN._reset()
          }
        }
        async function OO(NN, nN) {
          await Ye((0, tN.E)(NN), nN)
        }
        class VO {
          constructor(NN) {
            this.providerId = VO.PROVIDER_ID, this.auth = Mn(NN)
          }
          verifyPhoneNumber(NN, nN) {
            return tO(this.auth, NN, (0, tN.E)(nN))
          }
          static credential(NN, nN) {
            return An._fromVerification(NN, nN)
          }
          static credentialFromResult(NN) {
            const nN = NN;
            return VO.credentialFromTaggedObject(nN)
          }
          static credentialFromError(NN) {
            return VO.credentialFromTaggedObject(NN.customData || {})
          }
          static credentialFromTaggedObject(NN) {
            let {
              _tokenResponse: nN
            } = NN;
            if (!nN) return null;
            const {
              phoneNumber: eN,
              temporaryProof: tN
            } = nN;
            return eN && tN ? An._fromTokenResponse(eN, tN) : null
          }
        }

        function uO(NN, nN) {
          return nN ? Vn(nN) : (ZN(NN._popupRedirectResolver, NN, "argument-error"), NN._popupRedirectResolver)
        }
        VO.PROVIDER_ID = "phone", VO.PHONE_SIGN_IN_METHOD = "phone";
        class KO extends kn {
          constructor(NN) {
            super("custom", "custom"), this.params = NN
          }
          _getIdTokenResponse(NN) {
            return Wn(NN, this._buildIdpRequest())
          }
          _linkToIdToken(NN, nN) {
            return Wn(NN, this._buildIdpRequest(nN))
          }
          _getReauthenticationResolver(NN) {
            return Wn(NN, this._buildIdpRequest())
          }
          _buildIdpRequest(NN) {
            const nN = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return NN && (nN.idToken = NN), nN
          }
        }

        function HO(NN) {
          return ie(NN.auth, new KO(NN), NN.bypassAuthState)
        }

        function FO(NN) {
          const {
            auth: nN,
            user: eN
          } = NN;
          return ZN(eN, nN, "internal-error"), Je(eN, new KO(NN), NN.bypassAuthState)
        }
        async function fO(NN) {
          const {
            auth: nN,
            user: eN
          } = NN;
          return ZN(eN, nN, "internal-error"), Ye(eN, new KO(NN), NN.bypassAuthState)
        }
        class rO {
          constructor(NN, nN, eN, tN) {
            let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = NN, this.resolver = eN, this.user = tN, this.bypassAuthState = ON, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(nN) ? nN : [nN]
          }
          execute() {
            return new Promise((async (NN, nN) => {
              this.pendingPromise = {
                resolve: NN,
                reject: nN
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (eN) {
                this.reject(eN)
              }
            }))
          }
          async onAuthEvent(NN) {
            const {
              urlResponse: nN,
              sessionId: eN,
              postBody: tN,
              tenantId: ON,
              error: VN,
              type: uN
            } = NN;
            if (VN) return void this.reject(VN);
            const KN = {
              auth: this.auth,
              requestUri: nN,
              sessionId: eN,
              tenantId: ON || void 0,
              postBody: tN || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(uN)(KN))
            } catch (HN) {
              this.reject(HN)
            }
          }
          onError(NN) {
            this.reject(NN)
          }
          getIdpTask(NN) {
            switch (NN) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return HO;
              case "linkViaPopup":
              case "linkViaRedirect":
                return fO;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return FO;
              default:
                YN(this.auth, "internal-error")
            }
          }
          resolve(NN) {
            GN(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(NN), this.unregisterAndCleanUp()
          }
          reject(NN) {
            GN(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(NN), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const dO = new yN(2e3, 1e4);
        async function LO(NN, nN, eN) {
          const tN = Mn(NN);
          iN(NN, nN, te);
          const ON = uO(tN, eN);
          return new TO(tN, "signInViaPopup", nN, ON).executeNotNull()
        }
        async function BO(NN, nN, eN) {
          const ON = (0, tN.E)(NN);
          iN(ON.auth, nN, te);
          const VN = uO(ON.auth, eN);
          return new TO(ON.auth, "reauthViaPopup", nN, VN, ON).executeNotNull()
        }
        async function jO(NN, nN, eN) {
          const ON = (0, tN.E)(NN);
          iN(ON.auth, nN, te);
          const VN = uO(ON.auth, eN);
          return new TO(ON.auth, "linkViaPopup", nN, VN, ON).executeNotNull()
        }
        class TO extends rO {
          constructor(NN, nN, eN, tN, ON) {
            super(NN, nN, tN, ON), this.provider = eN, this.authWindow = null, this.pollId = null, TO.currentPopupAction && TO.currentPopupAction.cancel(), TO.currentPopupAction = this
          }
          async executeNotNull() {
            const NN = await this.execute();
            return ZN(NN, this.auth, "internal-error"), NN
          }
          async onExecution() {
            GN(1 === this.filter.length, "Popup operations only handle one event");
            const NN = bt();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], NN), this.authWindow.associatedEvent = NN, this.resolver._originValidation(this.auth).catch((NN => {
              this.reject(NN)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (NN => {
              NN || this.reject(gN(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var NN;
            return (null === (NN = this.authWindow) || void 0 === NN ? void 0 : NN.associatedEvent) || null
          }
          cancel() {
            this.reject(gN(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, TO.currentPopupAction = null
          }
          pollUserCancellation() {
            const NN = () => {
              var nN, eN;
              (null === (eN = null === (nN = this.authWindow) || void 0 === nN ? void 0 : nN.window) || void 0 === eN ? void 0 : eN.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(gN(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(NN, dO.get())
            };
            NN()
          }
        }
        TO.currentPopupAction = null;
        const hO = "pendingRedirect",
          RO = new Map;
        class XO extends rO {
          constructor(NN, nN) {
            super(NN, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], nN, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let NN = RO.get(this.auth._key());
            if (!NN) {
              try {
                const nN = await async function(NN, nN) {
                  const eN = iO(nN),
                    tN = JO(NN);
                  if (!await tN._isAvailable()) return !1;
                  const ON = "true" === await tN._get(eN);
                  return await tN._remove(eN), ON
                }(this.resolver, this.auth) ? await super.execute() : null;
                NN = () => Promise.resolve(nN)
              } catch (nN) {
                NN = () => Promise.reject(nN)
              }
              RO.set(this.auth._key(), NN)
            }
            return this.bypassAuthState || RO.set(this.auth._key(), (() => Promise.resolve(null))), NN()
          }
          async onAuthEvent(NN) {
            if ("signInViaRedirect" === NN.type) return super.onAuthEvent(NN);
            if ("unknown" !== NN.type) {
              if (NN.eventId) {
                const nN = await this.auth._redirectUserForId(NN.eventId);
                if (nN) return this.user = nN, super.onAuthEvent(NN);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function YO(NN, nN) {
          return JO(NN)._set(iO(nN), "true")
        }

        function gO(NN, nN) {
          RO.set(NN._key(), nN)
        }

        function JO(NN) {
          return Vn(NN._redirectPersistence)
        }

        function iO(NN) {
          return Hn(hO, NN.config.apiKey, NN.name)
        }

        function wO(NN, nN, eN) {
          return async function(NN, nN, eN) {
            const tN = Mn(NN);
            iN(NN, nN, te), await tN._initializationPromise;
            const ON = uO(tN, eN);
            return await YO(ON, tN), ON._openRedirect(tN, nN, "signInViaRedirect")
          }(NN, nN, eN)
        }

        function ZO(NN, nN, eN) {
          return async function(NN, nN, eN) {
            const ON = (0, tN.E)(NN);
            iN(ON.auth, nN, te), await ON.auth._initializationPromise;
            const VN = uO(ON.auth, eN);
            await YO(VN, ON.auth);
            const uN = await cO(ON);
            return VN._openRedirect(ON.auth, nN, "reauthViaRedirect", uN)
          }(NN, nN, eN)
        }

        function bO(NN, nN, eN) {
          return async function(NN, nN, eN) {
            const ON = (0, tN.E)(NN);
            iN(ON.auth, nN, te), await ON.auth._initializationPromise;
            const VN = uO(ON.auth, eN);
            await ge(!1, ON, nN.providerId), await YO(VN, ON.auth);
            const uN = await cO(ON);
            return VN._openRedirect(ON.auth, nN, "linkViaRedirect", uN)
          }(NN, nN, eN)
        }
        async function GO(NN, nN) {
          return await Mn(NN)._initializationPromise, sO(NN, nN, !1)
        }
        async function sO(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const tN = Mn(NN),
            ON = uO(tN, nN),
            VN = new XO(tN, ON, eN),
            uN = await VN.execute();
          return uN && !eN && (delete uN.user._redirectEventId, await tN._persistUserIfCurrent(uN.user), await tN._setRedirectUser(null, nN)), uN
        }
        async function cO(NN) {
          const nN = bt(`${NN.uid}:::`);
          return NN._redirectEventId = nN, await NN.auth._setRedirectUser(NN), await NN.auth._persistUserIfCurrent(NN), nN
        }
        class oO {
          constructor(NN) {
            this.auth = NN, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(NN) {
            this.consumers.add(NN), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, NN) && (this.sendToConsumer(this.queuedRedirectEvent, NN), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(NN) {
            this.consumers.delete(NN)
          }
          onEvent(NN) {
            if (this.hasEventBeenHandled(NN)) return !1;
            let nN = !1;
            return this.consumers.forEach((eN => {
              this.isEventForConsumer(NN, eN) && (nN = !0, this.sendToConsumer(NN, eN), this.saveEventToCache(NN))
            })), this.hasHandledPotentialRedirect || ! function(NN) {
              switch (NN.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return CO(NN);
                default:
                  return !1
              }
            }(NN) || (this.hasHandledPotentialRedirect = !0, nN || (this.queuedRedirectEvent = NN, nN = !0)), nN
          }
          sendToConsumer(NN, nN) {
            var eN;
            if (NN.error && !CO(NN)) {
              const tN = (null === (eN = NN.error.code) || void 0 === eN ? void 0 : eN.split("auth/")[1]) || "internal-error";
              nN.onError(gN(this.auth, tN))
            } else nN.onAuthEvent(NN)
          }
          isEventForConsumer(NN, nN) {
            const eN = null === nN.eventId || !!NN.eventId && NN.eventId === nN.eventId;
            return nN.filter.includes(NN.type) && eN
          }
          hasEventBeenHandled(NN) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(yO(NN))
          }
          saveEventToCache(NN) {
            this.cachedEventUids.add(yO(NN)), this.lastProcessedEventTime = Date.now()
          }
        }

        function yO(NN) {
          return [NN.type, NN.eventId, NN.sessionId, NN.tenantId].filter((NN => NN)).join("-")
        }

        function CO(NN) {
          let {
            type: nN,
            error: eN
          } = NN;
          return "unknown" === nN && "auth/no-auth-event" === (null === eN || void 0 === eN ? void 0 : eN.code)
        }
        const MO = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          DO = /^https?/;
        async function pO(NN) {
          if (NN.config.emulator) return;
          const {
            authorizedDomains: nN
          } = await async function(NN) {
            return IN(NN, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(NN);
          for (const tN of nN) try {
            if (vO(tN)) return
          } catch (eN) {}
          YN(NN, "unauthorized-domain")
        }

        function vO(NN) {
          const nN = sN(),
            {
              protocol: eN,
              hostname: tN
            } = new URL(nN);
          if (NN.startsWith("chrome-extension://")) {
            const ON = new URL(NN);
            return "" === ON.hostname && "" === tN ? "chrome-extension:" === eN && NN.replace("chrome-extension://", "") === nN.replace("chrome-extension://", "") : "chrome-extension:" === eN && ON.hostname === tN
          }
          if (!DO.test(eN)) return !1;
          if (MO.test(NN)) return tN === NN;
          const ON = NN.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + ON + "|" + ON + ")$", "i").test(tN)
        }
        const IO = new yN(3e4, 6e4);

        function SO() {
          const NN = st().___jsl;
          if (null === NN || void 0 === NN ? void 0 : NN.H)
            for (const nN of Object.keys(NN.H))
              if (NN.H[nN].r = NN.H[nN].r || [], NN.H[nN].L = NN.H[nN].L || [], NN.H[nN].r = [...NN.H[nN].L], NN.CP)
                for (let eN = 0; eN < NN.CP.length; eN++) NN.CP[eN] = null
        }
        let kO = null;

        function UO(NN) {
          return kO = kO || function(NN) {
            return new Promise(((nN, eN) => {
              var tN, ON, VN;

              function uN() {
                SO(), gapi.load("gapi.iframes", {
                  callback: () => {
                    nN(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    SO(), eN(gN(NN, "network-request-failed"))
                  },
                  timeout: IO.get()
                })
              }
              if (null === (ON = null === (tN = st().gapi) || void 0 === tN ? void 0 : tN.iframes) || void 0 === ON ? void 0 : ON.Iframe) nN(gapi.iframes.getContext());
              else {
                if (!(null === (VN = st().gapi) || void 0 === VN ? void 0 : VN.load)) {
                  const nN = Gn("iframefcb");
                  return st()[nN] = () => {
                    gapi.load ? uN() : eN(gN(NN, "network-request-failed"))
                  }, bn(`https://apis.google.com/js/api.js?onload=${nN}`).catch((NN => eN(NN)))
                }
                uN()
              }
            })).catch((NN => {
              throw kO = null, NN
            }))
          }(NN), kO
        }
        const QO = new yN(5e3, 15e3),
          lO = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          xO = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function aO(NN) {
          const nN = NN.config;
          ZN(nN.authDomain, NN, "auth-domain-config-required");
          const eN = nN.emulator ? CN(nN, "emulator/auth/iframe") : `https://${NN.config.authDomain}/__/auth/iframe`,
            VN = {
              apiKey: nN.apiKey,
              appName: NN.name,
              v: ON.e
            },
            uN = xO.get(NN.config.apiHost);
          uN && (VN.eid = uN);
          const KN = NN._getFrameworks();
          return KN.length && (VN.fw = KN.join(",")), `${eN}?${(0,tN.ab)(VN).slice(1)}`
        }
        const PO = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class EO {
          constructor(NN) {
            this.window = NN, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (NN) {}
          }
        }

        function mO(NN, nN, eN) {
          let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const uN = Math.max((window.screen.availHeight - VN) / 2, 0).toString(),
            KN = Math.max((window.screen.availWidth - ON) / 2, 0).toString();
          let HN = "";
          const FN = Object.assign(Object.assign({}, PO), {
              width: ON.toString(),
              height: VN.toString(),
              top: uN,
              left: KN
            }),
            fN = (0, tN.I)().toLowerCase();
          eN && (HN = Ln(fN) ? "_blank" : eN), rn(fN) && (nN = nN || "http://localhost", FN.scrollbars = "yes");
          const rN = Object.entries(FN).reduce(((NN, nN) => {
            let [eN, tN] = nN;
            return `${NN}${eN}=${tN},`
          }), "");
          if (function() {
              var NN;
              return Rn(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tN.I)()) && !!(null === (NN = window.navigator) || void 0 === NN ? void 0 : NN.standalone)
            }(fN) && "_self" !== HN) return function(NN, nN) {
            const eN = document.createElement("a");
            eN.href = NN, eN.target = nN;
            const tN = document.createEvent("MouseEvent");
            tN.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), eN.dispatchEvent(tN)
          }(nN || "", HN), new EO(null);
          const dN = window.open(nN || "", HN, rN);
          ZN(dN, NN, "popup-blocked");
          try {
            dN.focus()
          } catch (LN) {}
          return new EO(dN)
        }
        const WO = "__/auth/handler",
          zO = "emulator/auth/handler",
          qO = encodeURIComponent("fac");
        async function AO(NN, nN, eN, VN, uN, KN) {
            ZN(NN.config.authDomain, NN, "auth-domain-config-required"), ZN(NN.config.apiKey, NN, "invalid-api-key");
            const HN = {
              apiKey: NN.config.apiKey,
              appName: NN.name,
              authType: eN,
              redirectUrl: VN,
              v: ON.e,
              eventId: uN
            };
            if (nN instanceof te) {
              nN.setDefaultLanguage(NN.languageCode), HN.providerId = nN.providerId || "", (0, tN.M)(nN.getCustomParameters()) || (HN.customParameters = JSON.stringify(nN.getCustomParameters()));
              for (const [NN, nN] of Object.entries(KN || {})) HN[NN] = nN
            }
            if (nN instanceof Oe) {
              const NN = nN.getScopes().filter((NN => "" !== NN));
              NN.length > 0 && (HN.scopes = NN.join(","))
            }
            NN.tenantId && (HN.tid = NN.tenantId);
            const FN = HN;
            for (const tN of Object.keys(FN)) void 0 === FN[tN] && delete FN[tN];
            const fN = await NN._getAppCheckToken(),
              rN = fN ? `#${qO}=${encodeURIComponent(fN)}` : "";
            return `${function(NN){let{config:nN}=NN;if(!nN.emulator)return`
            https: //${nN.authDomain}/${WO}`;return CN(nN,zO)}(NN)}?${(0,tN.ab)(FN).slice(1)}${rN}`}const NV="webStorageSupport";const nV=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=wt,this._completeRedirectFn=sO,this._overrideRedirectResult=gO}async _openPopup(NN,nN,eN,tN){var ON;GN(null===(ON=this.eventManagers[NN._key()])||void 0===ON?void 0:ON.manager,"_initialize() not called before _openPopup()");return mO(NN,await AO(NN,nN,eN,sN(),tN),bt())}async _openRedirect(NN,nN,eN,tN){await this._originValidation(NN);return function(NN){st().location.href=NN}(await AO(NN,nN,eN,sN(),tN)),new Promise((()=>{}))}_initialize(NN){const nN=NN._key();if(this.eventManagers[nN]){const{manager:NN,promise:eN}=this.eventManagers[nN];return NN?Promise.resolve(NN):(GN(eN,"If manager is not set, promise should be"),eN)}const eN=this.initAndGetManager(NN);return this.eventManagers[nN]={promise:eN},eN.catch((()=>{delete this.eventManagers[nN]})),eN}async initAndGetManager(NN){const nN=await async function(NN){const nN=await UO(NN),eN=st().gapi;return ZN(eN,NN,"internal-error"),nN.open({where:document.body,url:aO(NN),messageHandlersFilter:eN.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:lO,dontclear:!0},(nN=>new Promise((async(eN,tN)=>{await nN.restyle({setHideOnLeave:!1});const ON=gN(NN,"network-request-failed"),VN=st().setTimeout((()=>{tN(ON)}),QO.get());function uN(){st().clearTimeout(VN),eN(nN)}nN.ping(uN).then(uN,(()=>{tN(ON)}))}))))}(NN),eN=new oO(NN);return nN.register("authEvent",(nN=>{ZN(null===nN||void 0===nN?void 0:nN.authEvent,NN,"invalid-auth-event");return{status:eN.onEvent(nN.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[NN._key()]={manager:eN},this.iframes[NN._key()]=nN,eN}_isIframeWebStorageSupported(NN,nN){this.iframes[NN._key()].send(NV,{type:NV},(eN=>{var tN;const ON=null===(tN=null===eN||void 0===eN?void 0:eN[0])||void 0===tN?void 0:tN[NV];void 0!==ON&&nN(!!ON),YN(NN,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(NN){const nN=NN._key();return this.originValidationPromises[nN]||(this.originValidationPromises[nN]=pO(NN)),this.originValidationPromises[nN]}get _shouldInitProactively(){return Xn()||dn()||Rn()}};class eV{constructor(NN){this.factorId=NN}_process(NN,nN,eN){switch(nN.type){case"enroll":return this._finalizeEnroll(NN,nN.credential,eN);case"signin":return this._finalizeSignIn(NN,nN.credential);default:return bN("unexpected MultiFactorSessionType")}}}class tV extends eV{constructor(NN){super("phone"),this.credential=NN}static _fromCredential(NN){return new tV(NN)}_finalizeEnroll(NN,nN,eN){return function(NN,nN){return IN(NN,"POST","/v2/accounts/mfaEnrollment:finalize",vN(NN,nN))}(NN,{idToken:nN,displayName:eN,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(NN,nN){return function(NN,nN){return IN(NN,"POST","/v2/accounts/mfaSignIn:finalize",vN(NN,nN))}(NN,{mfaPendingCredential:nN,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class OV{constructor(){}static assertion(NN){return tV._fromCredential(NN)}}OV.FACTOR_ID="phone";class VV{static assertionForEnrollment(NN,nN){return uV._fromSecret(NN,nN)}static assertionForSignIn(NN,nN){return uV._fromEnrollmentId(NN,nN)}static async generateSecret(NN){const nN=NN;ZN("undefined"!==typeof nN.auth,"internal-error");const eN=await(tN=nN.auth,ON={idToken:nN.credential,totpEnrollmentInfo:{}},IN(tN,"POST","/v2/accounts/mfaEnrollment:start",vN(tN,ON)));var tN,ON;return KV._fromStartTotpMfaEnrollmentResponse(eN,nN.auth)}}VV.FACTOR_ID="totp";class uV extends eV{constructor(NN,nN,eN){super("totp"),this.otp=NN,this.enrollmentId=nN,this.secret=eN}static _fromSecret(NN,nN){return new uV(nN,void 0,NN)}static _fromEnrollmentId(NN,nN){return new uV(nN,NN)}async _finalizeEnroll(NN,nN,eN){return ZN("undefined"!==typeof this.secret,NN,"argument-error"),function(NN,nN){return IN(NN,"POST","/v2/accounts/mfaEnrollment:finalize",vN(NN,nN))}(NN,{idToken:nN,displayName:eN,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(NN,nN){ZN(void 0!==this.enrollmentId&&void 0!==this.otp,NN,"argument-error");const eN={verificationCode:this.otp};return function(NN,nN){return IN(NN,"POST","/v2/accounts/mfaSignIn:finalize",vN(NN,nN))}(NN,{mfaPendingCredential:nN,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:eN})}}class KV{constructor(NN,nN,eN,tN,ON,VN,uN){this.sessionInfo=VN,this.auth=uN,this.secretKey=NN,this.hashingAlgorithm=nN,this.codeLength=eN,this.codeIntervalSeconds=tN,this.enrollmentCompletionDeadline=ON}static _fromStartTotpMfaEnrollmentResponse(NN,nN){return new KV(NN.totpSessionInfo.sharedSecretKey,NN.totpSessionInfo.hashingAlgorithm,NN.totpSessionInfo.verificationCodeLength,NN.totpSessionInfo.periodSec,new Date(NN.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),NN.totpSessionInfo.sessionInfo,nN)}_makeTotpVerificationInfo(NN){return{sessionInfo:this.sessionInfo,verificationCode:NN}}generateQrCodeUrl(NN,nN){var eN;let tN=!1;return(HV(NN)||HV(nN))&&(tN=!0),tN&&(HV(NN)&&(NN=(null===(eN=this.auth.currentUser)||void 0===eN?void 0:eN.email)||"unknownuser"),HV(nN)&&(nN=this.auth.name)),`otpauth://totp/${nN}:${NN}?secret=${this.secretKey}&issuer=${nN}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function HV(NN){return"undefined"===typeof NN||0===(null===NN||void 0===NN?void 0:NN.length)}var FV="@firebase/auth",fV="0.23.2";class rV{constructor(NN){this.auth=NN,this.internalListeners=new Map}getUid(){var NN;return this.assertAuthConfigured(),(null===(NN=this.auth.currentUser)||void 0===NN?void 0:NN.uid)||null}async getToken(NN){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(NN)}}addAuthTokenListener(NN){if(this.assertAuthConfigured(),this.internalListeners.has(NN))return;const nN=this.auth.onIdTokenChanged((nN=>{NN((null===nN||void 0===nN?void 0:nN.stsTokenManager.accessToken)||null)}));this.internalListeners.set(NN,nN),this.updateProactiveRefresh()}removeAuthTokenListener(NN){this.assertAuthConfigured();const nN=this.internalListeners.get(NN);nN&&(this.internalListeners.delete(NN),nN(),this.updateProactiveRefresh())}assertAuthConfigured(){ZN(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const dV=(0,tN.C)("authIdTokenMaxAge")||300;let LV=null;const BV=NN=>async nN=>{const eN=nN&&await nN.getIdTokenResult(),tN=eN&&((new Date).getTime()-Date.parse(eN.issuedAtTime))/1e3;if(tN&&tN>dV)return;const ON=null===eN||void 0===eN?void 0:eN.token;LV!==ON&&(LV=ON,await fetch(NN,{method:ON?"POST":"DELETE",headers:ON?{Authorization:`Bearer ${ON}`}:{}}))};function jV(){let NN=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,ON.O)();const nN=(0,ON.D)(NN,"auth");if(nN.isInitialized())return nN.getImmediate();const eN=pn(NN,{popupRedirectResolver:nV,persistence:[kt,Jt,wt]}),VN=(0,tN.C)("authTokenSyncURL");if(VN){const NN=BV(VN);Kt(eN,NN,(()=>NN(eN.currentUser))),ut(eN,(nN=>NN(nN)))}const uN=(0,tN.A)("auth");return uN&&vn(eN,`http://${uN}`),eN}var TV;TV="Browser",(0,ON.H)(new KN.e("auth",((NN,nN)=>{let{options:eN}=nN;const tN=NN.getProvider("app").getImmediate(),ON=NN.getProvider("heartbeat"),VN=NN.getProvider("app-check-internal"),{apiKey:uN,authDomain:KN}=tN.options;ZN(uN&&!uN.includes(":"),"invalid-api-key",{appName:tN.name});const HN={apiKey:uN,authDomain:KN,clientPlatform:TV,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Yn(TV)},FN=new Cn(tN,ON,VN,HN);return function(NN,nN){const eN=(null===nN||void 0===nN?void 0:nN.persistence)||[],tN=(Array.isArray(eN)?eN:[eN]).map(Vn);(null===nN||void 0===nN?void 0:nN.errorMap)&&NN._updateErrorMap(nN.errorMap),NN._initializeWithPersistence(tN,null===nN||void 0===nN?void 0:nN.popupRedirectResolver)}(FN,eN),FN}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((NN,nN,eN)=>{NN.getProvider("auth-internal").initialize()}))),(0,ON.H)(new KN.e("auth-internal",(NN=>(NN=>new rV(NN))(Mn(NN.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,ON.T)(FV,fV,function(NN){switch(NN){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(TV)),(0,ON.T)(FV,fV,"esm2017")}};Object.freeze(modules);for(const NN in modules)Object.freeze(modules[NN]);