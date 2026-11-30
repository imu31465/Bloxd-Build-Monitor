/*! For license information please see qj933q.312.761cba35.chunk.js.LICENSE.txt */
export const id = 312;
export const ids = [312];
export const modules = {
    42931: (ss, Qs, fs) => {
        fs.r(Qs), fs.d(Qs, {
          ActionCodeOperation: () => as,
          ActionCodeURL: () => SQ,
          AuthCredential: () => iQ,
          AuthErrorCodes: () => ys,
          EmailAuthCredential: () => WQ,
          EmailAuthProvider: () => Qf,
          FacebookAuthProvider: () => Df,
          FactorId: () => Fs,
          GithubAuthProvider: () => lf,
          GoogleAuthProvider: () => Kf,
          OAuthCredential: () => RQ,
          OAuthProvider: () => wf,
          OperationType: () => Hs,
          PhoneAuthCredential: () => oQ,
          PhoneAuthProvider: () => Dw,
          PhoneMultiFactorGenerator: () => DD,
          ProviderId: () => vs,
          RecaptchaVerifier: () => oT,
          SAMLAuthProvider: () => vf,
          SignInMethod: () => Us,
          TotpMultiFactorGenerator: () => KD,
          TotpSecret: () => FD,
          TwitterAuthProvider: () => Uf,
          applyActionCode: () => If,
          beforeAuthStateChanged: () => FT,
          browserLocalPersistence: () => jT,
          browserPopupRedirectResolver: () => fD,
          browserSessionPersistence: () => kT,
          checkActionCode: () => pf,
          confirmPasswordReset: () => uf,
          connectAuthEmulator: () => xQ,
          createUserWithEmailAndPassword: () => qf,
          debugErrorMap: () => Os,
          deleteUser: () => BT,
          fetchSignInMethodsForEmail: () => Yf,
          getAdditionalUserInfo: () => wT,
          getAuth: () => MD,
          getIdToken: () => Ws,
          getIdTokenResult: () => Xs,
          getMultiFactorResolver: () => MT,
          getRedirectResult: () => Lw,
          inMemoryPersistence: () => vQ,
          indexedDBLocalPersistence: () => VT,
          initializeAuth: () => pQ,
          initializeRecaptchaConfig: () => KT,
          isSignInWithEmailLink: () => Ef,
          linkWithCredential: () => kf,
          linkWithPhoneNumber: () => Qw,
          linkWithPopup: () => Aw,
          linkWithRedirect: () => Zw,
          multiFactor: () => nT,
          onAuthStateChanged: () => vT,
          onIdTokenChanged: () => lT,
          parseActionCodeURL: () => sf,
          prodErrorMap: () => As,
          reauthenticateWithCredential: () => hf,
          reauthenticateWithPhoneNumber: () => fw,
          reauthenticateWithPopup: () => Ow,
          reauthenticateWithRedirect: () => hw,
          reload: () => fQ,
          sendEmailVerification: () => gf,
          sendPasswordResetEmail: () => rf,
          sendSignInLinkToEmail: () => Vf,
          setPersistence: () => DT,
          signInAnonymously: () => Of,
          signInWithCredential: () => Cf,
          signInWithCustomToken: () => Zf,
          signInWithEmailAndPassword: () => mf,
          signInWithEmailLink: () => zf,
          signInWithPhoneNumber: () => sw,
          signInWithPopup: () => Bw,
          signInWithRedirect: () => kw,
          signOut: () => aT,
          unlink: () => ef,
          updateCurrentUser: () => HT,
          updateEmail: () => Xf,
          updatePassword: () => Rf,
          updatePhoneNumber: () => ww,
          updateProfile: () => Wf,
          useDeviceLanguage: () => UT,
          verifyBeforeUpdateEmail: () => bf,
          verifyPasswordResetCode: () => xf
        });
        var Ts = fs(42907),
          ws = fs(42897);

        function Ds(ss, Qs) {
          var fs = {};
          for (var Ts in ss) Object.prototype.hasOwnProperty.call(ss, Ts) && Qs.indexOf(Ts) < 0 && (fs[Ts] = ss[Ts]);
          if (null != ss && "function" === typeof Object.getOwnPropertySymbols) {
            var ws = 0;
            for (Ts = Object.getOwnPropertySymbols(ss); ws < Ts.length; ws++) Qs.indexOf(Ts[ws]) < 0 && Object.prototype.propertyIsEnumerable.call(ss, Ts[ws]) && (fs[Ts[ws]] = ss[Ts[ws]])
          }
          return fs
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Ks = fs(42913),
          ls = fs(42899);
        const Fs = {
            PHONE: "phone",
            TOTP: "totp"
          },
          vs = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Us = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Hs = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          as = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Bs() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Os = function() {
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
          As = Bs,
          Ms = new Ts.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          ys = {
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
          es = new Ks.e("@firebase/auth");

        function ns(ss) {
          if (es.logLevel <= Ks.b.ERROR) {
            for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
            es.error(`Auth (${ws.f}): ${ss}`, ...fs)
          }
        }

        function Ns(ss) {
          for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
          throw ks(ss, ...fs)
        }

        function cs(ss) {
          for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
          return ks(ss, ...fs)
        }

        function Gs(ss, Qs, fs) {
          const ws = Object.assign(Object.assign({}, As()), {
            [Qs]: fs
          });
          return new Ts.f("auth", "Firebase", ws).create(Qs, {
            appName: ss.name
          })
        }

        function Cs(ss, Qs, fs) {
          if (!(Qs instanceof fs)) throw fs.name !== Qs.constructor.name && Ns(ss, "argument-error"), Gs(ss, "argument-error", `Type of ${Qs.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function ks(ss) {
          for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
          if ("string" !== typeof ss) {
            const Qs = fs[0],
              Ts = [...fs.slice(1)];
            return Ts[0] && (Ts[0].appName = ss.name), ss._errorFactory.create(Qs, ...Ts)
          }
          return Ms.create(ss, ...fs)
        }

        function hs(ss, Qs) {
          if (!ss) {
            for (var fs = arguments.length, Ts = new Array(fs > 2 ? fs - 2 : 0), ws = 2; ws < fs; ws++) Ts[ws - 2] = arguments[ws];
            throw ks(Qs, ...Ts)
          }
        }

        function Zs(ss) {
          const Qs = "INTERNAL ASSERTION FAILED: " + ss;
          throw ns(Qs), new Error(Qs)
        }

        function Ls(ss, Qs) {
          ss || Zs(Qs)
        }

        function ds() {
          var ss;
          return "undefined" !== typeof self && (null === (ss = self.location) || void 0 === ss ? void 0 : ss.href) || ""
        }

        function ts() {
          return "http:" === rs() || "https:" === rs()
        }

        function rs() {
          var ss;
          return "undefined" !== typeof self && (null === (ss = self.location) || void 0 === ss ? void 0 : ss.protocol) || null
        }
        class us {
          constructor(ss, Qs) {
            this.shortDelay = ss, this.longDelay = Qs, Ls(Qs > ss, "Short delay should be less than long delay!"), this.isMobile = (0, Ts.W)() || (0, Ts._)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (ts() || (0, Ts.N)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function Is(ss, Qs) {
          Ls(ss.emulator, "Emulator should always be set here");
          const {
            url: fs
          } = ss.emulator;
          return Qs ? `${fs}${Qs.startsWith("/")?Qs.slice(1):Qs}` : fs
        }
        class ps {
          static initialize(ss, Qs, fs) {
            this.fetchImpl = ss, Qs && (this.headersImpl = Qs), fs && (this.responseImpl = fs)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Zs("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Zs("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Zs("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const xs = {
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
          qs = new us(3e4, 6e4);

        function ms(ss, Qs) {
          return ss.tenantId && !Qs.tenantId ? Object.assign(Object.assign({}, Qs), {
            tenantId: ss.tenantId
          }) : Qs
        }
        async function is(ss, Qs, fs, ws) {
          return Vs(ss, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Ds = {},
              Ks = {};
            ws && ("GET" === Qs ? Ks = ws : Ds = {
              body: JSON.stringify(ws)
            });
            const ls = (0, Ts.db)(Object.assign({
                key: ss.config.apiKey
              }, Ks)).slice(1),
              Fs = await ss._getAdditionalHeaders();
            return Fs["Content-Type"] = "application/json", ss.languageCode && (Fs["X-Firebase-Locale"] = ss.languageCode), ps.fetch()(zs(ss, ss.config.apiHost, fs, ls), Object.assign({
              method: Qs,
              headers: Fs,
              referrerPolicy: "no-referrer"
            }, Ds))
          }))
        }
        async function Vs(ss, Qs, fs) {
          ss._canInitEmulator = !1;
          const ws = Object.assign(Object.assign({}, xs), Qs);
          try {
            const Qs = new Ys(ss),
              Ts = await Promise.race([fs(), Qs.promise]);
            Qs.clearNetworkTimeout();
            const Ds = await Ts.json();
            if ("needConfirmation" in Ds) throw gs(ss, "account-exists-with-different-credential", Ds);
            if (Ts.ok && !("errorMessage" in Ds)) return Ds;
            {
              const Qs = Ts.ok ? Ds.errorMessage : Ds.error.message,
                [fs, Ks] = Qs.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === fs) throw gs(ss, "credential-already-in-use", Ds);
              if ("EMAIL_EXISTS" === fs) throw gs(ss, "email-already-in-use", Ds);
              if ("USER_DISABLED" === fs) throw gs(ss, "user-disabled", Ds);
              const ls = ws[fs] || fs.toLowerCase().replace(/[_\s]+/g, "-");
              if (Ks) throw Gs(ss, ls, Ks);
              Ns(ss, ls)
            }
          } catch (Ds) {
            if (Ds instanceof Ts.g) throw Ds;
            Ns(ss, "network-request-failed", {
              message: String(Ds)
            })
          }
        }
        async function Es(ss, Qs, fs, Ts) {
          let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Ds = await is(ss, Qs, fs, Ts, ws);
          return "mfaPendingCredential" in Ds && Ns(ss, "multi-factor-auth-required", {
            _serverResponse: Ds
          }), Ds
        }

        function zs(ss, Qs, fs, Ts) {
          const ws = `${Qs}${fs}?${Ts}`;
          return ss.config.emulator ? Is(ss.config, ws) : `${ss.config.apiScheme}://${ws}`
        }
        class Ys {
          constructor(ss) {
            this.auth = ss, this.timer = null, this.promise = new Promise(((ss, Qs) => {
              this.timer = setTimeout((() => Qs(cs(this.auth, "network-request-failed"))), qs.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function gs(ss, Qs, fs) {
          const Ts = {
            appName: ss.name
          };
          fs.email && (Ts.email = fs.email), fs.phoneNumber && (Ts.phoneNumber = fs.phoneNumber);
          const ws = cs(ss, Qs, Ts);
          return ws.customData._tokenResponse = fs, ws
        }

        function bs(ss) {
          if (ss) try {
            const Qs = new Date(Number(ss));
            if (!isNaN(Qs.getTime())) return Qs.toUTCString()
          } catch (Qs) {}
        }

        function Ws(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Ts.I)(ss).getIdToken(Qs)
        }
        async function Xs(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const fs = (0, Ts.I)(ss),
            ws = await fs.getIdToken(Qs),
            Ds = Ps(ws);
          hs(Ds && Ds.exp && Ds.auth_time && Ds.iat, fs.auth, "internal-error");
          const Ks = "object" === typeof Ds.firebase ? Ds.firebase : void 0,
            ls = null === Ks || void 0 === Ks ? void 0 : Ks.sign_in_provider;
          return {
            claims: Ds,
            token: ws,
            authTime: bs(Rs(Ds.auth_time)),
            issuedAtTime: bs(Rs(Ds.iat)),
            expirationTime: bs(Rs(Ds.exp)),
            signInProvider: ls || null,
            signInSecondFactor: (null === Ks || void 0 === Ks ? void 0 : Ks.sign_in_second_factor) || null
          }
        }

        function Rs(ss) {
          return 1e3 * Number(ss)
        }

        function Ps(ss) {
          const [Qs, fs, ws] = ss.split(".");
          if (void 0 === Qs || void 0 === fs || void 0 === ws) return ns("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ss = (0, Ts.m)(fs);
            return ss ? JSON.parse(ss) : (ns("Failed to decode base64 JWT payload"), null)
          } catch (Ds) {
            return ns("Caught error parsing JWT payload as JSON", null === Ds || void 0 === Ds ? void 0 : Ds.toString()), null
          }
        }
        async function os(ss, Qs) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Qs;
          try {
            return await Qs
          } catch (fs) {
            throw fs instanceof Ts.g && function(ss) {
              let {
                code: Qs
              } = ss;
              return "auth/user-disabled" === Qs || "auth/user-token-expired" === Qs
            }(fs) && ss.auth.currentUser === ss && await ss.auth.signOut(), fs
          }
        }
        class Ss {
          constructor(ss) {
            this.user = ss, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(ss) {
            var Qs;
            if (ss) {
              const ss = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ss
            } {
              this.errorBackoff = 3e4;
              const ss = (null !== (Qs = this.user.stsTokenManager.expirationTime) && void 0 !== Qs ? Qs : 0) - Date.now() - 3e5;
              return Math.max(0, ss)
            }
          }
          schedule() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Qs = this.getInterval(ss);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Qs)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (ss) {
              return void("auth/network-request-failed" === (null === ss || void 0 === ss ? void 0 : ss.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class sQ {
          constructor(ss, Qs) {
            this.createdAt = ss, this.lastLoginAt = Qs, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = bs(this.lastLoginAt), this.creationTime = bs(this.createdAt)
          }
          _copy(ss) {
            this.createdAt = ss.createdAt, this.lastLoginAt = ss.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function QQ(ss) {
          var Qs;
          const fs = ss.auth,
            Ts = await ss.getIdToken(),
            ws = await os(ss, async function(ss, Qs) {
              return is(ss, "POST", "/v1/accounts:lookup", Qs)
            }(fs, {
              idToken: Ts
            }));
          hs(null === ws || void 0 === ws ? void 0 : ws.users.length, fs, "internal-error");
          const Ks = ws.users[0];
          ss._notifyReloadListener(Ks);
          const ls = (null === (Qs = Ks.providerUserInfo) || void 0 === Qs ? void 0 : Qs.length) ? Ks.providerUserInfo.map((ss => {
            var {
              providerId: Qs
            } = ss, fs = Ds(ss, ["providerId"]);
            return {
              providerId: Qs,
              uid: fs.rawId || "",
              displayName: fs.displayName || null,
              email: fs.email || null,
              phoneNumber: fs.phoneNumber || null,
              photoURL: fs.photoUrl || null
            }
          })) : [];
          const Fs = (vs = ss.providerData, Us = ls, [...vs.filter((ss => !Us.some((Qs => Qs.providerId === ss.providerId)))), ...Us]);
          var vs, Us;
          const Hs = ss.isAnonymous,
            as = !(ss.email && Ks.passwordHash) && !(null === Fs || void 0 === Fs ? void 0 : Fs.length),
            Bs = !!Hs && as,
            Os = {
              uid: Ks.localId,
              displayName: Ks.displayName || null,
              photoURL: Ks.photoUrl || null,
              email: Ks.email || null,
              emailVerified: Ks.emailVerified || !1,
              phoneNumber: Ks.phoneNumber || null,
              tenantId: Ks.tenantId || null,
              providerData: Fs,
              metadata: new sQ(Ks.createdAt, Ks.lastLoginAt),
              isAnonymous: Bs
            };
          Object.assign(ss, Os)
        }
        async function fQ(ss) {
          const Qs = (0, Ts.I)(ss);
          await QQ(Qs), await Qs.auth._persistUserIfCurrent(Qs), Qs.auth._notifyListenersIfCurrent(Qs)
        }
        class TQ {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ss) {
            hs(ss.idToken, "internal-error"), hs("undefined" !== typeof ss.idToken, "internal-error"), hs("undefined" !== typeof ss.refreshToken, "internal-error");
            const Qs = "expiresIn" in ss && "undefined" !== typeof ss.expiresIn ? Number(ss.expiresIn) : function(ss) {
              const Qs = Ps(ss);
              return hs(Qs, "internal-error"), hs("undefined" !== typeof Qs.exp, "internal-error"), hs("undefined" !== typeof Qs.iat, "internal-error"), Number(Qs.exp) - Number(Qs.iat)
            }(ss.idToken);
            this.updateTokensAndExpiration(ss.idToken, ss.refreshToken, Qs)
          }
          async getToken(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return hs(!this.accessToken || this.refreshToken, ss, "user-token-expired"), Qs || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ss, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ss, Qs) {
            const {
              accessToken: fs,
              refreshToken: ws,
              expiresIn: Ds
            } = await async function(ss, Qs) {
              const fs = await Vs(ss, {}, (async () => {
                const fs = (0, Ts.db)({
                    grant_type: "refresh_token",
                    refresh_token: Qs
                  }).slice(1),
                  {
                    tokenApiHost: ws,
                    apiKey: Ds
                  } = ss.config,
                  Ks = zs(ss, ws, "/v1/token", `key=${Ds}`),
                  ls = await ss._getAdditionalHeaders();
                return ls["Content-Type"] = "application/x-www-form-urlencoded", ps.fetch()(Ks, {
                  method: "POST",
                  headers: ls,
                  body: fs
                })
              }));
              return {
                accessToken: fs.access_token,
                expiresIn: fs.expires_in,
                refreshToken: fs.refresh_token
              }
            }(ss, Qs);
            this.updateTokensAndExpiration(fs, ws, Number(Ds))
          }
          updateTokensAndExpiration(ss, Qs, fs) {
            this.refreshToken = Qs || null, this.accessToken = ss || null, this.expirationTime = Date.now() + 1e3 * fs
          }
          static fromJSON(ss, Qs) {
            const {
              refreshToken: fs,
              accessToken: Ts,
              expirationTime: ws
            } = Qs, Ds = new TQ;
            return fs && (hs("string" === typeof fs, "internal-error", {
              appName: ss
            }), Ds.refreshToken = fs), Ts && (hs("string" === typeof Ts, "internal-error", {
              appName: ss
            }), Ds.accessToken = Ts), ws && (hs("number" === typeof ws, "internal-error", {
              appName: ss
            }), Ds.expirationTime = ws), Ds
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(ss) {
            this.accessToken = ss.accessToken, this.refreshToken = ss.refreshToken, this.expirationTime = ss.expirationTime
          }
          _clone() {
            return Object.assign(new TQ, this.toJSON())
          }
          _performRefresh() {
            return Zs("not implemented")
          }
        }

        function wQ(ss, Qs) {
          hs("string" === typeof ss || "undefined" === typeof ss, "internal-error", {
            appName: Qs
          })
        }
        class DQ {
          constructor(ss) {
            var {
              uid: Qs,
              auth: fs,
              stsTokenManager: Ts
            } = ss, ws = Ds(ss, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Ss(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Qs, this.auth = fs, this.stsTokenManager = Ts, this.accessToken = Ts.accessToken, this.displayName = ws.displayName || null, this.email = ws.email || null, this.emailVerified = ws.emailVerified || !1, this.phoneNumber = ws.phoneNumber || null, this.photoURL = ws.photoURL || null, this.isAnonymous = ws.isAnonymous || !1, this.tenantId = ws.tenantId || null, this.providerData = ws.providerData ? [...ws.providerData] : [], this.metadata = new sQ(ws.createdAt || void 0, ws.lastLoginAt || void 0)
          }
          async getIdToken(ss) {
            const Qs = await os(this, this.stsTokenManager.getToken(this.auth, ss));
            return hs(Qs, this.auth, "internal-error"), this.accessToken !== Qs && (this.accessToken = Qs, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Qs
          }
          getIdTokenResult(ss) {
            return Xs(this, ss)
          }
          reload() {
            return fQ(this)
          }
          _assign(ss) {
            this !== ss && (hs(this.uid === ss.uid, this.auth, "internal-error"), this.displayName = ss.displayName, this.photoURL = ss.photoURL, this.email = ss.email, this.emailVerified = ss.emailVerified, this.phoneNumber = ss.phoneNumber, this.isAnonymous = ss.isAnonymous, this.tenantId = ss.tenantId, this.providerData = ss.providerData.map((ss => Object.assign({}, ss))), this.metadata._copy(ss.metadata), this.stsTokenManager._assign(ss.stsTokenManager))
          }
          _clone(ss) {
            const Qs = new DQ(Object.assign(Object.assign({}, this), {
              auth: ss,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Qs.metadata._copy(this.metadata), Qs
          }
          _onReload(ss) {
            hs(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ss, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(ss) {
            this.reloadListener ? this.reloadListener(ss) : this.reloadUserInfo = ss
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              fs = !1;
            ss.idToken && ss.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ss), fs = !0), Qs && await QQ(this), await this.auth._persistUserIfCurrent(this), fs && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ss = await this.getIdToken();
            return await os(this, async function(ss, Qs) {
              return is(ss, "POST", "/v1/accounts:delete", Qs)
            }(this.auth, {
              idToken: ss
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
              providerData: this.providerData.map((ss => Object.assign({}, ss))),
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
          static _fromJSON(ss, Qs) {
            var fs, Ts, ws, Ds, Ks, ls, Fs, vs;
            const Us = null !== (fs = Qs.displayName) && void 0 !== fs ? fs : void 0,
              Hs = null !== (Ts = Qs.email) && void 0 !== Ts ? Ts : void 0,
              as = null !== (ws = Qs.phoneNumber) && void 0 !== ws ? ws : void 0,
              Bs = null !== (Ds = Qs.photoURL) && void 0 !== Ds ? Ds : void 0,
              Os = null !== (Ks = Qs.tenantId) && void 0 !== Ks ? Ks : void 0,
              As = null !== (ls = Qs._redirectEventId) && void 0 !== ls ? ls : void 0,
              Ms = null !== (Fs = Qs.createdAt) && void 0 !== Fs ? Fs : void 0,
              ys = null !== (vs = Qs.lastLoginAt) && void 0 !== vs ? vs : void 0,
              {
                uid: es,
                emailVerified: ns,
                isAnonymous: Ns,
                providerData: cs,
                stsTokenManager: Gs
              } = Qs;
            hs(es && Gs, ss, "internal-error");
            const Cs = TQ.fromJSON(this.name, Gs);
            hs("string" === typeof es, ss, "internal-error"), wQ(Us, ss.name), wQ(Hs, ss.name), hs("boolean" === typeof ns, ss, "internal-error"), hs("boolean" === typeof Ns, ss, "internal-error"), wQ(as, ss.name), wQ(Bs, ss.name), wQ(Os, ss.name), wQ(As, ss.name), wQ(Ms, ss.name), wQ(ys, ss.name);
            const ks = new DQ({
              uid: es,
              auth: ss,
              email: Hs,
              emailVerified: ns,
              displayName: Us,
              isAnonymous: Ns,
              photoURL: Bs,
              phoneNumber: as,
              tenantId: Os,
              stsTokenManager: Cs,
              createdAt: Ms,
              lastLoginAt: ys
            });
            return cs && Array.isArray(cs) && (ks.providerData = cs.map((ss => Object.assign({}, ss)))), As && (ks._redirectEventId = As), ks
          }
          static async _fromIdTokenResponse(ss, Qs) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Ts = new TQ;
            Ts.updateFromServerResponse(Qs);
            const ws = new DQ({
              uid: Qs.localId,
              auth: ss,
              stsTokenManager: Ts,
              isAnonymous: fs
            });
            return await QQ(ws), ws
          }
        }
        const KQ = new Map;

        function lQ(ss) {
          Ls(ss instanceof Function, "Expected a class definition");
          let Qs = KQ.get(ss);
          return Qs ? (Ls(Qs instanceof ss, "Instance stored in cache mismatched with class"), Qs) : (Qs = new ss, KQ.set(ss, Qs), Qs)
        }
        class FQ {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ss, Qs) {
            this.storage[ss] = Qs
          }
          async _get(ss) {
            const Qs = this.storage[ss];
            return void 0 === Qs ? null : Qs
          }
          async _remove(ss) {
            delete this.storage[ss]
          }
          _addListener(ss, Qs) {}
          _removeListener(ss, Qs) {}
        }
        FQ.type = "NONE";
        const vQ = FQ;

        function UQ(ss, Qs, fs) {
          return `firebase:${ss}:${Qs}:${fs}`
        }
        class HQ {
          constructor(ss, Qs, fs) {
            this.persistence = ss, this.auth = Qs, this.userKey = fs;
            const {
              config: Ts,
              name: ws
            } = this.auth;
            this.fullUserKey = UQ(this.userKey, Ts.apiKey, ws), this.fullPersistenceKey = UQ("persistence", Ts.apiKey, ws), this.boundEventHandler = Qs._onStorageEvent.bind(Qs), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ss) {
            return this.persistence._set(this.fullUserKey, ss.toJSON())
          }
          async getCurrentUser() {
            const ss = await this.persistence._get(this.fullUserKey);
            return ss ? DQ._fromJSON(this.auth, ss) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ss) {
            if (this.persistence === ss) return;
            const Qs = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ss, Qs ? this.setCurrentUser(Qs) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ss, Qs) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Qs.length) return new HQ(lQ(vQ), ss, fs);
            const Ts = (await Promise.all(Qs.map((async ss => {
              if (await ss._isAvailable()) return ss
            })))).filter((ss => ss));
            let ws = Ts[0] || lQ(vQ);
            const Ds = UQ(fs, ss.config.apiKey, ss.name);
            let Ks = null;
            for (const vs of Qs) try {
              const Qs = await vs._get(Ds);
              if (Qs) {
                const fs = DQ._fromJSON(ss, Qs);
                vs !== ws && (Ks = fs), ws = vs;
                break
              }
            } catch (Fs) {}
            const ls = Ts.filter((ss => ss._shouldAllowMigration));
            return ws._shouldAllowMigration && ls.length ? (ws = ls[0], Ks && await ws._set(Ds, Ks.toJSON()), await Promise.all(Qs.map((async ss => {
              if (ss !== ws) try {
                await ss._remove(Ds)
              } catch (Fs) {}
            }))), new HQ(ws, ss, fs)) : new HQ(ws, ss, fs)
          }
        }

        function aQ(ss) {
          const Qs = ss.toLowerCase();
          if (Qs.includes("opera/") || Qs.includes("opr/") || Qs.includes("opios/")) return "Opera";
          if (MQ(Qs)) return "IEMobile";
          if (Qs.includes("msie") || Qs.includes("trident/")) return "IE";
          if (Qs.includes("edge/")) return "Edge";
          if (BQ(Qs)) return "Firefox";
          if (Qs.includes("silk/")) return "Silk";
          if (eQ(Qs)) return "Blackberry";
          if (nQ(Qs)) return "Webos";
          if (OQ(Qs)) return "Safari";
          if ((Qs.includes("chrome/") || AQ(Qs)) && !Qs.includes("edge/")) return "Chrome";
          if (yQ(Qs)) return "Android";
          {
            const Qs = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              fs = ss.match(Qs);
            if (2 === (null === fs || void 0 === fs ? void 0 : fs.length)) return fs[1]
          }
          return "Other"
        }

        function BQ() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ts.J)();
          return /firefox\//i.test(ss)
        }

        function OQ() {
          const ss = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ts.J)()).toLowerCase();
          return ss.includes("safari/") && !ss.includes("chrome/") && !ss.includes("crios/") && !ss.includes("android")
        }

        function AQ() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ts.J)();
          return /crios\//i.test(ss)
        }

        function MQ() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ts.J)();
          return /iemobile/i.test(ss)
        }

        function yQ() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ts.J)();
          return /android/i.test(ss)
        }

        function eQ() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ts.J)();
          return /blackberry/i.test(ss)
        }

        function nQ() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ts.J)();
          return /webos/i.test(ss)
        }

        function NQ() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ts.J)();
          return /iphone|ipad|ipod/i.test(ss) || /macintosh/i.test(ss) && /mobile/i.test(ss)
        }

        function cQ() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ts.J)();
          return NQ(ss) || yQ(ss) || nQ(ss) || eQ(ss) || /windows phone/i.test(ss) || MQ(ss)
        }

        function GQ(ss) {
          let Qs, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ss) {
            case "Browser":
              Qs = aQ((0, Ts.J)());
              break;
            case "Worker":
              Qs = `${aQ((0,Ts.J)())}-${ss}`;
              break;
            default:
              Qs = ss
          }
          const Ds = fs.length ? fs.join(",") : "FirebaseCore-web";
          return `${Qs}/JsCore/${ws.f}/${Ds}`
        }
        async function jQ(ss, Qs) {
          return is(ss, "GET", "/v2/recaptchaConfig", ms(ss, Qs))
        }

        function CQ(ss) {
          return void 0 !== ss && void 0 !== ss.getResponse
        }

        function kQ(ss) {
          return void 0 !== ss && void 0 !== ss.enterprise
        }
        class hQ {
          constructor(ss) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ss.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ss.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ss.recaptchaEnforcementState.some((ss => "EMAIL_PASSWORD_PROVIDER" === ss.provider && "OFF" !== ss.enforcementState))
          }
        }

        function ZQ(ss) {
          return new Promise(((Qs, fs) => {
            const Ts = document.createElement("script");
            Ts.setAttribute("src", ss), Ts.onload = Qs, Ts.onerror = ss => {
                const Qs = cs("internal-error");
                Qs.customData = ss, fs(Qs)
              }, Ts.type = "text/javascript", Ts.charset = "UTF-8",
              function() {
                var ss, Qs;
                return null !== (Qs = null === (ss = document.getElementsByTagName("head")) || void 0 === ss ? void 0 : ss[0]) && void 0 !== Qs ? Qs : document
              }().appendChild(Ts)
          }))
        }

        function LQ(ss) {
          return `__${ss}${Math.floor(1e6*Math.random())}`
        }
        class dQ {
          constructor(ss) {
            this.type = "recaptcha-enterprise", this.auth = uQ(ss)
          }
          async verify() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function fs(Qs, fs, Ts) {
              const ws = window.grecaptcha;
              kQ(ws) ? ws.enterprise.ready((() => {
                ws.enterprise.execute(Qs, {
                  action: ss
                }).then((ss => {
                  fs(ss)
                })).catch((() => {
                  fs("NO_RECAPTCHA")
                }))
              })) : Ts(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ss, Ts) => {
              (async function(ss) {
                if (!Qs) {
                  if (null == ss.tenantId && null != ss._agentRecaptchaConfig) return ss._agentRecaptchaConfig.siteKey;
                  if (null != ss.tenantId && void 0 !== ss._tenantRecaptchaConfigs[ss.tenantId]) return ss._tenantRecaptchaConfigs[ss.tenantId].siteKey
                }
                return new Promise((async (Qs, fs) => {
                  jQ(ss, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Ts => {
                    if (void 0 !== Ts.recaptchaKey) {
                      const fs = new hQ(Ts);
                      return null == ss.tenantId ? ss._agentRecaptchaConfig = fs : ss._tenantRecaptchaConfigs[ss.tenantId] = fs, Qs(fs.siteKey)
                    }
                    fs(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ss => {
                    fs(ss)
                  }))
                }))
              })(this.auth).then((ws => {
                if (!Qs && kQ(window.grecaptcha)) fs(ws, ss, Ts);
                else {
                  if ("undefined" === typeof window) return void Ts(new Error("RecaptchaVerifier is only supported in browser"));
                  ZQ("https://www.google.com/recaptcha/enterprise.js?render=" + ws).then((() => {
                    fs(ws, ss, Ts)
                  })).catch((ss => {
                    Ts(ss)
                  }))
                }
              })).catch((ss => {
                Ts(ss)
              }))
            }))
          }
        }
        async function tQ(ss, Qs, fs) {
          let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const ws = new dQ(ss);
          let Ds;
          try {
            Ds = await ws.verify(fs)
          } catch (ls) {
            Ds = await ws.verify(fs, !0)
          }
          const Ks = Object.assign({}, Qs);
          return Ts ? Object.assign(Ks, {
            captchaResp: Ds
          }) : Object.assign(Ks, {
            captchaResponse: Ds
          }), Object.assign(Ks, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Ks, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Ks
        }
        class JQ {
          constructor(ss) {
            this.auth = ss, this.queue = []
          }
          pushCallback(ss, Qs) {
            const fs = Qs => new Promise(((fs, Ts) => {
              try {
                fs(ss(Qs))
              } catch (ws) {
                Ts(ws)
              }
            }));
            fs.onAbort = Qs, this.queue.push(fs);
            const Ts = this.queue.length - 1;
            return () => {
              this.queue[Ts] = () => Promise.resolve()
            }
          }
          async runMiddleware(ss) {
            if (this.auth.currentUser === ss) return;
            const Qs = [];
            try {
              for (const fs of this.queue) await fs(ss), fs.onAbort && Qs.push(fs.onAbort)
            } catch (fs) {
              Qs.reverse();
              for (const ss of Qs) try {
                ss()
              } catch (Ts) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === fs || void 0 === fs ? void 0 : fs.message
              })
            }
          }
        }
        class rQ {
          constructor(ss, Qs, fs, Ts) {
            this.app = ss, this.heartbeatServiceProvider = Qs, this.appCheckServiceProvider = fs, this.config = Ts, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new IQ(this), this.idTokenSubscription = new IQ(this), this.beforeStateQueue = new JQ(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Ms, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ss.name, this.clientVersion = Ts.sdkClientVersion
          }
          _initializeWithPersistence(ss, Qs) {
            return Qs && (this._popupRedirectResolver = lQ(Qs)), this._initializationPromise = this.queue((async () => {
              var fs, Ts;
              if (!this._deleted && (this.persistenceManager = await HQ.create(this, ss), !this._deleted)) {
                if (null === (fs = this._popupRedirectResolver) || void 0 === fs ? void 0 : fs._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (ws) {}
                await this.initializeCurrentUser(Qs), this.lastNotifiedUid = (null === (Ts = this.currentUser) || void 0 === Ts ? void 0 : Ts.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ss = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ss ? this.currentUser && ss && this.currentUser.uid === ss.uid ? (this._currentUser._assign(ss), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ss, !0) : void 0
          }
          async initializeCurrentUser(ss) {
            var Qs;
            const fs = await this.assertedPersistence.getCurrentUser();
            let Ts = fs,
              ws = !1;
            if (ss && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const fs = null === (Qs = this.redirectUser) || void 0 === Qs ? void 0 : Qs._redirectEventId,
                Ds = null === Ts || void 0 === Ts ? void 0 : Ts._redirectEventId,
                Ks = await this.tryRedirectSignIn(ss);
              fs && fs !== Ds || !(null === Ks || void 0 === Ks ? void 0 : Ks.user) || (Ts = Ks.user, ws = !0)
            }
            if (!Ts) return this.directlySetCurrentUser(null);
            if (!Ts._redirectEventId) {
              if (ws) try {
                await this.beforeStateQueue.runMiddleware(Ts)
              } catch (Ds) {
                Ts = fs, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Ds)))
              }
              return Ts ? this.reloadAndSetCurrentUserOrClear(Ts) : this.directlySetCurrentUser(null)
            }
            return hs(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Ts._redirectEventId ? this.directlySetCurrentUser(Ts) : this.reloadAndSetCurrentUserOrClear(Ts)
          }
          async tryRedirectSignIn(ss) {
            let Qs = null;
            try {
              Qs = await this._popupRedirectResolver._completeRedirectFn(this, ss, !0)
            } catch (fs) {
              await this._setRedirectUser(null)
            }
            return Qs
          }
          async reloadAndSetCurrentUserOrClear(ss) {
            try {
              await QQ(ss)
            } catch (Qs) {
              if ("auth/network-request-failed" !== (null === Qs || void 0 === Qs ? void 0 : Qs.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(ss)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const ss = navigator;
              return ss.languages && ss.languages[0] || ss.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(ss) {
            const Qs = ss ? (0, Ts.I)(ss) : null;
            return Qs && hs(Qs.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Qs && Qs._clone(this))
          }
          async _updateCurrentUser(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ss && hs(this.tenantId === ss.tenantId, this, "tenant-id-mismatch"), Qs || await this.beforeStateQueue.runMiddleware(ss), this.queue((async () => {
              await this.directlySetCurrentUser(ss), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ss) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(lQ(ss))
            }))
          }
          async initializeRecaptchaConfig() {
            const ss = await jQ(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Qs = new hQ(ss);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Qs : this._tenantRecaptchaConfigs[this.tenantId] = Qs, Qs.emailPasswordEnabled) {
              new dQ(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ss) {
            this._errorFactory = new Ts.f("auth", "Firebase", ss())
          }
          onAuthStateChanged(ss, Qs, fs) {
            return this.registerStateListener(this.authStateSubscription, ss, Qs, fs)
          }
          beforeAuthStateChanged(ss, Qs) {
            return this.beforeStateQueue.pushCallback(ss, Qs)
          }
          onIdTokenChanged(ss, Qs, fs) {
            return this.registerStateListener(this.idTokenSubscription, ss, Qs, fs)
          }
          toJSON() {
            var ss;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (ss = this._currentUser) || void 0 === ss ? void 0 : ss.toJSON()
            }
          }
          async _setRedirectUser(ss, Qs) {
            const fs = await this.getOrInitRedirectPersistenceManager(Qs);
            return null === ss ? fs.removeCurrentUser() : fs.setCurrentUser(ss)
          }
          async getOrInitRedirectPersistenceManager(ss) {
            if (!this.redirectPersistenceManager) {
              const Qs = ss && lQ(ss) || this._popupRedirectResolver;
              hs(Qs, this, "argument-error"), this.redirectPersistenceManager = await HQ.create(this, [lQ(Qs._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ss) {
            var Qs, fs;
            return this._isInitialized && await this.queue((async () => {})), (null === (Qs = this._currentUser) || void 0 === Qs ? void 0 : Qs._redirectEventId) === ss ? this._currentUser : (null === (fs = this.redirectUser) || void 0 === fs ? void 0 : fs._redirectEventId) === ss ? this.redirectUser : null
          }
          async _persistUserIfCurrent(ss) {
            if (ss === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(ss)))
          }
          _notifyListenersIfCurrent(ss) {
            ss === this.currentUser && this.notifyAuthListeners()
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
            var ss, Qs;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const fs = null !== (Qs = null === (ss = this.currentUser) || void 0 === ss ? void 0 : ss.uid) && void 0 !== Qs ? Qs : null;
            this.lastNotifiedUid !== fs && (this.lastNotifiedUid = fs, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ss, Qs, fs, Ts) {
            if (this._deleted) return () => {};
            const ws = "function" === typeof Qs ? Qs : Qs.next.bind(Qs),
              Ds = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return hs(Ds, this, "internal-error"), Ds.then((() => ws(this.currentUser))), "function" === typeof Qs ? ss.addObserver(Qs, fs, Ts) : ss.addObserver(Qs)
          }
          async directlySetCurrentUser(ss) {
            this.currentUser && this.currentUser !== ss && this._currentUser._stopProactiveRefresh(), ss && this.isProactiveRefreshEnabled && ss._startProactiveRefresh(), this.currentUser = ss, ss ? await this.assertedPersistence.setCurrentUser(ss) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ss) {
            return this.operations = this.operations.then(ss, ss), this.operations
          }
          get assertedPersistence() {
            return hs(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ss) {
            ss && !this.frameworks.includes(ss) && (this.frameworks.push(ss), this.frameworks.sort(), this.clientVersion = GQ(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ss;
            const Qs = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Qs["X-Firebase-gmpid"] = this.app.options.appId);
            const fs = await (null === (ss = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ss ? void 0 : ss.getHeartbeatsHeader());
            fs && (Qs["X-Firebase-Client"] = fs);
            const Ts = await this._getAppCheckToken();
            return Ts && (Qs["X-Firebase-AppCheck"] = Ts), Qs
          }
          async _getAppCheckToken() {
            var ss;
            const Qs = await (null === (ss = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ss ? void 0 : ss.getToken());
            return (null === Qs || void 0 === Qs ? void 0 : Qs.error) && function(ss) {
              if (es.logLevel <= Ks.b.WARN) {
                for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
                es.warn(`Auth (${ws.f}): ${ss}`, ...fs)
              }
            }(`Error while retrieving App Check token: ${Qs.error}`), null === Qs || void 0 === Qs ? void 0 : Qs.token
          }
        }

        function uQ(ss) {
          return (0, Ts.I)(ss)
        }
        class IQ {
          constructor(ss) {
            this.auth = ss, this.observer = null, this.addObserver = (0, Ts.x)((ss => this.observer = ss))
          }
          get next() {
            return hs(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function pQ(ss, Qs) {
          const fs = (0, ws.w)(ss, "auth");
          if (fs.isInitialized()) {
            const ss = fs.getImmediate(),
              ws = fs.getOptions();
            if ((0, Ts.y)(ws, null !== Qs && void 0 !== Qs ? Qs : {})) return ss;
            Ns(ss, "already-initialized")
          }
          return fs.initialize({
            options: Qs
          })
        }

        function xQ(ss, Qs, fs) {
          const Ts = uQ(ss);
          hs(Ts._canInitEmulator, Ts, "emulator-config-failed"), hs(/^https?:\/\//.test(Qs), Ts, "invalid-emulator-scheme");
          const ws = !!(null === fs || void 0 === fs ? void 0 : fs.disableWarnings),
            Ds = qQ(Qs),
            {
              host: Ks,
              port: ls
            } = function(ss) {
              const Qs = qQ(ss),
                fs = /(\/\/)?([^?#/]+)/.exec(ss.substr(Qs.length));
              if (!fs) return {
                host: "",
                port: null
              };
              const Ts = fs[2].split("@").pop() || "",
                ws = /^(\[[^\]]+\])(:|$)/.exec(Ts);
              if (ws) {
                const ss = ws[1];
                return {
                  host: ss,
                  port: mQ(Ts.substr(ss.length + 1))
                }
              } {
                const [ss, Qs] = Ts.split(":");
                return {
                  host: ss,
                  port: mQ(Qs)
                }
              }
            }(Qs),
            Fs = null === ls ? "" : `:${ls}`;
          Ts.config.emulator = {
            url: `${Ds}//${Ks}${Fs}/`
          }, Ts.settings.appVerificationDisabledForTesting = !0, Ts.emulatorConfig = Object.freeze({
            host: Ks,
            port: ls,
            protocol: Ds.replace(":", ""),
            options: Object.freeze({
              disableWarnings: ws
            })
          }), ws || function() {
            function ss() {
              const ss = document.createElement("p"),
                Qs = ss.style;
              ss.innerText = "Running in emulator mode. Do not use with production credentials.", Qs.position = "fixed", Qs.width = "100%", Qs.backgroundColor = "#ffffff", Qs.border = ".1em solid #000000", Qs.color = "#b50000", Qs.bottom = "0px", Qs.left = "0px", Qs.margin = "0px", Qs.zIndex = "10000", Qs.textAlign = "center", ss.classList.add("firebase-emulator-warning"), document.body.appendChild(ss)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ss) : ss())
          }()
        }

        function qQ(ss) {
          const Qs = ss.indexOf(":");
          return Qs < 0 ? "" : ss.substr(0, Qs + 1)
        }

        function mQ(ss) {
          if (!ss) return null;
          const Qs = Number(ss);
          return isNaN(Qs) ? null : Qs
        }
        class iQ {
          constructor(ss, Qs) {
            this.providerId = ss, this.signInMethod = Qs
          }
          toJSON() {
            return Zs("not implemented")
          }
          _getIdTokenResponse(ss) {
            return Zs("not implemented")
          }
          _linkToIdToken(ss, Qs) {
            return Zs("not implemented")
          }
          _getReauthenticationResolver(ss) {
            return Zs("not implemented")
          }
        }
        async function VQ(ss, Qs) {
          return is(ss, "POST", "/v1/accounts:resetPassword", ms(ss, Qs))
        }
        async function EQ(ss, Qs) {
          return is(ss, "POST", "/v1/accounts:update", Qs)
        }
        async function zQ(ss, Qs) {
          return Es(ss, "POST", "/v1/accounts:signInWithPassword", ms(ss, Qs))
        }
        async function YQ(ss, Qs) {
          return is(ss, "POST", "/v1/accounts:sendOobCode", ms(ss, Qs))
        }
        async function gQ(ss, Qs) {
          return YQ(ss, Qs)
        }
        async function bQ(ss, Qs) {
          return YQ(ss, Qs)
        }
        class WQ extends iQ {
          constructor(ss, Qs, fs) {
            let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", fs), this._email = ss, this._password = Qs, this._tenantId = Ts
          }
          static _fromEmailAndPassword(ss, Qs) {
            return new WQ(ss, Qs, "password")
          }
          static _fromEmailAndCode(ss, Qs) {
            return new WQ(ss, Qs, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(ss) {
            const Qs = "string" === typeof ss ? JSON.parse(ss) : ss;
            if ((null === Qs || void 0 === Qs ? void 0 : Qs.email) && (null === Qs || void 0 === Qs ? void 0 : Qs.password)) {
              if ("password" === Qs.signInMethod) return this._fromEmailAndPassword(Qs.email, Qs.password);
              if ("emailLink" === Qs.signInMethod) return this._fromEmailAndCode(Qs.email, Qs.password, Qs.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ss) {
            var Qs;
            switch (this.signInMethod) {
              case "password":
                const fs = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Qs = ss._getRecaptchaConfig()) || void 0 === Qs ? void 0 : Qs.emailPasswordEnabled) {
                  const Qs = await tQ(ss, fs, "signInWithPassword");
                  return zQ(ss, Qs)
                }
                return zQ(ss, fs).catch((async Qs => {
                  if ("auth/missing-recaptcha-token" === Qs.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Qs = await tQ(ss, fs, "signInWithPassword");
                    return zQ(ss, Qs)
                  }
                  return Promise.reject(Qs)
                }));
              case "emailLink":
                return async function(ss, Qs) {
                  return Es(ss, "POST", "/v1/accounts:signInWithEmailLink", ms(ss, Qs))
                }(ss, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Ns(ss, "internal-error")
            }
          }
          async _linkToIdToken(ss, Qs) {
            switch (this.signInMethod) {
              case "password":
                return EQ(ss, {
                  idToken: Qs,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ss, Qs) {
                  return Es(ss, "POST", "/v1/accounts:signInWithEmailLink", ms(ss, Qs))
                }(ss, {
                  idToken: Qs,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Ns(ss, "internal-error")
            }
          }
          _getReauthenticationResolver(ss) {
            return this._getIdTokenResponse(ss)
          }
        }
        async function XQ(ss, Qs) {
          return Es(ss, "POST", "/v1/accounts:signInWithIdp", ms(ss, Qs))
        }
        class RQ extends iQ {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ss) {
            const Qs = new RQ(ss.providerId, ss.signInMethod);
            return ss.idToken || ss.accessToken ? (ss.idToken && (Qs.idToken = ss.idToken), ss.accessToken && (Qs.accessToken = ss.accessToken), ss.nonce && !ss.pendingToken && (Qs.nonce = ss.nonce), ss.pendingToken && (Qs.pendingToken = ss.pendingToken)) : ss.oauthToken && ss.oauthTokenSecret ? (Qs.accessToken = ss.oauthToken, Qs.secret = ss.oauthTokenSecret) : Ns("argument-error"), Qs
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
          static fromJSON(ss) {
            const Qs = "string" === typeof ss ? JSON.parse(ss) : ss,
              {
                providerId: fs,
                signInMethod: Ts
              } = Qs,
              ws = Ds(Qs, ["providerId", "signInMethod"]);
            if (!fs || !Ts) return null;
            const Ks = new RQ(fs, Ts);
            return Ks.idToken = ws.idToken || void 0, Ks.accessToken = ws.accessToken || void 0, Ks.secret = ws.secret, Ks.nonce = ws.nonce, Ks.pendingToken = ws.pendingToken || null, Ks
          }
          _getIdTokenResponse(ss) {
            return XQ(ss, this.buildRequest())
          }
          _linkToIdToken(ss, Qs) {
            const fs = this.buildRequest();
            return fs.idToken = Qs, XQ(ss, fs)
          }
          _getReauthenticationResolver(ss) {
            const Qs = this.buildRequest();
            return Qs.autoCreate = !1, XQ(ss, Qs)
          }
          buildRequest() {
            const ss = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ss.pendingToken = this.pendingToken;
            else {
              const Qs = {};
              this.idToken && (Qs.id_token = this.idToken), this.accessToken && (Qs.access_token = this.accessToken), this.secret && (Qs.oauth_token_secret = this.secret), Qs.providerId = this.providerId, this.nonce && !this.pendingToken && (Qs.nonce = this.nonce), ss.postBody = (0, Ts.db)(Qs)
            }
            return ss
          }
        }
        const PQ = {
          USER_NOT_FOUND: "user-not-found"
        };
        class oQ extends iQ {
          constructor(ss) {
            super("phone", "phone"), this.params = ss
          }
          static _fromVerification(ss, Qs) {
            return new oQ({
              verificationId: ss,
              verificationCode: Qs
            })
          }
          static _fromTokenResponse(ss, Qs) {
            return new oQ({
              phoneNumber: ss,
              temporaryProof: Qs
            })
          }
          _getIdTokenResponse(ss) {
            return async function(ss, Qs) {
              return Es(ss, "POST", "/v1/accounts:signInWithPhoneNumber", ms(ss, Qs))
            }(ss, this._makeVerificationRequest())
          }
          _linkToIdToken(ss, Qs) {
            return async function(ss, Qs) {
              const fs = await Es(ss, "POST", "/v1/accounts:signInWithPhoneNumber", ms(ss, Qs));
              if (fs.temporaryProof) throw gs(ss, "account-exists-with-different-credential", fs);
              return fs
            }(ss, Object.assign({
              idToken: Qs
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ss) {
            return async function(ss, Qs) {
              return Es(ss, "POST", "/v1/accounts:signInWithPhoneNumber", ms(ss, Object.assign(Object.assign({}, Qs), {
                operation: "REAUTH"
              })), PQ)
            }(ss, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ss,
              phoneNumber: Qs,
              verificationId: fs,
              verificationCode: Ts
            } = this.params;
            return ss && Qs ? {
              temporaryProof: ss,
              phoneNumber: Qs
            } : {
              sessionInfo: fs,
              code: Ts
            }
          }
          toJSON() {
            const ss = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (ss.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (ss.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (ss.verificationCode = this.params.verificationCode), this.params.verificationId && (ss.verificationId = this.params.verificationId), ss
          }
          static fromJSON(ss) {
            "string" === typeof ss && (ss = JSON.parse(ss));
            const {
              verificationId: Qs,
              verificationCode: fs,
              phoneNumber: Ts,
              temporaryProof: ws
            } = ss;
            return fs || Qs || Ts || ws ? new oQ({
              verificationId: Qs,
              verificationCode: fs,
              phoneNumber: Ts,
              temporaryProof: ws
            }) : null
          }
        }
        class SQ {
          constructor(ss) {
            var Qs, fs, ws, Ds, Ks, ls;
            const Fs = (0, Ts.cb)((0, Ts.z)(ss)),
              vs = null !== (Qs = Fs.apiKey) && void 0 !== Qs ? Qs : null,
              Us = null !== (fs = Fs.oobCode) && void 0 !== fs ? fs : null,
              Hs = function(ss) {
                switch (ss) {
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
              }(null !== (ws = Fs.mode) && void 0 !== ws ? ws : null);
            hs(vs && Us && Hs, "argument-error"), this.apiKey = vs, this.operation = Hs, this.code = Us, this.continueUrl = null !== (Ds = Fs.continueUrl) && void 0 !== Ds ? Ds : null, this.languageCode = null !== (Ks = Fs.languageCode) && void 0 !== Ks ? Ks : null, this.tenantId = null !== (ls = Fs.tenantId) && void 0 !== ls ? ls : null
          }
          static parseLink(ss) {
            const Qs = function(ss) {
              const Qs = (0, Ts.cb)((0, Ts.z)(ss)).link,
                fs = Qs ? (0, Ts.cb)((0, Ts.z)(Qs)).deep_link_id : null,
                ws = (0, Ts.cb)((0, Ts.z)(ss)).deep_link_id;
              return (ws ? (0, Ts.cb)((0, Ts.z)(ws)).link : null) || ws || fs || Qs || ss
            }(ss);
            try {
              return new SQ(Qs)
            } catch (fs) {
              return null
            }
          }
        }

        function sf(ss) {
          return SQ.parseLink(ss)
        }
        class Qf {
          constructor() {
            this.providerId = Qf.PROVIDER_ID
          }
          static credential(ss, Qs) {
            return WQ._fromEmailAndPassword(ss, Qs)
          }
          static credentialWithLink(ss, Qs) {
            const fs = SQ.parseLink(Qs);
            return hs(fs, "argument-error"), WQ._fromEmailAndCode(ss, fs.code, fs.tenantId)
          }
        }
        Qf.PROVIDER_ID = "password", Qf.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", Qf.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class ff {
          constructor(ss) {
            this.providerId = ss, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(ss) {
            this.defaultLanguageCode = ss
          }
          setCustomParameters(ss) {
            return this.customParameters = ss, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Tf extends ff {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(ss) {
            return this.scopes.includes(ss) || this.scopes.push(ss), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class wf extends Tf {
          static credentialFromJSON(ss) {
            const Qs = "string" === typeof ss ? JSON.parse(ss) : ss;
            return hs("providerId" in Qs && "signInMethod" in Qs, "argument-error"), RQ._fromParams(Qs)
          }
          credential(ss) {
            return this._credential(Object.assign(Object.assign({}, ss), {
              nonce: ss.rawNonce
            }))
          }
          _credential(ss) {
            return hs(ss.idToken || ss.accessToken, "argument-error"), RQ._fromParams(Object.assign(Object.assign({}, ss), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ss) {
            return wf.oauthCredentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return wf.oauthCredentialFromTaggedObject(ss.customData || {})
          }
          static oauthCredentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Qs
            } = ss;
            if (!Qs) return null;
            const {
              oauthIdToken: fs,
              oauthAccessToken: Ts,
              oauthTokenSecret: ws,
              pendingToken: Ds,
              nonce: Ks,
              providerId: ls
            } = Qs;
            if (!Ts && !ws && !fs && !Ds) return null;
            if (!ls) return null;
            try {
              return new wf(ls)._credential({
                idToken: fs,
                accessToken: Ts,
                nonce: Ks,
                pendingToken: Ds
              })
            } catch (Fs) {
              return null
            }
          }
        }
        class Df extends Tf {
          constructor() {
            super("facebook.com")
          }
          static credential(ss) {
            return RQ._fromParams({
              providerId: Df.PROVIDER_ID,
              signInMethod: Df.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ss
            })
          }
          static credentialFromResult(ss) {
            return Df.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Df.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Qs
            } = ss;
            if (!Qs || !("oauthAccessToken" in Qs)) return null;
            if (!Qs.oauthAccessToken) return null;
            try {
              return Df.credential(Qs.oauthAccessToken)
            } catch (fs) {
              return null
            }
          }
        }
        Df.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Df.PROVIDER_ID = "facebook.com";
        class Kf extends Tf {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ss, Qs) {
            return RQ._fromParams({
              providerId: Kf.PROVIDER_ID,
              signInMethod: Kf.GOOGLE_SIGN_IN_METHOD,
              idToken: ss,
              accessToken: Qs
            })
          }
          static credentialFromResult(ss) {
            return Kf.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Kf.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Qs
            } = ss;
            if (!Qs) return null;
            const {
              oauthIdToken: fs,
              oauthAccessToken: Ts
            } = Qs;
            if (!fs && !Ts) return null;
            try {
              return Kf.credential(fs, Ts)
            } catch (ws) {
              return null
            }
          }
        }
        Kf.GOOGLE_SIGN_IN_METHOD = "google.com", Kf.PROVIDER_ID = "google.com";
        class lf extends Tf {
          constructor() {
            super("github.com")
          }
          static credential(ss) {
            return RQ._fromParams({
              providerId: lf.PROVIDER_ID,
              signInMethod: lf.GITHUB_SIGN_IN_METHOD,
              accessToken: ss
            })
          }
          static credentialFromResult(ss) {
            return lf.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return lf.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Qs
            } = ss;
            if (!Qs || !("oauthAccessToken" in Qs)) return null;
            if (!Qs.oauthAccessToken) return null;
            try {
              return lf.credential(Qs.oauthAccessToken)
            } catch (fs) {
              return null
            }
          }
        }
        lf.GITHUB_SIGN_IN_METHOD = "github.com", lf.PROVIDER_ID = "github.com";
        class Ff extends iQ {
          constructor(ss, Qs) {
            super(ss, ss), this.pendingToken = Qs
          }
          _getIdTokenResponse(ss) {
            return XQ(ss, this.buildRequest())
          }
          _linkToIdToken(ss, Qs) {
            const fs = this.buildRequest();
            return fs.idToken = Qs, XQ(ss, fs)
          }
          _getReauthenticationResolver(ss) {
            const Qs = this.buildRequest();
            return Qs.autoCreate = !1, XQ(ss, Qs)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ss) {
            const Qs = "string" === typeof ss ? JSON.parse(ss) : ss,
              {
                providerId: fs,
                signInMethod: Ts,
                pendingToken: ws
              } = Qs;
            return fs && Ts && ws && fs === Ts ? new Ff(fs, ws) : null
          }
          static _create(ss, Qs) {
            return new Ff(ss, Qs)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class vf extends ff {
          constructor(ss) {
            hs(ss.startsWith("saml."), "argument-error"), super(ss)
          }
          static credentialFromResult(ss) {
            return vf.samlCredentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return vf.samlCredentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromJSON(ss) {
            const Qs = Ff.fromJSON(ss);
            return hs(Qs, "argument-error"), Qs
          }
          static samlCredentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Qs
            } = ss;
            if (!Qs) return null;
            const {
              pendingToken: fs,
              providerId: Ts
            } = Qs;
            if (!fs || !Ts) return null;
            try {
              return Ff._create(Ts, fs)
            } catch (ws) {
              return null
            }
          }
        }
        class Uf extends Tf {
          constructor() {
            super("twitter.com")
          }
          static credential(ss, Qs) {
            return RQ._fromParams({
              providerId: Uf.PROVIDER_ID,
              signInMethod: Uf.TWITTER_SIGN_IN_METHOD,
              oauthToken: ss,
              oauthTokenSecret: Qs
            })
          }
          static credentialFromResult(ss) {
            return Uf.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Uf.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Qs
            } = ss;
            if (!Qs) return null;
            const {
              oauthAccessToken: fs,
              oauthTokenSecret: Ts
            } = Qs;
            if (!fs || !Ts) return null;
            try {
              return Uf.credential(fs, Ts)
            } catch (ws) {
              return null
            }
          }
        }
        async function Hf(ss, Qs) {
          return Es(ss, "POST", "/v1/accounts:signUp", ms(ss, Qs))
        }
        Uf.TWITTER_SIGN_IN_METHOD = "twitter.com", Uf.PROVIDER_ID = "twitter.com";
        class af {
          constructor(ss) {
            this.user = ss.user, this.providerId = ss.providerId, this._tokenResponse = ss._tokenResponse, this.operationType = ss.operationType
          }
          static async _fromIdTokenResponse(ss, Qs, fs) {
            let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const ws = await DQ._fromIdTokenResponse(ss, fs, Ts),
              Ds = Bf(fs);
            return new af({
              user: ws,
              providerId: Ds,
              _tokenResponse: fs,
              operationType: Qs
            })
          }
          static async _forOperation(ss, Qs, fs) {
            await ss._updateTokensIfNecessary(fs, !0);
            const Ts = Bf(fs);
            return new af({
              user: ss,
              providerId: Ts,
              _tokenResponse: fs,
              operationType: Qs
            })
          }
        }

        function Bf(ss) {
          return ss.providerId ? ss.providerId : "phoneNumber" in ss ? "phone" : null
        }
        async function Of(ss) {
          var Qs;
          const fs = uQ(ss);
          if (await fs._initializationPromise, null === (Qs = fs.currentUser) || void 0 === Qs ? void 0 : Qs.isAnonymous) return new af({
            user: fs.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Ts = await Hf(fs, {
              returnSecureToken: !0
            }),
            ws = await af._fromIdTokenResponse(fs, "signIn", Ts, !0);
          return await fs._updateCurrentUser(ws.user), ws
        }
        class Af extends Ts.g {
          constructor(ss, Qs, fs, Ts) {
            var ws;
            super(Qs.code, Qs.message), this.operationType = fs, this.user = Ts, Object.setPrototypeOf(this, Af.prototype), this.customData = {
              appName: ss.name,
              tenantId: null !== (ws = ss.tenantId) && void 0 !== ws ? ws : void 0,
              _serverResponse: Qs.customData._serverResponse,
              operationType: fs
            }
          }
          static _fromErrorAndOperation(ss, Qs, fs, Ts) {
            return new Af(ss, Qs, fs, Ts)
          }
        }

        function Mf(ss, Qs, fs, Ts) {
          return ("reauthenticate" === Qs ? fs._getReauthenticationResolver(ss) : fs._getIdTokenResponse(ss)).catch((fs => {
            if ("auth/multi-factor-auth-required" === fs.code) throw Af._fromErrorAndOperation(ss, fs, Qs, Ts);
            throw fs
          }))
        }

        function yf(ss) {
          return new Set(ss.map((ss => {
            let {
              providerId: Qs
            } = ss;
            return Qs
          })).filter((ss => !!ss)))
        }
        async function ef(ss, Qs) {
          const fs = (0, Ts.I)(ss);
          await Nf(!0, fs, Qs);
          const {
            providerUserInfo: ws
          } = await async function(ss, Qs) {
            return is(ss, "POST", "/v1/accounts:update", Qs)
          }(fs.auth, {
            idToken: await fs.getIdToken(),
            deleteProvider: [Qs]
          }), Ds = yf(ws || []);
          return fs.providerData = fs.providerData.filter((ss => Ds.has(ss.providerId))), Ds.has("phone") || (fs.phoneNumber = null), await fs.auth._persistUserIfCurrent(fs), fs
        }
        async function nf(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Ts = await os(ss, Qs._linkToIdToken(ss.auth, await ss.getIdToken()), fs);
          return af._forOperation(ss, "link", Ts)
        }
        async function Nf(ss, Qs, fs) {
          await QQ(Qs);
          const Ts = !1 === ss ? "provider-already-linked" : "no-such-provider";
          hs(yf(Qs.providerData).has(fs) === ss, Qs.auth, Ts)
        }
        async function Gf(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Ts
          } = ss, ws = "reauthenticate";
          try {
            const Ds = await os(ss, Mf(Ts, ws, Qs, ss), fs);
            hs(Ds.idToken, Ts, "internal-error");
            const Ks = Ps(Ds.idToken);
            hs(Ks, Ts, "internal-error");
            const {
              sub: ls
            } = Ks;
            return hs(ss.uid === ls, Ts, "user-mismatch"), af._forOperation(ss, ws, Ds)
          } catch (Ds) {
            throw "auth/user-not-found" === (null === Ds || void 0 === Ds ? void 0 : Ds.code) && Ns(Ts, "user-mismatch"), Ds
          }
        }
        async function jf(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Ts = "signIn",
            ws = await Mf(ss, Ts, Qs),
            Ds = await af._fromIdTokenResponse(ss, Ts, ws);
          return fs || await ss._updateCurrentUser(Ds.user), Ds
        }
        async function Cf(ss, Qs) {
          return jf(uQ(ss), Qs)
        }
        async function kf(ss, Qs) {
          const fs = (0, Ts.I)(ss);
          return await Nf(!1, fs, Qs.providerId), nf(fs, Qs)
        }
        async function hf(ss, Qs) {
          return Gf((0, Ts.I)(ss), Qs)
        }
        async function Zf(ss, Qs) {
          const fs = uQ(ss),
            Ts = await async function(ss, Qs) {
              return Es(ss, "POST", "/v1/accounts:signInWithCustomToken", ms(ss, Qs))
            }(fs, {
              token: Qs,
              returnSecureToken: !0
            }), ws = await af._fromIdTokenResponse(fs, "signIn", Ts);
          return await fs._updateCurrentUser(ws.user), ws
        }
        class Lf {
          constructor(ss, Qs) {
            this.factorId = ss, this.uid = Qs.mfaEnrollmentId, this.enrollmentTime = new Date(Qs.enrolledAt).toUTCString(), this.displayName = Qs.displayName
          }
          static _fromServerResponse(ss, Qs) {
            return "phoneInfo" in Qs ? df._fromServerResponse(ss, Qs) : "totpInfo" in Qs ? tf._fromServerResponse(ss, Qs) : Ns(ss, "internal-error")
          }
        }
        class df extends Lf {
          constructor(ss) {
            super("phone", ss), this.phoneNumber = ss.phoneInfo
          }
          static _fromServerResponse(ss, Qs) {
            return new df(Qs)
          }
        }
        class tf extends Lf {
          constructor(ss) {
            super("totp", ss)
          }
          static _fromServerResponse(ss, Qs) {
            return new tf(Qs)
          }
        }

        function Jf(ss, Qs, fs) {
          var Ts;
          hs((null === (Ts = fs.url) || void 0 === Ts ? void 0 : Ts.length) > 0, ss, "invalid-continue-uri"), hs("undefined" === typeof fs.dynamicLinkDomain || fs.dynamicLinkDomain.length > 0, ss, "invalid-dynamic-link-domain"), Qs.continueUrl = fs.url, Qs.dynamicLinkDomain = fs.dynamicLinkDomain, Qs.canHandleCodeInApp = fs.handleCodeInApp, fs.iOS && (hs(fs.iOS.bundleId.length > 0, ss, "missing-ios-bundle-id"), Qs.iOSBundleId = fs.iOS.bundleId), fs.android && (hs(fs.android.packageName.length > 0, ss, "missing-android-pkg-name"), Qs.androidInstallApp = fs.android.installApp, Qs.androidMinimumVersionCode = fs.android.minimumVersion, Qs.androidPackageName = fs.android.packageName)
        }
        async function rf(ss, Qs, fs) {
          var Ts;
          const ws = uQ(ss),
            Ds = {
              requestType: "PASSWORD_RESET",
              email: Qs,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Ts = ws._getRecaptchaConfig()) || void 0 === Ts ? void 0 : Ts.emailPasswordEnabled) {
            const ss = await tQ(ws, Ds, "getOobCode", !0);
            fs && Jf(ws, ss, fs), await gQ(ws, ss)
          } else fs && Jf(ws, Ds, fs), await gQ(ws, Ds).catch((async ss => {
            if ("auth/missing-recaptcha-token" !== ss.code) return Promise.reject(ss);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ss = await tQ(ws, Ds, "getOobCode", !0);
              fs && Jf(ws, ss, fs), await gQ(ws, ss)
            }
          }))
        }
        async function uf(ss, Qs, fs) {
          await VQ((0, Ts.I)(ss), {
            oobCode: Qs,
            newPassword: fs
          })
        }
        async function If(ss, Qs) {
          await async function(ss, Qs) {
            return is(ss, "POST", "/v1/accounts:update", ms(ss, Qs))
          }((0, Ts.I)(ss), {
            oobCode: Qs
          })
        }
        async function pf(ss, Qs) {
          const fs = (0, Ts.I)(ss),
            ws = await VQ(fs, {
              oobCode: Qs
            }),
            Ds = ws.requestType;
          switch (hs(Ds, fs, "internal-error"), Ds) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              hs(ws.newEmail, fs, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              hs(ws.mfaInfo, fs, "internal-error");
            default:
              hs(ws.email, fs, "internal-error")
          }
          let Ks = null;
          return ws.mfaInfo && (Ks = Lf._fromServerResponse(uQ(fs), ws.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === ws.requestType ? ws.newEmail : ws.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === ws.requestType ? ws.email : ws.newEmail) || null,
              multiFactorInfo: Ks
            },
            operation: Ds
          }
        }
        async function xf(ss, Qs) {
          const {
            data: fs
          } = await pf((0, Ts.I)(ss), Qs);
          return fs.email
        }
        async function qf(ss, Qs, fs) {
          var Ts;
          const ws = uQ(ss),
            Ds = {
              returnSecureToken: !0,
              email: Qs,
              password: fs,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Ks;
          if (null === (Ts = ws._getRecaptchaConfig()) || void 0 === Ts ? void 0 : Ts.emailPasswordEnabled) {
            const ss = await tQ(ws, Ds, "signUpPassword");
            Ks = Hf(ws, ss)
          } else Ks = Hf(ws, Ds).catch((async ss => {
            if ("auth/missing-recaptcha-token" === ss.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ss = await tQ(ws, Ds, "signUpPassword");
              return Hf(ws, ss)
            }
            return Promise.reject(ss)
          }));
          const ls = await Ks.catch((ss => Promise.reject(ss))),
            Fs = await af._fromIdTokenResponse(ws, "signIn", ls);
          return await ws._updateCurrentUser(Fs.user), Fs
        }

        function mf(ss, Qs, fs) {
          return Cf((0, Ts.I)(ss), Qf.credential(Qs, fs))
        }
        async function Vf(ss, Qs, fs) {
          var Ts;
          const ws = uQ(ss),
            Ds = {
              requestType: "EMAIL_SIGNIN",
              email: Qs,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Ks(ss, Qs) {
            hs(Qs.handleCodeInApp, ws, "argument-error"), Qs && Jf(ws, ss, Qs)
          }
          if (null === (Ts = ws._getRecaptchaConfig()) || void 0 === Ts ? void 0 : Ts.emailPasswordEnabled) {
            const ss = await tQ(ws, Ds, "getOobCode", !0);
            Ks(ss, fs), await bQ(ws, ss)
          } else Ks(Ds, fs), await bQ(ws, Ds).catch((async ss => {
            if ("auth/missing-recaptcha-token" !== ss.code) return Promise.reject(ss);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ss = await tQ(ws, Ds, "getOobCode", !0);
              Ks(ss, fs), await bQ(ws, ss)
            }
          }))
        }

        function Ef(ss, Qs) {
          const fs = SQ.parseLink(Qs);
          return "EMAIL_SIGNIN" === (null === fs || void 0 === fs ? void 0 : fs.operation)
        }
        async function zf(ss, Qs, fs) {
          const ws = (0, Ts.I)(ss),
            Ds = Qf.credentialWithLink(Qs, fs || ds());
          return hs(Ds._tenantId === (ws.tenantId || null), ws, "tenant-id-mismatch"), Cf(ws, Ds)
        }
        async function Yf(ss, Qs) {
          const fs = {
              identifier: Qs,
              continueUri: ts() ? ds() : "http://localhost"
            },
            {
              signinMethods: ws
            } = await async function(ss, Qs) {
              return is(ss, "POST", "/v1/accounts:createAuthUri", ms(ss, Qs))
            }((0, Ts.I)(ss), fs);
          return ws || []
        }
        async function gf(ss, Qs) {
          const fs = (0, Ts.I)(ss),
            ws = {
              requestType: "VERIFY_EMAIL",
              idToken: await ss.getIdToken()
            };
          Qs && Jf(fs.auth, ws, Qs);
          const {
            email: Ds
          } = await async function(ss, Qs) {
            return YQ(ss, Qs)
          }(fs.auth, ws);
          Ds !== ss.email && await ss.reload()
        }
        async function bf(ss, Qs, fs) {
          const ws = (0, Ts.I)(ss),
            Ds = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ss.getIdToken(),
              newEmail: Qs
            };
          fs && Jf(ws.auth, Ds, fs);
          const {
            email: Ks
          } = await async function(ss, Qs) {
            return YQ(ss, Qs)
          }(ws.auth, Ds);
          Ks !== ss.email && await ss.reload()
        }
        async function Wf(ss, Qs) {
          let {
            displayName: fs,
            photoURL: ws
          } = Qs;
          if (void 0 === fs && void 0 === ws) return;
          const Ds = (0, Ts.I)(ss),
            Ks = {
              idToken: await Ds.getIdToken(),
              displayName: fs,
              photoUrl: ws,
              returnSecureToken: !0
            },
            ls = await os(Ds, async function(ss, Qs) {
              return is(ss, "POST", "/v1/accounts:update", Qs)
            }(Ds.auth, Ks));
          Ds.displayName = ls.displayName || null, Ds.photoURL = ls.photoUrl || null;
          const Fs = Ds.providerData.find((ss => {
            let {
              providerId: Qs
            } = ss;
            return "password" === Qs
          }));
          Fs && (Fs.displayName = Ds.displayName, Fs.photoURL = Ds.photoURL), await Ds._updateTokensIfNecessary(ls)
        }

        function Xf(ss, Qs) {
          return Pf((0, Ts.I)(ss), Qs, null)
        }

        function Rf(ss, Qs) {
          return Pf((0, Ts.I)(ss), null, Qs)
        }
        async function Pf(ss, Qs, fs) {
          const {
            auth: Ts
          } = ss, ws = {
            idToken: await ss.getIdToken(),
            returnSecureToken: !0
          };
          Qs && (ws.email = Qs), fs && (ws.password = fs);
          const Ds = await os(ss, EQ(Ts, ws));
          await ss._updateTokensIfNecessary(Ds, !0)
        }
        class of {
          constructor(ss, Qs) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ss, this.providerId = Qs, this.profile = fs
          }
        }
        class Sf extends of {
          constructor(ss, Qs, fs, Ts) {
            super(ss, Qs, fs), this.username = Ts
          }
        }
        class sT extends of {
          constructor(ss, Qs) {
            super(ss, "facebook.com", Qs)
          }
        }
        class QT extends Sf {
          constructor(ss, Qs) {
            super(ss, "github.com", Qs, "string" === typeof(null === Qs || void 0 === Qs ? void 0 : Qs.login) ? null === Qs || void 0 === Qs ? void 0 : Qs.login : null)
          }
        }
        class fT extends of {
          constructor(ss, Qs) {
            super(ss, "google.com", Qs)
          }
        }
        class TT extends Sf {
          constructor(ss, Qs, fs) {
            super(ss, "twitter.com", Qs, fs)
          }
        }

        function wT(ss) {
          const {
            user: Qs,
            _tokenResponse: fs
          } = ss;
          return Qs.isAnonymous && !fs ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ss) {
            var Qs, fs;
            if (!ss) return null;
            const {
              providerId: Ts
            } = ss, ws = ss.rawUserInfo ? JSON.parse(ss.rawUserInfo) : {}, Ds = ss.isNewUser || "identitytoolkit#SignupNewUserResponse" === ss.kind;
            if (!Ts && (null === ss || void 0 === ss ? void 0 : ss.idToken)) {
              const Ts = null === (fs = null === (Qs = Ps(ss.idToken)) || void 0 === Qs ? void 0 : Qs.firebase) || void 0 === fs ? void 0 : fs.sign_in_provider;
              if (Ts) return new of(Ds, "anonymous" !== Ts && "custom" !== Ts ? Ts : null)
            }
            if (!Ts) return null;
            switch (Ts) {
              case "facebook.com":
                return new sT(Ds, ws);
              case "github.com":
                return new QT(Ds, ws);
              case "google.com":
                return new fT(Ds, ws);
              case "twitter.com":
                return new TT(Ds, ws, ss.screenName || null);
              case "custom":
              case "anonymous":
                return new of(Ds, null);
              default:
                return new of(Ds, Ts, ws)
            }
          }(fs)
        }

        function DT(ss, Qs) {
          return (0, Ts.I)(ss).setPersistence(Qs)
        }

        function KT(ss) {
          return uQ(ss).initializeRecaptchaConfig()
        }

        function lT(ss, Qs, fs, ws) {
          return (0, Ts.I)(ss).onIdTokenChanged(Qs, fs, ws)
        }

        function FT(ss, Qs, fs) {
          return (0, Ts.I)(ss).beforeAuthStateChanged(Qs, fs)
        }

        function vT(ss, Qs, fs, ws) {
          return (0, Ts.I)(ss).onAuthStateChanged(Qs, fs, ws)
        }

        function UT(ss) {
          (0, Ts.I)(ss).useDeviceLanguage()
        }

        function HT(ss, Qs) {
          return (0, Ts.I)(ss).updateCurrentUser(Qs)
        }

        function aT(ss) {
          return (0, Ts.I)(ss).signOut()
        }
        async function BT(ss) {
          return (0, Ts.I)(ss).delete()
        }
        class OT {
          constructor(ss, Qs, fs) {
            this.type = ss, this.credential = Qs, this.auth = fs
          }
          static _fromIdtoken(ss, Qs) {
            return new OT("enroll", ss, Qs)
          }
          static _fromMfaPendingCredential(ss) {
            return new OT("signin", ss)
          }
          toJSON() {
            const ss = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [ss]: this.credential
              }
            }
          }
          static fromJSON(ss) {
            var Qs, fs;
            if (null === ss || void 0 === ss ? void 0 : ss.multiFactorSession) {
              if (null === (Qs = ss.multiFactorSession) || void 0 === Qs ? void 0 : Qs.pendingCredential) return OT._fromMfaPendingCredential(ss.multiFactorSession.pendingCredential);
              if (null === (fs = ss.multiFactorSession) || void 0 === fs ? void 0 : fs.idToken) return OT._fromIdtoken(ss.multiFactorSession.idToken)
            }
            return null
          }
        }
        class AT {
          constructor(ss, Qs, fs) {
            this.session = ss, this.hints = Qs, this.signInResolver = fs
          }
          static _fromError(ss, Qs) {
            const fs = uQ(ss),
              Ts = Qs.customData._serverResponse,
              ws = (Ts.mfaInfo || []).map((ss => Lf._fromServerResponse(fs, ss)));
            hs(Ts.mfaPendingCredential, fs, "internal-error");
            const Ds = OT._fromMfaPendingCredential(Ts.mfaPendingCredential);
            return new AT(Ds, ws, (async ss => {
              const ws = await ss._process(fs, Ds);
              delete Ts.mfaInfo, delete Ts.mfaPendingCredential;
              const Ks = Object.assign(Object.assign({}, Ts), {
                idToken: ws.idToken,
                refreshToken: ws.refreshToken
              });
              switch (Qs.operationType) {
                case "signIn":
                  const ss = await af._fromIdTokenResponse(fs, Qs.operationType, Ks);
                  return await fs._updateCurrentUser(ss.user), ss;
                case "reauthenticate":
                  return hs(Qs.user, fs, "internal-error"), af._forOperation(Qs.user, Qs.operationType, Ks);
                default:
                  Ns(fs, "internal-error")
              }
            }))
          }
          async resolveSignIn(ss) {
            const Qs = ss;
            return this.signInResolver(Qs)
          }
        }

        function MT(ss, Qs) {
          var fs;
          const ws = (0, Ts.I)(ss),
            Ds = Qs;
          return hs(Qs.customData.operationType, ws, "argument-error"), hs(null === (fs = Ds.customData._serverResponse) || void 0 === fs ? void 0 : fs.mfaPendingCredential, ws, "argument-error"), AT._fromError(ws, Ds)
        }
        class yT {
          constructor(ss) {
            this.user = ss, this.enrolledFactors = [], ss._onReload((Qs => {
              Qs.mfaInfo && (this.enrolledFactors = Qs.mfaInfo.map((Qs => Lf._fromServerResponse(ss.auth, Qs))))
            }))
          }
          static _fromUser(ss) {
            return new yT(ss)
          }
          async getSession() {
            return OT._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ss, Qs) {
            const fs = ss,
              Ts = await this.getSession(),
              ws = await os(this.user, fs._process(this.user.auth, Ts, Qs));
            return await this.user._updateTokensIfNecessary(ws), this.user.reload()
          }
          async unenroll(ss) {
            const Qs = "string" === typeof ss ? ss : ss.uid,
              fs = await this.user.getIdToken();
            try {
              const ss = await os(this.user, (Ts = this.user.auth, ws = {
                idToken: fs,
                mfaEnrollmentId: Qs
              }, is(Ts, "POST", "/v2/accounts/mfaEnrollment:withdraw", ms(Ts, ws))));
              this.enrolledFactors = this.enrolledFactors.filter((ss => {
                let {
                  uid: fs
                } = ss;
                return fs !== Qs
              })), await this.user._updateTokensIfNecessary(ss), await this.user.reload()
            } catch (Ds) {
              throw Ds
            }
            var Ts, ws
          }
        }
        const eT = new WeakMap;

        function nT(ss) {
          const Qs = (0, Ts.I)(ss);
          return eT.has(Qs) || eT.set(Qs, yT._fromUser(Qs)), eT.get(Qs)
        }
        const NT = "__sak";
        class cT {
          constructor(ss, Qs) {
            this.storageRetriever = ss, this.type = Qs
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(NT, "1"), this.storage.removeItem(NT), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ss) {
              return Promise.resolve(!1)
            }
          }
          _set(ss, Qs) {
            return this.storage.setItem(ss, JSON.stringify(Qs)), Promise.resolve()
          }
          _get(ss) {
            const Qs = this.storage.getItem(ss);
            return Promise.resolve(Qs ? JSON.parse(Qs) : null)
          }
          _remove(ss) {
            return this.storage.removeItem(ss), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class GT extends cT {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ss, Qs) => this.onStorageEvent(ss, Qs), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ss = (0, Ts.J)();
              return OQ(ss) || NQ(ss)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ss) {
                return !1
              }
            }(), this.fallbackToPolling = cQ(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ss) {
            for (const Qs of Object.keys(this.listeners)) {
              const fs = this.storage.getItem(Qs),
                Ts = this.localCache[Qs];
              fs !== Ts && ss(Qs, Ts, fs)
            }
          }
          onStorageEvent(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ss.key) return void this.forAllChangedKeys(((ss, Qs, fs) => {
              this.notifyListeners(ss, fs)
            }));
            const fs = ss.key;
            if (Qs ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Ts = this.storage.getItem(fs);
              if (ss.newValue !== Ts) null !== ss.newValue ? this.storage.setItem(fs, ss.newValue) : this.storage.removeItem(fs);
              else if (this.localCache[fs] === ss.newValue && !Qs) return
            }
            const ws = () => {
                const ss = this.storage.getItem(fs);
                (Qs || this.localCache[fs] !== ss) && this.notifyListeners(fs, ss)
              },
              Ds = this.storage.getItem(fs);
            (0, Ts.Q)() && 10 === document.documentMode && Ds !== ss.newValue && ss.newValue !== ss.oldValue ? setTimeout(ws, 10) : ws()
          }
          notifyListeners(ss, Qs) {
            this.localCache[ss] = Qs;
            const fs = this.listeners[ss];
            if (fs)
              for (const Ts of Array.from(fs)) Ts(Qs ? JSON.parse(Qs) : Qs)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ss, Qs, fs) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ss,
                  oldValue: Qs,
                  newValue: fs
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
          _addListener(ss, Qs) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ss] || (this.listeners[ss] = new Set, this.localCache[ss] = this.storage.getItem(ss)), this.listeners[ss].add(Qs)
          }
          _removeListener(ss, Qs) {
            this.listeners[ss] && (this.listeners[ss].delete(Qs), 0 === this.listeners[ss].size && delete this.listeners[ss]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ss, Qs) {
            await super._set(ss, Qs), this.localCache[ss] = JSON.stringify(Qs)
          }
          async _get(ss) {
            const Qs = await super._get(ss);
            return this.localCache[ss] = JSON.stringify(Qs), Qs
          }
          async _remove(ss) {
            await super._remove(ss), delete this.localCache[ss]
          }
        }
        GT.type = "LOCAL";
        const jT = GT;
        class CT extends cT {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ss, Qs) {}
          _removeListener(ss, Qs) {}
        }
        CT.type = "SESSION";
        const kT = CT;
        class hT {
          constructor(ss) {
            this.eventTarget = ss, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ss) {
            const Qs = this.receivers.find((Qs => Qs.isListeningto(ss)));
            if (Qs) return Qs;
            const fs = new hT(ss);
            return this.receivers.push(fs), fs
          }
          isListeningto(ss) {
            return this.eventTarget === ss
          }
          async handleEvent(ss) {
            const Qs = ss,
              {
                eventId: fs,
                eventType: Ts,
                data: ws
              } = Qs.data,
              Ds = this.handlersMap[Ts];
            if (!(null === Ds || void 0 === Ds ? void 0 : Ds.size)) return;
            Qs.ports[0].postMessage({
              status: "ack",
              eventId: fs,
              eventType: Ts
            });
            const Ks = Array.from(Ds).map((async ss => ss(Qs.origin, ws))),
              ls = await
            function(ss) {
              return Promise.all(ss.map((async ss => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ss
                  }
                } catch (Qs) {
                  return {
                    fulfilled: !1,
                    reason: Qs
                  }
                }
              })))
            }(Ks);
            Qs.ports[0].postMessage({
              status: "done",
              eventId: fs,
              eventType: Ts,
              response: ls
            })
          }
          _subscribe(ss, Qs) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ss] || (this.handlersMap[ss] = new Set), this.handlersMap[ss].add(Qs)
          }
          _unsubscribe(ss, Qs) {
            this.handlersMap[ss] && Qs && this.handlersMap[ss].delete(Qs), Qs && 0 !== this.handlersMap[ss].size || delete this.handlersMap[ss], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function ZT() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            fs = "";
          for (let Ts = 0; Ts < Qs; Ts++) fs += Math.floor(10 * Math.random());
          return ss + fs
        }
        hT.receivers = [];
        class LT {
          constructor(ss) {
            this.target = ss, this.handlers = new Set
          }
          removeMessageHandler(ss) {
            ss.messageChannel && (ss.messageChannel.port1.removeEventListener("message", ss.uM), ss.messageChannel.port1.close()), this.handlers.delete(ss)
          }
          async _send(ss, Qs) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Ts = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Ts) throw new Error("connection_unavailable");
            let ws, Ds;
            return new Promise(((Ks, ls) => {
              const Fs = ZT("", 20);
              Ts.port1.start();
              const vs = setTimeout((() => {
                ls(new Error("unsupported_event"))
              }), fs);
              Ds = {
                messageChannel: Ts,
                uM(ss) {
                  const Qs = ss;
                  if (Qs.data.eventId === Fs) switch (Qs.data.status) {
                    case "ack":
                      clearTimeout(vs), ws = setTimeout((() => {
                        ls(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(ws), Ks(Qs.data.response);
                      break;
                    default:
                      clearTimeout(vs), clearTimeout(ws), ls(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Ds), Ts.port1.addEventListener("message", Ds.uM), this.target.postMessage({
                eventType: ss,
                eventId: Fs,
                data: Qs
              }, [Ts.port2])
            })).finally((() => {
              Ds && this.removeMessageHandler(Ds)
            }))
          }
        }

        function dT() {
          return window
        }

        function tT() {
          return "undefined" !== typeof dT().WorkerGlobalScope && "function" === typeof dT().importScripts
        }
        const JT = "firebaseLocalStorageDb",
          rT = "firebaseLocalStorage",
          uT = "fbase_key";
        class IT {
          constructor(ss) {
            this.request = ss
          }
          toPromise() {
            return new Promise(((ss, Qs) => {
              this.request.addEventListener("success", (() => {
                ss(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Qs(this.request.error)
              }))
            }))
          }
        }

        function pT(ss, Qs) {
          return ss.transaction([rT], Qs ? "readwrite" : "readonly").objectStore(rT)
        }

        function xT() {
          const ss = indexedDB.open(JT, 1);
          return new Promise(((Qs, fs) => {
            ss.addEventListener("error", (() => {
              fs(ss.error)
            })), ss.addEventListener("upgradeneeded", (() => {
              const Qs = ss.result;
              try {
                Qs.createObjectStore(rT, {
                  keyPath: uT
                })
              } catch (Ts) {
                fs(Ts)
              }
            })), ss.addEventListener("success", (async () => {
              const fs = ss.result;
              fs.objectStoreNames.contains(rT) ? Qs(fs) : (fs.close(), await
                function() {
                  const ss = indexedDB.deleteDatabase(JT);
                  return new IT(ss).toPromise()
                }(), Qs(await xT()))
            }))
          }))
        }
        async function qT(ss, Qs, fs) {
          const Ts = pT(ss, !0).put({
            [uT]: Qs,
            value: fs
          });
          return new IT(Ts).toPromise()
        }

        function mT(ss, Qs) {
          const fs = pT(ss, !0).delete(Qs);
          return new IT(fs).toPromise()
        }
        class iT {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await xT()), this.db
          }
          async _withRetries(ss) {
            let Qs = 0;
            for (;;) try {
              const Qs = await this._openDb();
              return await ss(Qs)
            } catch (fs) {
              if (Qs++ > 3) throw fs;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return tT() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = hT._getInstance(tT() ? self : null), this.receiver._subscribe("keyChanged", (async (ss, Qs) => ({
              keyProcessed: (await this._poll()).includes(Qs.key)
            }))), this.receiver._subscribe("ping", (async (ss, Qs) => ["keyChanged"]))
          }
          async initializeSender() {
            var ss, Qs;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ss) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new LT(this.activeServiceWorker);
            const fs = await this.sender._send("ping", {}, 800);
            fs && (null === (ss = fs[0]) || void 0 === ss ? void 0 : ss.fulfilled) && (null === (Qs = fs[0]) || void 0 === Qs ? void 0 : Qs.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ss) {
            if (this.sender && this.activeServiceWorker && function() {
                var ss;
                return (null === (ss = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ss ? void 0 : ss.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ss
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Qs) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ss = await xT();
              return await qT(ss, NT, "1"), await mT(ss, NT), !0
            } catch (ss) {}
            return !1
          }
          async _withPendingWrite(ss) {
            this.pendingWrites++;
            try {
              await ss()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(ss, Qs) {
            return this._withPendingWrite((async () => (await this._withRetries((fs => qT(fs, ss, Qs))), this.localCache[ss] = Qs, this.notifyServiceWorker(ss))))
          }
          async _get(ss) {
            const Qs = await this._withRetries((Qs => async function(ss, Qs) {
              const fs = pT(ss, !1).get(Qs),
                Ts = await new IT(fs).toPromise();
              return void 0 === Ts ? null : Ts.value
            }(Qs, ss)));
            return this.localCache[ss] = Qs, Qs
          }
          async _remove(ss) {
            return this._withPendingWrite((async () => (await this._withRetries((Qs => mT(Qs, ss))), delete this.localCache[ss], this.notifyServiceWorker(ss))))
          }
          async _poll() {
            const ss = await this._withRetries((ss => {
              const Qs = pT(ss, !1).getAll();
              return new IT(Qs).toPromise()
            }));
            if (!ss) return [];
            if (0 !== this.pendingWrites) return [];
            const Qs = [],
              fs = new Set;
            for (const {
                fbase_key: Ts,
                value: ws
              }
              of ss) fs.add(Ts), JSON.stringify(this.localCache[Ts]) !== JSON.stringify(ws) && (this.notifyListeners(Ts, ws), Qs.push(Ts));
            for (const Ts of Object.keys(this.localCache)) this.localCache[Ts] && !fs.has(Ts) && (this.notifyListeners(Ts, null), Qs.push(Ts));
            return Qs
          }
          notifyListeners(ss, Qs) {
            this.localCache[ss] = Qs;
            const fs = this.listeners[ss];
            if (fs)
              for (const Ts of Array.from(fs)) Ts(Qs)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ss, Qs) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ss] || (this.listeners[ss] = new Set, this._get(ss)), this.listeners[ss].add(Qs)
          }
          _removeListener(ss, Qs) {
            this.listeners[ss] && (this.listeners[ss].delete(Qs), 0 === this.listeners[ss].size && delete this.listeners[ss]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        iT.type = "LOCAL";
        const VT = iT;
        const ET = 1e12;
        class zT {
          constructor(ss) {
            this.auth = ss, this.counter = ET, this._widgets = new Map
          }
          render(ss, Qs) {
            const fs = this.counter;
            return this._widgets.set(fs, new YT(ss, this.auth.name, Qs || {})), this.counter++, fs
          }
          reset(ss) {
            var Qs;
            const fs = ss || ET;
            null === (Qs = this._widgets.get(fs)) || void 0 === Qs || Qs.delete(), this._widgets.delete(fs)
          }
          getResponse(ss) {
            var Qs;
            const fs = ss || ET;
            return (null === (Qs = this._widgets.get(fs)) || void 0 === Qs ? void 0 : Qs.getResponse()) || ""
          }
          async execute(ss) {
            var Qs;
            const fs = ss || ET;
            return null === (Qs = this._widgets.get(fs)) || void 0 === Qs || Qs.execute(), ""
          }
        }
        class YT {
          constructor(ss, Qs, fs) {
            this.params = fs, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Ts = "string" === typeof ss ? document.getElementById(ss) : ss;
            hs(Ts, "argument-error", {
              appName: Qs
            }), this.container = Ts, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(ss) {
                const Qs = [],
                  fs = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Ts = 0; Ts < ss; Ts++) Qs.push(fs.charAt(Math.floor(Math.random() * fs.length)));
                return Qs.join("")
              }(50);
              const {
                callback: ss,
                "expired-callback": Qs
              } = this.params;
              if (ss) try {
                ss(this.responseToken)
              } catch (fs) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Qs) try {
                  Qs()
                } catch (fs) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const gT = LQ("rcb"),
          bT = new us(3e4, 6e4);
        class WT {
          constructor() {
            var ss;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ss = dT().grecaptcha) || void 0 === ss ? void 0 : ss.render)
          }
          load(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return hs(function(ss) {
              return ss.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ss)
            }(Qs), ss, "argument-error"), this.shouldResolveImmediately(Qs) && CQ(dT().grecaptcha) ? Promise.resolve(dT().grecaptcha) : new Promise(((fs, ws) => {
              const Ds = dT().setTimeout((() => {
                ws(cs(ss, "network-request-failed"))
              }), bT.get());
              dT()[gT] = () => {
                dT().clearTimeout(Ds), delete dT()[gT];
                const Ts = dT().grecaptcha;
                if (!Ts || !CQ(Ts)) return void ws(cs(ss, "internal-error"));
                const Ks = Ts.render;
                Ts.render = (ss, Qs) => {
                  const fs = Ks(ss, Qs);
                  return this.counter++, fs
                }, this.hostLanguage = Qs, fs(Ts)
              };
              ZQ(`https://www.google.com/recaptcha/api.js??${(0,Ts.db)({onload:gT,render:"explicit",hl:Qs})}`).catch((() => {
                clearTimeout(Ds), ws(cs(ss, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ss) {
            var Qs;
            return !!(null === (Qs = dT().grecaptcha) || void 0 === Qs ? void 0 : Qs.render) && (ss === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class XT {
          async load(ss) {
            return new zT(ss)
          }
          clearedOneInstance() {}
        }
        const RT = "recaptcha",
          PT = {
            theme: "light",
            type: "image"
          };
        class oT {
          constructor(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, PT),
              fs = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Qs, this.type = RT, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = uQ(fs), this.isInvisible = "invisible" === this.parameters.size, hs("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Ts = "string" === typeof ss ? document.getElementById(ss) : ss;
            hs(Ts, this.auth, "argument-error"), this.container = Ts, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new XT : new WT, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ss = await this.render(),
              Qs = this.getAssertedRecaptcha(),
              fs = Qs.getResponse(ss);
            return fs || new Promise((fs => {
              const Ts = ss => {
                ss && (this.tokenChangeListeners.delete(Ts), fs(ss))
              };
              this.tokenChangeListeners.add(Ts), this.isInvisible && Qs.execute(ss)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (ss) {
              return Promise.reject(ss)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((ss => {
              throw this.renderPromise = null, ss
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((ss => {
              this.container.removeChild(ss)
            }))
          }
          validateStartingState() {
            hs(!this.parameters.sitekey, this.auth, "argument-error"), hs(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), hs("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ss) {
            return Qs => {
              if (this.tokenChangeListeners.forEach((ss => ss(Qs))), "function" === typeof ss) ss(Qs);
              else if ("string" === typeof ss) {
                const fs = dT()[ss];
                "function" === typeof fs && fs(Qs)
              }
            }
          }
          assertNotDestroyed() {
            hs(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ss = this.container;
              if (!this.isInvisible) {
                const Qs = document.createElement("div");
                ss.appendChild(Qs), ss = Qs
              }
              this.widgetId = this.getAssertedRecaptcha().render(ss, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            hs(ts() && !tT(), this.auth, "internal-error"), await
            function() {
              let ss = null;
              return new Promise((Qs => {
                "complete" !== document.readyState ? (ss = () => Qs(), window.addEventListener("load", ss)) : Qs()
              })).catch((Qs => {
                throw ss && window.removeEventListener("load", ss), Qs
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ss = await async function(ss) {
              return (await is(ss, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            hs(ss, this.auth, "internal-error"), this.parameters.sitekey = ss
          }
          getAssertedRecaptcha() {
            return hs(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class ST {
          constructor(ss, Qs) {
            this.verificationId = ss, this.onConfirmation = Qs
          }
          confirm(ss) {
            const Qs = oQ._fromVerification(this.verificationId, ss);
            return this.onConfirmation(Qs)
          }
        }
        async function sw(ss, Qs, fs) {
          const ws = uQ(ss),
            Ds = await Tw(ws, Qs, (0, Ts.I)(fs));
          return new ST(Ds, (ss => Cf(ws, ss)))
        }
        async function Qw(ss, Qs, fs) {
          const ws = (0, Ts.I)(ss);
          await Nf(!1, ws, "phone");
          const Ds = await Tw(ws.auth, Qs, (0, Ts.I)(fs));
          return new ST(Ds, (ss => kf(ws, ss)))
        }
        async function fw(ss, Qs, fs) {
          const ws = (0, Ts.I)(ss),
            Ds = await Tw(ws.auth, Qs, (0, Ts.I)(fs));
          return new ST(Ds, (ss => hf(ws, ss)))
        }
        async function Tw(ss, Qs, fs) {
          var Ts;
          const ws = await fs.verify();
          try {
            let Ds;
            if (hs("string" === typeof ws, ss, "argument-error"), hs(fs.type === RT, ss, "argument-error"), Ds = "string" === typeof Qs ? {
                phoneNumber: Qs
              } : Qs, "session" in Ds) {
              const Qs = Ds.session;
              if ("phoneNumber" in Ds) {
                hs("enroll" === Qs.type, ss, "internal-error");
                const fs = await
                function(ss, Qs) {
                  return is(ss, "POST", "/v2/accounts/mfaEnrollment:start", ms(ss, Qs))
                }(ss, {
                  idToken: Qs.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Ds.phoneNumber,
                    recaptchaToken: ws
                  }
                });
                return fs.phoneSessionInfo.sessionInfo
              } {
                hs("signin" === Qs.type, ss, "internal-error");
                const fs = (null === (Ts = Ds.multiFactorHint) || void 0 === Ts ? void 0 : Ts.uid) || Ds.multiFactorUid;
                hs(fs, ss, "missing-multi-factor-info");
                const Ks = await
                function(ss, Qs) {
                  return is(ss, "POST", "/v2/accounts/mfaSignIn:start", ms(ss, Qs))
                }(ss, {
                  mfaPendingCredential: Qs.credential,
                  mfaEnrollmentId: fs,
                  phoneSignInInfo: {
                    recaptchaToken: ws
                  }
                });
                return Ks.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Qs
              } = await async function(ss, Qs) {
                return is(ss, "POST", "/v1/accounts:sendVerificationCode", ms(ss, Qs))
              }(ss, {
                phoneNumber: Ds.phoneNumber,
                recaptchaToken: ws
              });
              return Qs
            }
          } finally {
            fs._reset()
          }
        }
        async function ww(ss, Qs) {
          await nf((0, Ts.I)(ss), Qs)
        }
        class Dw {
          constructor(ss) {
            this.providerId = Dw.PROVIDER_ID, this.auth = uQ(ss)
          }
          verifyPhoneNumber(ss, Qs) {
            return Tw(this.auth, ss, (0, Ts.I)(Qs))
          }
          static credential(ss, Qs) {
            return oQ._fromVerification(ss, Qs)
          }
          static credentialFromResult(ss) {
            const Qs = ss;
            return Dw.credentialFromTaggedObject(Qs)
          }
          static credentialFromError(ss) {
            return Dw.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Qs
            } = ss;
            if (!Qs) return null;
            const {
              phoneNumber: fs,
              temporaryProof: Ts
            } = Qs;
            return fs && Ts ? oQ._fromTokenResponse(fs, Ts) : null
          }
        }

        function Kw(ss, Qs) {
          return Qs ? lQ(Qs) : (hs(ss._popupRedirectResolver, ss, "argument-error"), ss._popupRedirectResolver)
        }
        Dw.PROVIDER_ID = "phone", Dw.PHONE_SIGN_IN_METHOD = "phone";
        class lw extends iQ {
          constructor(ss) {
            super("custom", "custom"), this.params = ss
          }
          _getIdTokenResponse(ss) {
            return XQ(ss, this._buildIdpRequest())
          }
          _linkToIdToken(ss, Qs) {
            return XQ(ss, this._buildIdpRequest(Qs))
          }
          _getReauthenticationResolver(ss) {
            return XQ(ss, this._buildIdpRequest())
          }
          _buildIdpRequest(ss) {
            const Qs = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ss && (Qs.idToken = ss), Qs
          }
        }

        function Fw(ss) {
          return jf(ss.auth, new lw(ss), ss.bypassAuthState)
        }

        function vw(ss) {
          const {
            auth: Qs,
            user: fs
          } = ss;
          return hs(fs, Qs, "internal-error"), Gf(fs, new lw(ss), ss.bypassAuthState)
        }
        async function Uw(ss) {
          const {
            auth: Qs,
            user: fs
          } = ss;
          return hs(fs, Qs, "internal-error"), nf(fs, new lw(ss), ss.bypassAuthState)
        }
        class Hw {
          constructor(ss, Qs, fs, Ts) {
            let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ss, this.resolver = fs, this.user = Ts, this.bypassAuthState = ws, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Qs) ? Qs : [Qs]
          }
          execute() {
            return new Promise((async (ss, Qs) => {
              this.pendingPromise = {
                resolve: ss,
                reject: Qs
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (fs) {
                this.reject(fs)
              }
            }))
          }
          async onAuthEvent(ss) {
            const {
              urlResponse: Qs,
              sessionId: fs,
              postBody: Ts,
              tenantId: ws,
              error: Ds,
              type: Ks
            } = ss;
            if (Ds) return void this.reject(Ds);
            const ls = {
              auth: this.auth,
              requestUri: Qs,
              sessionId: fs,
              tenantId: ws || void 0,
              postBody: Ts || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Ks)(ls))
            } catch (Fs) {
              this.reject(Fs)
            }
          }
          onError(ss) {
            this.reject(ss)
          }
          getIdpTask(ss) {
            switch (ss) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return Fw;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Uw;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return vw;
              default:
                Ns(this.auth, "internal-error")
            }
          }
          resolve(ss) {
            Ls(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ss), this.unregisterAndCleanUp()
          }
          reject(ss) {
            Ls(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ss), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const aw = new us(2e3, 1e4);
        async function Bw(ss, Qs, fs) {
          const Ts = uQ(ss);
          Cs(ss, Qs, ff);
          const ws = Kw(Ts, fs);
          return new Mw(Ts, "signInViaPopup", Qs, ws).executeNotNull()
        }
        async function Ow(ss, Qs, fs) {
          const ws = (0, Ts.I)(ss);
          Cs(ws.auth, Qs, ff);
          const Ds = Kw(ws.auth, fs);
          return new Mw(ws.auth, "reauthViaPopup", Qs, Ds, ws).executeNotNull()
        }
        async function Aw(ss, Qs, fs) {
          const ws = (0, Ts.I)(ss);
          Cs(ws.auth, Qs, ff);
          const Ds = Kw(ws.auth, fs);
          return new Mw(ws.auth, "linkViaPopup", Qs, Ds, ws).executeNotNull()
        }
        class Mw extends Hw {
          constructor(ss, Qs, fs, Ts, ws) {
            super(ss, Qs, Ts, ws), this.provider = fs, this.authWindow = null, this.pollId = null, Mw.currentPopupAction && Mw.currentPopupAction.cancel(), Mw.currentPopupAction = this
          }
          async executeNotNull() {
            const ss = await this.execute();
            return hs(ss, this.auth, "internal-error"), ss
          }
          async onExecution() {
            Ls(1 === this.filter.length, "Popup operations only handle one event");
            const ss = ZT();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ss), this.authWindow.associatedEvent = ss, this.resolver._originValidation(this.auth).catch((ss => {
              this.reject(ss)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ss => {
              ss || this.reject(cs(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ss;
            return (null === (ss = this.authWindow) || void 0 === ss ? void 0 : ss.associatedEvent) || null
          }
          cancel() {
            this.reject(cs(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Mw.currentPopupAction = null
          }
          pollUserCancellation() {
            const ss = () => {
              var Qs, fs;
              (null === (fs = null === (Qs = this.authWindow) || void 0 === Qs ? void 0 : Qs.window) || void 0 === fs ? void 0 : fs.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(cs(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ss, aw.get())
            };
            ss()
          }
        }
        Mw.currentPopupAction = null;
        const yw = "pendingRedirect",
          ew = new Map;
        class nw extends Hw {
          constructor(ss, Qs) {
            super(ss, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Qs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ss = ew.get(this.auth._key());
            if (!ss) {
              try {
                const Qs = await async function(ss, Qs) {
                  const fs = Cw(Qs),
                    Ts = jw(ss);
                  if (!await Ts._isAvailable()) return !1;
                  const ws = "true" === await Ts._get(fs);
                  return await Ts._remove(fs), ws
                }(this.resolver, this.auth) ? await super.execute() : null;
                ss = () => Promise.resolve(Qs)
              } catch (Qs) {
                ss = () => Promise.reject(Qs)
              }
              ew.set(this.auth._key(), ss)
            }
            return this.bypassAuthState || ew.set(this.auth._key(), (() => Promise.resolve(null))), ss()
          }
          async onAuthEvent(ss) {
            if ("signInViaRedirect" === ss.type) return super.onAuthEvent(ss);
            if ("unknown" !== ss.type) {
              if (ss.eventId) {
                const Qs = await this.auth._redirectUserForId(ss.eventId);
                if (Qs) return this.user = Qs, super.onAuthEvent(ss);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Nw(ss, Qs) {
          return jw(ss)._set(Cw(Qs), "true")
        }

        function Gw(ss, Qs) {
          ew.set(ss._key(), Qs)
        }

        function jw(ss) {
          return lQ(ss._redirectPersistence)
        }

        function Cw(ss) {
          return UQ(yw, ss.config.apiKey, ss.name)
        }

        function kw(ss, Qs, fs) {
          return async function(ss, Qs, fs) {
            const Ts = uQ(ss);
            Cs(ss, Qs, ff), await Ts._initializationPromise;
            const ws = Kw(Ts, fs);
            return await Nw(ws, Ts), ws._openRedirect(Ts, Qs, "signInViaRedirect")
          }(ss, Qs, fs)
        }

        function hw(ss, Qs, fs) {
          return async function(ss, Qs, fs) {
            const ws = (0, Ts.I)(ss);
            Cs(ws.auth, Qs, ff), await ws.auth._initializationPromise;
            const Ds = Kw(ws.auth, fs);
            await Nw(Ds, ws.auth);
            const Ks = await tw(ws);
            return Ds._openRedirect(ws.auth, Qs, "reauthViaRedirect", Ks)
          }(ss, Qs, fs)
        }

        function Zw(ss, Qs, fs) {
          return async function(ss, Qs, fs) {
            const ws = (0, Ts.I)(ss);
            Cs(ws.auth, Qs, ff), await ws.auth._initializationPromise;
            const Ds = Kw(ws.auth, fs);
            await Nf(!1, ws, Qs.providerId), await Nw(Ds, ws.auth);
            const Ks = await tw(ws);
            return Ds._openRedirect(ws.auth, Qs, "linkViaRedirect", Ks)
          }(ss, Qs, fs)
        }
        async function Lw(ss, Qs) {
          return await uQ(ss)._initializationPromise, dw(ss, Qs, !1)
        }
        async function dw(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Ts = uQ(ss),
            ws = Kw(Ts, Qs),
            Ds = new nw(Ts, ws, fs),
            Ks = await Ds.execute();
          return Ks && !fs && (delete Ks.user._redirectEventId, await Ts._persistUserIfCurrent(Ks.user), await Ts._setRedirectUser(null, Qs)), Ks
        }
        async function tw(ss) {
          const Qs = ZT(`${ss.uid}:::`);
          return ss._redirectEventId = Qs, await ss.auth._setRedirectUser(ss), await ss.auth._persistUserIfCurrent(ss), Qs
        }
        class Jw {
          constructor(ss) {
            this.auth = ss, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(ss) {
            this.consumers.add(ss), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, ss) && (this.sendToConsumer(this.queuedRedirectEvent, ss), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(ss) {
            this.consumers.delete(ss)
          }
          onEvent(ss) {
            if (this.hasEventBeenHandled(ss)) return !1;
            let Qs = !1;
            return this.consumers.forEach((fs => {
              this.isEventForConsumer(ss, fs) && (Qs = !0, this.sendToConsumer(ss, fs), this.saveEventToCache(ss))
            })), this.hasHandledPotentialRedirect || ! function(ss) {
              switch (ss.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return uw(ss);
                default:
                  return !1
              }
            }(ss) || (this.hasHandledPotentialRedirect = !0, Qs || (this.queuedRedirectEvent = ss, Qs = !0)), Qs
          }
          sendToConsumer(ss, Qs) {
            var fs;
            if (ss.error && !uw(ss)) {
              const Ts = (null === (fs = ss.error.code) || void 0 === fs ? void 0 : fs.split("auth/")[1]) || "internal-error";
              Qs.onError(cs(this.auth, Ts))
            } else Qs.onAuthEvent(ss)
          }
          isEventForConsumer(ss, Qs) {
            const fs = null === Qs.eventId || !!ss.eventId && ss.eventId === Qs.eventId;
            return Qs.filter.includes(ss.type) && fs
          }
          hasEventBeenHandled(ss) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(rw(ss))
          }
          saveEventToCache(ss) {
            this.cachedEventUids.add(rw(ss)), this.lastProcessedEventTime = Date.now()
          }
        }

        function rw(ss) {
          return [ss.type, ss.eventId, ss.sessionId, ss.tenantId].filter((ss => ss)).join("-")
        }

        function uw(ss) {
          let {
            type: Qs,
            error: fs
          } = ss;
          return "unknown" === Qs && "auth/no-auth-event" === (null === fs || void 0 === fs ? void 0 : fs.code)
        }
        const Iw = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          pw = /^https?/;
        async function xw(ss) {
          if (ss.config.emulator) return;
          const {
            authorizedDomains: Qs
          } = await async function(ss) {
            return is(ss, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ss);
          for (const Ts of Qs) try {
            if (qw(Ts)) return
          } catch (fs) {}
          Ns(ss, "unauthorized-domain")
        }

        function qw(ss) {
          const Qs = ds(),
            {
              protocol: fs,
              hostname: Ts
            } = new URL(Qs);
          if (ss.startsWith("chrome-extension://")) {
            const ws = new URL(ss);
            return "" === ws.hostname && "" === Ts ? "chrome-extension:" === fs && ss.replace("chrome-extension://", "") === Qs.replace("chrome-extension://", "") : "chrome-extension:" === fs && ws.hostname === Ts
          }
          if (!pw.test(fs)) return !1;
          if (Iw.test(ss)) return Ts === ss;
          const ws = ss.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + ws + "|" + ws + ")$", "i").test(Ts)
        }
        const mw = new us(3e4, 6e4);

        function iw() {
          const ss = dT().___jsl;
          if (null === ss || void 0 === ss ? void 0 : ss.H)
            for (const Qs of Object.keys(ss.H))
              if (ss.H[Qs].r = ss.H[Qs].r || [], ss.H[Qs].L = ss.H[Qs].L || [], ss.H[Qs].r = [...ss.H[Qs].L], ss.CP)
                for (let fs = 0; fs < ss.CP.length; fs++) ss.CP[fs] = null
        }
        let Vw = null;

        function Ew(ss) {
          return Vw = Vw || function(ss) {
            return new Promise(((Qs, fs) => {
              var Ts, ws, Ds;

              function Ks() {
                iw(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Qs(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    iw(), fs(cs(ss, "network-request-failed"))
                  },
                  timeout: mw.get()
                })
              }
              if (null === (ws = null === (Ts = dT().gapi) || void 0 === Ts ? void 0 : Ts.iframes) || void 0 === ws ? void 0 : ws.Iframe) Qs(gapi.iframes.getContext());
              else {
                if (!(null === (Ds = dT().gapi) || void 0 === Ds ? void 0 : Ds.load)) {
                  const Qs = LQ("iframefcb");
                  return dT()[Qs] = () => {
                    gapi.load ? Ks() : fs(cs(ss, "network-request-failed"))
                  }, ZQ(`https://apis.google.com/js/api.js?onload=${Qs}`).catch((ss => fs(ss)))
                }
                Ks()
              }
            })).catch((ss => {
              throw Vw = null, ss
            }))
          }(ss), Vw
        }
        const zw = new us(5e3, 15e3),
          Yw = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          gw = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function bw(ss) {
          const Qs = ss.config;
          hs(Qs.authDomain, ss, "auth-domain-config-required");
          const fs = Qs.emulator ? Is(Qs, "emulator/auth/iframe") : `https://${ss.config.authDomain}/__/auth/iframe`,
            Ds = {
              apiKey: Qs.apiKey,
              appName: ss.name,
              v: ws.f
            },
            Ks = gw.get(ss.config.apiHost);
          Ks && (Ds.eid = Ks);
          const ls = ss._getFrameworks();
          return ls.length && (Ds.fw = ls.join(",")), `${fs}?${(0,Ts.db)(Ds).slice(1)}`
        }
        const Ww = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Xw {
          constructor(ss) {
            this.window = ss, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ss) {}
          }
        }

        function Rw(ss, Qs, fs) {
          let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Ks = Math.max((window.screen.availHeight - Ds) / 2, 0).toString(),
            ls = Math.max((window.screen.availWidth - ws) / 2, 0).toString();
          let Fs = "";
          const vs = Object.assign(Object.assign({}, Ww), {
              width: ws.toString(),
              height: Ds.toString(),
              top: Ks,
              left: ls
            }),
            Us = (0, Ts.J)().toLowerCase();
          fs && (Fs = AQ(Us) ? "_blank" : fs), BQ(Us) && (Qs = Qs || "http://localhost", vs.scrollbars = "yes");
          const Hs = Object.entries(vs).reduce(((ss, Qs) => {
            let [fs, Ts] = Qs;
            return `${ss}${fs}=${Ts},`
          }), "");
          if (function() {
              var ss;
              return NQ(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ts.J)()) && !!(null === (ss = window.navigator) || void 0 === ss ? void 0 : ss.standalone)
            }(Us) && "_self" !== Fs) return function(ss, Qs) {
            const fs = document.createElement("a");
            fs.href = ss, fs.target = Qs;
            const Ts = document.createEvent("MouseEvent");
            Ts.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), fs.dispatchEvent(Ts)
          }(Qs || "", Fs), new Xw(null);
          const as = window.open(Qs || "", Fs, Hs);
          hs(as, ss, "popup-blocked");
          try {
            as.focus()
          } catch (Bs) {}
          return new Xw(as)
        }
        const Pw = "__/auth/handler",
          ow = "emulator/auth/handler",
          Sw = encodeURIComponent("fac");
        async function sD(ss, Qs, fs, Ds, Ks, ls) {
            hs(ss.config.authDomain, ss, "auth-domain-config-required"), hs(ss.config.apiKey, ss, "invalid-api-key");
            const Fs = {
              apiKey: ss.config.apiKey,
              appName: ss.name,
              authType: fs,
              redirectUrl: Ds,
              v: ws.f,
              eventId: Ks
            };
            if (Qs instanceof ff) {
              Qs.setDefaultLanguage(ss.languageCode), Fs.providerId = Qs.providerId || "", (0, Ts.O)(Qs.getCustomParameters()) || (Fs.customParameters = JSON.stringify(Qs.getCustomParameters()));
              for (const [ss, Qs] of Object.entries(ls || {})) Fs[ss] = Qs
            }
            if (Qs instanceof Tf) {
              const ss = Qs.getScopes().filter((ss => "" !== ss));
              ss.length > 0 && (Fs.scopes = ss.join(","))
            }
            ss.tenantId && (Fs.tid = ss.tenantId);
            const vs = Fs;
            for (const Ts of Object.keys(vs)) void 0 === vs[Ts] && delete vs[Ts];
            const Us = await ss._getAppCheckToken(),
              Hs = Us ? `#${Sw}=${encodeURIComponent(Us)}` : "";
            return `${function(ss){let{config:Qs}=ss;if(!Qs.emulator)return`
            https: //${Qs.authDomain}/${Pw}`;return Is(Qs,ow)}(ss)}?${(0,Ts.db)(vs).slice(1)}${Hs}`}const QD="webStorageSupport";const fD=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=kT,this._completeRedirectFn=dw,this._overrideRedirectResult=Gw}async _openPopup(ss,Qs,fs,Ts){var ws;Ls(null===(ws=this.eventManagers[ss._key()])||void 0===ws?void 0:ws.manager,"_initialize() not called before _openPopup()");return Rw(ss,await sD(ss,Qs,fs,ds(),Ts),ZT())}async _openRedirect(ss,Qs,fs,Ts){await this._originValidation(ss);return function(ss){dT().location.href=ss}(await sD(ss,Qs,fs,ds(),Ts)),new Promise((()=>{}))}_initialize(ss){const Qs=ss._key();if(this.eventManagers[Qs]){const{manager:ss,promise:fs}=this.eventManagers[Qs];return ss?Promise.resolve(ss):(Ls(fs,"If manager is not set, promise should be"),fs)}const fs=this.initAndGetManager(ss);return this.eventManagers[Qs]={promise:fs},fs.catch((()=>{delete this.eventManagers[Qs]})),fs}async initAndGetManager(ss){const Qs=await async function(ss){const Qs=await Ew(ss),fs=dT().gapi;return hs(fs,ss,"internal-error"),Qs.open({where:document.body,url:bw(ss),messageHandlersFilter:fs.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Yw,dontclear:!0},(Qs=>new Promise((async(fs,Ts)=>{await Qs.restyle({setHideOnLeave:!1});const ws=cs(ss,"network-request-failed"),Ds=dT().setTimeout((()=>{Ts(ws)}),zw.get());function Ks(){dT().clearTimeout(Ds),fs(Qs)}Qs.ping(Ks).then(Ks,(()=>{Ts(ws)}))}))))}(ss),fs=new Jw(ss);return Qs.register("authEvent",(Qs=>{hs(null===Qs||void 0===Qs?void 0:Qs.authEvent,ss,"invalid-auth-event");return{status:fs.onEvent(Qs.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ss._key()]={manager:fs},this.iframes[ss._key()]=Qs,fs}_isIframeWebStorageSupported(ss,Qs){this.iframes[ss._key()].send(QD,{type:QD},(fs=>{var Ts;const ws=null===(Ts=null===fs||void 0===fs?void 0:fs[0])||void 0===Ts?void 0:Ts[QD];void 0!==ws&&Qs(!!ws),Ns(ss,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ss){const Qs=ss._key();return this.originValidationPromises[Qs]||(this.originValidationPromises[Qs]=xw(ss)),this.originValidationPromises[Qs]}get _shouldInitProactively(){return cQ()||OQ()||NQ()}};class TD{constructor(ss){this.factorId=ss}_process(ss,Qs,fs){switch(Qs.type){case"enroll":return this._finalizeEnroll(ss,Qs.credential,fs);case"signin":return this._finalizeSignIn(ss,Qs.credential);default:return Zs("unexpected MultiFactorSessionType")}}}class wD extends TD{constructor(ss){super("phone"),this.credential=ss}static _fromCredential(ss){return new wD(ss)}_finalizeEnroll(ss,Qs,fs){return function(ss,Qs){return is(ss,"POST","/v2/accounts/mfaEnrollment:finalize",ms(ss,Qs))}(ss,{idToken:Qs,displayName:fs,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ss,Qs){return function(ss,Qs){return is(ss,"POST","/v2/accounts/mfaSignIn:finalize",ms(ss,Qs))}(ss,{mfaPendingCredential:Qs,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class DD{constructor(){}static assertion(ss){return wD._fromCredential(ss)}}DD.FACTOR_ID="phone";class KD{static assertionForEnrollment(ss,Qs){return lD._fromSecret(ss,Qs)}static assertionForSignIn(ss,Qs){return lD._fromEnrollmentId(ss,Qs)}static async generateSecret(ss){const Qs=ss;hs("undefined"!==typeof Qs.auth,"internal-error");const fs=await(Ts=Qs.auth,ws={idToken:Qs.credential,totpEnrollmentInfo:{}},is(Ts,"POST","/v2/accounts/mfaEnrollment:start",ms(Ts,ws)));var Ts,ws;return FD._fromStartTotpMfaEnrollmentResponse(fs,Qs.auth)}}KD.FACTOR_ID="totp";class lD extends TD{constructor(ss,Qs,fs){super("totp"),this.otp=ss,this.enrollmentId=Qs,this.secret=fs}static _fromSecret(ss,Qs){return new lD(Qs,void 0,ss)}static _fromEnrollmentId(ss,Qs){return new lD(Qs,ss)}async _finalizeEnroll(ss,Qs,fs){return hs("undefined"!==typeof this.secret,ss,"argument-error"),function(ss,Qs){return is(ss,"POST","/v2/accounts/mfaEnrollment:finalize",ms(ss,Qs))}(ss,{idToken:Qs,displayName:fs,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ss,Qs){hs(void 0!==this.enrollmentId&&void 0!==this.otp,ss,"argument-error");const fs={verificationCode:this.otp};return function(ss,Qs){return is(ss,"POST","/v2/accounts/mfaSignIn:finalize",ms(ss,Qs))}(ss,{mfaPendingCredential:Qs,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:fs})}}class FD{constructor(ss,Qs,fs,Ts,ws,Ds,Ks){this.sessionInfo=Ds,this.auth=Ks,this.secretKey=ss,this.hashingAlgorithm=Qs,this.codeLength=fs,this.codeIntervalSeconds=Ts,this.enrollmentCompletionDeadline=ws}static _fromStartTotpMfaEnrollmentResponse(ss,Qs){return new FD(ss.totpSessionInfo.sharedSecretKey,ss.totpSessionInfo.hashingAlgorithm,ss.totpSessionInfo.verificationCodeLength,ss.totpSessionInfo.periodSec,new Date(ss.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ss.totpSessionInfo.sessionInfo,Qs)}_makeTotpVerificationInfo(ss){return{sessionInfo:this.sessionInfo,verificationCode:ss}}generateQrCodeUrl(ss,Qs){var fs;let Ts=!1;return(vD(ss)||vD(Qs))&&(Ts=!0),Ts&&(vD(ss)&&(ss=(null===(fs=this.auth.currentUser)||void 0===fs?void 0:fs.email)||"unknownuser"),vD(Qs)&&(Qs=this.auth.name)),`otpauth://totp/${Qs}:${ss}?secret=${this.secretKey}&issuer=${Qs}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function vD(ss){return"undefined"===typeof ss||0===(null===ss||void 0===ss?void 0:ss.length)}var UD="@firebase/auth",HD="0.23.2";class aD{constructor(ss){this.auth=ss,this.internalListeners=new Map}getUid(){var ss;return this.assertAuthConfigured(),(null===(ss=this.auth.currentUser)||void 0===ss?void 0:ss.uid)||null}async getToken(ss){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ss)}}addAuthTokenListener(ss){if(this.assertAuthConfigured(),this.internalListeners.has(ss))return;const Qs=this.auth.onIdTokenChanged((Qs=>{ss((null===Qs||void 0===Qs?void 0:Qs.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ss,Qs),this.updateProactiveRefresh()}removeAuthTokenListener(ss){this.assertAuthConfigured();const Qs=this.internalListeners.get(ss);Qs&&(this.internalListeners.delete(ss),Qs(),this.updateProactiveRefresh())}assertAuthConfigured(){hs(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const BD=(0,Ts.G)("authIdTokenMaxAge")||300;let OD=null;const AD=ss=>async Qs=>{const fs=Qs&&await Qs.getIdTokenResult(),Ts=fs&&((new Date).getTime()-Date.parse(fs.issuedAtTime))/1e3;if(Ts&&Ts>BD)return;const ws=null===fs||void 0===fs?void 0:fs.token;OD!==ws&&(OD=ws,await fetch(ss,{method:ws?"POST":"DELETE",headers:ws?{Authorization:`Bearer ${ws}`}:{}}))};function MD(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,ws.I)();const Qs=(0,ws.w)(ss,"auth");if(Qs.isInitialized())return Qs.getImmediate();const fs=pQ(ss,{popupRedirectResolver:fD,persistence:[VT,jT,kT]}),Ds=(0,Ts.G)("authTokenSyncURL");if(Ds){const ss=AD(Ds);FT(fs,ss,(()=>ss(fs.currentUser))),lT(fs,(Qs=>ss(Qs)))}const Ks=(0,Ts.F)("auth");return Ks&&xQ(fs,`http://${Ks}`),fs}var yD;yD="Browser",(0,ws.y)(new ls.h("auth",((ss,Qs)=>{let{options:fs}=Qs;const Ts=ss.getProvider("app").getImmediate(),ws=ss.getProvider("heartbeat"),Ds=ss.getProvider("app-check-internal"),{apiKey:Ks,authDomain:ls}=Ts.options;hs(Ks&&!Ks.includes(":"),"invalid-api-key",{appName:Ts.name});const Fs={apiKey:Ks,authDomain:ls,clientPlatform:yD,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:GQ(yD)},vs=new rQ(Ts,ws,Ds,Fs);return function(ss,Qs){const fs=(null===Qs||void 0===Qs?void 0:Qs.persistence)||[],Ts=(Array.isArray(fs)?fs:[fs]).map(lQ);(null===Qs||void 0===Qs?void 0:Qs.errorMap)&&ss._updateErrorMap(Qs.errorMap),ss._initializeWithPersistence(Ts,null===Qs||void 0===Qs?void 0:Qs.popupRedirectResolver)}(vs,fs),vs}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ss,Qs,fs)=>{ss.getProvider("auth-internal").initialize()}))),(0,ws.y)(new ls.h("auth-internal",(ss=>(ss=>new aD(ss))(uQ(ss.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,ws.R)(UD,HD,function(ss){switch(ss){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(yD)),(0,ws.R)(UD,HD,"esm2017")}};Object.freeze(modules);for(const ss in modules)Object.freeze(modules[ss]);