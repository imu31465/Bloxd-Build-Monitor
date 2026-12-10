/*! For license information please see b4ruis.307.f88364ac.chunk.js.LICENSE.txt */
export const id = 307;
export const ids = [307];
export const modules = {
    41853: (ff, tf, If) => {
        If.r(tf), If.d(tf, {
          ActionCodeOperation: () => zf,
          ActionCodeURL: () => fI,
          AuthCredential: () => Nt,
          AuthErrorCodes: () => wf,
          EmailAuthCredential: () => qt,
          EmailAuthProvider: () => II,
          FacebookAuthProvider: () => nI,
          FactorId: () => af,
          GithubAuthProvider: () => aI,
          GoogleAuthProvider: () => EI,
          OAuthCredential: () => pt,
          OAuthProvider: () => LI,
          OperationType: () => Df,
          PhoneAuthCredential: () => Ht,
          PhoneAuthProvider: () => ee,
          PhoneMultiFactorGenerator: () => bL,
          ProviderId: () => df,
          RecaptchaVerifier: () => pb,
          SAMLAuthProvider: () => cI,
          SignInMethod: () => sf,
          TotpMultiFactorGenerator: () => eL,
          TotpSecret: () => nL,
          TwitterAuthProvider: () => sI,
          applyActionCode: () => RI,
          beforeAuthStateChanged: () => Eb,
          browserLocalPersistence: () => Tb,
          browserPopupRedirectResolver: () => fL,
          browserSessionPersistence: () => kb,
          checkActionCode: () => PI,
          confirmPasswordReset: () => jI,
          connectAuthEmulator: () => mt,
          createUserWithEmailAndPassword: () => mI,
          debugErrorMap: () => Xf,
          deleteUser: () => Db,
          fetchSignInMethodsForEmail: () => ZI,
          getAdditionalUserInfo: () => bb,
          getAuth: () => uL,
          getIdToken: () => Wf,
          getIdTokenResult: () => qf,
          getMultiFactorResolver: () => Xb,
          getRedirectResult: () => le,
          inMemoryPersistence: () => ct,
          indexedDBLocalPersistence: () => vb,
          initializeAuth: () => yt,
          initializeRecaptchaConfig: () => Lb,
          isSignInWithEmailLink: () => NI,
          linkWithCredential: () => KI,
          linkWithPhoneNumber: () => fe,
          linkWithPopup: () => ue,
          linkWithRedirect: () => Ke,
          multiFactor: () => wb,
          onAuthStateChanged: () => ab,
          onIdTokenChanged: () => nb,
          parseActionCodeURL: () => tI,
          prodErrorMap: () => of,
          reauthenticateWithCredential: () => lI,
          reauthenticateWithPhoneNumber: () => te,
          reauthenticateWithPopup: () => ze,
          reauthenticateWithRedirect: () => ke,
          reload: () => It,
          sendEmailVerification: () => xI,
          sendPasswordResetEmail: () => VI,
          sendSignInLinkToEmail: () => vI,
          setPersistence: () => eb,
          signInAnonymously: () => XI,
          signInWithCredential: () => kI,
          signInWithCustomToken: () => BI,
          signInWithEmailAndPassword: () => hI,
          signInWithEmailLink: () => GI,
          signInWithPhoneNumber: () => Hb,
          signInWithPopup: () => De,
          signInWithRedirect: () => Oe,
          signOut: () => sb,
          unlink: () => UI,
          updateCurrentUser: () => cb,
          updateEmail: () => WI,
          updatePassword: () => qI,
          updatePhoneNumber: () => be,
          updateProfile: () => MI,
          useDeviceLanguage: () => db,
          verifyBeforeUpdateEmail: () => iI,
          verifyPasswordResetCode: () => yI
        });
        var bf = If(41835),
          ef = If(41823);

        function Lf(ff, tf) {
          var If = {};
          for (var bf in ff) Object.prototype.hasOwnProperty.call(ff, bf) && tf.indexOf(bf) < 0 && (If[bf] = ff[bf]);
          if (null != ff && "function" === typeof Object.getOwnPropertySymbols) {
            var ef = 0;
            for (bf = Object.getOwnPropertySymbols(ff); ef < bf.length; ef++) tf.indexOf(bf[ef]) < 0 && Object.prototype.propertyIsEnumerable.call(ff, bf[ef]) && (If[bf[ef]] = ff[bf[ef]])
          }
          return If
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var nf = If(41843),
          Ef = If(41826);
        const af = {
            PHONE: "phone",
            TOTP: "totp"
          },
          df = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          sf = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Df = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          zf = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function uf() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Xf = function() {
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
          of = uf,
          Cf = new bf.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          wf = {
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
          Uf = new nf.g("@firebase/auth");

        function Jf(ff) {
          if (Uf.logLevel <= nf.d.ERROR) {
            for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
            Uf.error(`Auth (${ef.g}): ${ff}`, ...If)
          }
        }

        function rf(ff) {
          for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
          throw Kf(ff, ...If)
        }

        function Tf(ff) {
          for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
          return Kf(ff, ...If)
        }

        function Of(ff, tf, If) {
          const ef = Object.assign(Object.assign({}, of()), {
            [tf]: If
          });
          return new bf.f("auth", "Firebase", ef).create(tf, {
            appName: ff.name
          })
        }

        function kf(ff, tf, If) {
          if (!(tf instanceof If)) throw If.name !== tf.constructor.name && rf(ff, "argument-error"), Of(ff, "argument-error", `Type of ${tf.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Kf(ff) {
          for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
          if ("string" !== typeof ff) {
            const tf = If[0],
              bf = [...If.slice(1)];
            return bf[0] && (bf[0].appName = ff.name), ff._errorFactory.create(tf, ...bf)
          }
          return Cf.create(ff, ...If)
        }

        function lf(ff, tf) {
          if (!ff) {
            for (var If = arguments.length, bf = new Array(If > 2 ? If - 2 : 0), ef = 2; ef < If; ef++) bf[ef - 2] = arguments[ef];
            throw Kf(tf, ...bf)
          }
        }

        function Bf(ff) {
          const tf = "INTERNAL ASSERTION FAILED: " + ff;
          throw Jf(tf), new Error(tf)
        }

        function Qf(ff, tf) {
          ff || Bf(tf)
        }

        function Yf() {
          var ff;
          return "undefined" !== typeof self && (null === (ff = self.location) || void 0 === ff ? void 0 : ff.href) || ""
        }

        function Af() {
          return "http:" === Sf() || "https:" === Sf()
        }

        function Sf() {
          var ff;
          return "undefined" !== typeof self && (null === (ff = self.location) || void 0 === ff ? void 0 : ff.protocol) || null
        }
        class Vf {
          constructor(ff, tf) {
            this.shortDelay = ff, this.longDelay = tf, Qf(tf > ff, "Short delay should be less than long delay!"), this.isMobile = (0, bf.V)() || (0, bf.W)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Af() || (0, bf.K)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function jf(ff, tf) {
          Qf(ff.emulator, "Emulator should always be set here");
          const {
            url: If
          } = ff.emulator;
          return tf ? `${If}${tf.startsWith("/")?tf.slice(1):tf}` : If
        }
        class Rf {
          static initialize(ff, tf, If) {
            this.fetchImpl = ff, tf && (this.headersImpl = tf), If && (this.responseImpl = If)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Bf("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Bf("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Bf("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Pf = {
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
          yf = new Vf(3e4, 6e4);

        function mf(ff, tf) {
          return ff.tenantId && !tf.tenantId ? Object.assign(Object.assign({}, tf), {
            tenantId: ff.tenantId
          }) : tf
        }
        async function hf(ff, tf, If, ef) {
          return vf(ff, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Lf = {},
              nf = {};
            ef && ("GET" === tf ? nf = ef : Lf = {
              body: JSON.stringify(ef)
            });
            const Ef = (0, bf._)(Object.assign({
                key: ff.config.apiKey
              }, nf)).slice(1),
              af = await ff._getAdditionalHeaders();
            return af["Content-Type"] = "application/json", ff.languageCode && (af["X-Firebase-Locale"] = ff.languageCode), Rf.fetch()(Gf(ff, ff.config.apiHost, If, Ef), Object.assign({
              method: tf,
              headers: af,
              referrerPolicy: "no-referrer"
            }, Lf))
          }))
        }
        async function vf(ff, tf, If) {
          ff._canInitEmulator = !1;
          const ef = Object.assign(Object.assign({}, Pf), tf);
          try {
            const tf = new Zf(ff),
              bf = await Promise.race([If(), tf.promise]);
            tf.clearNetworkTimeout();
            const Lf = await bf.json();
            if ("needConfirmation" in Lf) throw xf(ff, "account-exists-with-different-credential", Lf);
            if (bf.ok && !("errorMessage" in Lf)) return Lf;
            {
              const tf = bf.ok ? Lf.errorMessage : Lf.error.message,
                [If, nf] = tf.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === If) throw xf(ff, "credential-already-in-use", Lf);
              if ("EMAIL_EXISTS" === If) throw xf(ff, "email-already-in-use", Lf);
              if ("USER_DISABLED" === If) throw xf(ff, "user-disabled", Lf);
              const Ef = ef[If] || If.toLowerCase().replace(/[_\s]+/g, "-");
              if (nf) throw Of(ff, Ef, nf);
              rf(ff, Ef)
            }
          } catch (Lf) {
            if (Lf instanceof bf.j) throw Lf;
            rf(ff, "network-request-failed", {
              message: String(Lf)
            })
          }
        }
        async function Nf(ff, tf, If, bf) {
          let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Lf = await hf(ff, tf, If, bf, ef);
          return "mfaPendingCredential" in Lf && rf(ff, "multi-factor-auth-required", {
            _serverResponse: Lf
          }), Lf
        }

        function Gf(ff, tf, If, bf) {
          const ef = `${tf}${If}?${bf}`;
          return ff.config.emulator ? jf(ff.config, ef) : `${ff.config.apiScheme}://${ef}`
        }
        class Zf {
          constructor(ff) {
            this.auth = ff, this.timer = null, this.promise = new Promise(((ff, tf) => {
              this.timer = setTimeout((() => tf(Tf(this.auth, "network-request-failed"))), yf.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function xf(ff, tf, If) {
          const bf = {
            appName: ff.name
          };
          If.email && (bf.email = If.email), If.phoneNumber && (bf.phoneNumber = If.phoneNumber);
          const ef = Tf(ff, tf, bf);
          return ef.customData._tokenResponse = If, ef
        }

        function Mf(ff) {
          if (ff) try {
            const tf = new Date(Number(ff));
            if (!isNaN(tf.getTime())) return tf.toUTCString()
          } catch (tf) {}
        }

        function Wf(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, bf.I)(ff).getIdToken(tf)
        }
        async function qf(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const If = (0, bf.I)(ff),
            ef = await If.getIdToken(tf),
            Lf = pf(ef);
          lf(Lf && Lf.exp && Lf.auth_time && Lf.iat, If.auth, "internal-error");
          const nf = "object" === typeof Lf.firebase ? Lf.firebase : void 0,
            Ef = null === nf || void 0 === nf ? void 0 : nf.sign_in_provider;
          return {
            claims: Lf,
            token: ef,
            authTime: Mf(gf(Lf.auth_time)),
            issuedAtTime: Mf(gf(Lf.iat)),
            expirationTime: Mf(gf(Lf.exp)),
            signInProvider: Ef || null,
            signInSecondFactor: (null === nf || void 0 === nf ? void 0 : nf.sign_in_second_factor) || null
          }
        }

        function gf(ff) {
          return 1e3 * Number(ff)
        }

        function pf(ff) {
          const [tf, If, ef] = ff.split(".");
          if (void 0 === tf || void 0 === If || void 0 === ef) return Jf("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ff = (0, bf.o)(If);
            return ff ? JSON.parse(ff) : (Jf("Failed to decode base64 JWT payload"), null)
          } catch (Lf) {
            return Jf("Caught error parsing JWT payload as JSON", null === Lf || void 0 === Lf ? void 0 : Lf.toString()), null
          }
        }
        async function Ff(ff, tf) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return tf;
          try {
            return await tf
          } catch (If) {
            throw If instanceof bf.j && function(ff) {
              let {
                code: tf
              } = ff;
              return "auth/user-disabled" === tf || "auth/user-token-expired" === tf
            }(If) && ff.auth.currentUser === ff && await ff.auth.signOut(), If
          }
        }
        class Hf {
          constructor(ff) {
            this.user = ff, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(ff) {
            var tf;
            if (ff) {
              const ff = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ff
            } {
              this.errorBackoff = 3e4;
              const ff = (null !== (tf = this.user.stsTokenManager.expirationTime) && void 0 !== tf ? tf : 0) - Date.now() - 3e5;
              return Math.max(0, ff)
            }
          }
          schedule() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const tf = this.getInterval(ff);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), tf)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (ff) {
              return void("auth/network-request-failed" === (null === ff || void 0 === ff ? void 0 : ff.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class ft {
          constructor(ff, tf) {
            this.createdAt = ff, this.lastLoginAt = tf, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Mf(this.lastLoginAt), this.creationTime = Mf(this.createdAt)
          }
          _copy(ff) {
            this.createdAt = ff.createdAt, this.lastLoginAt = ff.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function tt(ff) {
          var tf;
          const If = ff.auth,
            bf = await ff.getIdToken(),
            ef = await Ff(ff, async function(ff, tf) {
              return hf(ff, "POST", "/v1/accounts:lookup", tf)
            }(If, {
              idToken: bf
            }));
          lf(null === ef || void 0 === ef ? void 0 : ef.users.length, If, "internal-error");
          const nf = ef.users[0];
          ff._notifyReloadListener(nf);
          const Ef = (null === (tf = nf.providerUserInfo) || void 0 === tf ? void 0 : tf.length) ? nf.providerUserInfo.map((ff => {
            var {
              providerId: tf
            } = ff, If = Lf(ff, ["providerId"]);
            return {
              providerId: tf,
              uid: If.rawId || "",
              displayName: If.displayName || null,
              email: If.email || null,
              phoneNumber: If.phoneNumber || null,
              photoURL: If.photoUrl || null
            }
          })) : [];
          const af = (df = ff.providerData, sf = Ef, [...df.filter((ff => !sf.some((tf => tf.providerId === ff.providerId)))), ...sf]);
          var df, sf;
          const Df = ff.isAnonymous,
            zf = !(ff.email && nf.passwordHash) && !(null === af || void 0 === af ? void 0 : af.length),
            uf = !!Df && zf,
            Xf = {
              uid: nf.localId,
              displayName: nf.displayName || null,
              photoURL: nf.photoUrl || null,
              email: nf.email || null,
              emailVerified: nf.emailVerified || !1,
              phoneNumber: nf.phoneNumber || null,
              tenantId: nf.tenantId || null,
              providerData: af,
              metadata: new ft(nf.createdAt, nf.lastLoginAt),
              isAnonymous: uf
            };
          Object.assign(ff, Xf)
        }
        async function It(ff) {
          const tf = (0, bf.I)(ff);
          await tt(tf), await tf.auth._persistUserIfCurrent(tf), tf.auth._notifyListenersIfCurrent(tf)
        }
        class bt {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ff) {
            lf(ff.idToken, "internal-error"), lf("undefined" !== typeof ff.idToken, "internal-error"), lf("undefined" !== typeof ff.refreshToken, "internal-error");
            const tf = "expiresIn" in ff && "undefined" !== typeof ff.expiresIn ? Number(ff.expiresIn) : function(ff) {
              const tf = pf(ff);
              return lf(tf, "internal-error"), lf("undefined" !== typeof tf.exp, "internal-error"), lf("undefined" !== typeof tf.iat, "internal-error"), Number(tf.exp) - Number(tf.iat)
            }(ff.idToken);
            this.updateTokensAndExpiration(ff.idToken, ff.refreshToken, tf)
          }
          async getToken(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return lf(!this.accessToken || this.refreshToken, ff, "user-token-expired"), tf || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ff, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ff, tf) {
            const {
              accessToken: If,
              refreshToken: ef,
              expiresIn: Lf
            } = await async function(ff, tf) {
              const If = await vf(ff, {}, (async () => {
                const If = (0, bf._)({
                    grant_type: "refresh_token",
                    refresh_token: tf
                  }).slice(1),
                  {
                    tokenApiHost: ef,
                    apiKey: Lf
                  } = ff.config,
                  nf = Gf(ff, ef, "/v1/token", `key=${Lf}`),
                  Ef = await ff._getAdditionalHeaders();
                return Ef["Content-Type"] = "application/x-www-form-urlencoded", Rf.fetch()(nf, {
                  method: "POST",
                  headers: Ef,
                  body: If
                })
              }));
              return {
                accessToken: If.access_token,
                expiresIn: If.expires_in,
                refreshToken: If.refresh_token
              }
            }(ff, tf);
            this.updateTokensAndExpiration(If, ef, Number(Lf))
          }
          updateTokensAndExpiration(ff, tf, If) {
            this.refreshToken = tf || null, this.accessToken = ff || null, this.expirationTime = Date.now() + 1e3 * If
          }
          static fromJSON(ff, tf) {
            const {
              refreshToken: If,
              accessToken: bf,
              expirationTime: ef
            } = tf, Lf = new bt;
            return If && (lf("string" === typeof If, "internal-error", {
              appName: ff
            }), Lf.refreshToken = If), bf && (lf("string" === typeof bf, "internal-error", {
              appName: ff
            }), Lf.accessToken = bf), ef && (lf("number" === typeof ef, "internal-error", {
              appName: ff
            }), Lf.expirationTime = ef), Lf
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(ff) {
            this.accessToken = ff.accessToken, this.refreshToken = ff.refreshToken, this.expirationTime = ff.expirationTime
          }
          _clone() {
            return Object.assign(new bt, this.toJSON())
          }
          _performRefresh() {
            return Bf("not implemented")
          }
        }

        function et(ff, tf) {
          lf("string" === typeof ff || "undefined" === typeof ff, "internal-error", {
            appName: tf
          })
        }
        class Lt {
          constructor(ff) {
            var {
              uid: tf,
              auth: If,
              stsTokenManager: bf
            } = ff, ef = Lf(ff, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Hf(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = tf, this.auth = If, this.stsTokenManager = bf, this.accessToken = bf.accessToken, this.displayName = ef.displayName || null, this.email = ef.email || null, this.emailVerified = ef.emailVerified || !1, this.phoneNumber = ef.phoneNumber || null, this.photoURL = ef.photoURL || null, this.isAnonymous = ef.isAnonymous || !1, this.tenantId = ef.tenantId || null, this.providerData = ef.providerData ? [...ef.providerData] : [], this.metadata = new ft(ef.createdAt || void 0, ef.lastLoginAt || void 0)
          }
          async getIdToken(ff) {
            const tf = await Ff(this, this.stsTokenManager.getToken(this.auth, ff));
            return lf(tf, this.auth, "internal-error"), this.accessToken !== tf && (this.accessToken = tf, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), tf
          }
          getIdTokenResult(ff) {
            return qf(this, ff)
          }
          reload() {
            return It(this)
          }
          _assign(ff) {
            this !== ff && (lf(this.uid === ff.uid, this.auth, "internal-error"), this.displayName = ff.displayName, this.photoURL = ff.photoURL, this.email = ff.email, this.emailVerified = ff.emailVerified, this.phoneNumber = ff.phoneNumber, this.isAnonymous = ff.isAnonymous, this.tenantId = ff.tenantId, this.providerData = ff.providerData.map((ff => Object.assign({}, ff))), this.metadata._copy(ff.metadata), this.stsTokenManager._assign(ff.stsTokenManager))
          }
          _clone(ff) {
            const tf = new Lt(Object.assign(Object.assign({}, this), {
              auth: ff,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return tf.metadata._copy(this.metadata), tf
          }
          _onReload(ff) {
            lf(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ff, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(ff) {
            this.reloadListener ? this.reloadListener(ff) : this.reloadUserInfo = ff
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              If = !1;
            ff.idToken && ff.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ff), If = !0), tf && await tt(this), await this.auth._persistUserIfCurrent(this), If && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ff = await this.getIdToken();
            return await Ff(this, async function(ff, tf) {
              return hf(ff, "POST", "/v1/accounts:delete", tf)
            }(this.auth, {
              idToken: ff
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
              providerData: this.providerData.map((ff => Object.assign({}, ff))),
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
          static _fromJSON(ff, tf) {
            var If, bf, ef, Lf, nf, Ef, af, df;
            const sf = null !== (If = tf.displayName) && void 0 !== If ? If : void 0,
              Df = null !== (bf = tf.email) && void 0 !== bf ? bf : void 0,
              zf = null !== (ef = tf.phoneNumber) && void 0 !== ef ? ef : void 0,
              uf = null !== (Lf = tf.photoURL) && void 0 !== Lf ? Lf : void 0,
              Xf = null !== (nf = tf.tenantId) && void 0 !== nf ? nf : void 0,
              of = null !== (Ef = tf._redirectEventId) && void 0 !== Ef ? Ef : void 0,
              Cf = null !== (af = tf.createdAt) && void 0 !== af ? af : void 0,
              wf = null !== (df = tf.lastLoginAt) && void 0 !== df ? df : void 0,
              {
                uid: Uf,
                emailVerified: Jf,
                isAnonymous: rf,
                providerData: Tf,
                stsTokenManager: Of
              } = tf;
            lf(Uf && Of, ff, "internal-error");
            const kf = bt.fromJSON(this.name, Of);
            lf("string" === typeof Uf, ff, "internal-error"), et(sf, ff.name), et(Df, ff.name), lf("boolean" === typeof Jf, ff, "internal-error"), lf("boolean" === typeof rf, ff, "internal-error"), et(zf, ff.name), et(uf, ff.name), et(Xf, ff.name), et(of, ff.name), et(Cf, ff.name), et(wf, ff.name);
            const Kf = new Lt({
              uid: Uf,
              auth: ff,
              email: Df,
              emailVerified: Jf,
              displayName: sf,
              isAnonymous: rf,
              photoURL: uf,
              phoneNumber: zf,
              tenantId: Xf,
              stsTokenManager: kf,
              createdAt: Cf,
              lastLoginAt: wf
            });
            return Tf && Array.isArray(Tf) && (Kf.providerData = Tf.map((ff => Object.assign({}, ff)))), of && (Kf._redirectEventId = of), Kf
          }
          static async _fromIdTokenResponse(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const bf = new bt;
            bf.updateFromServerResponse(tf);
            const ef = new Lt({
              uid: tf.localId,
              auth: ff,
              stsTokenManager: bf,
              isAnonymous: If
            });
            return await tt(ef), ef
          }
        }
        const nt = new Map;

        function Et(ff) {
          Qf(ff instanceof Function, "Expected a class definition");
          let tf = nt.get(ff);
          return tf ? (Qf(tf instanceof ff, "Instance stored in cache mismatched with class"), tf) : (tf = new ff, nt.set(ff, tf), tf)
        }
        class dt {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ff, tf) {
            this.storage[ff] = tf
          }
          async _get(ff) {
            const tf = this.storage[ff];
            return void 0 === tf ? null : tf
          }
          async _remove(ff) {
            delete this.storage[ff]
          }
          _addListener(ff, tf) {}
          _removeListener(ff, tf) {}
        }
        dt.type = "NONE";
        const ct = dt;

        function st(ff, tf, If) {
          return `firebase:${ff}:${tf}:${If}`
        }
        class Dt {
          constructor(ff, tf, If) {
            this.persistence = ff, this.auth = tf, this.userKey = If;
            const {
              config: bf,
              name: ef
            } = this.auth;
            this.fullUserKey = st(this.userKey, bf.apiKey, ef), this.fullPersistenceKey = st("persistence", bf.apiKey, ef), this.boundEventHandler = tf._onStorageEvent.bind(tf), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ff) {
            return this.persistence._set(this.fullUserKey, ff.toJSON())
          }
          async getCurrentUser() {
            const ff = await this.persistence._get(this.fullUserKey);
            return ff ? Lt._fromJSON(this.auth, ff) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ff) {
            if (this.persistence === ff) return;
            const tf = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ff, tf ? this.setCurrentUser(tf) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!tf.length) return new Dt(Et(ct), ff, If);
            const bf = (await Promise.all(tf.map((async ff => {
              if (await ff._isAvailable()) return ff
            })))).filter((ff => ff));
            let ef = bf[0] || Et(ct);
            const Lf = st(If, ff.config.apiKey, ff.name);
            let nf = null;
            for (const df of tf) try {
              const tf = await df._get(Lf);
              if (tf) {
                const If = Lt._fromJSON(ff, tf);
                df !== ef && (nf = If), ef = df;
                break
              }
            } catch (af) {}
            const Ef = bf.filter((ff => ff._shouldAllowMigration));
            return ef._shouldAllowMigration && Ef.length ? (ef = Ef[0], nf && await ef._set(Lf, nf.toJSON()), await Promise.all(tf.map((async ff => {
              if (ff !== ef) try {
                await ff._remove(Lf)
              } catch (af) {}
            }))), new Dt(ef, ff, If)) : new Dt(ef, ff, If)
          }
        }

        function zt(ff) {
          const tf = ff.toLowerCase();
          if (tf.includes("opera/") || tf.includes("opr/") || tf.includes("opios/")) return "Opera";
          if (Ct(tf)) return "IEMobile";
          if (tf.includes("msie") || tf.includes("trident/")) return "IE";
          if (tf.includes("edge/")) return "Edge";
          if (ut(tf)) return "Firefox";
          if (tf.includes("silk/")) return "Silk";
          if (Ut(tf)) return "Blackberry";
          if (Jt(tf)) return "Webos";
          if (Xt(tf)) return "Safari";
          if ((tf.includes("chrome/") || ot(tf)) && !tf.includes("edge/")) return "Chrome";
          if (wt(tf)) return "Android";
          {
            const tf = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              If = ff.match(tf);
            if (2 === (null === If || void 0 === If ? void 0 : If.length)) return If[1]
          }
          return "Other"
        }

        function ut() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.J)();
          return /firefox\//i.test(ff)
        }

        function Xt() {
          const ff = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.J)()).toLowerCase();
          return ff.includes("safari/") && !ff.includes("chrome/") && !ff.includes("crios/") && !ff.includes("android")
        }

        function ot() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.J)();
          return /crios\//i.test(ff)
        }

        function Ct() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.J)();
          return /iemobile/i.test(ff)
        }

        function wt() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.J)();
          return /android/i.test(ff)
        }

        function Ut() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.J)();
          return /blackberry/i.test(ff)
        }

        function Jt() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.J)();
          return /webos/i.test(ff)
        }

        function rt() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.J)();
          return /iphone|ipad|ipod/i.test(ff) || /macintosh/i.test(ff) && /mobile/i.test(ff)
        }

        function Tt() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.J)();
          return rt(ff) || wt(ff) || Jt(ff) || Ut(ff) || /windows phone/i.test(ff) || Ct(ff)
        }

        function Ot(ff) {
          let tf, If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ff) {
            case "Browser":
              tf = zt((0, bf.J)());
              break;
            case "Worker":
              tf = `${zt((0,bf.J)())}-${ff}`;
              break;
            default:
              tf = ff
          }
          const Lf = If.length ? If.join(",") : "FirebaseCore-web";
          return `${tf}/JsCore/${ef.g}/${Lf}`
        }
        async function kt(ff, tf) {
          return hf(ff, "GET", "/v2/recaptchaConfig", mf(ff, tf))
        }

        function Kt(ff) {
          return void 0 !== ff && void 0 !== ff.getResponse
        }

        function lt(ff) {
          return void 0 !== ff && void 0 !== ff.enterprise
        }
        class Bt {
          constructor(ff) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ff.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ff.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ff.recaptchaEnforcementState.some((ff => "EMAIL_PASSWORD_PROVIDER" === ff.provider && "OFF" !== ff.enforcementState))
          }
        }

        function Qt(ff) {
          return new Promise(((tf, If) => {
            const bf = document.createElement("script");
            bf.setAttribute("src", ff), bf.onload = tf, bf.onerror = ff => {
                const tf = Tf("internal-error");
                tf.customData = ff, If(tf)
              }, bf.type = "text/javascript", bf.charset = "UTF-8",
              function() {
                var ff, tf;
                return null !== (tf = null === (ff = document.getElementsByTagName("head")) || void 0 === ff ? void 0 : ff[0]) && void 0 !== tf ? tf : document
              }().appendChild(bf)
          }))
        }

        function Yt(ff) {
          return `__${ff}${Math.floor(1e6*Math.random())}`
        }
        class At {
          constructor(ff) {
            this.type = "recaptcha-enterprise", this.auth = Rt(ff)
          }
          async verify() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function If(tf, If, bf) {
              const ef = window.grecaptcha;
              lt(ef) ? ef.enterprise.ready((() => {
                ef.enterprise.execute(tf, {
                  action: ff
                }).then((ff => {
                  If(ff)
                })).catch((() => {
                  If("NO_RECAPTCHA")
                }))
              })) : bf(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ff, bf) => {
              (async function(ff) {
                if (!tf) {
                  if (null == ff.tenantId && null != ff._agentRecaptchaConfig) return ff._agentRecaptchaConfig.siteKey;
                  if (null != ff.tenantId && void 0 !== ff._tenantRecaptchaConfigs[ff.tenantId]) return ff._tenantRecaptchaConfigs[ff.tenantId].siteKey
                }
                return new Promise((async (tf, If) => {
                  kt(ff, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((bf => {
                    if (void 0 !== bf.recaptchaKey) {
                      const If = new Bt(bf);
                      return null == ff.tenantId ? ff._agentRecaptchaConfig = If : ff._tenantRecaptchaConfigs[ff.tenantId] = If, tf(If.siteKey)
                    }
                    If(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ff => {
                    If(ff)
                  }))
                }))
              })(this.auth).then((ef => {
                if (!tf && lt(window.grecaptcha)) If(ef, ff, bf);
                else {
                  if ("undefined" === typeof window) return void bf(new Error("RecaptchaVerifier is only supported in browser"));
                  Qt("https://www.google.com/recaptcha/enterprise.js?render=" + ef).then((() => {
                    If(ef, ff, bf)
                  })).catch((ff => {
                    bf(ff)
                  }))
                }
              })).catch((ff => {
                bf(ff)
              }))
            }))
          }
        }
        async function St(ff, tf, If) {
          let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const ef = new At(ff);
          let Lf;
          try {
            Lf = await ef.verify(If)
          } catch (Ef) {
            Lf = await ef.verify(If, !0)
          }
          const nf = Object.assign({}, tf);
          return bf ? Object.assign(nf, {
            captchaResp: Lf
          }) : Object.assign(nf, {
            captchaResponse: Lf
          }), Object.assign(nf, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(nf, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), nf
        }
        class Vt {
          constructor(ff) {
            this.auth = ff, this.queue = []
          }
          pushCallback(ff, tf) {
            const If = tf => new Promise(((If, bf) => {
              try {
                If(ff(tf))
              } catch (ef) {
                bf(ef)
              }
            }));
            If.onAbort = tf, this.queue.push(If);
            const bf = this.queue.length - 1;
            return () => {
              this.queue[bf] = () => Promise.resolve()
            }
          }
          async runMiddleware(ff) {
            if (this.auth.currentUser === ff) return;
            const tf = [];
            try {
              for (const If of this.queue) await If(ff), If.onAbort && tf.push(If.onAbort)
            } catch (If) {
              tf.reverse();
              for (const ff of tf) try {
                ff()
              } catch (bf) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === If || void 0 === If ? void 0 : If.message
              })
            }
          }
        }
        class jt {
          constructor(ff, tf, If, bf) {
            this.app = ff, this.heartbeatServiceProvider = tf, this.appCheckServiceProvider = If, this.config = bf, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Pt(this), this.idTokenSubscription = new Pt(this), this.beforeStateQueue = new Vt(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Cf, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ff.name, this.clientVersion = bf.sdkClientVersion
          }
          _initializeWithPersistence(ff, tf) {
            return tf && (this._popupRedirectResolver = Et(tf)), this._initializationPromise = this.queue((async () => {
              var If, bf;
              if (!this._deleted && (this.persistenceManager = await Dt.create(this, ff), !this._deleted)) {
                if (null === (If = this._popupRedirectResolver) || void 0 === If ? void 0 : If._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (ef) {}
                await this.initializeCurrentUser(tf), this.lastNotifiedUid = (null === (bf = this.currentUser) || void 0 === bf ? void 0 : bf.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ff = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ff ? this.currentUser && ff && this.currentUser.uid === ff.uid ? (this._currentUser._assign(ff), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ff, !0) : void 0
          }
          async initializeCurrentUser(ff) {
            var tf;
            const If = await this.assertedPersistence.getCurrentUser();
            let bf = If,
              ef = !1;
            if (ff && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const If = null === (tf = this.redirectUser) || void 0 === tf ? void 0 : tf._redirectEventId,
                Lf = null === bf || void 0 === bf ? void 0 : bf._redirectEventId,
                nf = await this.tryRedirectSignIn(ff);
              If && If !== Lf || !(null === nf || void 0 === nf ? void 0 : nf.user) || (bf = nf.user, ef = !0)
            }
            if (!bf) return this.directlySetCurrentUser(null);
            if (!bf._redirectEventId) {
              if (ef) try {
                await this.beforeStateQueue.runMiddleware(bf)
              } catch (Lf) {
                bf = If, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Lf)))
              }
              return bf ? this.reloadAndSetCurrentUserOrClear(bf) : this.directlySetCurrentUser(null)
            }
            return lf(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === bf._redirectEventId ? this.directlySetCurrentUser(bf) : this.reloadAndSetCurrentUserOrClear(bf)
          }
          async tryRedirectSignIn(ff) {
            let tf = null;
            try {
              tf = await this._popupRedirectResolver._completeRedirectFn(this, ff, !0)
            } catch (If) {
              await this._setRedirectUser(null)
            }
            return tf
          }
          async reloadAndSetCurrentUserOrClear(ff) {
            try {
              await tt(ff)
            } catch (tf) {
              if ("auth/network-request-failed" !== (null === tf || void 0 === tf ? void 0 : tf.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(ff)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const ff = navigator;
              return ff.languages && ff.languages[0] || ff.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(ff) {
            const tf = ff ? (0, bf.I)(ff) : null;
            return tf && lf(tf.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(tf && tf._clone(this))
          }
          async _updateCurrentUser(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ff && lf(this.tenantId === ff.tenantId, this, "tenant-id-mismatch"), tf || await this.beforeStateQueue.runMiddleware(ff), this.queue((async () => {
              await this.directlySetCurrentUser(ff), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ff) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Et(ff))
            }))
          }
          async initializeRecaptchaConfig() {
            const ff = await kt(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              tf = new Bt(ff);
            if (null == this.tenantId ? this._agentRecaptchaConfig = tf : this._tenantRecaptchaConfigs[this.tenantId] = tf, tf.emailPasswordEnabled) {
              new At(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ff) {
            this._errorFactory = new bf.f("auth", "Firebase", ff())
          }
          onAuthStateChanged(ff, tf, If) {
            return this.registerStateListener(this.authStateSubscription, ff, tf, If)
          }
          beforeAuthStateChanged(ff, tf) {
            return this.beforeStateQueue.pushCallback(ff, tf)
          }
          onIdTokenChanged(ff, tf, If) {
            return this.registerStateListener(this.idTokenSubscription, ff, tf, If)
          }
          toJSON() {
            var ff;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (ff = this._currentUser) || void 0 === ff ? void 0 : ff.toJSON()
            }
          }
          async _setRedirectUser(ff, tf) {
            const If = await this.getOrInitRedirectPersistenceManager(tf);
            return null === ff ? If.removeCurrentUser() : If.setCurrentUser(ff)
          }
          async getOrInitRedirectPersistenceManager(ff) {
            if (!this.redirectPersistenceManager) {
              const tf = ff && Et(ff) || this._popupRedirectResolver;
              lf(tf, this, "argument-error"), this.redirectPersistenceManager = await Dt.create(this, [Et(tf._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ff) {
            var tf, If;
            return this._isInitialized && await this.queue((async () => {})), (null === (tf = this._currentUser) || void 0 === tf ? void 0 : tf._redirectEventId) === ff ? this._currentUser : (null === (If = this.redirectUser) || void 0 === If ? void 0 : If._redirectEventId) === ff ? this.redirectUser : null
          }
          async _persistUserIfCurrent(ff) {
            if (ff === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(ff)))
          }
          _notifyListenersIfCurrent(ff) {
            ff === this.currentUser && this.notifyAuthListeners()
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
            var ff, tf;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const If = null !== (tf = null === (ff = this.currentUser) || void 0 === ff ? void 0 : ff.uid) && void 0 !== tf ? tf : null;
            this.lastNotifiedUid !== If && (this.lastNotifiedUid = If, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ff, tf, If, bf) {
            if (this._deleted) return () => {};
            const ef = "function" === typeof tf ? tf : tf.next.bind(tf),
              Lf = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return lf(Lf, this, "internal-error"), Lf.then((() => ef(this.currentUser))), "function" === typeof tf ? ff.addObserver(tf, If, bf) : ff.addObserver(tf)
          }
          async directlySetCurrentUser(ff) {
            this.currentUser && this.currentUser !== ff && this._currentUser._stopProactiveRefresh(), ff && this.isProactiveRefreshEnabled && ff._startProactiveRefresh(), this.currentUser = ff, ff ? await this.assertedPersistence.setCurrentUser(ff) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ff) {
            return this.operations = this.operations.then(ff, ff), this.operations
          }
          get assertedPersistence() {
            return lf(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ff) {
            ff && !this.frameworks.includes(ff) && (this.frameworks.push(ff), this.frameworks.sort(), this.clientVersion = Ot(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ff;
            const tf = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (tf["X-Firebase-gmpid"] = this.app.options.appId);
            const If = await (null === (ff = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ff ? void 0 : ff.getHeartbeatsHeader());
            If && (tf["X-Firebase-Client"] = If);
            const bf = await this._getAppCheckToken();
            return bf && (tf["X-Firebase-AppCheck"] = bf), tf
          }
          async _getAppCheckToken() {
            var ff;
            const tf = await (null === (ff = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ff ? void 0 : ff.getToken());
            return (null === tf || void 0 === tf ? void 0 : tf.error) && function(ff) {
              if (Uf.logLevel <= nf.d.WARN) {
                for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
                Uf.warn(`Auth (${ef.g}): ${ff}`, ...If)
              }
            }(`Error while retrieving App Check token: ${tf.error}`), null === tf || void 0 === tf ? void 0 : tf.token
          }
        }

        function Rt(ff) {
          return (0, bf.I)(ff)
        }
        class Pt {
          constructor(ff) {
            this.auth = ff, this.observer = null, this.addObserver = (0, bf.v)((ff => this.observer = ff))
          }
          get next() {
            return lf(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function yt(ff, tf) {
          const If = (0, ef.y)(ff, "auth");
          if (If.isInitialized()) {
            const ff = If.getImmediate(),
              ef = If.getOptions();
            if ((0, bf.w)(ef, null !== tf && void 0 !== tf ? tf : {})) return ff;
            rf(ff, "already-initialized")
          }
          return If.initialize({
            options: tf
          })
        }

        function mt(ff, tf, If) {
          const bf = Rt(ff);
          lf(bf._canInitEmulator, bf, "emulator-config-failed"), lf(/^https?:\/\//.test(tf), bf, "invalid-emulator-scheme");
          const ef = !!(null === If || void 0 === If ? void 0 : If.disableWarnings),
            Lf = ht(tf),
            {
              host: nf,
              port: Ef
            } = function(ff) {
              const tf = ht(ff),
                If = /(\/\/)?([^?#/]+)/.exec(ff.substr(tf.length));
              if (!If) return {
                host: "",
                port: null
              };
              const bf = If[2].split("@").pop() || "",
                ef = /^(\[[^\]]+\])(:|$)/.exec(bf);
              if (ef) {
                const ff = ef[1];
                return {
                  host: ff,
                  port: vt(bf.substr(ff.length + 1))
                }
              } {
                const [ff, tf] = bf.split(":");
                return {
                  host: ff,
                  port: vt(tf)
                }
              }
            }(tf),
            af = null === Ef ? "" : `:${Ef}`;
          bf.config.emulator = {
            url: `${Lf}//${nf}${af}/`
          }, bf.settings.appVerificationDisabledForTesting = !0, bf.emulatorConfig = Object.freeze({
            host: nf,
            port: Ef,
            protocol: Lf.replace(":", ""),
            options: Object.freeze({
              disableWarnings: ef
            })
          }), ef || function() {
            function ff() {
              const ff = document.createElement("p"),
                tf = ff.style;
              ff.innerText = "Running in emulator mode. Do not use with production credentials.", tf.position = "fixed", tf.width = "100%", tf.backgroundColor = "#ffffff", tf.border = ".1em solid #000000", tf.color = "#b50000", tf.bottom = "0px", tf.left = "0px", tf.margin = "0px", tf.zIndex = "10000", tf.textAlign = "center", ff.classList.add("firebase-emulator-warning"), document.body.appendChild(ff)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ff) : ff())
          }()
        }

        function ht(ff) {
          const tf = ff.indexOf(":");
          return tf < 0 ? "" : ff.substr(0, tf + 1)
        }

        function vt(ff) {
          if (!ff) return null;
          const tf = Number(ff);
          return isNaN(tf) ? null : tf
        }
        class Nt {
          constructor(ff, tf) {
            this.providerId = ff, this.signInMethod = tf
          }
          toJSON() {
            return Bf("not implemented")
          }
          _getIdTokenResponse(ff) {
            return Bf("not implemented")
          }
          _linkToIdToken(ff, tf) {
            return Bf("not implemented")
          }
          _getReauthenticationResolver(ff) {
            return Bf("not implemented")
          }
        }
        async function Gt(ff, tf) {
          return hf(ff, "POST", "/v1/accounts:resetPassword", mf(ff, tf))
        }
        async function Zt(ff, tf) {
          return hf(ff, "POST", "/v1/accounts:update", tf)
        }
        async function xt(ff, tf) {
          return Nf(ff, "POST", "/v1/accounts:signInWithPassword", mf(ff, tf))
        }
        async function it(ff, tf) {
          return hf(ff, "POST", "/v1/accounts:sendOobCode", mf(ff, tf))
        }
        async function Mt(ff, tf) {
          return it(ff, tf)
        }
        async function Wt(ff, tf) {
          return it(ff, tf)
        }
        class qt extends Nt {
          constructor(ff, tf, If) {
            let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", If), this._email = ff, this._password = tf, this._tenantId = bf
          }
          static _fromEmailAndPassword(ff, tf) {
            return new qt(ff, tf, "password")
          }
          static _fromEmailAndCode(ff, tf) {
            return new qt(ff, tf, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(ff) {
            const tf = "string" === typeof ff ? JSON.parse(ff) : ff;
            if ((null === tf || void 0 === tf ? void 0 : tf.email) && (null === tf || void 0 === tf ? void 0 : tf.password)) {
              if ("password" === tf.signInMethod) return this._fromEmailAndPassword(tf.email, tf.password);
              if ("emailLink" === tf.signInMethod) return this._fromEmailAndCode(tf.email, tf.password, tf.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ff) {
            var tf;
            switch (this.signInMethod) {
              case "password":
                const If = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (tf = ff._getRecaptchaConfig()) || void 0 === tf ? void 0 : tf.emailPasswordEnabled) {
                  const tf = await St(ff, If, "signInWithPassword");
                  return xt(ff, tf)
                }
                return xt(ff, If).catch((async tf => {
                  if ("auth/missing-recaptcha-token" === tf.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const tf = await St(ff, If, "signInWithPassword");
                    return xt(ff, tf)
                  }
                  return Promise.reject(tf)
                }));
              case "emailLink":
                return async function(ff, tf) {
                  return Nf(ff, "POST", "/v1/accounts:signInWithEmailLink", mf(ff, tf))
                }(ff, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                rf(ff, "internal-error")
            }
          }
          async _linkToIdToken(ff, tf) {
            switch (this.signInMethod) {
              case "password":
                return Zt(ff, {
                  idToken: tf,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ff, tf) {
                  return Nf(ff, "POST", "/v1/accounts:signInWithEmailLink", mf(ff, tf))
                }(ff, {
                  idToken: tf,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                rf(ff, "internal-error")
            }
          }
          _getReauthenticationResolver(ff) {
            return this._getIdTokenResponse(ff)
          }
        }
        async function gt(ff, tf) {
          return Nf(ff, "POST", "/v1/accounts:signInWithIdp", mf(ff, tf))
        }
        class pt extends Nt {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ff) {
            const tf = new pt(ff.providerId, ff.signInMethod);
            return ff.idToken || ff.accessToken ? (ff.idToken && (tf.idToken = ff.idToken), ff.accessToken && (tf.accessToken = ff.accessToken), ff.nonce && !ff.pendingToken && (tf.nonce = ff.nonce), ff.pendingToken && (tf.pendingToken = ff.pendingToken)) : ff.oauthToken && ff.oauthTokenSecret ? (tf.accessToken = ff.oauthToken, tf.secret = ff.oauthTokenSecret) : rf("argument-error"), tf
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
          static fromJSON(ff) {
            const tf = "string" === typeof ff ? JSON.parse(ff) : ff,
              {
                providerId: If,
                signInMethod: bf
              } = tf,
              ef = Lf(tf, ["providerId", "signInMethod"]);
            if (!If || !bf) return null;
            const nf = new pt(If, bf);
            return nf.idToken = ef.idToken || void 0, nf.accessToken = ef.accessToken || void 0, nf.secret = ef.secret, nf.nonce = ef.nonce, nf.pendingToken = ef.pendingToken || null, nf
          }
          _getIdTokenResponse(ff) {
            return gt(ff, this.buildRequest())
          }
          _linkToIdToken(ff, tf) {
            const If = this.buildRequest();
            return If.idToken = tf, gt(ff, If)
          }
          _getReauthenticationResolver(ff) {
            const tf = this.buildRequest();
            return tf.autoCreate = !1, gt(ff, tf)
          }
          buildRequest() {
            const ff = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ff.pendingToken = this.pendingToken;
            else {
              const tf = {};
              this.idToken && (tf.id_token = this.idToken), this.accessToken && (tf.access_token = this.accessToken), this.secret && (tf.oauth_token_secret = this.secret), tf.providerId = this.providerId, this.nonce && !this.pendingToken && (tf.nonce = this.nonce), ff.postBody = (0, bf._)(tf)
            }
            return ff
          }
        }
        const Ft = {
          USER_NOT_FOUND: "user-not-found"
        };
        class Ht extends Nt {
          constructor(ff) {
            super("phone", "phone"), this.params = ff
          }
          static _fromVerification(ff, tf) {
            return new Ht({
              verificationId: ff,
              verificationCode: tf
            })
          }
          static _fromTokenResponse(ff, tf) {
            return new Ht({
              phoneNumber: ff,
              temporaryProof: tf
            })
          }
          _getIdTokenResponse(ff) {
            return async function(ff, tf) {
              return Nf(ff, "POST", "/v1/accounts:signInWithPhoneNumber", mf(ff, tf))
            }(ff, this._makeVerificationRequest())
          }
          _linkToIdToken(ff, tf) {
            return async function(ff, tf) {
              const If = await Nf(ff, "POST", "/v1/accounts:signInWithPhoneNumber", mf(ff, tf));
              if (If.temporaryProof) throw xf(ff, "account-exists-with-different-credential", If);
              return If
            }(ff, Object.assign({
              idToken: tf
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ff) {
            return async function(ff, tf) {
              return Nf(ff, "POST", "/v1/accounts:signInWithPhoneNumber", mf(ff, Object.assign(Object.assign({}, tf), {
                operation: "REAUTH"
              })), Ft)
            }(ff, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ff,
              phoneNumber: tf,
              verificationId: If,
              verificationCode: bf
            } = this.params;
            return ff && tf ? {
              temporaryProof: ff,
              phoneNumber: tf
            } : {
              sessionInfo: If,
              code: bf
            }
          }
          toJSON() {
            const ff = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (ff.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (ff.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (ff.verificationCode = this.params.verificationCode), this.params.verificationId && (ff.verificationId = this.params.verificationId), ff
          }
          static fromJSON(ff) {
            "string" === typeof ff && (ff = JSON.parse(ff));
            const {
              verificationId: tf,
              verificationCode: If,
              phoneNumber: bf,
              temporaryProof: ef
            } = ff;
            return If || tf || bf || ef ? new Ht({
              verificationId: tf,
              verificationCode: If,
              phoneNumber: bf,
              temporaryProof: ef
            }) : null
          }
        }
        class fI {
          constructor(ff) {
            var tf, If, ef, Lf, nf, Ef;
            const af = (0, bf.Y)((0, bf.z)(ff)),
              df = null !== (tf = af.apiKey) && void 0 !== tf ? tf : null,
              sf = null !== (If = af.oobCode) && void 0 !== If ? If : null,
              Df = function(ff) {
                switch (ff) {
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
              }(null !== (ef = af.mode) && void 0 !== ef ? ef : null);
            lf(df && sf && Df, "argument-error"), this.apiKey = df, this.operation = Df, this.code = sf, this.continueUrl = null !== (Lf = af.continueUrl) && void 0 !== Lf ? Lf : null, this.languageCode = null !== (nf = af.languageCode) && void 0 !== nf ? nf : null, this.tenantId = null !== (Ef = af.tenantId) && void 0 !== Ef ? Ef : null
          }
          static parseLink(ff) {
            const tf = function(ff) {
              const tf = (0, bf.Y)((0, bf.z)(ff)).link,
                If = tf ? (0, bf.Y)((0, bf.z)(tf)).deep_link_id : null,
                ef = (0, bf.Y)((0, bf.z)(ff)).deep_link_id;
              return (ef ? (0, bf.Y)((0, bf.z)(ef)).link : null) || ef || If || tf || ff
            }(ff);
            try {
              return new fI(tf)
            } catch (If) {
              return null
            }
          }
        }

        function tI(ff) {
          return fI.parseLink(ff)
        }
        class II {
          constructor() {
            this.providerId = II.PROVIDER_ID
          }
          static credential(ff, tf) {
            return qt._fromEmailAndPassword(ff, tf)
          }
          static credentialWithLink(ff, tf) {
            const If = fI.parseLink(tf);
            return lf(If, "argument-error"), qt._fromEmailAndCode(ff, If.code, If.tenantId)
          }
        }
        II.PROVIDER_ID = "password", II.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", II.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class bI {
          constructor(ff) {
            this.providerId = ff, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(ff) {
            this.defaultLanguageCode = ff
          }
          setCustomParameters(ff) {
            return this.customParameters = ff, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class eI extends bI {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(ff) {
            return this.scopes.includes(ff) || this.scopes.push(ff), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class LI extends eI {
          static credentialFromJSON(ff) {
            const tf = "string" === typeof ff ? JSON.parse(ff) : ff;
            return lf("providerId" in tf && "signInMethod" in tf, "argument-error"), pt._fromParams(tf)
          }
          credential(ff) {
            return this._credential(Object.assign(Object.assign({}, ff), {
              nonce: ff.rawNonce
            }))
          }
          _credential(ff) {
            return lf(ff.idToken || ff.accessToken, "argument-error"), pt._fromParams(Object.assign(Object.assign({}, ff), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ff) {
            return LI.oauthCredentialFromTaggedObject(ff)
          }
          static credentialFromError(ff) {
            return LI.oauthCredentialFromTaggedObject(ff.customData || {})
          }
          static oauthCredentialFromTaggedObject(ff) {
            let {
              _tokenResponse: tf
            } = ff;
            if (!tf) return null;
            const {
              oauthIdToken: If,
              oauthAccessToken: bf,
              oauthTokenSecret: ef,
              pendingToken: Lf,
              nonce: nf,
              providerId: Ef
            } = tf;
            if (!bf && !ef && !If && !Lf) return null;
            if (!Ef) return null;
            try {
              return new LI(Ef)._credential({
                idToken: If,
                accessToken: bf,
                nonce: nf,
                pendingToken: Lf
              })
            } catch (af) {
              return null
            }
          }
        }
        class nI extends eI {
          constructor() {
            super("facebook.com")
          }
          static credential(ff) {
            return pt._fromParams({
              providerId: nI.PROVIDER_ID,
              signInMethod: nI.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ff
            })
          }
          static credentialFromResult(ff) {
            return nI.credentialFromTaggedObject(ff)
          }
          static credentialFromError(ff) {
            return nI.credentialFromTaggedObject(ff.customData || {})
          }
          static credentialFromTaggedObject(ff) {
            let {
              _tokenResponse: tf
            } = ff;
            if (!tf || !("oauthAccessToken" in tf)) return null;
            if (!tf.oauthAccessToken) return null;
            try {
              return nI.credential(tf.oauthAccessToken)
            } catch (If) {
              return null
            }
          }
        }
        nI.FACEBOOK_SIGN_IN_METHOD = "facebook.com", nI.PROVIDER_ID = "facebook.com";
        class EI extends eI {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ff, tf) {
            return pt._fromParams({
              providerId: EI.PROVIDER_ID,
              signInMethod: EI.GOOGLE_SIGN_IN_METHOD,
              idToken: ff,
              accessToken: tf
            })
          }
          static credentialFromResult(ff) {
            return EI.credentialFromTaggedObject(ff)
          }
          static credentialFromError(ff) {
            return EI.credentialFromTaggedObject(ff.customData || {})
          }
          static credentialFromTaggedObject(ff) {
            let {
              _tokenResponse: tf
            } = ff;
            if (!tf) return null;
            const {
              oauthIdToken: If,
              oauthAccessToken: bf
            } = tf;
            if (!If && !bf) return null;
            try {
              return EI.credential(If, bf)
            } catch (ef) {
              return null
            }
          }
        }
        EI.GOOGLE_SIGN_IN_METHOD = "google.com", EI.PROVIDER_ID = "google.com";
        class aI extends eI {
          constructor() {
            super("github.com")
          }
          static credential(ff) {
            return pt._fromParams({
              providerId: aI.PROVIDER_ID,
              signInMethod: aI.GITHUB_SIGN_IN_METHOD,
              accessToken: ff
            })
          }
          static credentialFromResult(ff) {
            return aI.credentialFromTaggedObject(ff)
          }
          static credentialFromError(ff) {
            return aI.credentialFromTaggedObject(ff.customData || {})
          }
          static credentialFromTaggedObject(ff) {
            let {
              _tokenResponse: tf
            } = ff;
            if (!tf || !("oauthAccessToken" in tf)) return null;
            if (!tf.oauthAccessToken) return null;
            try {
              return aI.credential(tf.oauthAccessToken)
            } catch (If) {
              return null
            }
          }
        }
        aI.GITHUB_SIGN_IN_METHOD = "github.com", aI.PROVIDER_ID = "github.com";
        class dI extends Nt {
          constructor(ff, tf) {
            super(ff, ff), this.pendingToken = tf
          }
          _getIdTokenResponse(ff) {
            return gt(ff, this.buildRequest())
          }
          _linkToIdToken(ff, tf) {
            const If = this.buildRequest();
            return If.idToken = tf, gt(ff, If)
          }
          _getReauthenticationResolver(ff) {
            const tf = this.buildRequest();
            return tf.autoCreate = !1, gt(ff, tf)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ff) {
            const tf = "string" === typeof ff ? JSON.parse(ff) : ff,
              {
                providerId: If,
                signInMethod: bf,
                pendingToken: ef
              } = tf;
            return If && bf && ef && If === bf ? new dI(If, ef) : null
          }
          static _create(ff, tf) {
            return new dI(ff, tf)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class cI extends bI {
          constructor(ff) {
            lf(ff.startsWith("saml."), "argument-error"), super(ff)
          }
          static credentialFromResult(ff) {
            return cI.samlCredentialFromTaggedObject(ff)
          }
          static credentialFromError(ff) {
            return cI.samlCredentialFromTaggedObject(ff.customData || {})
          }
          static credentialFromJSON(ff) {
            const tf = dI.fromJSON(ff);
            return lf(tf, "argument-error"), tf
          }
          static samlCredentialFromTaggedObject(ff) {
            let {
              _tokenResponse: tf
            } = ff;
            if (!tf) return null;
            const {
              pendingToken: If,
              providerId: bf
            } = tf;
            if (!If || !bf) return null;
            try {
              return dI._create(bf, If)
            } catch (ef) {
              return null
            }
          }
        }
        class sI extends eI {
          constructor() {
            super("twitter.com")
          }
          static credential(ff, tf) {
            return pt._fromParams({
              providerId: sI.PROVIDER_ID,
              signInMethod: sI.TWITTER_SIGN_IN_METHOD,
              oauthToken: ff,
              oauthTokenSecret: tf
            })
          }
          static credentialFromResult(ff) {
            return sI.credentialFromTaggedObject(ff)
          }
          static credentialFromError(ff) {
            return sI.credentialFromTaggedObject(ff.customData || {})
          }
          static credentialFromTaggedObject(ff) {
            let {
              _tokenResponse: tf
            } = ff;
            if (!tf) return null;
            const {
              oauthAccessToken: If,
              oauthTokenSecret: bf
            } = tf;
            if (!If || !bf) return null;
            try {
              return sI.credential(If, bf)
            } catch (ef) {
              return null
            }
          }
        }
        async function DI(ff, tf) {
          return Nf(ff, "POST", "/v1/accounts:signUp", mf(ff, tf))
        }
        sI.TWITTER_SIGN_IN_METHOD = "twitter.com", sI.PROVIDER_ID = "twitter.com";
        class zI {
          constructor(ff) {
            this.user = ff.user, this.providerId = ff.providerId, this._tokenResponse = ff._tokenResponse, this.operationType = ff.operationType
          }
          static async _fromIdTokenResponse(ff, tf, If) {
            let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const ef = await Lt._fromIdTokenResponse(ff, If, bf),
              Lf = uI(If);
            return new zI({
              user: ef,
              providerId: Lf,
              _tokenResponse: If,
              operationType: tf
            })
          }
          static async _forOperation(ff, tf, If) {
            await ff._updateTokensIfNecessary(If, !0);
            const bf = uI(If);
            return new zI({
              user: ff,
              providerId: bf,
              _tokenResponse: If,
              operationType: tf
            })
          }
        }

        function uI(ff) {
          return ff.providerId ? ff.providerId : "phoneNumber" in ff ? "phone" : null
        }
        async function XI(ff) {
          var tf;
          const If = Rt(ff);
          if (await If._initializationPromise, null === (tf = If.currentUser) || void 0 === tf ? void 0 : tf.isAnonymous) return new zI({
            user: If.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const bf = await DI(If, {
              returnSecureToken: !0
            }),
            ef = await zI._fromIdTokenResponse(If, "signIn", bf, !0);
          return await If._updateCurrentUser(ef.user), ef
        }
        class oI extends bf.j {
          constructor(ff, tf, If, bf) {
            var ef;
            super(tf.code, tf.message), this.operationType = If, this.user = bf, Object.setPrototypeOf(this, oI.prototype), this.customData = {
              appName: ff.name,
              tenantId: null !== (ef = ff.tenantId) && void 0 !== ef ? ef : void 0,
              _serverResponse: tf.customData._serverResponse,
              operationType: If
            }
          }
          static _fromErrorAndOperation(ff, tf, If, bf) {
            return new oI(ff, tf, If, bf)
          }
        }

        function CI(ff, tf, If, bf) {
          return ("reauthenticate" === tf ? If._getReauthenticationResolver(ff) : If._getIdTokenResponse(ff)).catch((If => {
            if ("auth/multi-factor-auth-required" === If.code) throw oI._fromErrorAndOperation(ff, If, tf, bf);
            throw If
          }))
        }

        function wI(ff) {
          return new Set(ff.map((ff => {
            let {
              providerId: tf
            } = ff;
            return tf
          })).filter((ff => !!ff)))
        }
        async function UI(ff, tf) {
          const If = (0, bf.I)(ff);
          await rI(!0, If, tf);
          const {
            providerUserInfo: ef
          } = await async function(ff, tf) {
            return hf(ff, "POST", "/v1/accounts:update", tf)
          }(If.auth, {
            idToken: await If.getIdToken(),
            deleteProvider: [tf]
          }), Lf = wI(ef || []);
          return If.providerData = If.providerData.filter((ff => Lf.has(ff.providerId))), Lf.has("phone") || (If.phoneNumber = null), await If.auth._persistUserIfCurrent(If), If
        }
        async function JI(ff, tf) {
          let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const bf = await Ff(ff, tf._linkToIdToken(ff.auth, await ff.getIdToken()), If);
          return zI._forOperation(ff, "link", bf)
        }
        async function rI(ff, tf, If) {
          await tt(tf);
          const bf = !1 === ff ? "provider-already-linked" : "no-such-provider";
          lf(wI(tf.providerData).has(If) === ff, tf.auth, bf)
        }
        async function TI(ff, tf) {
          let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: bf
          } = ff, ef = "reauthenticate";
          try {
            const Lf = await Ff(ff, CI(bf, ef, tf, ff), If);
            lf(Lf.idToken, bf, "internal-error");
            const nf = pf(Lf.idToken);
            lf(nf, bf, "internal-error");
            const {
              sub: Ef
            } = nf;
            return lf(ff.uid === Ef, bf, "user-mismatch"), zI._forOperation(ff, ef, Lf)
          } catch (Lf) {
            throw "auth/user-not-found" === (null === Lf || void 0 === Lf ? void 0 : Lf.code) && rf(bf, "user-mismatch"), Lf
          }
        }
        async function OI(ff, tf) {
          let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const bf = "signIn",
            ef = await CI(ff, bf, tf),
            Lf = await zI._fromIdTokenResponse(ff, bf, ef);
          return If || await ff._updateCurrentUser(Lf.user), Lf
        }
        async function kI(ff, tf) {
          return OI(Rt(ff), tf)
        }
        async function KI(ff, tf) {
          const If = (0, bf.I)(ff);
          return await rI(!1, If, tf.providerId), JI(If, tf)
        }
        async function lI(ff, tf) {
          return TI((0, bf.I)(ff), tf)
        }
        async function BI(ff, tf) {
          const If = Rt(ff),
            bf = await async function(ff, tf) {
              return Nf(ff, "POST", "/v1/accounts:signInWithCustomToken", mf(ff, tf))
            }(If, {
              token: tf,
              returnSecureToken: !0
            }), ef = await zI._fromIdTokenResponse(If, "signIn", bf);
          return await If._updateCurrentUser(ef.user), ef
        }
        class QI {
          constructor(ff, tf) {
            this.factorId = ff, this.uid = tf.mfaEnrollmentId, this.enrollmentTime = new Date(tf.enrolledAt).toUTCString(), this.displayName = tf.displayName
          }
          static _fromServerResponse(ff, tf) {
            return "phoneInfo" in tf ? YI._fromServerResponse(ff, tf) : "totpInfo" in tf ? AI._fromServerResponse(ff, tf) : rf(ff, "internal-error")
          }
        }
        class YI extends QI {
          constructor(ff) {
            super("phone", ff), this.phoneNumber = ff.phoneInfo
          }
          static _fromServerResponse(ff, tf) {
            return new YI(tf)
          }
        }
        class AI extends QI {
          constructor(ff) {
            super("totp", ff)
          }
          static _fromServerResponse(ff, tf) {
            return new AI(tf)
          }
        }

        function SI(ff, tf, If) {
          var bf;
          lf((null === (bf = If.url) || void 0 === bf ? void 0 : bf.length) > 0, ff, "invalid-continue-uri"), lf("undefined" === typeof If.dynamicLinkDomain || If.dynamicLinkDomain.length > 0, ff, "invalid-dynamic-link-domain"), tf.continueUrl = If.url, tf.dynamicLinkDomain = If.dynamicLinkDomain, tf.canHandleCodeInApp = If.handleCodeInApp, If.iOS && (lf(If.iOS.bundleId.length > 0, ff, "missing-ios-bundle-id"), tf.iOSBundleId = If.iOS.bundleId), If.android && (lf(If.android.packageName.length > 0, ff, "missing-android-pkg-name"), tf.androidInstallApp = If.android.installApp, tf.androidMinimumVersionCode = If.android.minimumVersion, tf.androidPackageName = If.android.packageName)
        }
        async function VI(ff, tf, If) {
          var bf;
          const ef = Rt(ff),
            Lf = {
              requestType: "PASSWORD_RESET",
              email: tf,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (bf = ef._getRecaptchaConfig()) || void 0 === bf ? void 0 : bf.emailPasswordEnabled) {
            const ff = await St(ef, Lf, "getOobCode", !0);
            If && SI(ef, ff, If), await Mt(ef, ff)
          } else If && SI(ef, Lf, If), await Mt(ef, Lf).catch((async ff => {
            if ("auth/missing-recaptcha-token" !== ff.code) return Promise.reject(ff);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ff = await St(ef, Lf, "getOobCode", !0);
              If && SI(ef, ff, If), await Mt(ef, ff)
            }
          }))
        }
        async function jI(ff, tf, If) {
          await Gt((0, bf.I)(ff), {
            oobCode: tf,
            newPassword: If
          })
        }
        async function RI(ff, tf) {
          await async function(ff, tf) {
            return hf(ff, "POST", "/v1/accounts:update", mf(ff, tf))
          }((0, bf.I)(ff), {
            oobCode: tf
          })
        }
        async function PI(ff, tf) {
          const If = (0, bf.I)(ff),
            ef = await Gt(If, {
              oobCode: tf
            }),
            Lf = ef.requestType;
          switch (lf(Lf, If, "internal-error"), Lf) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              lf(ef.newEmail, If, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              lf(ef.mfaInfo, If, "internal-error");
            default:
              lf(ef.email, If, "internal-error")
          }
          let nf = null;
          return ef.mfaInfo && (nf = QI._fromServerResponse(Rt(If), ef.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === ef.requestType ? ef.newEmail : ef.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === ef.requestType ? ef.email : ef.newEmail) || null,
              multiFactorInfo: nf
            },
            operation: Lf
          }
        }
        async function yI(ff, tf) {
          const {
            data: If
          } = await PI((0, bf.I)(ff), tf);
          return If.email
        }
        async function mI(ff, tf, If) {
          var bf;
          const ef = Rt(ff),
            Lf = {
              returnSecureToken: !0,
              email: tf,
              password: If,
              clientType: "CLIENT_TYPE_WEB"
            };
          let nf;
          if (null === (bf = ef._getRecaptchaConfig()) || void 0 === bf ? void 0 : bf.emailPasswordEnabled) {
            const ff = await St(ef, Lf, "signUpPassword");
            nf = DI(ef, ff)
          } else nf = DI(ef, Lf).catch((async ff => {
            if ("auth/missing-recaptcha-token" === ff.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ff = await St(ef, Lf, "signUpPassword");
              return DI(ef, ff)
            }
            return Promise.reject(ff)
          }));
          const Ef = await nf.catch((ff => Promise.reject(ff))),
            af = await zI._fromIdTokenResponse(ef, "signIn", Ef);
          return await ef._updateCurrentUser(af.user), af
        }

        function hI(ff, tf, If) {
          return kI((0, bf.I)(ff), II.credential(tf, If))
        }
        async function vI(ff, tf, If) {
          var bf;
          const ef = Rt(ff),
            Lf = {
              requestType: "EMAIL_SIGNIN",
              email: tf,
              clientType: "CLIENT_TYPE_WEB"
            };

          function nf(ff, tf) {
            lf(tf.handleCodeInApp, ef, "argument-error"), tf && SI(ef, ff, tf)
          }
          if (null === (bf = ef._getRecaptchaConfig()) || void 0 === bf ? void 0 : bf.emailPasswordEnabled) {
            const ff = await St(ef, Lf, "getOobCode", !0);
            nf(ff, If), await Wt(ef, ff)
          } else nf(Lf, If), await Wt(ef, Lf).catch((async ff => {
            if ("auth/missing-recaptcha-token" !== ff.code) return Promise.reject(ff);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ff = await St(ef, Lf, "getOobCode", !0);
              nf(ff, If), await Wt(ef, ff)
            }
          }))
        }

        function NI(ff, tf) {
          const If = fI.parseLink(tf);
          return "EMAIL_SIGNIN" === (null === If || void 0 === If ? void 0 : If.operation)
        }
        async function GI(ff, tf, If) {
          const ef = (0, bf.I)(ff),
            Lf = II.credentialWithLink(tf, If || Yf());
          return lf(Lf._tenantId === (ef.tenantId || null), ef, "tenant-id-mismatch"), kI(ef, Lf)
        }
        async function ZI(ff, tf) {
          const If = {
              identifier: tf,
              continueUri: Af() ? Yf() : "http://localhost"
            },
            {
              signinMethods: ef
            } = await async function(ff, tf) {
              return hf(ff, "POST", "/v1/accounts:createAuthUri", mf(ff, tf))
            }((0, bf.I)(ff), If);
          return ef || []
        }
        async function xI(ff, tf) {
          const If = (0, bf.I)(ff),
            ef = {
              requestType: "VERIFY_EMAIL",
              idToken: await ff.getIdToken()
            };
          tf && SI(If.auth, ef, tf);
          const {
            email: Lf
          } = await async function(ff, tf) {
            return it(ff, tf)
          }(If.auth, ef);
          Lf !== ff.email && await ff.reload()
        }
        async function iI(ff, tf, If) {
          const ef = (0, bf.I)(ff),
            Lf = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ff.getIdToken(),
              newEmail: tf
            };
          If && SI(ef.auth, Lf, If);
          const {
            email: nf
          } = await async function(ff, tf) {
            return it(ff, tf)
          }(ef.auth, Lf);
          nf !== ff.email && await ff.reload()
        }
        async function MI(ff, tf) {
          let {
            displayName: If,
            photoURL: ef
          } = tf;
          if (void 0 === If && void 0 === ef) return;
          const Lf = (0, bf.I)(ff),
            nf = {
              idToken: await Lf.getIdToken(),
              displayName: If,
              photoUrl: ef,
              returnSecureToken: !0
            },
            Ef = await Ff(Lf, async function(ff, tf) {
              return hf(ff, "POST", "/v1/accounts:update", tf)
            }(Lf.auth, nf));
          Lf.displayName = Ef.displayName || null, Lf.photoURL = Ef.photoUrl || null;
          const af = Lf.providerData.find((ff => {
            let {
              providerId: tf
            } = ff;
            return "password" === tf
          }));
          af && (af.displayName = Lf.displayName, af.photoURL = Lf.photoURL), await Lf._updateTokensIfNecessary(Ef)
        }

        function WI(ff, tf) {
          return gI((0, bf.I)(ff), tf, null)
        }

        function qI(ff, tf) {
          return gI((0, bf.I)(ff), null, tf)
        }
        async function gI(ff, tf, If) {
          const {
            auth: bf
          } = ff, ef = {
            idToken: await ff.getIdToken(),
            returnSecureToken: !0
          };
          tf && (ef.email = tf), If && (ef.password = If);
          const Lf = await Ff(ff, Zt(bf, ef));
          await ff._updateTokensIfNecessary(Lf, !0)
        }
        class pI {
          constructor(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ff, this.providerId = tf, this.profile = If
          }
        }
        class FI extends pI {
          constructor(ff, tf, If, bf) {
            super(ff, tf, If), this.username = bf
          }
        }
        class HI extends pI {
          constructor(ff, tf) {
            super(ff, "facebook.com", tf)
          }
        }
        class fb extends FI {
          constructor(ff, tf) {
            super(ff, "github.com", tf, "string" === typeof(null === tf || void 0 === tf ? void 0 : tf.login) ? null === tf || void 0 === tf ? void 0 : tf.login : null)
          }
        }
        class tb extends pI {
          constructor(ff, tf) {
            super(ff, "google.com", tf)
          }
        }
        class Ib extends FI {
          constructor(ff, tf, If) {
            super(ff, "twitter.com", tf, If)
          }
        }

        function bb(ff) {
          const {
            user: tf,
            _tokenResponse: If
          } = ff;
          return tf.isAnonymous && !If ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ff) {
            var tf, If;
            if (!ff) return null;
            const {
              providerId: bf
            } = ff, ef = ff.rawUserInfo ? JSON.parse(ff.rawUserInfo) : {}, Lf = ff.isNewUser || "identitytoolkit#SignupNewUserResponse" === ff.kind;
            if (!bf && (null === ff || void 0 === ff ? void 0 : ff.idToken)) {
              const bf = null === (If = null === (tf = pf(ff.idToken)) || void 0 === tf ? void 0 : tf.firebase) || void 0 === If ? void 0 : If.sign_in_provider;
              if (bf) return new pI(Lf, "anonymous" !== bf && "custom" !== bf ? bf : null)
            }
            if (!bf) return null;
            switch (bf) {
              case "facebook.com":
                return new HI(Lf, ef);
              case "github.com":
                return new fb(Lf, ef);
              case "google.com":
                return new tb(Lf, ef);
              case "twitter.com":
                return new Ib(Lf, ef, ff.screenName || null);
              case "custom":
              case "anonymous":
                return new pI(Lf, null);
              default:
                return new pI(Lf, bf, ef)
            }
          }(If)
        }

        function eb(ff, tf) {
          return (0, bf.I)(ff).setPersistence(tf)
        }

        function Lb(ff) {
          return Rt(ff).initializeRecaptchaConfig()
        }

        function nb(ff, tf, If, ef) {
          return (0, bf.I)(ff).onIdTokenChanged(tf, If, ef)
        }

        function Eb(ff, tf, If) {
          return (0, bf.I)(ff).beforeAuthStateChanged(tf, If)
        }

        function ab(ff, tf, If, ef) {
          return (0, bf.I)(ff).onAuthStateChanged(tf, If, ef)
        }

        function db(ff) {
          (0, bf.I)(ff).useDeviceLanguage()
        }

        function cb(ff, tf) {
          return (0, bf.I)(ff).updateCurrentUser(tf)
        }

        function sb(ff) {
          return (0, bf.I)(ff).signOut()
        }
        async function Db(ff) {
          return (0, bf.I)(ff).delete()
        }
        class zb {
          constructor(ff, tf, If) {
            this.type = ff, this.credential = tf, this.auth = If
          }
          static _fromIdtoken(ff, tf) {
            return new zb("enroll", ff, tf)
          }
          static _fromMfaPendingCredential(ff) {
            return new zb("signin", ff)
          }
          toJSON() {
            const ff = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [ff]: this.credential
              }
            }
          }
          static fromJSON(ff) {
            var tf, If;
            if (null === ff || void 0 === ff ? void 0 : ff.multiFactorSession) {
              if (null === (tf = ff.multiFactorSession) || void 0 === tf ? void 0 : tf.pendingCredential) return zb._fromMfaPendingCredential(ff.multiFactorSession.pendingCredential);
              if (null === (If = ff.multiFactorSession) || void 0 === If ? void 0 : If.idToken) return zb._fromIdtoken(ff.multiFactorSession.idToken)
            }
            return null
          }
        }
        class ub {
          constructor(ff, tf, If) {
            this.session = ff, this.hints = tf, this.signInResolver = If
          }
          static _fromError(ff, tf) {
            const If = Rt(ff),
              bf = tf.customData._serverResponse,
              ef = (bf.mfaInfo || []).map((ff => QI._fromServerResponse(If, ff)));
            lf(bf.mfaPendingCredential, If, "internal-error");
            const Lf = zb._fromMfaPendingCredential(bf.mfaPendingCredential);
            return new ub(Lf, ef, (async ff => {
              const ef = await ff._process(If, Lf);
              delete bf.mfaInfo, delete bf.mfaPendingCredential;
              const nf = Object.assign(Object.assign({}, bf), {
                idToken: ef.idToken,
                refreshToken: ef.refreshToken
              });
              switch (tf.operationType) {
                case "signIn":
                  const ff = await zI._fromIdTokenResponse(If, tf.operationType, nf);
                  return await If._updateCurrentUser(ff.user), ff;
                case "reauthenticate":
                  return lf(tf.user, If, "internal-error"), zI._forOperation(tf.user, tf.operationType, nf);
                default:
                  rf(If, "internal-error")
              }
            }))
          }
          async resolveSignIn(ff) {
            const tf = ff;
            return this.signInResolver(tf)
          }
        }

        function Xb(ff, tf) {
          var If;
          const ef = (0, bf.I)(ff),
            Lf = tf;
          return lf(tf.customData.operationType, ef, "argument-error"), lf(null === (If = Lf.customData._serverResponse) || void 0 === If ? void 0 : If.mfaPendingCredential, ef, "argument-error"), ub._fromError(ef, Lf)
        }
        class ob {
          constructor(ff) {
            this.user = ff, this.enrolledFactors = [], ff._onReload((tf => {
              tf.mfaInfo && (this.enrolledFactors = tf.mfaInfo.map((tf => QI._fromServerResponse(ff.auth, tf))))
            }))
          }
          static _fromUser(ff) {
            return new ob(ff)
          }
          async getSession() {
            return zb._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ff, tf) {
            const If = ff,
              bf = await this.getSession(),
              ef = await Ff(this.user, If._process(this.user.auth, bf, tf));
            return await this.user._updateTokensIfNecessary(ef), this.user.reload()
          }
          async unenroll(ff) {
            const tf = "string" === typeof ff ? ff : ff.uid,
              If = await this.user.getIdToken();
            try {
              const ff = await Ff(this.user, (bf = this.user.auth, ef = {
                idToken: If,
                mfaEnrollmentId: tf
              }, hf(bf, "POST", "/v2/accounts/mfaEnrollment:withdraw", mf(bf, ef))));
              this.enrolledFactors = this.enrolledFactors.filter((ff => {
                let {
                  uid: If
                } = ff;
                return If !== tf
              })), await this.user._updateTokensIfNecessary(ff), await this.user.reload()
            } catch (Lf) {
              throw Lf
            }
            var bf, ef
          }
        }
        const Cb = new WeakMap;

        function wb(ff) {
          const tf = (0, bf.I)(ff);
          return Cb.has(tf) || Cb.set(tf, ob._fromUser(tf)), Cb.get(tf)
        }
        const Ub = "__sak";
        class Jb {
          constructor(ff, tf) {
            this.storageRetriever = ff, this.type = tf
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Ub, "1"), this.storage.removeItem(Ub), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ff) {
              return Promise.resolve(!1)
            }
          }
          _set(ff, tf) {
            return this.storage.setItem(ff, JSON.stringify(tf)), Promise.resolve()
          }
          _get(ff) {
            const tf = this.storage.getItem(ff);
            return Promise.resolve(tf ? JSON.parse(tf) : null)
          }
          _remove(ff) {
            return this.storage.removeItem(ff), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class rb extends Jb {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ff, tf) => this.onStorageEvent(ff, tf), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ff = (0, bf.J)();
              return Xt(ff) || rt(ff)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ff) {
                return !1
              }
            }(), this.fallbackToPolling = Tt(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ff) {
            for (const tf of Object.keys(this.listeners)) {
              const If = this.storage.getItem(tf),
                bf = this.localCache[tf];
              If !== bf && ff(tf, bf, If)
            }
          }
          onStorageEvent(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ff.key) return void this.forAllChangedKeys(((ff, tf, If) => {
              this.notifyListeners(ff, If)
            }));
            const If = ff.key;
            if (tf ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const bf = this.storage.getItem(If);
              if (ff.newValue !== bf) null !== ff.newValue ? this.storage.setItem(If, ff.newValue) : this.storage.removeItem(If);
              else if (this.localCache[If] === ff.newValue && !tf) return
            }
            const ef = () => {
                const ff = this.storage.getItem(If);
                (tf || this.localCache[If] !== ff) && this.notifyListeners(If, ff)
              },
              Lf = this.storage.getItem(If);
            (0, bf.N)() && 10 === document.documentMode && Lf !== ff.newValue && ff.newValue !== ff.oldValue ? setTimeout(ef, 10) : ef()
          }
          notifyListeners(ff, tf) {
            this.localCache[ff] = tf;
            const If = this.listeners[ff];
            if (If)
              for (const bf of Array.from(If)) bf(tf ? JSON.parse(tf) : tf)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ff, tf, If) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ff,
                  oldValue: tf,
                  newValue: If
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
          _addListener(ff, tf) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ff] || (this.listeners[ff] = new Set, this.localCache[ff] = this.storage.getItem(ff)), this.listeners[ff].add(tf)
          }
          _removeListener(ff, tf) {
            this.listeners[ff] && (this.listeners[ff].delete(tf), 0 === this.listeners[ff].size && delete this.listeners[ff]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ff, tf) {
            await super._set(ff, tf), this.localCache[ff] = JSON.stringify(tf)
          }
          async _get(ff) {
            const tf = await super._get(ff);
            return this.localCache[ff] = JSON.stringify(tf), tf
          }
          async _remove(ff) {
            await super._remove(ff), delete this.localCache[ff]
          }
        }
        rb.type = "LOCAL";
        const Tb = rb;
        class Ob extends Jb {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ff, tf) {}
          _removeListener(ff, tf) {}
        }
        Ob.type = "SESSION";
        const kb = Ob;
        class Kb {
          constructor(ff) {
            this.eventTarget = ff, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ff) {
            const tf = this.receivers.find((tf => tf.isListeningto(ff)));
            if (tf) return tf;
            const If = new Kb(ff);
            return this.receivers.push(If), If
          }
          isListeningto(ff) {
            return this.eventTarget === ff
          }
          async handleEvent(ff) {
            const tf = ff,
              {
                eventId: If,
                eventType: bf,
                data: ef
              } = tf.data,
              Lf = this.handlersMap[bf];
            if (!(null === Lf || void 0 === Lf ? void 0 : Lf.size)) return;
            tf.ports[0].postMessage({
              status: "ack",
              eventId: If,
              eventType: bf
            });
            const nf = Array.from(Lf).map((async ff => ff(tf.origin, ef))),
              Ef = await
            function(ff) {
              return Promise.all(ff.map((async ff => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ff
                  }
                } catch (tf) {
                  return {
                    fulfilled: !1,
                    reason: tf
                  }
                }
              })))
            }(nf);
            tf.ports[0].postMessage({
              status: "done",
              eventId: If,
              eventType: bf,
              response: Ef
            })
          }
          _subscribe(ff, tf) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ff] || (this.handlersMap[ff] = new Set), this.handlersMap[ff].add(tf)
          }
          _unsubscribe(ff, tf) {
            this.handlersMap[ff] && tf && this.handlersMap[ff].delete(tf), tf && 0 !== this.handlersMap[ff].size || delete this.handlersMap[ff], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function lb() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            If = "";
          for (let bf = 0; bf < tf; bf++) If += Math.floor(10 * Math.random());
          return ff + If
        }
        Kb.receivers = [];
        class Bb {
          constructor(ff) {
            this.target = ff, this.handlers = new Set
          }
          removeMessageHandler(ff) {
            ff.messageChannel && (ff.messageChannel.port1.removeEventListener("message", ff.DD), ff.messageChannel.port1.close()), this.handlers.delete(ff)
          }
          async _send(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const bf = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!bf) throw new Error("connection_unavailable");
            let ef, Lf;
            return new Promise(((nf, Ef) => {
              const af = lb("", 20);
              bf.port1.start();
              const df = setTimeout((() => {
                Ef(new Error("unsupported_event"))
              }), If);
              Lf = {
                messageChannel: bf,
                DD(ff) {
                  const tf = ff;
                  if (tf.data.eventId === af) switch (tf.data.status) {
                    case "ack":
                      clearTimeout(df), ef = setTimeout((() => {
                        Ef(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(ef), nf(tf.data.response);
                      break;
                    default:
                      clearTimeout(df), clearTimeout(ef), Ef(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Lf), bf.port1.addEventListener("message", Lf.DD), this.target.postMessage({
                eventType: ff,
                eventId: af,
                data: tf
              }, [bf.port2])
            })).finally((() => {
              Lf && this.removeMessageHandler(Lf)
            }))
          }
        }

        function Qb() {
          return window
        }

        function Yb() {
          return "undefined" !== typeof Qb().WorkerGlobalScope && "function" === typeof Qb().importScripts
        }
        const Ab = "firebaseLocalStorageDb",
          Sb = "firebaseLocalStorage",
          Vb = "fbase_key";
        class jb {
          constructor(ff) {
            this.request = ff
          }
          toPromise() {
            return new Promise(((ff, tf) => {
              this.request.addEventListener("success", (() => {
                ff(this.request.result)
              })), this.request.addEventListener("error", (() => {
                tf(this.request.error)
              }))
            }))
          }
        }

        function Rb(ff, tf) {
          return ff.transaction([Sb], tf ? "readwrite" : "readonly").objectStore(Sb)
        }

        function Pb() {
          const ff = indexedDB.open(Ab, 1);
          return new Promise(((tf, If) => {
            ff.addEventListener("error", (() => {
              If(ff.error)
            })), ff.addEventListener("upgradeneeded", (() => {
              const tf = ff.result;
              try {
                tf.createObjectStore(Sb, {
                  keyPath: Vb
                })
              } catch (bf) {
                If(bf)
              }
            })), ff.addEventListener("success", (async () => {
              const If = ff.result;
              If.objectStoreNames.contains(Sb) ? tf(If) : (If.close(), await
                function() {
                  const ff = indexedDB.deleteDatabase(Ab);
                  return new jb(ff).toPromise()
                }(), tf(await Pb()))
            }))
          }))
        }
        async function yb(ff, tf, If) {
          const bf = Rb(ff, !0).put({
            [Vb]: tf,
            value: If
          });
          return new jb(bf).toPromise()
        }

        function mb(ff, tf) {
          const If = Rb(ff, !0).delete(tf);
          return new jb(If).toPromise()
        }
        class hb {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await Pb()), this.db
          }
          async _withRetries(ff) {
            let tf = 0;
            for (;;) try {
              const tf = await this._openDb();
              return await ff(tf)
            } catch (If) {
              if (tf++ > 3) throw If;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Yb() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Kb._getInstance(Yb() ? self : null), this.receiver._subscribe("keyChanged", (async (ff, tf) => ({
              keyProcessed: (await this._poll()).includes(tf.key)
            }))), this.receiver._subscribe("ping", (async (ff, tf) => ["keyChanged"]))
          }
          async initializeSender() {
            var ff, tf;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ff) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Bb(this.activeServiceWorker);
            const If = await this.sender._send("ping", {}, 800);
            If && (null === (ff = If[0]) || void 0 === ff ? void 0 : ff.fulfilled) && (null === (tf = If[0]) || void 0 === tf ? void 0 : tf.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ff) {
            if (this.sender && this.activeServiceWorker && function() {
                var ff;
                return (null === (ff = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ff ? void 0 : ff.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ff
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (tf) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ff = await Pb();
              return await yb(ff, Ub, "1"), await mb(ff, Ub), !0
            } catch (ff) {}
            return !1
          }
          async _withPendingWrite(ff) {
            this.pendingWrites++;
            try {
              await ff()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(ff, tf) {
            return this._withPendingWrite((async () => (await this._withRetries((If => yb(If, ff, tf))), this.localCache[ff] = tf, this.notifyServiceWorker(ff))))
          }
          async _get(ff) {
            const tf = await this._withRetries((tf => async function(ff, tf) {
              const If = Rb(ff, !1).get(tf),
                bf = await new jb(If).toPromise();
              return void 0 === bf ? null : bf.value
            }(tf, ff)));
            return this.localCache[ff] = tf, tf
          }
          async _remove(ff) {
            return this._withPendingWrite((async () => (await this._withRetries((tf => mb(tf, ff))), delete this.localCache[ff], this.notifyServiceWorker(ff))))
          }
          async _poll() {
            const ff = await this._withRetries((ff => {
              const tf = Rb(ff, !1).getAll();
              return new jb(tf).toPromise()
            }));
            if (!ff) return [];
            if (0 !== this.pendingWrites) return [];
            const tf = [],
              If = new Set;
            for (const {
                fbase_key: bf,
                value: ef
              }
              of ff) If.add(bf), JSON.stringify(this.localCache[bf]) !== JSON.stringify(ef) && (this.notifyListeners(bf, ef), tf.push(bf));
            for (const bf of Object.keys(this.localCache)) this.localCache[bf] && !If.has(bf) && (this.notifyListeners(bf, null), tf.push(bf));
            return tf
          }
          notifyListeners(ff, tf) {
            this.localCache[ff] = tf;
            const If = this.listeners[ff];
            if (If)
              for (const bf of Array.from(If)) bf(tf)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ff, tf) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ff] || (this.listeners[ff] = new Set, this._get(ff)), this.listeners[ff].add(tf)
          }
          _removeListener(ff, tf) {
            this.listeners[ff] && (this.listeners[ff].delete(tf), 0 === this.listeners[ff].size && delete this.listeners[ff]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        hb.type = "LOCAL";
        const vb = hb;
        const Nb = 1e12;
        class Gb {
          constructor(ff) {
            this.auth = ff, this.counter = Nb, this._widgets = new Map
          }
          render(ff, tf) {
            const If = this.counter;
            return this._widgets.set(If, new Zb(ff, this.auth.name, tf || {})), this.counter++, If
          }
          reset(ff) {
            var tf;
            const If = ff || Nb;
            null === (tf = this._widgets.get(If)) || void 0 === tf || tf.delete(), this._widgets.delete(If)
          }
          getResponse(ff) {
            var tf;
            const If = ff || Nb;
            return (null === (tf = this._widgets.get(If)) || void 0 === tf ? void 0 : tf.getResponse()) || ""
          }
          async execute(ff) {
            var tf;
            const If = ff || Nb;
            return null === (tf = this._widgets.get(If)) || void 0 === tf || tf.execute(), ""
          }
        }
        class Zb {
          constructor(ff, tf, If) {
            this.params = If, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const bf = "string" === typeof ff ? document.getElementById(ff) : ff;
            lf(bf, "argument-error", {
              appName: tf
            }), this.container = bf, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(ff) {
                const tf = [],
                  If = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let bf = 0; bf < ff; bf++) tf.push(If.charAt(Math.floor(Math.random() * If.length)));
                return tf.join("")
              }(50);
              const {
                callback: ff,
                "expired-callback": tf
              } = this.params;
              if (ff) try {
                ff(this.responseToken)
              } catch (If) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, tf) try {
                  tf()
                } catch (If) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const xb = Yt("rcb"),
          ib = new Vf(3e4, 6e4);
        class Mb {
          constructor() {
            var ff;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ff = Qb().grecaptcha) || void 0 === ff ? void 0 : ff.render)
          }
          load(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return lf(function(ff) {
              return ff.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ff)
            }(tf), ff, "argument-error"), this.shouldResolveImmediately(tf) && Kt(Qb().grecaptcha) ? Promise.resolve(Qb().grecaptcha) : new Promise(((If, ef) => {
              const Lf = Qb().setTimeout((() => {
                ef(Tf(ff, "network-request-failed"))
              }), ib.get());
              Qb()[xb] = () => {
                Qb().clearTimeout(Lf), delete Qb()[xb];
                const bf = Qb().grecaptcha;
                if (!bf || !Kt(bf)) return void ef(Tf(ff, "internal-error"));
                const nf = bf.render;
                bf.render = (ff, tf) => {
                  const If = nf(ff, tf);
                  return this.counter++, If
                }, this.hostLanguage = tf, If(bf)
              };
              Qt(`https://www.google.com/recaptcha/api.js??${(0,bf._)({onload:xb,render:"explicit",hl:tf})}`).catch((() => {
                clearTimeout(Lf), ef(Tf(ff, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ff) {
            var tf;
            return !!(null === (tf = Qb().grecaptcha) || void 0 === tf ? void 0 : tf.render) && (ff === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Wb {
          async load(ff) {
            return new Gb(ff)
          }
          clearedOneInstance() {}
        }
        const qb = "recaptcha",
          gb = {
            theme: "light",
            type: "image"
          };
        class pb {
          constructor(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, gb),
              If = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = tf, this.type = qb, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Rt(If), this.isInvisible = "invisible" === this.parameters.size, lf("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const bf = "string" === typeof ff ? document.getElementById(ff) : ff;
            lf(bf, this.auth, "argument-error"), this.container = bf, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Wb : new Mb, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ff = await this.render(),
              tf = this.getAssertedRecaptcha(),
              If = tf.getResponse(ff);
            return If || new Promise((If => {
              const bf = ff => {
                ff && (this.tokenChangeListeners.delete(bf), If(ff))
              };
              this.tokenChangeListeners.add(bf), this.isInvisible && tf.execute(ff)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (ff) {
              return Promise.reject(ff)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((ff => {
              throw this.renderPromise = null, ff
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((ff => {
              this.container.removeChild(ff)
            }))
          }
          validateStartingState() {
            lf(!this.parameters.sitekey, this.auth, "argument-error"), lf(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), lf("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ff) {
            return tf => {
              if (this.tokenChangeListeners.forEach((ff => ff(tf))), "function" === typeof ff) ff(tf);
              else if ("string" === typeof ff) {
                const If = Qb()[ff];
                "function" === typeof If && If(tf)
              }
            }
          }
          assertNotDestroyed() {
            lf(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ff = this.container;
              if (!this.isInvisible) {
                const tf = document.createElement("div");
                ff.appendChild(tf), ff = tf
              }
              this.widgetId = this.getAssertedRecaptcha().render(ff, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            lf(Af() && !Yb(), this.auth, "internal-error"), await
            function() {
              let ff = null;
              return new Promise((tf => {
                "complete" !== document.readyState ? (ff = () => tf(), window.addEventListener("load", ff)) : tf()
              })).catch((tf => {
                throw ff && window.removeEventListener("load", ff), tf
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ff = await async function(ff) {
              return (await hf(ff, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            lf(ff, this.auth, "internal-error"), this.parameters.sitekey = ff
          }
          getAssertedRecaptcha() {
            return lf(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Fb {
          constructor(ff, tf) {
            this.verificationId = ff, this.onConfirmation = tf
          }
          confirm(ff) {
            const tf = Ht._fromVerification(this.verificationId, ff);
            return this.onConfirmation(tf)
          }
        }
        async function Hb(ff, tf, If) {
          const ef = Rt(ff),
            Lf = await Ie(ef, tf, (0, bf.I)(If));
          return new Fb(Lf, (ff => kI(ef, ff)))
        }
        async function fe(ff, tf, If) {
          const ef = (0, bf.I)(ff);
          await rI(!1, ef, "phone");
          const Lf = await Ie(ef.auth, tf, (0, bf.I)(If));
          return new Fb(Lf, (ff => KI(ef, ff)))
        }
        async function te(ff, tf, If) {
          const ef = (0, bf.I)(ff),
            Lf = await Ie(ef.auth, tf, (0, bf.I)(If));
          return new Fb(Lf, (ff => lI(ef, ff)))
        }
        async function Ie(ff, tf, If) {
          var bf;
          const ef = await If.verify();
          try {
            let Lf;
            if (lf("string" === typeof ef, ff, "argument-error"), lf(If.type === qb, ff, "argument-error"), Lf = "string" === typeof tf ? {
                phoneNumber: tf
              } : tf, "session" in Lf) {
              const tf = Lf.session;
              if ("phoneNumber" in Lf) {
                lf("enroll" === tf.type, ff, "internal-error");
                const If = await
                function(ff, tf) {
                  return hf(ff, "POST", "/v2/accounts/mfaEnrollment:start", mf(ff, tf))
                }(ff, {
                  idToken: tf.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Lf.phoneNumber,
                    recaptchaToken: ef
                  }
                });
                return If.phoneSessionInfo.sessionInfo
              } {
                lf("signin" === tf.type, ff, "internal-error");
                const If = (null === (bf = Lf.multiFactorHint) || void 0 === bf ? void 0 : bf.uid) || Lf.multiFactorUid;
                lf(If, ff, "missing-multi-factor-info");
                const nf = await
                function(ff, tf) {
                  return hf(ff, "POST", "/v2/accounts/mfaSignIn:start", mf(ff, tf))
                }(ff, {
                  mfaPendingCredential: tf.credential,
                  mfaEnrollmentId: If,
                  phoneSignInInfo: {
                    recaptchaToken: ef
                  }
                });
                return nf.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: tf
              } = await async function(ff, tf) {
                return hf(ff, "POST", "/v1/accounts:sendVerificationCode", mf(ff, tf))
              }(ff, {
                phoneNumber: Lf.phoneNumber,
                recaptchaToken: ef
              });
              return tf
            }
          } finally {
            If._reset()
          }
        }
        async function be(ff, tf) {
          await JI((0, bf.I)(ff), tf)
        }
        class ee {
          constructor(ff) {
            this.providerId = ee.PROVIDER_ID, this.auth = Rt(ff)
          }
          verifyPhoneNumber(ff, tf) {
            return Ie(this.auth, ff, (0, bf.I)(tf))
          }
          static credential(ff, tf) {
            return Ht._fromVerification(ff, tf)
          }
          static credentialFromResult(ff) {
            const tf = ff;
            return ee.credentialFromTaggedObject(tf)
          }
          static credentialFromError(ff) {
            return ee.credentialFromTaggedObject(ff.customData || {})
          }
          static credentialFromTaggedObject(ff) {
            let {
              _tokenResponse: tf
            } = ff;
            if (!tf) return null;
            const {
              phoneNumber: If,
              temporaryProof: bf
            } = tf;
            return If && bf ? Ht._fromTokenResponse(If, bf) : null
          }
        }

        function Le(ff, tf) {
          return tf ? Et(tf) : (lf(ff._popupRedirectResolver, ff, "argument-error"), ff._popupRedirectResolver)
        }
        ee.PROVIDER_ID = "phone", ee.PHONE_SIGN_IN_METHOD = "phone";
        class ne extends Nt {
          constructor(ff) {
            super("custom", "custom"), this.params = ff
          }
          _getIdTokenResponse(ff) {
            return gt(ff, this._buildIdpRequest())
          }
          _linkToIdToken(ff, tf) {
            return gt(ff, this._buildIdpRequest(tf))
          }
          _getReauthenticationResolver(ff) {
            return gt(ff, this._buildIdpRequest())
          }
          _buildIdpRequest(ff) {
            const tf = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ff && (tf.idToken = ff), tf
          }
        }

        function Ee(ff) {
          return OI(ff.auth, new ne(ff), ff.bypassAuthState)
        }

        function ae(ff) {
          const {
            auth: tf,
            user: If
          } = ff;
          return lf(If, tf, "internal-error"), TI(If, new ne(ff), ff.bypassAuthState)
        }
        async function de(ff) {
          const {
            auth: tf,
            user: If
          } = ff;
          return lf(If, tf, "internal-error"), JI(If, new ne(ff), ff.bypassAuthState)
        }
        class ce {
          constructor(ff, tf, If, bf) {
            let ef = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ff, this.resolver = If, this.user = bf, this.bypassAuthState = ef, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(tf) ? tf : [tf]
          }
          execute() {
            return new Promise((async (ff, tf) => {
              this.pendingPromise = {
                resolve: ff,
                reject: tf
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (If) {
                this.reject(If)
              }
            }))
          }
          async onAuthEvent(ff) {
            const {
              urlResponse: tf,
              sessionId: If,
              postBody: bf,
              tenantId: ef,
              error: Lf,
              type: nf
            } = ff;
            if (Lf) return void this.reject(Lf);
            const Ef = {
              auth: this.auth,
              requestUri: tf,
              sessionId: If,
              tenantId: ef || void 0,
              postBody: bf || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(nf)(Ef))
            } catch (af) {
              this.reject(af)
            }
          }
          onError(ff) {
            this.reject(ff)
          }
          getIdpTask(ff) {
            switch (ff) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return Ee;
              case "linkViaPopup":
              case "linkViaRedirect":
                return de;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return ae;
              default:
                rf(this.auth, "internal-error")
            }
          }
          resolve(ff) {
            Qf(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ff), this.unregisterAndCleanUp()
          }
          reject(ff) {
            Qf(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ff), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const se = new Vf(2e3, 1e4);
        async function De(ff, tf, If) {
          const bf = Rt(ff);
          kf(ff, tf, bI);
          const ef = Le(bf, If);
          return new Xe(bf, "signInViaPopup", tf, ef).executeNotNull()
        }
        async function ze(ff, tf, If) {
          const ef = (0, bf.I)(ff);
          kf(ef.auth, tf, bI);
          const Lf = Le(ef.auth, If);
          return new Xe(ef.auth, "reauthViaPopup", tf, Lf, ef).executeNotNull()
        }
        async function ue(ff, tf, If) {
          const ef = (0, bf.I)(ff);
          kf(ef.auth, tf, bI);
          const Lf = Le(ef.auth, If);
          return new Xe(ef.auth, "linkViaPopup", tf, Lf, ef).executeNotNull()
        }
        class Xe extends ce {
          constructor(ff, tf, If, bf, ef) {
            super(ff, tf, bf, ef), this.provider = If, this.authWindow = null, this.pollId = null, Xe.currentPopupAction && Xe.currentPopupAction.cancel(), Xe.currentPopupAction = this
          }
          async executeNotNull() {
            const ff = await this.execute();
            return lf(ff, this.auth, "internal-error"), ff
          }
          async onExecution() {
            Qf(1 === this.filter.length, "Popup operations only handle one event");
            const ff = lb();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ff), this.authWindow.associatedEvent = ff, this.resolver._originValidation(this.auth).catch((ff => {
              this.reject(ff)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ff => {
              ff || this.reject(Tf(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ff;
            return (null === (ff = this.authWindow) || void 0 === ff ? void 0 : ff.associatedEvent) || null
          }
          cancel() {
            this.reject(Tf(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Xe.currentPopupAction = null
          }
          pollUserCancellation() {
            const ff = () => {
              var tf, If;
              (null === (If = null === (tf = this.authWindow) || void 0 === tf ? void 0 : tf.window) || void 0 === If ? void 0 : If.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Tf(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ff, se.get())
            };
            ff()
          }
        }
        Xe.currentPopupAction = null;
        const oe = "pendingRedirect",
          Ce = new Map;
        class we extends ce {
          constructor(ff, tf) {
            super(ff, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], tf, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ff = Ce.get(this.auth._key());
            if (!ff) {
              try {
                const tf = await async function(ff, tf) {
                  const If = Te(tf),
                    bf = re(ff);
                  if (!await bf._isAvailable()) return !1;
                  const ef = "true" === await bf._get(If);
                  return await bf._remove(If), ef
                }(this.resolver, this.auth) ? await super.execute() : null;
                ff = () => Promise.resolve(tf)
              } catch (tf) {
                ff = () => Promise.reject(tf)
              }
              Ce.set(this.auth._key(), ff)
            }
            return this.bypassAuthState || Ce.set(this.auth._key(), (() => Promise.resolve(null))), ff()
          }
          async onAuthEvent(ff) {
            if ("signInViaRedirect" === ff.type) return super.onAuthEvent(ff);
            if ("unknown" !== ff.type) {
              if (ff.eventId) {
                const tf = await this.auth._redirectUserForId(ff.eventId);
                if (tf) return this.user = tf, super.onAuthEvent(ff);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Ue(ff, tf) {
          return re(ff)._set(Te(tf), "true")
        }

        function Je(ff, tf) {
          Ce.set(ff._key(), tf)
        }

        function re(ff) {
          return Et(ff._redirectPersistence)
        }

        function Te(ff) {
          return st(oe, ff.config.apiKey, ff.name)
        }

        function Oe(ff, tf, If) {
          return async function(ff, tf, If) {
            const bf = Rt(ff);
            kf(ff, tf, bI), await bf._initializationPromise;
            const ef = Le(bf, If);
            return await Ue(ef, bf), ef._openRedirect(bf, tf, "signInViaRedirect")
          }(ff, tf, If)
        }

        function ke(ff, tf, If) {
          return async function(ff, tf, If) {
            const ef = (0, bf.I)(ff);
            kf(ef.auth, tf, bI), await ef.auth._initializationPromise;
            const Lf = Le(ef.auth, If);
            await Ue(Lf, ef.auth);
            const nf = await Qe(ef);
            return Lf._openRedirect(ef.auth, tf, "reauthViaRedirect", nf)
          }(ff, tf, If)
        }

        function Ke(ff, tf, If) {
          return async function(ff, tf, If) {
            const ef = (0, bf.I)(ff);
            kf(ef.auth, tf, bI), await ef.auth._initializationPromise;
            const Lf = Le(ef.auth, If);
            await rI(!1, ef, tf.providerId), await Ue(Lf, ef.auth);
            const nf = await Qe(ef);
            return Lf._openRedirect(ef.auth, tf, "linkViaRedirect", nf)
          }(ff, tf, If)
        }
        async function le(ff, tf) {
          return await Rt(ff)._initializationPromise, Be(ff, tf, !1)
        }
        async function Be(ff, tf) {
          let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const bf = Rt(ff),
            ef = Le(bf, tf),
            Lf = new we(bf, ef, If),
            nf = await Lf.execute();
          return nf && !If && (delete nf.user._redirectEventId, await bf._persistUserIfCurrent(nf.user), await bf._setRedirectUser(null, tf)), nf
        }
        async function Qe(ff) {
          const tf = lb(`${ff.uid}:::`);
          return ff._redirectEventId = tf, await ff.auth._setRedirectUser(ff), await ff.auth._persistUserIfCurrent(ff), tf
        }
        class Ye {
          constructor(ff) {
            this.auth = ff, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(ff) {
            this.consumers.add(ff), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, ff) && (this.sendToConsumer(this.queuedRedirectEvent, ff), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(ff) {
            this.consumers.delete(ff)
          }
          onEvent(ff) {
            if (this.hasEventBeenHandled(ff)) return !1;
            let tf = !1;
            return this.consumers.forEach((If => {
              this.isEventForConsumer(ff, If) && (tf = !0, this.sendToConsumer(ff, If), this.saveEventToCache(ff))
            })), this.hasHandledPotentialRedirect || ! function(ff) {
              switch (ff.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Se(ff);
                default:
                  return !1
              }
            }(ff) || (this.hasHandledPotentialRedirect = !0, tf || (this.queuedRedirectEvent = ff, tf = !0)), tf
          }
          sendToConsumer(ff, tf) {
            var If;
            if (ff.error && !Se(ff)) {
              const bf = (null === (If = ff.error.code) || void 0 === If ? void 0 : If.split("auth/")[1]) || "internal-error";
              tf.onError(Tf(this.auth, bf))
            } else tf.onAuthEvent(ff)
          }
          isEventForConsumer(ff, tf) {
            const If = null === tf.eventId || !!ff.eventId && ff.eventId === tf.eventId;
            return tf.filter.includes(ff.type) && If
          }
          hasEventBeenHandled(ff) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ae(ff))
          }
          saveEventToCache(ff) {
            this.cachedEventUids.add(Ae(ff)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Ae(ff) {
          return [ff.type, ff.eventId, ff.sessionId, ff.tenantId].filter((ff => ff)).join("-")
        }

        function Se(ff) {
          let {
            type: tf,
            error: If
          } = ff;
          return "unknown" === tf && "auth/no-auth-event" === (null === If || void 0 === If ? void 0 : If.code)
        }
        const Ve = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          je = /^https?/;
        async function Re(ff) {
          if (ff.config.emulator) return;
          const {
            authorizedDomains: tf
          } = await async function(ff) {
            return hf(ff, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ff);
          for (const bf of tf) try {
            if (Pe(bf)) return
          } catch (If) {}
          rf(ff, "unauthorized-domain")
        }

        function Pe(ff) {
          const tf = Yf(),
            {
              protocol: If,
              hostname: bf
            } = new URL(tf);
          if (ff.startsWith("chrome-extension://")) {
            const ef = new URL(ff);
            return "" === ef.hostname && "" === bf ? "chrome-extension:" === If && ff.replace("chrome-extension://", "") === tf.replace("chrome-extension://", "") : "chrome-extension:" === If && ef.hostname === bf
          }
          if (!je.test(If)) return !1;
          if (Ve.test(ff)) return bf === ff;
          const ef = ff.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + ef + "|" + ef + ")$", "i").test(bf)
        }
        const ye = new Vf(3e4, 6e4);

        function me() {
          const ff = Qb().___jsl;
          if (null === ff || void 0 === ff ? void 0 : ff.H)
            for (const tf of Object.keys(ff.H))
              if (ff.H[tf].r = ff.H[tf].r || [], ff.H[tf].L = ff.H[tf].L || [], ff.H[tf].r = [...ff.H[tf].L], ff.CP)
                for (let If = 0; If < ff.CP.length; If++) ff.CP[If] = null
        }
        let he = null;

        function ve(ff) {
          return he = he || function(ff) {
            return new Promise(((tf, If) => {
              var bf, ef, Lf;

              function nf() {
                me(), gapi.load("gapi.iframes", {
                  callback: () => {
                    tf(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    me(), If(Tf(ff, "network-request-failed"))
                  },
                  timeout: ye.get()
                })
              }
              if (null === (ef = null === (bf = Qb().gapi) || void 0 === bf ? void 0 : bf.iframes) || void 0 === ef ? void 0 : ef.Iframe) tf(gapi.iframes.getContext());
              else {
                if (!(null === (Lf = Qb().gapi) || void 0 === Lf ? void 0 : Lf.load)) {
                  const tf = Yt("iframefcb");
                  return Qb()[tf] = () => {
                    gapi.load ? nf() : If(Tf(ff, "network-request-failed"))
                  }, Qt(`https://apis.google.com/js/api.js?onload=${tf}`).catch((ff => If(ff)))
                }
                nf()
              }
            })).catch((ff => {
              throw he = null, ff
            }))
          }(ff), he
        }
        const Ne = new Vf(5e3, 15e3),
          Ge = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Ze = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function xe(ff) {
          const tf = ff.config;
          lf(tf.authDomain, ff, "auth-domain-config-required");
          const If = tf.emulator ? jf(tf, "emulator/auth/iframe") : `https://${ff.config.authDomain}/__/auth/iframe`,
            Lf = {
              apiKey: tf.apiKey,
              appName: ff.name,
              v: ef.g
            },
            nf = Ze.get(ff.config.apiHost);
          nf && (Lf.eid = nf);
          const Ef = ff._getFrameworks();
          return Ef.length && (Lf.fw = Ef.join(",")), `${If}?${(0,bf._)(Lf).slice(1)}`
        }
        const ie = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Me {
          constructor(ff) {
            this.window = ff, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ff) {}
          }
        }

        function We(ff, tf, If) {
          let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Lf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const nf = Math.max((window.screen.availHeight - Lf) / 2, 0).toString(),
            Ef = Math.max((window.screen.availWidth - ef) / 2, 0).toString();
          let af = "";
          const df = Object.assign(Object.assign({}, ie), {
              width: ef.toString(),
              height: Lf.toString(),
              top: nf,
              left: Ef
            }),
            sf = (0, bf.J)().toLowerCase();
          If && (af = ot(sf) ? "_blank" : If), ut(sf) && (tf = tf || "http://localhost", df.scrollbars = "yes");
          const Df = Object.entries(df).reduce(((ff, tf) => {
            let [If, bf] = tf;
            return `${ff}${If}=${bf},`
          }), "");
          if (function() {
              var ff;
              return rt(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.J)()) && !!(null === (ff = window.navigator) || void 0 === ff ? void 0 : ff.standalone)
            }(sf) && "_self" !== af) return function(ff, tf) {
            const If = document.createElement("a");
            If.href = ff, If.target = tf;
            const bf = document.createEvent("MouseEvent");
            bf.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), If.dispatchEvent(bf)
          }(tf || "", af), new Me(null);
          const zf = window.open(tf || "", af, Df);
          lf(zf, ff, "popup-blocked");
          try {
            zf.focus()
          } catch (uf) {}
          return new Me(zf)
        }
        const qe = "__/auth/handler",
          ge = "emulator/auth/handler",
          pe = encodeURIComponent("fac");
        async function Fe(ff, tf, If, Lf, nf, Ef) {
            lf(ff.config.authDomain, ff, "auth-domain-config-required"), lf(ff.config.apiKey, ff, "invalid-api-key");
            const af = {
              apiKey: ff.config.apiKey,
              appName: ff.name,
              authType: If,
              redirectUrl: Lf,
              v: ef.g,
              eventId: nf
            };
            if (tf instanceof bI) {
              tf.setDefaultLanguage(ff.languageCode), af.providerId = tf.providerId || "", (0, bf.M)(tf.getCustomParameters()) || (af.customParameters = JSON.stringify(tf.getCustomParameters()));
              for (const [ff, tf] of Object.entries(Ef || {})) af[ff] = tf
            }
            if (tf instanceof eI) {
              const ff = tf.getScopes().filter((ff => "" !== ff));
              ff.length > 0 && (af.scopes = ff.join(","))
            }
            ff.tenantId && (af.tid = ff.tenantId);
            const df = af;
            for (const bf of Object.keys(df)) void 0 === df[bf] && delete df[bf];
            const sf = await ff._getAppCheckToken(),
              Df = sf ? `#${pe}=${encodeURIComponent(sf)}` : "";
            return `${function(ff){let{config:tf}=ff;if(!tf.emulator)return`
            https: //${tf.authDomain}/${qe}`;return jf(tf,ge)}(ff)}?${(0,bf._)(df).slice(1)}${Df}`}const He="webStorageSupport";const fL=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=kb,this._completeRedirectFn=Be,this._overrideRedirectResult=Je}async _openPopup(ff,tf,If,bf){var ef;Qf(null===(ef=this.eventManagers[ff._key()])||void 0===ef?void 0:ef.manager,"_initialize() not called before _openPopup()");return We(ff,await Fe(ff,tf,If,Yf(),bf),lb())}async _openRedirect(ff,tf,If,bf){await this._originValidation(ff);return function(ff){Qb().location.href=ff}(await Fe(ff,tf,If,Yf(),bf)),new Promise((()=>{}))}_initialize(ff){const tf=ff._key();if(this.eventManagers[tf]){const{manager:ff,promise:If}=this.eventManagers[tf];return ff?Promise.resolve(ff):(Qf(If,"If manager is not set, promise should be"),If)}const If=this.initAndGetManager(ff);return this.eventManagers[tf]={promise:If},If.catch((()=>{delete this.eventManagers[tf]})),If}async initAndGetManager(ff){const tf=await async function(ff){const tf=await ve(ff),If=Qb().gapi;return lf(If,ff,"internal-error"),tf.open({where:document.body,url:xe(ff),messageHandlersFilter:If.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Ge,dontclear:!0},(tf=>new Promise((async(If,bf)=>{await tf.restyle({setHideOnLeave:!1});const ef=Tf(ff,"network-request-failed"),Lf=Qb().setTimeout((()=>{bf(ef)}),Ne.get());function nf(){Qb().clearTimeout(Lf),If(tf)}tf.ping(nf).then(nf,(()=>{bf(ef)}))}))))}(ff),If=new Ye(ff);return tf.register("authEvent",(tf=>{lf(null===tf||void 0===tf?void 0:tf.authEvent,ff,"invalid-auth-event");return{status:If.onEvent(tf.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ff._key()]={manager:If},this.iframes[ff._key()]=tf,If}_isIframeWebStorageSupported(ff,tf){this.iframes[ff._key()].send(He,{type:He},(If=>{var bf;const ef=null===(bf=null===If||void 0===If?void 0:If[0])||void 0===bf?void 0:bf[He];void 0!==ef&&tf(!!ef),rf(ff,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ff){const tf=ff._key();return this.originValidationPromises[tf]||(this.originValidationPromises[tf]=Re(ff)),this.originValidationPromises[tf]}get _shouldInitProactively(){return Tt()||Xt()||rt()}};class tL{constructor(ff){this.factorId=ff}_process(ff,tf,If){switch(tf.type){case"enroll":return this._finalizeEnroll(ff,tf.credential,If);case"signin":return this._finalizeSignIn(ff,tf.credential);default:return Bf("unexpected MultiFactorSessionType")}}}class IL extends tL{constructor(ff){super("phone"),this.credential=ff}static _fromCredential(ff){return new IL(ff)}_finalizeEnroll(ff,tf,If){return function(ff,tf){return hf(ff,"POST","/v2/accounts/mfaEnrollment:finalize",mf(ff,tf))}(ff,{idToken:tf,displayName:If,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ff,tf){return function(ff,tf){return hf(ff,"POST","/v2/accounts/mfaSignIn:finalize",mf(ff,tf))}(ff,{mfaPendingCredential:tf,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class bL{constructor(){}static assertion(ff){return IL._fromCredential(ff)}}bL.FACTOR_ID="phone";class eL{static assertionForEnrollment(ff,tf){return LL._fromSecret(ff,tf)}static assertionForSignIn(ff,tf){return LL._fromEnrollmentId(ff,tf)}static async generateSecret(ff){const tf=ff;lf("undefined"!==typeof tf.auth,"internal-error");const If=await(bf=tf.auth,ef={idToken:tf.credential,totpEnrollmentInfo:{}},hf(bf,"POST","/v2/accounts/mfaEnrollment:start",mf(bf,ef)));var bf,ef;return nL._fromStartTotpMfaEnrollmentResponse(If,tf.auth)}}eL.FACTOR_ID="totp";class LL extends tL{constructor(ff,tf,If){super("totp"),this.otp=ff,this.enrollmentId=tf,this.secret=If}static _fromSecret(ff,tf){return new LL(tf,void 0,ff)}static _fromEnrollmentId(ff,tf){return new LL(tf,ff)}async _finalizeEnroll(ff,tf,If){return lf("undefined"!==typeof this.secret,ff,"argument-error"),function(ff,tf){return hf(ff,"POST","/v2/accounts/mfaEnrollment:finalize",mf(ff,tf))}(ff,{idToken:tf,displayName:If,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ff,tf){lf(void 0!==this.enrollmentId&&void 0!==this.otp,ff,"argument-error");const If={verificationCode:this.otp};return function(ff,tf){return hf(ff,"POST","/v2/accounts/mfaSignIn:finalize",mf(ff,tf))}(ff,{mfaPendingCredential:tf,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:If})}}class nL{constructor(ff,tf,If,bf,ef,Lf,nf){this.sessionInfo=Lf,this.auth=nf,this.secretKey=ff,this.hashingAlgorithm=tf,this.codeLength=If,this.codeIntervalSeconds=bf,this.enrollmentCompletionDeadline=ef}static _fromStartTotpMfaEnrollmentResponse(ff,tf){return new nL(ff.totpSessionInfo.sharedSecretKey,ff.totpSessionInfo.hashingAlgorithm,ff.totpSessionInfo.verificationCodeLength,ff.totpSessionInfo.periodSec,new Date(ff.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ff.totpSessionInfo.sessionInfo,tf)}_makeTotpVerificationInfo(ff){return{sessionInfo:this.sessionInfo,verificationCode:ff}}generateQrCodeUrl(ff,tf){var If;let bf=!1;return(EL(ff)||EL(tf))&&(bf=!0),bf&&(EL(ff)&&(ff=(null===(If=this.auth.currentUser)||void 0===If?void 0:If.email)||"unknownuser"),EL(tf)&&(tf=this.auth.name)),`otpauth://totp/${tf}:${ff}?secret=${this.secretKey}&issuer=${tf}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function EL(ff){return"undefined"===typeof ff||0===(null===ff||void 0===ff?void 0:ff.length)}var aL="@firebase/auth",dL="0.23.2";class cL{constructor(ff){this.auth=ff,this.internalListeners=new Map}getUid(){var ff;return this.assertAuthConfigured(),(null===(ff=this.auth.currentUser)||void 0===ff?void 0:ff.uid)||null}async getToken(ff){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ff)}}addAuthTokenListener(ff){if(this.assertAuthConfigured(),this.internalListeners.has(ff))return;const tf=this.auth.onIdTokenChanged((tf=>{ff((null===tf||void 0===tf?void 0:tf.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ff,tf),this.updateProactiveRefresh()}removeAuthTokenListener(ff){this.assertAuthConfigured();const tf=this.internalListeners.get(ff);tf&&(this.internalListeners.delete(ff),tf(),this.updateProactiveRefresh())}assertAuthConfigured(){lf(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const sL=(0,bf.H)("authIdTokenMaxAge")||300;let DL=null;const zL=ff=>async tf=>{const If=tf&&await tf.getIdTokenResult(),bf=If&&((new Date).getTime()-Date.parse(If.issuedAtTime))/1e3;if(bf&&bf>sL)return;const ef=null===If||void 0===If?void 0:If.token;DL!==ef&&(DL=ef,await fetch(ff,{method:ef?"POST":"DELETE",headers:ef?{Authorization:`Bearer ${ef}`}:{}}))};function uL(){let ff=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,ef.M)();const tf=(0,ef.y)(ff,"auth");if(tf.isInitialized())return tf.getImmediate();const If=yt(ff,{popupRedirectResolver:fL,persistence:[vb,Tb,kb]}),Lf=(0,bf.H)("authTokenSyncURL");if(Lf){const ff=zL(Lf);Eb(If,ff,(()=>ff(If.currentUser))),nb(If,(tf=>ff(tf)))}const nf=(0,bf.D)("auth");return nf&&mt(If,`http://${nf}`),If}var XL;XL="Browser",(0,ef.C)(new Ef.c("auth",((ff,tf)=>{let{options:If}=tf;const bf=ff.getProvider("app").getImmediate(),ef=ff.getProvider("heartbeat"),Lf=ff.getProvider("app-check-internal"),{apiKey:nf,authDomain:Ef}=bf.options;lf(nf&&!nf.includes(":"),"invalid-api-key",{appName:bf.name});const af={apiKey:nf,authDomain:Ef,clientPlatform:XL,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Ot(XL)},df=new jt(bf,ef,Lf,af);return function(ff,tf){const If=(null===tf||void 0===tf?void 0:tf.persistence)||[],bf=(Array.isArray(If)?If:[If]).map(Et);(null===tf||void 0===tf?void 0:tf.errorMap)&&ff._updateErrorMap(tf.errorMap),ff._initializeWithPersistence(bf,null===tf||void 0===tf?void 0:tf.popupRedirectResolver)}(df,If),df}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ff,tf,If)=>{ff.getProvider("auth-internal").initialize()}))),(0,ef.C)(new Ef.c("auth-internal",(ff=>(ff=>new cL(ff))(Rt(ff.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,ef.R)(aL,dL,function(ff){switch(ff){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(XL)),(0,ef.R)(aL,dL,"esm2017")}};Object.freeze(modules);for(const ff in modules)Object.freeze(modules[ff]);