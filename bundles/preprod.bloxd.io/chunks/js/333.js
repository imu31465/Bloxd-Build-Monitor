/*! For license information please see d74n7s.333.7bd812fa.chunk.js.LICENSE.txt */
export const id = 333;
export const ids = [333];
export const modules = {
    44294: (ss, ds, xs) => {
        xs.r(ds), xs.d(ds, {
          ActionCodeOperation: () => Ks,
          ActionCodeURL: () => Dj,
          AuthCredential: () => aj,
          AuthErrorCodes: () => is,
          EmailAuthCredential: () => Pj,
          EmailAuthProvider: () => jd,
          FacebookAuthProvider: () => Jd,
          FactorId: () => rs,
          GithubAuthProvider: () => Gd,
          GoogleAuthProvider: () => Bd,
          OAuthCredential: () => Mj,
          OAuthProvider: () => fd,
          OperationType: () => Ns,
          PhoneAuthCredential: () => hj,
          PhoneAuthProvider: () => Jf,
          PhoneMultiFactorGenerator: () => BJ,
          ProviderId: () => Es,
          RecaptchaVerifier: () => hx,
          SAMLAuthProvider: () => Xd,
          SignInMethod: () => qs,
          TotpMultiFactorGenerator: () => GJ,
          TotpSecret: () => XJ,
          TwitterAuthProvider: () => rd,
          applyActionCode: () => yd,
          beforeAuthStateChanged: () => Yx,
          browserLocalPersistence: () => gx,
          browserPopupRedirectResolver: () => xJ,
          browserSessionPersistence: () => Rx,
          checkActionCode: () => Zd,
          confirmPasswordReset: () => Td,
          connectAuthEmulator: () => Cj,
          createUserWithEmailAndPassword: () => Ad,
          debugErrorMap: () => Ls,
          deleteUser: () => Nx,
          fetchSignInMethodsForEmail: () => Id,
          getAdditionalUserInfo: () => fx,
          getAuth: () => VJ,
          getIdToken: () => Ps,
          getIdTokenResult: () => ns,
          getMultiFactorResolver: () => Lx,
          getRedirectResult: () => Wf,
          inMemoryPersistence: () => Xj,
          indexedDBLocalPersistence: () => lx,
          initializeAuth: () => Zj,
          initializeRecaptchaConfig: () => Bx,
          isSignInWithEmailLink: () => od,
          linkWithCredential: () => Rd,
          linkWithPhoneNumber: () => jf,
          linkWithPopup: () => wf,
          linkWithRedirect: () => bf,
          multiFactor: () => ix,
          onAuthStateChanged: () => Xx,
          onIdTokenChanged: () => Gx,
          parseActionCodeURL: () => sd,
          prodErrorMap: () => Vs,
          reauthenticateWithCredential: () => Sd,
          reauthenticateWithPhoneNumber: () => df,
          reauthenticateWithPopup: () => Kf,
          reauthenticateWithRedirect: () => Sf,
          reload: () => dj,
          sendEmailVerification: () => Qd,
          sendPasswordResetEmail: () => Ud,
          sendSignInLinkToEmail: () => ld,
          setPersistence: () => Jx,
          signInAnonymously: () => Kd,
          signInWithCredential: () => ed,
          signInWithCustomToken: () => bd,
          signInWithEmailAndPassword: () => zd,
          signInWithEmailLink: () => md,
          signInWithPhoneNumber: () => sf,
          signInWithPopup: () => Nf,
          signInWithRedirect: () => Rf,
          signOut: () => qx,
          unlink: () => Fd,
          updateCurrentUser: () => Ex,
          updateEmail: () => nd,
          updatePassword: () => Md,
          updatePhoneNumber: () => ff,
          updateProfile: () => Pd,
          useDeviceLanguage: () => rx,
          verifyBeforeUpdateEmail: () => kd,
          verifyPasswordResetCode: () => Cd
        });
        var fs = xs(44279),
          Bs = xs(44264);

        function Gs(ss, ds) {
          var xs = {};
          for (var fs in ss) Object.prototype.hasOwnProperty.call(ss, fs) && ds.indexOf(fs) < 0 && (xs[fs] = ss[fs]);
          if (null != ss && "function" === typeof Object.getOwnPropertySymbols) {
            var Bs = 0;
            for (fs = Object.getOwnPropertySymbols(ss); Bs < fs.length; Bs++) ds.indexOf(fs[Bs]) < 0 && Object.prototype.propertyIsEnumerable.call(ss, fs[Bs]) && (xs[fs[Bs]] = ss[fs[Bs]])
          }
          return xs
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Ys = xs(44283),
          Xs = xs(44271);
        const rs = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Es = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          qs = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Ns = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          Ks = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function ws() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Ls = function() {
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
          Vs = ws,
          Fs = new fs.g("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          is = {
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
          Os = new Ys.e("@firebase/auth");

        function ps(ss) {
          if (Os.logLevel <= Ys.b.ERROR) {
            for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
            Os.error(`Auth (${Bs.g}): ${ss}`, ...xs)
          }
        }

        function us(ss) {
          for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
          throw Ss(ss, ...xs)
        }

        function gs(ss) {
          for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
          return Ss(ss, ...xs)
        }

        function es(ss, ds, xs) {
          const Bs = Object.assign(Object.assign({}, Vs()), {
            [ds]: xs
          });
          return new fs.g("auth", "Firebase", Bs).create(ds, {
            appName: ss.name
          })
        }

        function Rs(ss, ds, xs) {
          if (!(ds instanceof xs)) throw xs.name !== ds.constructor.name && us(ss, "argument-error"), es(ss, "argument-error", `Type of ${ds.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Ss(ss) {
          for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
          if ("string" !== typeof ss) {
            const ds = xs[0],
              fs = [...xs.slice(1)];
            return fs[0] && (fs[0].appName = ss.name), ss._errorFactory.create(ds, ...fs)
          }
          return Fs.create(ss, ...xs)
        }

        function bs(ss, ds) {
          if (!ss) {
            for (var xs = arguments.length, fs = new Array(xs > 2 ? xs - 2 : 0), Bs = 2; Bs < xs; Bs++) fs[Bs - 2] = arguments[Bs];
            throw Ss(ds, ...fs)
          }
        }

        function Ws(ss) {
          const ds = "INTERNAL ASSERTION FAILED: " + ss;
          throw ps(ds), new Error(ds)
        }

        function cs(ss, ds) {
          ss || Ws(ds)
        }

        function Hs() {
          var ss;
          return "undefined" !== typeof self && (null === (ss = self.location) || void 0 === ss ? void 0 : ss.href) || ""
        }

        function vs() {
          return "http:" === Us() || "https:" === Us()
        }

        function Us() {
          var ss;
          return "undefined" !== typeof self && (null === (ss = self.location) || void 0 === ss ? void 0 : ss.protocol) || null
        }
        class Ts {
          constructor(ss, ds) {
            this.shortDelay = ss, this.longDelay = ds, cs(ds > ss, "Short delay should be less than long delay!"), this.isMobile = (0, fs.Z)() || (0, fs.$)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (vs() || (0, fs.O)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function ys(ss, ds) {
          cs(ss.emulator, "Emulator should always be set here");
          const {
            url: xs
          } = ss.emulator;
          return ds ? `${xs}${ds.startsWith("/")?ds.slice(1):ds}` : xs
        }
        class Zs {
          static initialize(ss, ds, xs) {
            this.fetchImpl = ss, ds && (this.headersImpl = ds), xs && (this.responseImpl = xs)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Ws("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Ws("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Ws("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Cs = {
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
          As = new Ts(3e4, 6e4);

        function zs(ss, ds) {
          return ss.tenantId && !ds.tenantId ? Object.assign(Object.assign({}, ds), {
            tenantId: ss.tenantId
          }) : ds
        }
        async function as(ss, ds, xs, Bs) {
          return ls(ss, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Gs = {},
              Ys = {};
            Bs && ("GET" === ds ? Ys = Bs : Gs = {
              body: JSON.stringify(Bs)
            });
            const Xs = (0, fs.fb)(Object.assign({
                key: ss.config.apiKey
              }, Ys)).slice(1),
              rs = await ss._getAdditionalHeaders();
            return rs["Content-Type"] = "application/json", ss.languageCode && (rs["X-Firebase-Locale"] = ss.languageCode), Zs.fetch()(ms(ss, ss.config.apiHost, xs, Xs), Object.assign({
              method: ds,
              headers: rs,
              referrerPolicy: "no-referrer"
            }, Gs))
          }))
        }
        async function ls(ss, ds, xs) {
          ss._canInitEmulator = !1;
          const Bs = Object.assign(Object.assign({}, Cs), ds);
          try {
            const ds = new Is(ss),
              fs = await Promise.race([xs(), ds.promise]);
            ds.clearNetworkTimeout();
            const Gs = await fs.json();
            if ("needConfirmation" in Gs) throw Qs(ss, "account-exists-with-different-credential", Gs);
            if (fs.ok && !("errorMessage" in Gs)) return Gs;
            {
              const ds = fs.ok ? Gs.errorMessage : Gs.error.message,
                [xs, Ys] = ds.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === xs) throw Qs(ss, "credential-already-in-use", Gs);
              if ("EMAIL_EXISTS" === xs) throw Qs(ss, "email-already-in-use", Gs);
              if ("USER_DISABLED" === xs) throw Qs(ss, "user-disabled", Gs);
              const Xs = Bs[xs] || xs.toLowerCase().replace(/[_\s]+/g, "-");
              if (Ys) throw es(ss, Xs, Ys);
              us(ss, Xs)
            }
          } catch (Gs) {
            if (Gs instanceof fs.i) throw Gs;
            us(ss, "network-request-failed", {
              message: String(Gs)
            })
          }
        }
        async function os(ss, ds, xs, fs) {
          let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Gs = await as(ss, ds, xs, fs, Bs);
          return "mfaPendingCredential" in Gs && us(ss, "multi-factor-auth-required", {
            _serverResponse: Gs
          }), Gs
        }

        function ms(ss, ds, xs, fs) {
          const Bs = `${ds}${xs}?${fs}`;
          return ss.config.emulator ? ys(ss.config, Bs) : `${ss.config.apiScheme}://${Bs}`
        }
        class Is {
          constructor(ss) {
            this.auth = ss, this.timer = null, this.promise = new Promise(((ss, ds) => {
              this.timer = setTimeout((() => ds(gs(this.auth, "network-request-failed"))), As.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Qs(ss, ds, xs) {
          const fs = {
            appName: ss.name
          };
          xs.email && (fs.email = xs.email), xs.phoneNumber && (fs.phoneNumber = xs.phoneNumber);
          const Bs = gs(ss, ds, fs);
          return Bs.customData._tokenResponse = xs, Bs
        }

        function ks(ss) {
          if (ss) try {
            const ds = new Date(Number(ss));
            if (!isNaN(ds.getTime())) return ds.toUTCString()
          } catch (ds) {}
        }

        function Ps(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, fs.K)(ss).getIdToken(ds)
        }
        async function ns(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const xs = (0, fs.K)(ss),
            Bs = await xs.getIdToken(ds),
            Gs = ts(Bs);
          bs(Gs && Gs.exp && Gs.auth_time && Gs.iat, xs.auth, "internal-error");
          const Ys = "object" === typeof Gs.firebase ? Gs.firebase : void 0,
            Xs = null === Ys || void 0 === Ys ? void 0 : Ys.sign_in_provider;
          return {
            claims: Gs,
            token: Bs,
            authTime: ks(Ms(Gs.auth_time)),
            issuedAtTime: ks(Ms(Gs.iat)),
            expirationTime: ks(Ms(Gs.exp)),
            signInProvider: Xs || null,
            signInSecondFactor: (null === Ys || void 0 === Ys ? void 0 : Ys.sign_in_second_factor) || null
          }
        }

        function Ms(ss) {
          return 1e3 * Number(ss)
        }

        function ts(ss) {
          const [ds, xs, Bs] = ss.split(".");
          if (void 0 === ds || void 0 === xs || void 0 === Bs) return ps("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ss = (0, fs.o)(xs);
            return ss ? JSON.parse(ss) : (ps("Failed to decode base64 JWT payload"), null)
          } catch (Gs) {
            return ps("Caught error parsing JWT payload as JSON", null === Gs || void 0 === Gs ? void 0 : Gs.toString()), null
          }
        }
        async function hs(ss, ds) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return ds;
          try {
            return await ds
          } catch (xs) {
            throw xs instanceof fs.i && function(ss) {
              let {
                code: ds
              } = ss;
              return "auth/user-disabled" === ds || "auth/user-token-expired" === ds
            }(xs) && ss.auth.currentUser === ss && await ss.auth.signOut(), xs
          }
        }
        class Ds {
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
            var ds;
            if (ss) {
              const ss = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ss
            } {
              this.errorBackoff = 3e4;
              const ss = (null !== (ds = this.user.stsTokenManager.expirationTime) && void 0 !== ds ? ds : 0) - Date.now() - 3e5;
              return Math.max(0, ss)
            }
          }
          schedule() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const ds = this.getInterval(ss);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), ds)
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
        class sj {
          constructor(ss, ds) {
            this.createdAt = ss, this.lastLoginAt = ds, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = ks(this.lastLoginAt), this.creationTime = ks(this.createdAt)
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
        async function jj(ss) {
          var ds;
          const xs = ss.auth,
            fs = await ss.getIdToken(),
            Bs = await hs(ss, async function(ss, ds) {
              return as(ss, "POST", "/v1/accounts:lookup", ds)
            }(xs, {
              idToken: fs
            }));
          bs(null === Bs || void 0 === Bs ? void 0 : Bs.users.length, xs, "internal-error");
          const Ys = Bs.users[0];
          ss._notifyReloadListener(Ys);
          const Xs = (null === (ds = Ys.providerUserInfo) || void 0 === ds ? void 0 : ds.length) ? Ys.providerUserInfo.map((ss => {
            var {
              providerId: ds
            } = ss, xs = Gs(ss, ["providerId"]);
            return {
              providerId: ds,
              uid: xs.rawId || "",
              displayName: xs.displayName || null,
              email: xs.email || null,
              phoneNumber: xs.phoneNumber || null,
              photoURL: xs.photoUrl || null
            }
          })) : [];
          const rs = (Es = ss.providerData, qs = Xs, [...Es.filter((ss => !qs.some((ds => ds.providerId === ss.providerId)))), ...qs]);
          var Es, qs;
          const Ns = ss.isAnonymous,
            Ks = !(ss.email && Ys.passwordHash) && !(null === rs || void 0 === rs ? void 0 : rs.length),
            ws = !!Ns && Ks,
            Ls = {
              uid: Ys.localId,
              displayName: Ys.displayName || null,
              photoURL: Ys.photoUrl || null,
              email: Ys.email || null,
              emailVerified: Ys.emailVerified || !1,
              phoneNumber: Ys.phoneNumber || null,
              tenantId: Ys.tenantId || null,
              providerData: rs,
              metadata: new sj(Ys.createdAt, Ys.lastLoginAt),
              isAnonymous: ws
            };
          Object.assign(ss, Ls)
        }
        async function dj(ss) {
          const ds = (0, fs.K)(ss);
          await jj(ds), await ds.auth._persistUserIfCurrent(ds), ds.auth._notifyListenersIfCurrent(ds)
        }
        class xj {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ss) {
            bs(ss.idToken, "internal-error"), bs("undefined" !== typeof ss.idToken, "internal-error"), bs("undefined" !== typeof ss.refreshToken, "internal-error");
            const ds = "expiresIn" in ss && "undefined" !== typeof ss.expiresIn ? Number(ss.expiresIn) : function(ss) {
              const ds = ts(ss);
              return bs(ds, "internal-error"), bs("undefined" !== typeof ds.exp, "internal-error"), bs("undefined" !== typeof ds.iat, "internal-error"), Number(ds.exp) - Number(ds.iat)
            }(ss.idToken);
            this.updateTokensAndExpiration(ss.idToken, ss.refreshToken, ds)
          }
          async getToken(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return bs(!this.accessToken || this.refreshToken, ss, "user-token-expired"), ds || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ss, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ss, ds) {
            const {
              accessToken: xs,
              refreshToken: Bs,
              expiresIn: Gs
            } = await async function(ss, ds) {
              const xs = await ls(ss, {}, (async () => {
                const xs = (0, fs.fb)({
                    grant_type: "refresh_token",
                    refresh_token: ds
                  }).slice(1),
                  {
                    tokenApiHost: Bs,
                    apiKey: Gs
                  } = ss.config,
                  Ys = ms(ss, Bs, "/v1/token", `key=${Gs}`),
                  Xs = await ss._getAdditionalHeaders();
                return Xs["Content-Type"] = "application/x-www-form-urlencoded", Zs.fetch()(Ys, {
                  method: "POST",
                  headers: Xs,
                  body: xs
                })
              }));
              return {
                accessToken: xs.access_token,
                expiresIn: xs.expires_in,
                refreshToken: xs.refresh_token
              }
            }(ss, ds);
            this.updateTokensAndExpiration(xs, Bs, Number(Gs))
          }
          updateTokensAndExpiration(ss, ds, xs) {
            this.refreshToken = ds || null, this.accessToken = ss || null, this.expirationTime = Date.now() + 1e3 * xs
          }
          static fromJSON(ss, ds) {
            const {
              refreshToken: xs,
              accessToken: fs,
              expirationTime: Bs
            } = ds, Gs = new xj;
            return xs && (bs("string" === typeof xs, "internal-error", {
              appName: ss
            }), Gs.refreshToken = xs), fs && (bs("string" === typeof fs, "internal-error", {
              appName: ss
            }), Gs.accessToken = fs), Bs && (bs("number" === typeof Bs, "internal-error", {
              appName: ss
            }), Gs.expirationTime = Bs), Gs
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
            return Object.assign(new xj, this.toJSON())
          }
          _performRefresh() {
            return Ws("not implemented")
          }
        }

        function fj(ss, ds) {
          bs("string" === typeof ss || "undefined" === typeof ss, "internal-error", {
            appName: ds
          })
        }
        class Jj {
          constructor(ss) {
            var {
              uid: ds,
              auth: xs,
              stsTokenManager: fs
            } = ss, Bs = Gs(ss, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Ds(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = ds, this.auth = xs, this.stsTokenManager = fs, this.accessToken = fs.accessToken, this.displayName = Bs.displayName || null, this.email = Bs.email || null, this.emailVerified = Bs.emailVerified || !1, this.phoneNumber = Bs.phoneNumber || null, this.photoURL = Bs.photoURL || null, this.isAnonymous = Bs.isAnonymous || !1, this.tenantId = Bs.tenantId || null, this.providerData = Bs.providerData ? [...Bs.providerData] : [], this.metadata = new sj(Bs.createdAt || void 0, Bs.lastLoginAt || void 0)
          }
          async getIdToken(ss) {
            const ds = await hs(this, this.stsTokenManager.getToken(this.auth, ss));
            return bs(ds, this.auth, "internal-error"), this.accessToken !== ds && (this.accessToken = ds, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), ds
          }
          getIdTokenResult(ss) {
            return ns(this, ss)
          }
          reload() {
            return dj(this)
          }
          _assign(ss) {
            this !== ss && (bs(this.uid === ss.uid, this.auth, "internal-error"), this.displayName = ss.displayName, this.photoURL = ss.photoURL, this.email = ss.email, this.emailVerified = ss.emailVerified, this.phoneNumber = ss.phoneNumber, this.isAnonymous = ss.isAnonymous, this.tenantId = ss.tenantId, this.providerData = ss.providerData.map((ss => Object.assign({}, ss))), this.metadata._copy(ss.metadata), this.stsTokenManager._assign(ss.stsTokenManager))
          }
          _clone(ss) {
            const ds = new Jj(Object.assign(Object.assign({}, this), {
              auth: ss,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return ds.metadata._copy(this.metadata), ds
          }
          _onReload(ss) {
            bs(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ss, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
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
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              xs = !1;
            ss.idToken && ss.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ss), xs = !0), ds && await jj(this), await this.auth._persistUserIfCurrent(this), xs && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ss = await this.getIdToken();
            return await hs(this, async function(ss, ds) {
              return as(ss, "POST", "/v1/accounts:delete", ds)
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
          static _fromJSON(ss, ds) {
            var xs, fs, Bs, Gs, Ys, Xs, rs, Es;
            const qs = null !== (xs = ds.displayName) && void 0 !== xs ? xs : void 0,
              Ns = null !== (fs = ds.email) && void 0 !== fs ? fs : void 0,
              Ks = null !== (Bs = ds.phoneNumber) && void 0 !== Bs ? Bs : void 0,
              ws = null !== (Gs = ds.photoURL) && void 0 !== Gs ? Gs : void 0,
              Ls = null !== (Ys = ds.tenantId) && void 0 !== Ys ? Ys : void 0,
              Vs = null !== (Xs = ds._redirectEventId) && void 0 !== Xs ? Xs : void 0,
              Fs = null !== (rs = ds.createdAt) && void 0 !== rs ? rs : void 0,
              is = null !== (Es = ds.lastLoginAt) && void 0 !== Es ? Es : void 0,
              {
                uid: Os,
                emailVerified: ps,
                isAnonymous: us,
                providerData: gs,
                stsTokenManager: es
              } = ds;
            bs(Os && es, ss, "internal-error");
            const Rs = xj.fromJSON(this.name, es);
            bs("string" === typeof Os, ss, "internal-error"), fj(qs, ss.name), fj(Ns, ss.name), bs("boolean" === typeof ps, ss, "internal-error"), bs("boolean" === typeof us, ss, "internal-error"), fj(Ks, ss.name), fj(ws, ss.name), fj(Ls, ss.name), fj(Vs, ss.name), fj(Fs, ss.name), fj(is, ss.name);
            const Ss = new Jj({
              uid: Os,
              auth: ss,
              email: Ns,
              emailVerified: ps,
              displayName: qs,
              isAnonymous: us,
              photoURL: ws,
              phoneNumber: Ks,
              tenantId: Ls,
              stsTokenManager: Rs,
              createdAt: Fs,
              lastLoginAt: is
            });
            return gs && Array.isArray(gs) && (Ss.providerData = gs.map((ss => Object.assign({}, ss)))), Vs && (Ss._redirectEventId = Vs), Ss
          }
          static async _fromIdTokenResponse(ss, ds) {
            let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const fs = new xj;
            fs.updateFromServerResponse(ds);
            const Bs = new Jj({
              uid: ds.localId,
              auth: ss,
              stsTokenManager: fs,
              isAnonymous: xs
            });
            return await jj(Bs), Bs
          }
        }
        const Bj = new Map;

        function Gj(ss) {
          cs(ss instanceof Function, "Expected a class definition");
          let ds = Bj.get(ss);
          return ds ? (cs(ds instanceof ss, "Instance stored in cache mismatched with class"), ds) : (ds = new ss, Bj.set(ss, ds), ds)
        }
        class Yj {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ss, ds) {
            this.storage[ss] = ds
          }
          async _get(ss) {
            const ds = this.storage[ss];
            return void 0 === ds ? null : ds
          }
          async _remove(ss) {
            delete this.storage[ss]
          }
          _addListener(ss, ds) {}
          _removeListener(ss, ds) {}
        }
        Yj.type = "NONE";
        const Xj = Yj;

        function rj(ss, ds, xs) {
          return `firebase:${ss}:${ds}:${xs}`
        }
        class Ej {
          constructor(ss, ds, xs) {
            this.persistence = ss, this.auth = ds, this.userKey = xs;
            const {
              config: fs,
              name: Bs
            } = this.auth;
            this.fullUserKey = rj(this.userKey, fs.apiKey, Bs), this.fullPersistenceKey = rj("persistence", fs.apiKey, Bs), this.boundEventHandler = ds._onStorageEvent.bind(ds), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ss) {
            return this.persistence._set(this.fullUserKey, ss.toJSON())
          }
          async getCurrentUser() {
            const ss = await this.persistence._get(this.fullUserKey);
            return ss ? Jj._fromJSON(this.auth, ss) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ss) {
            if (this.persistence === ss) return;
            const ds = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ss, ds ? this.setCurrentUser(ds) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ss, ds) {
            let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!ds.length) return new Ej(Gj(Xj), ss, xs);
            const fs = (await Promise.all(ds.map((async ss => {
              if (await ss._isAvailable()) return ss
            })))).filter((ss => ss));
            let Bs = fs[0] || Gj(Xj);
            const Gs = rj(xs, ss.config.apiKey, ss.name);
            let Ys = null;
            for (const Es of ds) try {
              const ds = await Es._get(Gs);
              if (ds) {
                const xs = Jj._fromJSON(ss, ds);
                Es !== Bs && (Ys = xs), Bs = Es;
                break
              }
            } catch (rs) {}
            const Xs = fs.filter((ss => ss._shouldAllowMigration));
            return Bs._shouldAllowMigration && Xs.length ? (Bs = Xs[0], Ys && await Bs._set(Gs, Ys.toJSON()), await Promise.all(ds.map((async ss => {
              if (ss !== Bs) try {
                await ss._remove(Gs)
              } catch (rs) {}
            }))), new Ej(Bs, ss, xs)) : new Ej(Bs, ss, xs)
          }
        }

        function qj(ss) {
          const ds = ss.toLowerCase();
          if (ds.includes("opera/") || ds.includes("opr/") || ds.includes("opios/")) return "Opera";
          if (Lj(ds)) return "IEMobile";
          if (ds.includes("msie") || ds.includes("trident/")) return "IE";
          if (ds.includes("edge/")) return "Edge";
          if (Nj(ds)) return "Firefox";
          if (ds.includes("silk/")) return "Silk";
          if (Fj(ds)) return "Blackberry";
          if (ij(ds)) return "Webos";
          if (Kj(ds)) return "Safari";
          if ((ds.includes("chrome/") || wj(ds)) && !ds.includes("edge/")) return "Chrome";
          if (Vj(ds)) return "Android";
          {
            const ds = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              xs = ss.match(ds);
            if (2 === (null === xs || void 0 === xs ? void 0 : xs.length)) return xs[1]
          }
          return "Other"
        }

        function Nj() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fs.L)();
          return /firefox\//i.test(ss)
        }

        function Kj() {
          const ss = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fs.L)()).toLowerCase();
          return ss.includes("safari/") && !ss.includes("chrome/") && !ss.includes("crios/") && !ss.includes("android")
        }

        function wj() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fs.L)();
          return /crios\//i.test(ss)
        }

        function Lj() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fs.L)();
          return /iemobile/i.test(ss)
        }

        function Vj() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fs.L)();
          return /android/i.test(ss)
        }

        function Fj() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fs.L)();
          return /blackberry/i.test(ss)
        }

        function ij() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fs.L)();
          return /webos/i.test(ss)
        }

        function Oj() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fs.L)();
          return /iphone|ipad|ipod/i.test(ss) || /macintosh/i.test(ss) && /mobile/i.test(ss)
        }

        function pj() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fs.L)();
          return Oj(ss) || Vj(ss) || ij(ss) || Fj(ss) || /windows phone/i.test(ss) || Lj(ss)
        }

        function uj(ss) {
          let ds, xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ss) {
            case "Browser":
              ds = qj((0, fs.L)());
              break;
            case "Worker":
              ds = `${qj((0,fs.L)())}-${ss}`;
              break;
            default:
              ds = ss
          }
          const Gs = xs.length ? xs.join(",") : "FirebaseCore-web";
          return `${ds}/JsCore/${Bs.g}/${Gs}`
        }
        async function gj(ss, ds) {
          return as(ss, "GET", "/v2/recaptchaConfig", zs(ss, ds))
        }

        function ej(ss) {
          return void 0 !== ss && void 0 !== ss.getResponse
        }

        function Rj(ss) {
          return void 0 !== ss && void 0 !== ss.enterprise
        }
        class Sj {
          constructor(ss) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ss.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ss.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ss.recaptchaEnforcementState.some((ss => "EMAIL_PASSWORD_PROVIDER" === ss.provider && "OFF" !== ss.enforcementState))
          }
        }

        function bj(ss) {
          return new Promise(((ds, xs) => {
            const fs = document.createElement("script");
            fs.setAttribute("src", ss), fs.onload = ds, fs.onerror = ss => {
                const ds = gs("internal-error");
                ds.customData = ss, xs(ds)
              }, fs.type = "text/javascript", fs.charset = "UTF-8",
              function() {
                var ss, ds;
                return null !== (ds = null === (ss = document.getElementsByTagName("head")) || void 0 === ss ? void 0 : ss[0]) && void 0 !== ds ? ds : document
              }().appendChild(fs)
          }))
        }

        function Wj(ss) {
          return `__${ss}${Math.floor(1e6*Math.random())}`
        }
        class cj {
          constructor(ss) {
            this.type = "recaptcha-enterprise", this.auth = Tj(ss)
          }
          async verify() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function xs(ds, xs, fs) {
              const Bs = window.grecaptcha;
              Rj(Bs) ? Bs.enterprise.ready((() => {
                Bs.enterprise.execute(ds, {
                  action: ss
                }).then((ss => {
                  xs(ss)
                })).catch((() => {
                  xs("NO_RECAPTCHA")
                }))
              })) : fs(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ss, fs) => {
              (async function(ss) {
                if (!ds) {
                  if (null == ss.tenantId && null != ss._agentRecaptchaConfig) return ss._agentRecaptchaConfig.siteKey;
                  if (null != ss.tenantId && void 0 !== ss._tenantRecaptchaConfigs[ss.tenantId]) return ss._tenantRecaptchaConfigs[ss.tenantId].siteKey
                }
                return new Promise((async (ds, xs) => {
                  gj(ss, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((fs => {
                    if (void 0 !== fs.recaptchaKey) {
                      const xs = new Sj(fs);
                      return null == ss.tenantId ? ss._agentRecaptchaConfig = xs : ss._tenantRecaptchaConfigs[ss.tenantId] = xs, ds(xs.siteKey)
                    }
                    xs(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ss => {
                    xs(ss)
                  }))
                }))
              })(this.auth).then((Bs => {
                if (!ds && Rj(window.grecaptcha)) xs(Bs, ss, fs);
                else {
                  if ("undefined" === typeof window) return void fs(new Error("RecaptchaVerifier is only supported in browser"));
                  bj("https://www.google.com/recaptcha/enterprise.js?render=" + Bs).then((() => {
                    xs(Bs, ss, fs)
                  })).catch((ss => {
                    fs(ss)
                  }))
                }
              })).catch((ss => {
                fs(ss)
              }))
            }))
          }
        }
        async function Hj(ss, ds, xs) {
          let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Bs = new cj(ss);
          let Gs;
          try {
            Gs = await Bs.verify(xs)
          } catch (Xs) {
            Gs = await Bs.verify(xs, !0)
          }
          const Ys = Object.assign({}, ds);
          return fs ? Object.assign(Ys, {
            captchaResp: Gs
          }) : Object.assign(Ys, {
            captchaResponse: Gs
          }), Object.assign(Ys, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Ys, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Ys
        }
        class vj {
          constructor(ss) {
            this.auth = ss, this.queue = []
          }
          pushCallback(ss, ds) {
            const xs = ds => new Promise(((xs, fs) => {
              try {
                xs(ss(ds))
              } catch (Bs) {
                fs(Bs)
              }
            }));
            xs.onAbort = ds, this.queue.push(xs);
            const fs = this.queue.length - 1;
            return () => {
              this.queue[fs] = () => Promise.resolve()
            }
          }
          async runMiddleware(ss) {
            if (this.auth.currentUser === ss) return;
            const ds = [];
            try {
              for (const xs of this.queue) await xs(ss), xs.onAbort && ds.push(xs.onAbort)
            } catch (xs) {
              ds.reverse();
              for (const ss of ds) try {
                ss()
              } catch (fs) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === xs || void 0 === xs ? void 0 : xs.message
              })
            }
          }
        }
        class Uj {
          constructor(ss, ds, xs, fs) {
            this.app = ss, this.heartbeatServiceProvider = ds, this.appCheckServiceProvider = xs, this.config = fs, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new yj(this), this.idTokenSubscription = new yj(this), this.beforeStateQueue = new vj(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Fs, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ss.name, this.clientVersion = fs.sdkClientVersion
          }
          _initializeWithPersistence(ss, ds) {
            return ds && (this._popupRedirectResolver = Gj(ds)), this._initializationPromise = this.queue((async () => {
              var xs, fs;
              if (!this._deleted && (this.persistenceManager = await Ej.create(this, ss), !this._deleted)) {
                if (null === (xs = this._popupRedirectResolver) || void 0 === xs ? void 0 : xs._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Bs) {}
                await this.initializeCurrentUser(ds), this.lastNotifiedUid = (null === (fs = this.currentUser) || void 0 === fs ? void 0 : fs.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ss = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ss ? this.currentUser && ss && this.currentUser.uid === ss.uid ? (this._currentUser._assign(ss), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ss, !0) : void 0
          }
          async initializeCurrentUser(ss) {
            var ds;
            const xs = await this.assertedPersistence.getCurrentUser();
            let fs = xs,
              Bs = !1;
            if (ss && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const xs = null === (ds = this.redirectUser) || void 0 === ds ? void 0 : ds._redirectEventId,
                Gs = null === fs || void 0 === fs ? void 0 : fs._redirectEventId,
                Ys = await this.tryRedirectSignIn(ss);
              xs && xs !== Gs || !(null === Ys || void 0 === Ys ? void 0 : Ys.user) || (fs = Ys.user, Bs = !0)
            }
            if (!fs) return this.directlySetCurrentUser(null);
            if (!fs._redirectEventId) {
              if (Bs) try {
                await this.beforeStateQueue.runMiddleware(fs)
              } catch (Gs) {
                fs = xs, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Gs)))
              }
              return fs ? this.reloadAndSetCurrentUserOrClear(fs) : this.directlySetCurrentUser(null)
            }
            return bs(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === fs._redirectEventId ? this.directlySetCurrentUser(fs) : this.reloadAndSetCurrentUserOrClear(fs)
          }
          async tryRedirectSignIn(ss) {
            let ds = null;
            try {
              ds = await this._popupRedirectResolver._completeRedirectFn(this, ss, !0)
            } catch (xs) {
              await this._setRedirectUser(null)
            }
            return ds
          }
          async reloadAndSetCurrentUserOrClear(ss) {
            try {
              await jj(ss)
            } catch (ds) {
              if ("auth/network-request-failed" !== (null === ds || void 0 === ds ? void 0 : ds.code)) return this.directlySetCurrentUser(null)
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
            const ds = ss ? (0, fs.K)(ss) : null;
            return ds && bs(ds.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(ds && ds._clone(this))
          }
          async _updateCurrentUser(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ss && bs(this.tenantId === ss.tenantId, this, "tenant-id-mismatch"), ds || await this.beforeStateQueue.runMiddleware(ss), this.queue((async () => {
              await this.directlySetCurrentUser(ss), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ss) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Gj(ss))
            }))
          }
          async initializeRecaptchaConfig() {
            const ss = await gj(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              ds = new Sj(ss);
            if (null == this.tenantId ? this._agentRecaptchaConfig = ds : this._tenantRecaptchaConfigs[this.tenantId] = ds, ds.emailPasswordEnabled) {
              new cj(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ss) {
            this._errorFactory = new fs.g("auth", "Firebase", ss())
          }
          onAuthStateChanged(ss, ds, xs) {
            return this.registerStateListener(this.authStateSubscription, ss, ds, xs)
          }
          beforeAuthStateChanged(ss, ds) {
            return this.beforeStateQueue.pushCallback(ss, ds)
          }
          onIdTokenChanged(ss, ds, xs) {
            return this.registerStateListener(this.idTokenSubscription, ss, ds, xs)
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
          async _setRedirectUser(ss, ds) {
            const xs = await this.getOrInitRedirectPersistenceManager(ds);
            return null === ss ? xs.removeCurrentUser() : xs.setCurrentUser(ss)
          }
          async getOrInitRedirectPersistenceManager(ss) {
            if (!this.redirectPersistenceManager) {
              const ds = ss && Gj(ss) || this._popupRedirectResolver;
              bs(ds, this, "argument-error"), this.redirectPersistenceManager = await Ej.create(this, [Gj(ds._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ss) {
            var ds, xs;
            return this._isInitialized && await this.queue((async () => {})), (null === (ds = this._currentUser) || void 0 === ds ? void 0 : ds._redirectEventId) === ss ? this._currentUser : (null === (xs = this.redirectUser) || void 0 === xs ? void 0 : xs._redirectEventId) === ss ? this.redirectUser : null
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
            var ss, ds;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const xs = null !== (ds = null === (ss = this.currentUser) || void 0 === ss ? void 0 : ss.uid) && void 0 !== ds ? ds : null;
            this.lastNotifiedUid !== xs && (this.lastNotifiedUid = xs, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ss, ds, xs, fs) {
            if (this._deleted) return () => {};
            const Bs = "function" === typeof ds ? ds : ds.next.bind(ds),
              Gs = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return bs(Gs, this, "internal-error"), Gs.then((() => Bs(this.currentUser))), "function" === typeof ds ? ss.addObserver(ds, xs, fs) : ss.addObserver(ds)
          }
          async directlySetCurrentUser(ss) {
            this.currentUser && this.currentUser !== ss && this._currentUser._stopProactiveRefresh(), ss && this.isProactiveRefreshEnabled && ss._startProactiveRefresh(), this.currentUser = ss, ss ? await this.assertedPersistence.setCurrentUser(ss) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ss) {
            return this.operations = this.operations.then(ss, ss), this.operations
          }
          get assertedPersistence() {
            return bs(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ss) {
            ss && !this.frameworks.includes(ss) && (this.frameworks.push(ss), this.frameworks.sort(), this.clientVersion = uj(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ss;
            const ds = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (ds["X-Firebase-gmpid"] = this.app.options.appId);
            const xs = await (null === (ss = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ss ? void 0 : ss.getHeartbeatsHeader());
            xs && (ds["X-Firebase-Client"] = xs);
            const fs = await this._getAppCheckToken();
            return fs && (ds["X-Firebase-AppCheck"] = fs), ds
          }
          async _getAppCheckToken() {
            var ss;
            const ds = await (null === (ss = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ss ? void 0 : ss.getToken());
            return (null === ds || void 0 === ds ? void 0 : ds.error) && function(ss) {
              if (Os.logLevel <= Ys.b.WARN) {
                for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
                Os.warn(`Auth (${Bs.g}): ${ss}`, ...xs)
              }
            }(`Error while retrieving App Check token: ${ds.error}`), null === ds || void 0 === ds ? void 0 : ds.token
          }
        }

        function Tj(ss) {
          return (0, fs.K)(ss)
        }
        class yj {
          constructor(ss) {
            this.auth = ss, this.observer = null, this.addObserver = (0, fs.v)((ss => this.observer = ss))
          }
          get next() {
            return bs(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function Zj(ss, ds) {
          const xs = (0, Bs.y)(ss, "auth");
          if (xs.isInitialized()) {
            const ss = xs.getImmediate(),
              Bs = xs.getOptions();
            if ((0, fs.z)(Bs, null !== ds && void 0 !== ds ? ds : {})) return ss;
            us(ss, "already-initialized")
          }
          return xs.initialize({
            options: ds
          })
        }

        function Cj(ss, ds, xs) {
          const fs = Tj(ss);
          bs(fs._canInitEmulator, fs, "emulator-config-failed"), bs(/^https?:\/\//.test(ds), fs, "invalid-emulator-scheme");
          const Bs = !!(null === xs || void 0 === xs ? void 0 : xs.disableWarnings),
            Gs = Aj(ds),
            {
              host: Ys,
              port: Xs
            } = function(ss) {
              const ds = Aj(ss),
                xs = /(\/\/)?([^?#/]+)/.exec(ss.substr(ds.length));
              if (!xs) return {
                host: "",
                port: null
              };
              const fs = xs[2].split("@").pop() || "",
                Bs = /^(\[[^\]]+\])(:|$)/.exec(fs);
              if (Bs) {
                const ss = Bs[1];
                return {
                  host: ss,
                  port: zj(fs.substr(ss.length + 1))
                }
              } {
                const [ss, ds] = fs.split(":");
                return {
                  host: ss,
                  port: zj(ds)
                }
              }
            }(ds),
            rs = null === Xs ? "" : `:${Xs}`;
          fs.config.emulator = {
            url: `${Gs}//${Ys}${rs}/`
          }, fs.settings.appVerificationDisabledForTesting = !0, fs.emulatorConfig = Object.freeze({
            host: Ys,
            port: Xs,
            protocol: Gs.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Bs
            })
          }), Bs || function() {
            function ss() {
              const ss = document.createElement("p"),
                ds = ss.style;
              ss.innerText = "Running in emulator mode. Do not use with production credentials.", ds.position = "fixed", ds.width = "100%", ds.backgroundColor = "#ffffff", ds.border = ".1em solid #000000", ds.color = "#b50000", ds.bottom = "0px", ds.left = "0px", ds.margin = "0px", ds.zIndex = "10000", ds.textAlign = "center", ss.classList.add("firebase-emulator-warning"), document.body.appendChild(ss)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ss) : ss())
          }()
        }

        function Aj(ss) {
          const ds = ss.indexOf(":");
          return ds < 0 ? "" : ss.substr(0, ds + 1)
        }

        function zj(ss) {
          if (!ss) return null;
          const ds = Number(ss);
          return isNaN(ds) ? null : ds
        }
        class aj {
          constructor(ss, ds) {
            this.providerId = ss, this.signInMethod = ds
          }
          toJSON() {
            return Ws("not implemented")
          }
          _getIdTokenResponse(ss) {
            return Ws("not implemented")
          }
          _linkToIdToken(ss, ds) {
            return Ws("not implemented")
          }
          _getReauthenticationResolver(ss) {
            return Ws("not implemented")
          }
        }
        async function lj(ss, ds) {
          return as(ss, "POST", "/v1/accounts:resetPassword", zs(ss, ds))
        }
        async function oj(ss, ds) {
          return as(ss, "POST", "/v1/accounts:update", ds)
        }
        async function mj(ss, ds) {
          return os(ss, "POST", "/v1/accounts:signInWithPassword", zs(ss, ds))
        }
        async function Ij(ss, ds) {
          return as(ss, "POST", "/v1/accounts:sendOobCode", zs(ss, ds))
        }
        async function Qj(ss, ds) {
          return Ij(ss, ds)
        }
        async function kj(ss, ds) {
          return Ij(ss, ds)
        }
        class Pj extends aj {
          constructor(ss, ds, xs) {
            let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", xs), this._email = ss, this._password = ds, this._tenantId = fs
          }
          static _fromEmailAndPassword(ss, ds) {
            return new Pj(ss, ds, "password")
          }
          static _fromEmailAndCode(ss, ds) {
            return new Pj(ss, ds, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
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
            const ds = "string" === typeof ss ? JSON.parse(ss) : ss;
            if ((null === ds || void 0 === ds ? void 0 : ds.email) && (null === ds || void 0 === ds ? void 0 : ds.password)) {
              if ("password" === ds.signInMethod) return this._fromEmailAndPassword(ds.email, ds.password);
              if ("emailLink" === ds.signInMethod) return this._fromEmailAndCode(ds.email, ds.password, ds.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ss) {
            var ds;
            switch (this.signInMethod) {
              case "password":
                const xs = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (ds = ss._getRecaptchaConfig()) || void 0 === ds ? void 0 : ds.emailPasswordEnabled) {
                  const ds = await Hj(ss, xs, "signInWithPassword");
                  return mj(ss, ds)
                }
                return mj(ss, xs).catch((async ds => {
                  if ("auth/missing-recaptcha-token" === ds.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const ds = await Hj(ss, xs, "signInWithPassword");
                    return mj(ss, ds)
                  }
                  return Promise.reject(ds)
                }));
              case "emailLink":
                return async function(ss, ds) {
                  return os(ss, "POST", "/v1/accounts:signInWithEmailLink", zs(ss, ds))
                }(ss, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                us(ss, "internal-error")
            }
          }
          async _linkToIdToken(ss, ds) {
            switch (this.signInMethod) {
              case "password":
                return oj(ss, {
                  idToken: ds,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ss, ds) {
                  return os(ss, "POST", "/v1/accounts:signInWithEmailLink", zs(ss, ds))
                }(ss, {
                  idToken: ds,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                us(ss, "internal-error")
            }
          }
          _getReauthenticationResolver(ss) {
            return this._getIdTokenResponse(ss)
          }
        }
        async function nj(ss, ds) {
          return os(ss, "POST", "/v1/accounts:signInWithIdp", zs(ss, ds))
        }
        class Mj extends aj {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ss) {
            const ds = new Mj(ss.providerId, ss.signInMethod);
            return ss.idToken || ss.accessToken ? (ss.idToken && (ds.idToken = ss.idToken), ss.accessToken && (ds.accessToken = ss.accessToken), ss.nonce && !ss.pendingToken && (ds.nonce = ss.nonce), ss.pendingToken && (ds.pendingToken = ss.pendingToken)) : ss.oauthToken && ss.oauthTokenSecret ? (ds.accessToken = ss.oauthToken, ds.secret = ss.oauthTokenSecret) : us("argument-error"), ds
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
            const ds = "string" === typeof ss ? JSON.parse(ss) : ss,
              {
                providerId: xs,
                signInMethod: fs
              } = ds,
              Bs = Gs(ds, ["providerId", "signInMethod"]);
            if (!xs || !fs) return null;
            const Ys = new Mj(xs, fs);
            return Ys.idToken = Bs.idToken || void 0, Ys.accessToken = Bs.accessToken || void 0, Ys.secret = Bs.secret, Ys.nonce = Bs.nonce, Ys.pendingToken = Bs.pendingToken || null, Ys
          }
          _getIdTokenResponse(ss) {
            return nj(ss, this.buildRequest())
          }
          _linkToIdToken(ss, ds) {
            const xs = this.buildRequest();
            return xs.idToken = ds, nj(ss, xs)
          }
          _getReauthenticationResolver(ss) {
            const ds = this.buildRequest();
            return ds.autoCreate = !1, nj(ss, ds)
          }
          buildRequest() {
            const ss = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ss.pendingToken = this.pendingToken;
            else {
              const ds = {};
              this.idToken && (ds.id_token = this.idToken), this.accessToken && (ds.access_token = this.accessToken), this.secret && (ds.oauth_token_secret = this.secret), ds.providerId = this.providerId, this.nonce && !this.pendingToken && (ds.nonce = this.nonce), ss.postBody = (0, fs.fb)(ds)
            }
            return ss
          }
        }
        const tj = {
          USER_NOT_FOUND: "user-not-found"
        };
        class hj extends aj {
          constructor(ss) {
            super("phone", "phone"), this.params = ss
          }
          static _fromVerification(ss, ds) {
            return new hj({
              verificationId: ss,
              verificationCode: ds
            })
          }
          static _fromTokenResponse(ss, ds) {
            return new hj({
              phoneNumber: ss,
              temporaryProof: ds
            })
          }
          _getIdTokenResponse(ss) {
            return async function(ss, ds) {
              return os(ss, "POST", "/v1/accounts:signInWithPhoneNumber", zs(ss, ds))
            }(ss, this._makeVerificationRequest())
          }
          _linkToIdToken(ss, ds) {
            return async function(ss, ds) {
              const xs = await os(ss, "POST", "/v1/accounts:signInWithPhoneNumber", zs(ss, ds));
              if (xs.temporaryProof) throw Qs(ss, "account-exists-with-different-credential", xs);
              return xs
            }(ss, Object.assign({
              idToken: ds
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ss) {
            return async function(ss, ds) {
              return os(ss, "POST", "/v1/accounts:signInWithPhoneNumber", zs(ss, Object.assign(Object.assign({}, ds), {
                operation: "REAUTH"
              })), tj)
            }(ss, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ss,
              phoneNumber: ds,
              verificationId: xs,
              verificationCode: fs
            } = this.params;
            return ss && ds ? {
              temporaryProof: ss,
              phoneNumber: ds
            } : {
              sessionInfo: xs,
              code: fs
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
              verificationId: ds,
              verificationCode: xs,
              phoneNumber: fs,
              temporaryProof: Bs
            } = ss;
            return xs || ds || fs || Bs ? new hj({
              verificationId: ds,
              verificationCode: xs,
              phoneNumber: fs,
              temporaryProof: Bs
            }) : null
          }
        }
        class Dj {
          constructor(ss) {
            var ds, xs, Bs, Gs, Ys, Xs;
            const rs = (0, fs.bb)((0, fs.B)(ss)),
              Es = null !== (ds = rs.apiKey) && void 0 !== ds ? ds : null,
              qs = null !== (xs = rs.oobCode) && void 0 !== xs ? xs : null,
              Ns = function(ss) {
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
              }(null !== (Bs = rs.mode) && void 0 !== Bs ? Bs : null);
            bs(Es && qs && Ns, "argument-error"), this.apiKey = Es, this.operation = Ns, this.code = qs, this.continueUrl = null !== (Gs = rs.continueUrl) && void 0 !== Gs ? Gs : null, this.languageCode = null !== (Ys = rs.languageCode) && void 0 !== Ys ? Ys : null, this.tenantId = null !== (Xs = rs.tenantId) && void 0 !== Xs ? Xs : null
          }
          static parseLink(ss) {
            const ds = function(ss) {
              const ds = (0, fs.bb)((0, fs.B)(ss)).link,
                xs = ds ? (0, fs.bb)((0, fs.B)(ds)).deep_link_id : null,
                Bs = (0, fs.bb)((0, fs.B)(ss)).deep_link_id;
              return (Bs ? (0, fs.bb)((0, fs.B)(Bs)).link : null) || Bs || xs || ds || ss
            }(ss);
            try {
              return new Dj(ds)
            } catch (xs) {
              return null
            }
          }
        }

        function sd(ss) {
          return Dj.parseLink(ss)
        }
        class jd {
          constructor() {
            this.providerId = jd.PROVIDER_ID
          }
          static credential(ss, ds) {
            return Pj._fromEmailAndPassword(ss, ds)
          }
          static credentialWithLink(ss, ds) {
            const xs = Dj.parseLink(ds);
            return bs(xs, "argument-error"), Pj._fromEmailAndCode(ss, xs.code, xs.tenantId)
          }
        }
        jd.PROVIDER_ID = "password", jd.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", jd.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class dd {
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
        class xd extends dd {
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
        class fd extends xd {
          static credentialFromJSON(ss) {
            const ds = "string" === typeof ss ? JSON.parse(ss) : ss;
            return bs("providerId" in ds && "signInMethod" in ds, "argument-error"), Mj._fromParams(ds)
          }
          credential(ss) {
            return this._credential(Object.assign(Object.assign({}, ss), {
              nonce: ss.rawNonce
            }))
          }
          _credential(ss) {
            return bs(ss.idToken || ss.accessToken, "argument-error"), Mj._fromParams(Object.assign(Object.assign({}, ss), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ss) {
            return fd.oauthCredentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return fd.oauthCredentialFromTaggedObject(ss.customData || {})
          }
          static oauthCredentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ds
            } = ss;
            if (!ds) return null;
            const {
              oauthIdToken: xs,
              oauthAccessToken: fs,
              oauthTokenSecret: Bs,
              pendingToken: Gs,
              nonce: Ys,
              providerId: Xs
            } = ds;
            if (!fs && !Bs && !xs && !Gs) return null;
            if (!Xs) return null;
            try {
              return new fd(Xs)._credential({
                idToken: xs,
                accessToken: fs,
                nonce: Ys,
                pendingToken: Gs
              })
            } catch (rs) {
              return null
            }
          }
        }
        class Jd extends xd {
          constructor() {
            super("facebook.com")
          }
          static credential(ss) {
            return Mj._fromParams({
              providerId: Jd.PROVIDER_ID,
              signInMethod: Jd.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ss
            })
          }
          static credentialFromResult(ss) {
            return Jd.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Jd.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ds
            } = ss;
            if (!ds || !("oauthAccessToken" in ds)) return null;
            if (!ds.oauthAccessToken) return null;
            try {
              return Jd.credential(ds.oauthAccessToken)
            } catch (xs) {
              return null
            }
          }
        }
        Jd.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Jd.PROVIDER_ID = "facebook.com";
        class Bd extends xd {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ss, ds) {
            return Mj._fromParams({
              providerId: Bd.PROVIDER_ID,
              signInMethod: Bd.GOOGLE_SIGN_IN_METHOD,
              idToken: ss,
              accessToken: ds
            })
          }
          static credentialFromResult(ss) {
            return Bd.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Bd.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ds
            } = ss;
            if (!ds) return null;
            const {
              oauthIdToken: xs,
              oauthAccessToken: fs
            } = ds;
            if (!xs && !fs) return null;
            try {
              return Bd.credential(xs, fs)
            } catch (Bs) {
              return null
            }
          }
        }
        Bd.GOOGLE_SIGN_IN_METHOD = "google.com", Bd.PROVIDER_ID = "google.com";
        class Gd extends xd {
          constructor() {
            super("github.com")
          }
          static credential(ss) {
            return Mj._fromParams({
              providerId: Gd.PROVIDER_ID,
              signInMethod: Gd.GITHUB_SIGN_IN_METHOD,
              accessToken: ss
            })
          }
          static credentialFromResult(ss) {
            return Gd.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Gd.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ds
            } = ss;
            if (!ds || !("oauthAccessToken" in ds)) return null;
            if (!ds.oauthAccessToken) return null;
            try {
              return Gd.credential(ds.oauthAccessToken)
            } catch (xs) {
              return null
            }
          }
        }
        Gd.GITHUB_SIGN_IN_METHOD = "github.com", Gd.PROVIDER_ID = "github.com";
        class Yd extends aj {
          constructor(ss, ds) {
            super(ss, ss), this.pendingToken = ds
          }
          _getIdTokenResponse(ss) {
            return nj(ss, this.buildRequest())
          }
          _linkToIdToken(ss, ds) {
            const xs = this.buildRequest();
            return xs.idToken = ds, nj(ss, xs)
          }
          _getReauthenticationResolver(ss) {
            const ds = this.buildRequest();
            return ds.autoCreate = !1, nj(ss, ds)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ss) {
            const ds = "string" === typeof ss ? JSON.parse(ss) : ss,
              {
                providerId: xs,
                signInMethod: fs,
                pendingToken: Bs
              } = ds;
            return xs && fs && Bs && xs === fs ? new Yd(xs, Bs) : null
          }
          static _create(ss, ds) {
            return new Yd(ss, ds)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class Xd extends dd {
          constructor(ss) {
            bs(ss.startsWith("saml."), "argument-error"), super(ss)
          }
          static credentialFromResult(ss) {
            return Xd.samlCredentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Xd.samlCredentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromJSON(ss) {
            const ds = Yd.fromJSON(ss);
            return bs(ds, "argument-error"), ds
          }
          static samlCredentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ds
            } = ss;
            if (!ds) return null;
            const {
              pendingToken: xs,
              providerId: fs
            } = ds;
            if (!xs || !fs) return null;
            try {
              return Yd._create(fs, xs)
            } catch (Bs) {
              return null
            }
          }
        }
        class rd extends xd {
          constructor() {
            super("twitter.com")
          }
          static credential(ss, ds) {
            return Mj._fromParams({
              providerId: rd.PROVIDER_ID,
              signInMethod: rd.TWITTER_SIGN_IN_METHOD,
              oauthToken: ss,
              oauthTokenSecret: ds
            })
          }
          static credentialFromResult(ss) {
            return rd.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return rd.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ds
            } = ss;
            if (!ds) return null;
            const {
              oauthAccessToken: xs,
              oauthTokenSecret: fs
            } = ds;
            if (!xs || !fs) return null;
            try {
              return rd.credential(xs, fs)
            } catch (Bs) {
              return null
            }
          }
        }
        async function Ed(ss, ds) {
          return os(ss, "POST", "/v1/accounts:signUp", zs(ss, ds))
        }
        rd.TWITTER_SIGN_IN_METHOD = "twitter.com", rd.PROVIDER_ID = "twitter.com";
        class qd {
          constructor(ss) {
            this.user = ss.user, this.providerId = ss.providerId, this._tokenResponse = ss._tokenResponse, this.operationType = ss.operationType
          }
          static async _fromIdTokenResponse(ss, ds, xs) {
            let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Bs = await Jj._fromIdTokenResponse(ss, xs, fs),
              Gs = Nd(xs);
            return new qd({
              user: Bs,
              providerId: Gs,
              _tokenResponse: xs,
              operationType: ds
            })
          }
          static async _forOperation(ss, ds, xs) {
            await ss._updateTokensIfNecessary(xs, !0);
            const fs = Nd(xs);
            return new qd({
              user: ss,
              providerId: fs,
              _tokenResponse: xs,
              operationType: ds
            })
          }
        }

        function Nd(ss) {
          return ss.providerId ? ss.providerId : "phoneNumber" in ss ? "phone" : null
        }
        async function Kd(ss) {
          var ds;
          const xs = Tj(ss);
          if (await xs._initializationPromise, null === (ds = xs.currentUser) || void 0 === ds ? void 0 : ds.isAnonymous) return new qd({
            user: xs.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const fs = await Ed(xs, {
              returnSecureToken: !0
            }),
            Bs = await qd._fromIdTokenResponse(xs, "signIn", fs, !0);
          return await xs._updateCurrentUser(Bs.user), Bs
        }
        class wd extends fs.i {
          constructor(ss, ds, xs, fs) {
            var Bs;
            super(ds.code, ds.message), this.operationType = xs, this.user = fs, Object.setPrototypeOf(this, wd.prototype), this.customData = {
              appName: ss.name,
              tenantId: null !== (Bs = ss.tenantId) && void 0 !== Bs ? Bs : void 0,
              _serverResponse: ds.customData._serverResponse,
              operationType: xs
            }
          }
          static _fromErrorAndOperation(ss, ds, xs, fs) {
            return new wd(ss, ds, xs, fs)
          }
        }

        function Ld(ss, ds, xs, fs) {
          return ("reauthenticate" === ds ? xs._getReauthenticationResolver(ss) : xs._getIdTokenResponse(ss)).catch((xs => {
            if ("auth/multi-factor-auth-required" === xs.code) throw wd._fromErrorAndOperation(ss, xs, ds, fs);
            throw xs
          }))
        }

        function Vd(ss) {
          return new Set(ss.map((ss => {
            let {
              providerId: ds
            } = ss;
            return ds
          })).filter((ss => !!ss)))
        }
        async function Fd(ss, ds) {
          const xs = (0, fs.K)(ss);
          await pd(!0, xs, ds);
          const {
            providerUserInfo: Bs
          } = await async function(ss, ds) {
            return as(ss, "POST", "/v1/accounts:update", ds)
          }(xs.auth, {
            idToken: await xs.getIdToken(),
            deleteProvider: [ds]
          }), Gs = Vd(Bs || []);
          return xs.providerData = xs.providerData.filter((ss => Gs.has(ss.providerId))), Gs.has("phone") || (xs.phoneNumber = null), await xs.auth._persistUserIfCurrent(xs), xs
        }
        async function Od(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const fs = await hs(ss, ds._linkToIdToken(ss.auth, await ss.getIdToken()), xs);
          return qd._forOperation(ss, "link", fs)
        }
        async function pd(ss, ds, xs) {
          await jj(ds);
          const fs = !1 === ss ? "provider-already-linked" : "no-such-provider";
          bs(Vd(ds.providerData).has(xs) === ss, ds.auth, fs)
        }
        async function ud(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: fs
          } = ss, Bs = "reauthenticate";
          try {
            const Gs = await hs(ss, Ld(fs, Bs, ds, ss), xs);
            bs(Gs.idToken, fs, "internal-error");
            const Ys = ts(Gs.idToken);
            bs(Ys, fs, "internal-error");
            const {
              sub: Xs
            } = Ys;
            return bs(ss.uid === Xs, fs, "user-mismatch"), qd._forOperation(ss, Bs, Gs)
          } catch (Gs) {
            throw "auth/user-not-found" === (null === Gs || void 0 === Gs ? void 0 : Gs.code) && us(fs, "user-mismatch"), Gs
          }
        }
        async function gd(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const fs = "signIn",
            Bs = await Ld(ss, fs, ds),
            Gs = await qd._fromIdTokenResponse(ss, fs, Bs);
          return xs || await ss._updateCurrentUser(Gs.user), Gs
        }
        async function ed(ss, ds) {
          return gd(Tj(ss), ds)
        }
        async function Rd(ss, ds) {
          const xs = (0, fs.K)(ss);
          return await pd(!1, xs, ds.providerId), Od(xs, ds)
        }
        async function Sd(ss, ds) {
          return ud((0, fs.K)(ss), ds)
        }
        async function bd(ss, ds) {
          const xs = Tj(ss),
            fs = await async function(ss, ds) {
              return os(ss, "POST", "/v1/accounts:signInWithCustomToken", zs(ss, ds))
            }(xs, {
              token: ds,
              returnSecureToken: !0
            }), Bs = await qd._fromIdTokenResponse(xs, "signIn", fs);
          return await xs._updateCurrentUser(Bs.user), Bs
        }
        class Wd {
          constructor(ss, ds) {
            this.factorId = ss, this.uid = ds.mfaEnrollmentId, this.enrollmentTime = new Date(ds.enrolledAt).toUTCString(), this.displayName = ds.displayName
          }
          static _fromServerResponse(ss, ds) {
            return "phoneInfo" in ds ? cd._fromServerResponse(ss, ds) : "totpInfo" in ds ? Hd._fromServerResponse(ss, ds) : us(ss, "internal-error")
          }
        }
        class cd extends Wd {
          constructor(ss) {
            super("phone", ss), this.phoneNumber = ss.phoneInfo
          }
          static _fromServerResponse(ss, ds) {
            return new cd(ds)
          }
        }
        class Hd extends Wd {
          constructor(ss) {
            super("totp", ss)
          }
          static _fromServerResponse(ss, ds) {
            return new Hd(ds)
          }
        }

        function vd(ss, ds, xs) {
          var fs;
          bs((null === (fs = xs.url) || void 0 === fs ? void 0 : fs.length) > 0, ss, "invalid-continue-uri"), bs("undefined" === typeof xs.dynamicLinkDomain || xs.dynamicLinkDomain.length > 0, ss, "invalid-dynamic-link-domain"), ds.continueUrl = xs.url, ds.dynamicLinkDomain = xs.dynamicLinkDomain, ds.canHandleCodeInApp = xs.handleCodeInApp, xs.iOS && (bs(xs.iOS.bundleId.length > 0, ss, "missing-ios-bundle-id"), ds.iOSBundleId = xs.iOS.bundleId), xs.android && (bs(xs.android.packageName.length > 0, ss, "missing-android-pkg-name"), ds.androidInstallApp = xs.android.installApp, ds.androidMinimumVersionCode = xs.android.minimumVersion, ds.androidPackageName = xs.android.packageName)
        }
        async function Ud(ss, ds, xs) {
          var fs;
          const Bs = Tj(ss),
            Gs = {
              requestType: "PASSWORD_RESET",
              email: ds,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (fs = Bs._getRecaptchaConfig()) || void 0 === fs ? void 0 : fs.emailPasswordEnabled) {
            const ss = await Hj(Bs, Gs, "getOobCode", !0);
            xs && vd(Bs, ss, xs), await Qj(Bs, ss)
          } else xs && vd(Bs, Gs, xs), await Qj(Bs, Gs).catch((async ss => {
            if ("auth/missing-recaptcha-token" !== ss.code) return Promise.reject(ss);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ss = await Hj(Bs, Gs, "getOobCode", !0);
              xs && vd(Bs, ss, xs), await Qj(Bs, ss)
            }
          }))
        }
        async function Td(ss, ds, xs) {
          await lj((0, fs.K)(ss), {
            oobCode: ds,
            newPassword: xs
          })
        }
        async function yd(ss, ds) {
          await async function(ss, ds) {
            return as(ss, "POST", "/v1/accounts:update", zs(ss, ds))
          }((0, fs.K)(ss), {
            oobCode: ds
          })
        }
        async function Zd(ss, ds) {
          const xs = (0, fs.K)(ss),
            Bs = await lj(xs, {
              oobCode: ds
            }),
            Gs = Bs.requestType;
          switch (bs(Gs, xs, "internal-error"), Gs) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              bs(Bs.newEmail, xs, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              bs(Bs.mfaInfo, xs, "internal-error");
            default:
              bs(Bs.email, xs, "internal-error")
          }
          let Ys = null;
          return Bs.mfaInfo && (Ys = Wd._fromServerResponse(Tj(xs), Bs.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Bs.requestType ? Bs.newEmail : Bs.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Bs.requestType ? Bs.email : Bs.newEmail) || null,
              multiFactorInfo: Ys
            },
            operation: Gs
          }
        }
        async function Cd(ss, ds) {
          const {
            data: xs
          } = await Zd((0, fs.K)(ss), ds);
          return xs.email
        }
        async function Ad(ss, ds, xs) {
          var fs;
          const Bs = Tj(ss),
            Gs = {
              returnSecureToken: !0,
              email: ds,
              password: xs,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Ys;
          if (null === (fs = Bs._getRecaptchaConfig()) || void 0 === fs ? void 0 : fs.emailPasswordEnabled) {
            const ss = await Hj(Bs, Gs, "signUpPassword");
            Ys = Ed(Bs, ss)
          } else Ys = Ed(Bs, Gs).catch((async ss => {
            if ("auth/missing-recaptcha-token" === ss.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ss = await Hj(Bs, Gs, "signUpPassword");
              return Ed(Bs, ss)
            }
            return Promise.reject(ss)
          }));
          const Xs = await Ys.catch((ss => Promise.reject(ss))),
            rs = await qd._fromIdTokenResponse(Bs, "signIn", Xs);
          return await Bs._updateCurrentUser(rs.user), rs
        }

        function zd(ss, ds, xs) {
          return ed((0, fs.K)(ss), jd.credential(ds, xs))
        }
        async function ld(ss, ds, xs) {
          var fs;
          const Bs = Tj(ss),
            Gs = {
              requestType: "EMAIL_SIGNIN",
              email: ds,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Ys(ss, ds) {
            bs(ds.handleCodeInApp, Bs, "argument-error"), ds && vd(Bs, ss, ds)
          }
          if (null === (fs = Bs._getRecaptchaConfig()) || void 0 === fs ? void 0 : fs.emailPasswordEnabled) {
            const ss = await Hj(Bs, Gs, "getOobCode", !0);
            Ys(ss, xs), await kj(Bs, ss)
          } else Ys(Gs, xs), await kj(Bs, Gs).catch((async ss => {
            if ("auth/missing-recaptcha-token" !== ss.code) return Promise.reject(ss);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ss = await Hj(Bs, Gs, "getOobCode", !0);
              Ys(ss, xs), await kj(Bs, ss)
            }
          }))
        }

        function od(ss, ds) {
          const xs = Dj.parseLink(ds);
          return "EMAIL_SIGNIN" === (null === xs || void 0 === xs ? void 0 : xs.operation)
        }
        async function md(ss, ds, xs) {
          const Bs = (0, fs.K)(ss),
            Gs = jd.credentialWithLink(ds, xs || Hs());
          return bs(Gs._tenantId === (Bs.tenantId || null), Bs, "tenant-id-mismatch"), ed(Bs, Gs)
        }
        async function Id(ss, ds) {
          const xs = {
              identifier: ds,
              continueUri: vs() ? Hs() : "http://localhost"
            },
            {
              signinMethods: Bs
            } = await async function(ss, ds) {
              return as(ss, "POST", "/v1/accounts:createAuthUri", zs(ss, ds))
            }((0, fs.K)(ss), xs);
          return Bs || []
        }
        async function Qd(ss, ds) {
          const xs = (0, fs.K)(ss),
            Bs = {
              requestType: "VERIFY_EMAIL",
              idToken: await ss.getIdToken()
            };
          ds && vd(xs.auth, Bs, ds);
          const {
            email: Gs
          } = await async function(ss, ds) {
            return Ij(ss, ds)
          }(xs.auth, Bs);
          Gs !== ss.email && await ss.reload()
        }
        async function kd(ss, ds, xs) {
          const Bs = (0, fs.K)(ss),
            Gs = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ss.getIdToken(),
              newEmail: ds
            };
          xs && vd(Bs.auth, Gs, xs);
          const {
            email: Ys
          } = await async function(ss, ds) {
            return Ij(ss, ds)
          }(Bs.auth, Gs);
          Ys !== ss.email && await ss.reload()
        }
        async function Pd(ss, ds) {
          let {
            displayName: xs,
            photoURL: Bs
          } = ds;
          if (void 0 === xs && void 0 === Bs) return;
          const Gs = (0, fs.K)(ss),
            Ys = {
              idToken: await Gs.getIdToken(),
              displayName: xs,
              photoUrl: Bs,
              returnSecureToken: !0
            },
            Xs = await hs(Gs, async function(ss, ds) {
              return as(ss, "POST", "/v1/accounts:update", ds)
            }(Gs.auth, Ys));
          Gs.displayName = Xs.displayName || null, Gs.photoURL = Xs.photoUrl || null;
          const rs = Gs.providerData.find((ss => {
            let {
              providerId: ds
            } = ss;
            return "password" === ds
          }));
          rs && (rs.displayName = Gs.displayName, rs.photoURL = Gs.photoURL), await Gs._updateTokensIfNecessary(Xs)
        }

        function nd(ss, ds) {
          return td((0, fs.K)(ss), ds, null)
        }

        function Md(ss, ds) {
          return td((0, fs.K)(ss), null, ds)
        }
        async function td(ss, ds, xs) {
          const {
            auth: fs
          } = ss, Bs = {
            idToken: await ss.getIdToken(),
            returnSecureToken: !0
          };
          ds && (Bs.email = ds), xs && (Bs.password = xs);
          const Gs = await hs(ss, oj(fs, Bs));
          await ss._updateTokensIfNecessary(Gs, !0)
        }
        class hd {
          constructor(ss, ds) {
            let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ss, this.providerId = ds, this.profile = xs
          }
        }
        class Dd extends hd {
          constructor(ss, ds, xs, fs) {
            super(ss, ds, xs), this.username = fs
          }
        }
        class sx extends hd {
          constructor(ss, ds) {
            super(ss, "facebook.com", ds)
          }
        }
        class jx extends Dd {
          constructor(ss, ds) {
            super(ss, "github.com", ds, "string" === typeof(null === ds || void 0 === ds ? void 0 : ds.login) ? null === ds || void 0 === ds ? void 0 : ds.login : null)
          }
        }
        class dx extends hd {
          constructor(ss, ds) {
            super(ss, "google.com", ds)
          }
        }
        class xx extends Dd {
          constructor(ss, ds, xs) {
            super(ss, "twitter.com", ds, xs)
          }
        }

        function fx(ss) {
          const {
            user: ds,
            _tokenResponse: xs
          } = ss;
          return ds.isAnonymous && !xs ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ss) {
            var ds, xs;
            if (!ss) return null;
            const {
              providerId: fs
            } = ss, Bs = ss.rawUserInfo ? JSON.parse(ss.rawUserInfo) : {}, Gs = ss.isNewUser || "identitytoolkit#SignupNewUserResponse" === ss.kind;
            if (!fs && (null === ss || void 0 === ss ? void 0 : ss.idToken)) {
              const fs = null === (xs = null === (ds = ts(ss.idToken)) || void 0 === ds ? void 0 : ds.firebase) || void 0 === xs ? void 0 : xs.sign_in_provider;
              if (fs) return new hd(Gs, "anonymous" !== fs && "custom" !== fs ? fs : null)
            }
            if (!fs) return null;
            switch (fs) {
              case "facebook.com":
                return new sx(Gs, Bs);
              case "github.com":
                return new jx(Gs, Bs);
              case "google.com":
                return new dx(Gs, Bs);
              case "twitter.com":
                return new xx(Gs, Bs, ss.screenName || null);
              case "custom":
              case "anonymous":
                return new hd(Gs, null);
              default:
                return new hd(Gs, fs, Bs)
            }
          }(xs)
        }

        function Jx(ss, ds) {
          return (0, fs.K)(ss).setPersistence(ds)
        }

        function Bx(ss) {
          return Tj(ss).initializeRecaptchaConfig()
        }

        function Gx(ss, ds, xs, Bs) {
          return (0, fs.K)(ss).onIdTokenChanged(ds, xs, Bs)
        }

        function Yx(ss, ds, xs) {
          return (0, fs.K)(ss).beforeAuthStateChanged(ds, xs)
        }

        function Xx(ss, ds, xs, Bs) {
          return (0, fs.K)(ss).onAuthStateChanged(ds, xs, Bs)
        }

        function rx(ss) {
          (0, fs.K)(ss).useDeviceLanguage()
        }

        function Ex(ss, ds) {
          return (0, fs.K)(ss).updateCurrentUser(ds)
        }

        function qx(ss) {
          return (0, fs.K)(ss).signOut()
        }
        async function Nx(ss) {
          return (0, fs.K)(ss).delete()
        }
        class Kx {
          constructor(ss, ds, xs) {
            this.type = ss, this.credential = ds, this.auth = xs
          }
          static _fromIdtoken(ss, ds) {
            return new Kx("enroll", ss, ds)
          }
          static _fromMfaPendingCredential(ss) {
            return new Kx("signin", ss)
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
            var ds, xs;
            if (null === ss || void 0 === ss ? void 0 : ss.multiFactorSession) {
              if (null === (ds = ss.multiFactorSession) || void 0 === ds ? void 0 : ds.pendingCredential) return Kx._fromMfaPendingCredential(ss.multiFactorSession.pendingCredential);
              if (null === (xs = ss.multiFactorSession) || void 0 === xs ? void 0 : xs.idToken) return Kx._fromIdtoken(ss.multiFactorSession.idToken)
            }
            return null
          }
        }
        class wx {
          constructor(ss, ds, xs) {
            this.session = ss, this.hints = ds, this.signInResolver = xs
          }
          static _fromError(ss, ds) {
            const xs = Tj(ss),
              fs = ds.customData._serverResponse,
              Bs = (fs.mfaInfo || []).map((ss => Wd._fromServerResponse(xs, ss)));
            bs(fs.mfaPendingCredential, xs, "internal-error");
            const Gs = Kx._fromMfaPendingCredential(fs.mfaPendingCredential);
            return new wx(Gs, Bs, (async ss => {
              const Bs = await ss._process(xs, Gs);
              delete fs.mfaInfo, delete fs.mfaPendingCredential;
              const Ys = Object.assign(Object.assign({}, fs), {
                idToken: Bs.idToken,
                refreshToken: Bs.refreshToken
              });
              switch (ds.operationType) {
                case "signIn":
                  const ss = await qd._fromIdTokenResponse(xs, ds.operationType, Ys);
                  return await xs._updateCurrentUser(ss.user), ss;
                case "reauthenticate":
                  return bs(ds.user, xs, "internal-error"), qd._forOperation(ds.user, ds.operationType, Ys);
                default:
                  us(xs, "internal-error")
              }
            }))
          }
          async resolveSignIn(ss) {
            const ds = ss;
            return this.signInResolver(ds)
          }
        }

        function Lx(ss, ds) {
          var xs;
          const Bs = (0, fs.K)(ss),
            Gs = ds;
          return bs(ds.customData.operationType, Bs, "argument-error"), bs(null === (xs = Gs.customData._serverResponse) || void 0 === xs ? void 0 : xs.mfaPendingCredential, Bs, "argument-error"), wx._fromError(Bs, Gs)
        }
        class Vx {
          constructor(ss) {
            this.user = ss, this.enrolledFactors = [], ss._onReload((ds => {
              ds.mfaInfo && (this.enrolledFactors = ds.mfaInfo.map((ds => Wd._fromServerResponse(ss.auth, ds))))
            }))
          }
          static _fromUser(ss) {
            return new Vx(ss)
          }
          async getSession() {
            return Kx._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ss, ds) {
            const xs = ss,
              fs = await this.getSession(),
              Bs = await hs(this.user, xs._process(this.user.auth, fs, ds));
            return await this.user._updateTokensIfNecessary(Bs), this.user.reload()
          }
          async unenroll(ss) {
            const ds = "string" === typeof ss ? ss : ss.uid,
              xs = await this.user.getIdToken();
            try {
              const ss = await hs(this.user, (fs = this.user.auth, Bs = {
                idToken: xs,
                mfaEnrollmentId: ds
              }, as(fs, "POST", "/v2/accounts/mfaEnrollment:withdraw", zs(fs, Bs))));
              this.enrolledFactors = this.enrolledFactors.filter((ss => {
                let {
                  uid: xs
                } = ss;
                return xs !== ds
              })), await this.user._updateTokensIfNecessary(ss), await this.user.reload()
            } catch (Gs) {
              throw Gs
            }
            var fs, Bs
          }
        }
        const Fx = new WeakMap;

        function ix(ss) {
          const ds = (0, fs.K)(ss);
          return Fx.has(ds) || Fx.set(ds, Vx._fromUser(ds)), Fx.get(ds)
        }
        const Ox = "__sak";
        class px {
          constructor(ss, ds) {
            this.storageRetriever = ss, this.type = ds
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Ox, "1"), this.storage.removeItem(Ox), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ss) {
              return Promise.resolve(!1)
            }
          }
          _set(ss, ds) {
            return this.storage.setItem(ss, JSON.stringify(ds)), Promise.resolve()
          }
          _get(ss) {
            const ds = this.storage.getItem(ss);
            return Promise.resolve(ds ? JSON.parse(ds) : null)
          }
          _remove(ss) {
            return this.storage.removeItem(ss), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class ux extends px {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ss, ds) => this.onStorageEvent(ss, ds), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ss = (0, fs.L)();
              return Kj(ss) || Oj(ss)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ss) {
                return !1
              }
            }(), this.fallbackToPolling = pj(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ss) {
            for (const ds of Object.keys(this.listeners)) {
              const xs = this.storage.getItem(ds),
                fs = this.localCache[ds];
              xs !== fs && ss(ds, fs, xs)
            }
          }
          onStorageEvent(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ss.key) return void this.forAllChangedKeys(((ss, ds, xs) => {
              this.notifyListeners(ss, xs)
            }));
            const xs = ss.key;
            if (ds ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const fs = this.storage.getItem(xs);
              if (ss.newValue !== fs) null !== ss.newValue ? this.storage.setItem(xs, ss.newValue) : this.storage.removeItem(xs);
              else if (this.localCache[xs] === ss.newValue && !ds) return
            }
            const Bs = () => {
                const ss = this.storage.getItem(xs);
                (ds || this.localCache[xs] !== ss) && this.notifyListeners(xs, ss)
              },
              Gs = this.storage.getItem(xs);
            (0, fs.T)() && 10 === document.documentMode && Gs !== ss.newValue && ss.newValue !== ss.oldValue ? setTimeout(Bs, 10) : Bs()
          }
          notifyListeners(ss, ds) {
            this.localCache[ss] = ds;
            const xs = this.listeners[ss];
            if (xs)
              for (const fs of Array.from(xs)) fs(ds ? JSON.parse(ds) : ds)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ss, ds, xs) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ss,
                  oldValue: ds,
                  newValue: xs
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
          _addListener(ss, ds) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ss] || (this.listeners[ss] = new Set, this.localCache[ss] = this.storage.getItem(ss)), this.listeners[ss].add(ds)
          }
          _removeListener(ss, ds) {
            this.listeners[ss] && (this.listeners[ss].delete(ds), 0 === this.listeners[ss].size && delete this.listeners[ss]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ss, ds) {
            await super._set(ss, ds), this.localCache[ss] = JSON.stringify(ds)
          }
          async _get(ss) {
            const ds = await super._get(ss);
            return this.localCache[ss] = JSON.stringify(ds), ds
          }
          async _remove(ss) {
            await super._remove(ss), delete this.localCache[ss]
          }
        }
        ux.type = "LOCAL";
        const gx = ux;
        class ex extends px {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ss, ds) {}
          _removeListener(ss, ds) {}
        }
        ex.type = "SESSION";
        const Rx = ex;
        class Sx {
          constructor(ss) {
            this.eventTarget = ss, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ss) {
            const ds = this.receivers.find((ds => ds.isListeningto(ss)));
            if (ds) return ds;
            const xs = new Sx(ss);
            return this.receivers.push(xs), xs
          }
          isListeningto(ss) {
            return this.eventTarget === ss
          }
          async handleEvent(ss) {
            const ds = ss,
              {
                eventId: xs,
                eventType: fs,
                data: Bs
              } = ds.data,
              Gs = this.handlersMap[fs];
            if (!(null === Gs || void 0 === Gs ? void 0 : Gs.size)) return;
            ds.ports[0].postMessage({
              status: "ack",
              eventId: xs,
              eventType: fs
            });
            const Ys = Array.from(Gs).map((async ss => ss(ds.origin, Bs))),
              Xs = await
            function(ss) {
              return Promise.all(ss.map((async ss => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ss
                  }
                } catch (ds) {
                  return {
                    fulfilled: !1,
                    reason: ds
                  }
                }
              })))
            }(Ys);
            ds.ports[0].postMessage({
              status: "done",
              eventId: xs,
              eventType: fs,
              response: Xs
            })
          }
          _subscribe(ss, ds) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ss] || (this.handlersMap[ss] = new Set), this.handlersMap[ss].add(ds)
          }
          _unsubscribe(ss, ds) {
            this.handlersMap[ss] && ds && this.handlersMap[ss].delete(ds), ds && 0 !== this.handlersMap[ss].size || delete this.handlersMap[ss], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function bx() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            xs = "";
          for (let fs = 0; fs < ds; fs++) xs += Math.floor(10 * Math.random());
          return ss + xs
        }
        Sx.receivers = [];
        class Wx {
          constructor(ss) {
            this.target = ss, this.handlers = new Set
          }
          removeMessageHandler(ss) {
            ss.messageChannel && (ss.messageChannel.port1.removeEventListener("message", ss.hL), ss.messageChannel.port1.close()), this.handlers.delete(ss)
          }
          async _send(ss, ds) {
            let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const fs = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!fs) throw new Error("connection_unavailable");
            let Bs, Gs;
            return new Promise(((Ys, Xs) => {
              const rs = bx("", 20);
              fs.port1.start();
              const Es = setTimeout((() => {
                Xs(new Error("unsupported_event"))
              }), xs);
              Gs = {
                messageChannel: fs,
                hL(ss) {
                  const ds = ss;
                  if (ds.data.eventId === rs) switch (ds.data.status) {
                    case "ack":
                      clearTimeout(Es), Bs = setTimeout((() => {
                        Xs(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Bs), Ys(ds.data.response);
                      break;
                    default:
                      clearTimeout(Es), clearTimeout(Bs), Xs(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Gs), fs.port1.addEventListener("message", Gs.hL), this.target.postMessage({
                eventType: ss,
                eventId: rs,
                data: ds
              }, [fs.port2])
            })).finally((() => {
              Gs && this.removeMessageHandler(Gs)
            }))
          }
        }

        function cx() {
          return window
        }

        function Hx() {
          return "undefined" !== typeof cx().WorkerGlobalScope && "function" === typeof cx().importScripts
        }
        const vx = "firebaseLocalStorageDb",
          Ux = "firebaseLocalStorage",
          Tx = "fbase_key";
        class yx {
          constructor(ss) {
            this.request = ss
          }
          toPromise() {
            return new Promise(((ss, ds) => {
              this.request.addEventListener("success", (() => {
                ss(this.request.result)
              })), this.request.addEventListener("error", (() => {
                ds(this.request.error)
              }))
            }))
          }
        }

        function Zx(ss, ds) {
          return ss.transaction([Ux], ds ? "readwrite" : "readonly").objectStore(Ux)
        }

        function Cx() {
          const ss = indexedDB.open(vx, 1);
          return new Promise(((ds, xs) => {
            ss.addEventListener("error", (() => {
              xs(ss.error)
            })), ss.addEventListener("upgradeneeded", (() => {
              const ds = ss.result;
              try {
                ds.createObjectStore(Ux, {
                  keyPath: Tx
                })
              } catch (fs) {
                xs(fs)
              }
            })), ss.addEventListener("success", (async () => {
              const xs = ss.result;
              xs.objectStoreNames.contains(Ux) ? ds(xs) : (xs.close(), await
                function() {
                  const ss = indexedDB.deleteDatabase(vx);
                  return new yx(ss).toPromise()
                }(), ds(await Cx()))
            }))
          }))
        }
        async function Ax(ss, ds, xs) {
          const fs = Zx(ss, !0).put({
            [Tx]: ds,
            value: xs
          });
          return new yx(fs).toPromise()
        }

        function zx(ss, ds) {
          const xs = Zx(ss, !0).delete(ds);
          return new yx(xs).toPromise()
        }
        class ax {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await Cx()), this.db
          }
          async _withRetries(ss) {
            let ds = 0;
            for (;;) try {
              const ds = await this._openDb();
              return await ss(ds)
            } catch (xs) {
              if (ds++ > 3) throw xs;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Hx() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Sx._getInstance(Hx() ? self : null), this.receiver._subscribe("keyChanged", (async (ss, ds) => ({
              keyProcessed: (await this._poll()).includes(ds.key)
            }))), this.receiver._subscribe("ping", (async (ss, ds) => ["keyChanged"]))
          }
          async initializeSender() {
            var ss, ds;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ss) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Wx(this.activeServiceWorker);
            const xs = await this.sender._send("ping", {}, 800);
            xs && (null === (ss = xs[0]) || void 0 === ss ? void 0 : ss.fulfilled) && (null === (ds = xs[0]) || void 0 === ds ? void 0 : ds.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ss) {
            if (this.sender && this.activeServiceWorker && function() {
                var ss;
                return (null === (ss = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ss ? void 0 : ss.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ss
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (ds) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ss = await Cx();
              return await Ax(ss, Ox, "1"), await zx(ss, Ox), !0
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
          async _set(ss, ds) {
            return this._withPendingWrite((async () => (await this._withRetries((xs => Ax(xs, ss, ds))), this.localCache[ss] = ds, this.notifyServiceWorker(ss))))
          }
          async _get(ss) {
            const ds = await this._withRetries((ds => async function(ss, ds) {
              const xs = Zx(ss, !1).get(ds),
                fs = await new yx(xs).toPromise();
              return void 0 === fs ? null : fs.value
            }(ds, ss)));
            return this.localCache[ss] = ds, ds
          }
          async _remove(ss) {
            return this._withPendingWrite((async () => (await this._withRetries((ds => zx(ds, ss))), delete this.localCache[ss], this.notifyServiceWorker(ss))))
          }
          async _poll() {
            const ss = await this._withRetries((ss => {
              const ds = Zx(ss, !1).getAll();
              return new yx(ds).toPromise()
            }));
            if (!ss) return [];
            if (0 !== this.pendingWrites) return [];
            const ds = [],
              xs = new Set;
            for (const {
                fbase_key: fs,
                value: Bs
              }
              of ss) xs.add(fs), JSON.stringify(this.localCache[fs]) !== JSON.stringify(Bs) && (this.notifyListeners(fs, Bs), ds.push(fs));
            for (const fs of Object.keys(this.localCache)) this.localCache[fs] && !xs.has(fs) && (this.notifyListeners(fs, null), ds.push(fs));
            return ds
          }
          notifyListeners(ss, ds) {
            this.localCache[ss] = ds;
            const xs = this.listeners[ss];
            if (xs)
              for (const fs of Array.from(xs)) fs(ds)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ss, ds) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ss] || (this.listeners[ss] = new Set, this._get(ss)), this.listeners[ss].add(ds)
          }
          _removeListener(ss, ds) {
            this.listeners[ss] && (this.listeners[ss].delete(ds), 0 === this.listeners[ss].size && delete this.listeners[ss]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        ax.type = "LOCAL";
        const lx = ax;
        const ox = 1e12;
        class mx {
          constructor(ss) {
            this.auth = ss, this.counter = ox, this._widgets = new Map
          }
          render(ss, ds) {
            const xs = this.counter;
            return this._widgets.set(xs, new Ix(ss, this.auth.name, ds || {})), this.counter++, xs
          }
          reset(ss) {
            var ds;
            const xs = ss || ox;
            null === (ds = this._widgets.get(xs)) || void 0 === ds || ds.delete(), this._widgets.delete(xs)
          }
          getResponse(ss) {
            var ds;
            const xs = ss || ox;
            return (null === (ds = this._widgets.get(xs)) || void 0 === ds ? void 0 : ds.getResponse()) || ""
          }
          async execute(ss) {
            var ds;
            const xs = ss || ox;
            return null === (ds = this._widgets.get(xs)) || void 0 === ds || ds.execute(), ""
          }
        }
        class Ix {
          constructor(ss, ds, xs) {
            this.params = xs, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const fs = "string" === typeof ss ? document.getElementById(ss) : ss;
            bs(fs, "argument-error", {
              appName: ds
            }), this.container = fs, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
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
                const ds = [],
                  xs = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let fs = 0; fs < ss; fs++) ds.push(xs.charAt(Math.floor(Math.random() * xs.length)));
                return ds.join("")
              }(50);
              const {
                callback: ss,
                "expired-callback": ds
              } = this.params;
              if (ss) try {
                ss(this.responseToken)
              } catch (xs) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, ds) try {
                  ds()
                } catch (xs) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Qx = Wj("rcb"),
          kx = new Ts(3e4, 6e4);
        class Px {
          constructor() {
            var ss;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ss = cx().grecaptcha) || void 0 === ss ? void 0 : ss.render)
          }
          load(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return bs(function(ss) {
              return ss.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ss)
            }(ds), ss, "argument-error"), this.shouldResolveImmediately(ds) && ej(cx().grecaptcha) ? Promise.resolve(cx().grecaptcha) : new Promise(((xs, Bs) => {
              const Gs = cx().setTimeout((() => {
                Bs(gs(ss, "network-request-failed"))
              }), kx.get());
              cx()[Qx] = () => {
                cx().clearTimeout(Gs), delete cx()[Qx];
                const fs = cx().grecaptcha;
                if (!fs || !ej(fs)) return void Bs(gs(ss, "internal-error"));
                const Ys = fs.render;
                fs.render = (ss, ds) => {
                  const xs = Ys(ss, ds);
                  return this.counter++, xs
                }, this.hostLanguage = ds, xs(fs)
              };
              bj(`https://www.google.com/recaptcha/api.js??${(0,fs.fb)({onload:Qx,render:"explicit",hl:ds})}`).catch((() => {
                clearTimeout(Gs), Bs(gs(ss, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ss) {
            var ds;
            return !!(null === (ds = cx().grecaptcha) || void 0 === ds ? void 0 : ds.render) && (ss === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class nx {
          async load(ss) {
            return new mx(ss)
          }
          clearedOneInstance() {}
        }
        const Mx = "recaptcha",
          tx = {
            theme: "light",
            type: "image"
          };
        class hx {
          constructor(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, tx),
              xs = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = ds, this.type = Mx, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Tj(xs), this.isInvisible = "invisible" === this.parameters.size, bs("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const fs = "string" === typeof ss ? document.getElementById(ss) : ss;
            bs(fs, this.auth, "argument-error"), this.container = fs, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new nx : new Px, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ss = await this.render(),
              ds = this.getAssertedRecaptcha(),
              xs = ds.getResponse(ss);
            return xs || new Promise((xs => {
              const fs = ss => {
                ss && (this.tokenChangeListeners.delete(fs), xs(ss))
              };
              this.tokenChangeListeners.add(fs), this.isInvisible && ds.execute(ss)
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
            bs(!this.parameters.sitekey, this.auth, "argument-error"), bs(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), bs("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ss) {
            return ds => {
              if (this.tokenChangeListeners.forEach((ss => ss(ds))), "function" === typeof ss) ss(ds);
              else if ("string" === typeof ss) {
                const xs = cx()[ss];
                "function" === typeof xs && xs(ds)
              }
            }
          }
          assertNotDestroyed() {
            bs(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ss = this.container;
              if (!this.isInvisible) {
                const ds = document.createElement("div");
                ss.appendChild(ds), ss = ds
              }
              this.widgetId = this.getAssertedRecaptcha().render(ss, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            bs(vs() && !Hx(), this.auth, "internal-error"), await
            function() {
              let ss = null;
              return new Promise((ds => {
                "complete" !== document.readyState ? (ss = () => ds(), window.addEventListener("load", ss)) : ds()
              })).catch((ds => {
                throw ss && window.removeEventListener("load", ss), ds
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ss = await async function(ss) {
              return (await as(ss, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            bs(ss, this.auth, "internal-error"), this.parameters.sitekey = ss
          }
          getAssertedRecaptcha() {
            return bs(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Dx {
          constructor(ss, ds) {
            this.verificationId = ss, this.onConfirmation = ds
          }
          confirm(ss) {
            const ds = hj._fromVerification(this.verificationId, ss);
            return this.onConfirmation(ds)
          }
        }
        async function sf(ss, ds, xs) {
          const Bs = Tj(ss),
            Gs = await xf(Bs, ds, (0, fs.K)(xs));
          return new Dx(Gs, (ss => ed(Bs, ss)))
        }
        async function jf(ss, ds, xs) {
          const Bs = (0, fs.K)(ss);
          await pd(!1, Bs, "phone");
          const Gs = await xf(Bs.auth, ds, (0, fs.K)(xs));
          return new Dx(Gs, (ss => Rd(Bs, ss)))
        }
        async function df(ss, ds, xs) {
          const Bs = (0, fs.K)(ss),
            Gs = await xf(Bs.auth, ds, (0, fs.K)(xs));
          return new Dx(Gs, (ss => Sd(Bs, ss)))
        }
        async function xf(ss, ds, xs) {
          var fs;
          const Bs = await xs.verify();
          try {
            let Gs;
            if (bs("string" === typeof Bs, ss, "argument-error"), bs(xs.type === Mx, ss, "argument-error"), Gs = "string" === typeof ds ? {
                phoneNumber: ds
              } : ds, "session" in Gs) {
              const ds = Gs.session;
              if ("phoneNumber" in Gs) {
                bs("enroll" === ds.type, ss, "internal-error");
                const xs = await
                function(ss, ds) {
                  return as(ss, "POST", "/v2/accounts/mfaEnrollment:start", zs(ss, ds))
                }(ss, {
                  idToken: ds.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Gs.phoneNumber,
                    recaptchaToken: Bs
                  }
                });
                return xs.phoneSessionInfo.sessionInfo
              } {
                bs("signin" === ds.type, ss, "internal-error");
                const xs = (null === (fs = Gs.multiFactorHint) || void 0 === fs ? void 0 : fs.uid) || Gs.multiFactorUid;
                bs(xs, ss, "missing-multi-factor-info");
                const Ys = await
                function(ss, ds) {
                  return as(ss, "POST", "/v2/accounts/mfaSignIn:start", zs(ss, ds))
                }(ss, {
                  mfaPendingCredential: ds.credential,
                  mfaEnrollmentId: xs,
                  phoneSignInInfo: {
                    recaptchaToken: Bs
                  }
                });
                return Ys.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: ds
              } = await async function(ss, ds) {
                return as(ss, "POST", "/v1/accounts:sendVerificationCode", zs(ss, ds))
              }(ss, {
                phoneNumber: Gs.phoneNumber,
                recaptchaToken: Bs
              });
              return ds
            }
          } finally {
            xs._reset()
          }
        }
        async function ff(ss, ds) {
          await Od((0, fs.K)(ss), ds)
        }
        class Jf {
          constructor(ss) {
            this.providerId = Jf.PROVIDER_ID, this.auth = Tj(ss)
          }
          verifyPhoneNumber(ss, ds) {
            return xf(this.auth, ss, (0, fs.K)(ds))
          }
          static credential(ss, ds) {
            return hj._fromVerification(ss, ds)
          }
          static credentialFromResult(ss) {
            const ds = ss;
            return Jf.credentialFromTaggedObject(ds)
          }
          static credentialFromError(ss) {
            return Jf.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ds
            } = ss;
            if (!ds) return null;
            const {
              phoneNumber: xs,
              temporaryProof: fs
            } = ds;
            return xs && fs ? hj._fromTokenResponse(xs, fs) : null
          }
        }

        function Bf(ss, ds) {
          return ds ? Gj(ds) : (bs(ss._popupRedirectResolver, ss, "argument-error"), ss._popupRedirectResolver)
        }
        Jf.PROVIDER_ID = "phone", Jf.PHONE_SIGN_IN_METHOD = "phone";
        class Gf extends aj {
          constructor(ss) {
            super("custom", "custom"), this.params = ss
          }
          _getIdTokenResponse(ss) {
            return nj(ss, this._buildIdpRequest())
          }
          _linkToIdToken(ss, ds) {
            return nj(ss, this._buildIdpRequest(ds))
          }
          _getReauthenticationResolver(ss) {
            return nj(ss, this._buildIdpRequest())
          }
          _buildIdpRequest(ss) {
            const ds = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ss && (ds.idToken = ss), ds
          }
        }

        function Yf(ss) {
          return gd(ss.auth, new Gf(ss), ss.bypassAuthState)
        }

        function Xf(ss) {
          const {
            auth: ds,
            user: xs
          } = ss;
          return bs(xs, ds, "internal-error"), ud(xs, new Gf(ss), ss.bypassAuthState)
        }
        async function rf(ss) {
          const {
            auth: ds,
            user: xs
          } = ss;
          return bs(xs, ds, "internal-error"), Od(xs, new Gf(ss), ss.bypassAuthState)
        }
        class Ef {
          constructor(ss, ds, xs, fs) {
            let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ss, this.resolver = xs, this.user = fs, this.bypassAuthState = Bs, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(ds) ? ds : [ds]
          }
          execute() {
            return new Promise((async (ss, ds) => {
              this.pendingPromise = {
                resolve: ss,
                reject: ds
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (xs) {
                this.reject(xs)
              }
            }))
          }
          async onAuthEvent(ss) {
            const {
              urlResponse: ds,
              sessionId: xs,
              postBody: fs,
              tenantId: Bs,
              error: Gs,
              type: Ys
            } = ss;
            if (Gs) return void this.reject(Gs);
            const Xs = {
              auth: this.auth,
              requestUri: ds,
              sessionId: xs,
              tenantId: Bs || void 0,
              postBody: fs || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Ys)(Xs))
            } catch (rs) {
              this.reject(rs)
            }
          }
          onError(ss) {
            this.reject(ss)
          }
          getIdpTask(ss) {
            switch (ss) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return Yf;
              case "linkViaPopup":
              case "linkViaRedirect":
                return rf;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Xf;
              default:
                us(this.auth, "internal-error")
            }
          }
          resolve(ss) {
            cs(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ss), this.unregisterAndCleanUp()
          }
          reject(ss) {
            cs(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ss), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const qf = new Ts(2e3, 1e4);
        async function Nf(ss, ds, xs) {
          const fs = Tj(ss);
          Rs(ss, ds, dd);
          const Bs = Bf(fs, xs);
          return new Lf(fs, "signInViaPopup", ds, Bs).executeNotNull()
        }
        async function Kf(ss, ds, xs) {
          const Bs = (0, fs.K)(ss);
          Rs(Bs.auth, ds, dd);
          const Gs = Bf(Bs.auth, xs);
          return new Lf(Bs.auth, "reauthViaPopup", ds, Gs, Bs).executeNotNull()
        }
        async function wf(ss, ds, xs) {
          const Bs = (0, fs.K)(ss);
          Rs(Bs.auth, ds, dd);
          const Gs = Bf(Bs.auth, xs);
          return new Lf(Bs.auth, "linkViaPopup", ds, Gs, Bs).executeNotNull()
        }
        class Lf extends Ef {
          constructor(ss, ds, xs, fs, Bs) {
            super(ss, ds, fs, Bs), this.provider = xs, this.authWindow = null, this.pollId = null, Lf.currentPopupAction && Lf.currentPopupAction.cancel(), Lf.currentPopupAction = this
          }
          async executeNotNull() {
            const ss = await this.execute();
            return bs(ss, this.auth, "internal-error"), ss
          }
          async onExecution() {
            cs(1 === this.filter.length, "Popup operations only handle one event");
            const ss = bx();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ss), this.authWindow.associatedEvent = ss, this.resolver._originValidation(this.auth).catch((ss => {
              this.reject(ss)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ss => {
              ss || this.reject(gs(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ss;
            return (null === (ss = this.authWindow) || void 0 === ss ? void 0 : ss.associatedEvent) || null
          }
          cancel() {
            this.reject(gs(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Lf.currentPopupAction = null
          }
          pollUserCancellation() {
            const ss = () => {
              var ds, xs;
              (null === (xs = null === (ds = this.authWindow) || void 0 === ds ? void 0 : ds.window) || void 0 === xs ? void 0 : xs.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(gs(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ss, qf.get())
            };
            ss()
          }
        }
        Lf.currentPopupAction = null;
        const Vf = "pendingRedirect",
          Ff = new Map;
        class Of extends Ef {
          constructor(ss, ds) {
            super(ss, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], ds, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ss = Ff.get(this.auth._key());
            if (!ss) {
              try {
                const ds = await async function(ss, ds) {
                  const xs = ef(ds),
                    fs = gf(ss);
                  if (!await fs._isAvailable()) return !1;
                  const Bs = "true" === await fs._get(xs);
                  return await fs._remove(xs), Bs
                }(this.resolver, this.auth) ? await super.execute() : null;
                ss = () => Promise.resolve(ds)
              } catch (ds) {
                ss = () => Promise.reject(ds)
              }
              Ff.set(this.auth._key(), ss)
            }
            return this.bypassAuthState || Ff.set(this.auth._key(), (() => Promise.resolve(null))), ss()
          }
          async onAuthEvent(ss) {
            if ("signInViaRedirect" === ss.type) return super.onAuthEvent(ss);
            if ("unknown" !== ss.type) {
              if (ss.eventId) {
                const ds = await this.auth._redirectUserForId(ss.eventId);
                if (ds) return this.user = ds, super.onAuthEvent(ss);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function pf(ss, ds) {
          return gf(ss)._set(ef(ds), "true")
        }

        function uf(ss, ds) {
          Ff.set(ss._key(), ds)
        }

        function gf(ss) {
          return Gj(ss._redirectPersistence)
        }

        function ef(ss) {
          return rj(Vf, ss.config.apiKey, ss.name)
        }

        function Rf(ss, ds, xs) {
          return async function(ss, ds, xs) {
            const fs = Tj(ss);
            Rs(ss, ds, dd), await fs._initializationPromise;
            const Bs = Bf(fs, xs);
            return await pf(Bs, fs), Bs._openRedirect(fs, ds, "signInViaRedirect")
          }(ss, ds, xs)
        }

        function Sf(ss, ds, xs) {
          return async function(ss, ds, xs) {
            const Bs = (0, fs.K)(ss);
            Rs(Bs.auth, ds, dd), await Bs.auth._initializationPromise;
            const Gs = Bf(Bs.auth, xs);
            await pf(Gs, Bs.auth);
            const Ys = await vf(Bs);
            return Gs._openRedirect(Bs.auth, ds, "reauthViaRedirect", Ys)
          }(ss, ds, xs)
        }

        function bf(ss, ds, xs) {
          return async function(ss, ds, xs) {
            const Bs = (0, fs.K)(ss);
            Rs(Bs.auth, ds, dd), await Bs.auth._initializationPromise;
            const Gs = Bf(Bs.auth, xs);
            await pd(!1, Bs, ds.providerId), await pf(Gs, Bs.auth);
            const Ys = await vf(Bs);
            return Gs._openRedirect(Bs.auth, ds, "linkViaRedirect", Ys)
          }(ss, ds, xs)
        }
        async function Wf(ss, ds) {
          return await Tj(ss)._initializationPromise, Hf(ss, ds, !1)
        }
        async function Hf(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const fs = Tj(ss),
            Bs = Bf(fs, ds),
            Gs = new Of(fs, Bs, xs),
            Ys = await Gs.execute();
          return Ys && !xs && (delete Ys.user._redirectEventId, await fs._persistUserIfCurrent(Ys.user), await fs._setRedirectUser(null, ds)), Ys
        }
        async function vf(ss) {
          const ds = bx(`${ss.uid}:::`);
          return ss._redirectEventId = ds, await ss.auth._setRedirectUser(ss), await ss.auth._persistUserIfCurrent(ss), ds
        }
        class Uf {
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
            let ds = !1;
            return this.consumers.forEach((xs => {
              this.isEventForConsumer(ss, xs) && (ds = !0, this.sendToConsumer(ss, xs), this.saveEventToCache(ss))
            })), this.hasHandledPotentialRedirect || ! function(ss) {
              switch (ss.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return yf(ss);
                default:
                  return !1
              }
            }(ss) || (this.hasHandledPotentialRedirect = !0, ds || (this.queuedRedirectEvent = ss, ds = !0)), ds
          }
          sendToConsumer(ss, ds) {
            var xs;
            if (ss.error && !yf(ss)) {
              const fs = (null === (xs = ss.error.code) || void 0 === xs ? void 0 : xs.split("auth/")[1]) || "internal-error";
              ds.onError(gs(this.auth, fs))
            } else ds.onAuthEvent(ss)
          }
          isEventForConsumer(ss, ds) {
            const xs = null === ds.eventId || !!ss.eventId && ss.eventId === ds.eventId;
            return ds.filter.includes(ss.type) && xs
          }
          hasEventBeenHandled(ss) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Tf(ss))
          }
          saveEventToCache(ss) {
            this.cachedEventUids.add(Tf(ss)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Tf(ss) {
          return [ss.type, ss.eventId, ss.sessionId, ss.tenantId].filter((ss => ss)).join("-")
        }

        function yf(ss) {
          let {
            type: ds,
            error: xs
          } = ss;
          return "unknown" === ds && "auth/no-auth-event" === (null === xs || void 0 === xs ? void 0 : xs.code)
        }
        const Zf = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Cf = /^https?/;
        async function Af(ss) {
          if (ss.config.emulator) return;
          const {
            authorizedDomains: ds
          } = await async function(ss) {
            return as(ss, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ss);
          for (const fs of ds) try {
            if (zf(fs)) return
          } catch (xs) {}
          us(ss, "unauthorized-domain")
        }

        function zf(ss) {
          const ds = Hs(),
            {
              protocol: xs,
              hostname: fs
            } = new URL(ds);
          if (ss.startsWith("chrome-extension://")) {
            const Bs = new URL(ss);
            return "" === Bs.hostname && "" === fs ? "chrome-extension:" === xs && ss.replace("chrome-extension://", "") === ds.replace("chrome-extension://", "") : "chrome-extension:" === xs && Bs.hostname === fs
          }
          if (!Cf.test(xs)) return !1;
          if (Zf.test(ss)) return fs === ss;
          const Bs = ss.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Bs + "|" + Bs + ")$", "i").test(fs)
        }
        const af = new Ts(3e4, 6e4);

        function lf() {
          const ss = cx().___jsl;
          if (null === ss || void 0 === ss ? void 0 : ss.H)
            for (const ds of Object.keys(ss.H))
              if (ss.H[ds].r = ss.H[ds].r || [], ss.H[ds].L = ss.H[ds].L || [], ss.H[ds].r = [...ss.H[ds].L], ss.CP)
                for (let xs = 0; xs < ss.CP.length; xs++) ss.CP[xs] = null
        }
        let of = null;

        function mf(ss) {
          return of = of || function(ss) {
            return new Promise(((ds, xs) => {
              var fs, Bs, Gs;

              function Ys() {
                lf(), gapi.load("gapi.iframes", {
                  callback: () => {
                    ds(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    lf(), xs(gs(ss, "network-request-failed"))
                  },
                  timeout: af.get()
                })
              }
              if (null === (Bs = null === (fs = cx().gapi) || void 0 === fs ? void 0 : fs.iframes) || void 0 === Bs ? void 0 : Bs.Iframe) ds(gapi.iframes.getContext());
              else {
                if (!(null === (Gs = cx().gapi) || void 0 === Gs ? void 0 : Gs.load)) {
                  const ds = Wj("iframefcb");
                  return cx()[ds] = () => {
                    gapi.load ? Ys() : xs(gs(ss, "network-request-failed"))
                  }, bj(`https://apis.google.com/js/api.js?onload=${ds}`).catch((ss => xs(ss)))
                }
                Ys()
              }
            })).catch((ss => {
              throw of = null, ss
            }))
          }(ss), of
        }
        const If = new Ts(5e3, 15e3),
          Qf = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          kf = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Pf(ss) {
          const ds = ss.config;
          bs(ds.authDomain, ss, "auth-domain-config-required");
          const xs = ds.emulator ? ys(ds, "emulator/auth/iframe") : `https://${ss.config.authDomain}/__/auth/iframe`,
            Gs = {
              apiKey: ds.apiKey,
              appName: ss.name,
              v: Bs.g
            },
            Ys = kf.get(ss.config.apiHost);
          Ys && (Gs.eid = Ys);
          const Xs = ss._getFrameworks();
          return Xs.length && (Gs.fw = Xs.join(",")), `${xs}?${(0,fs.fb)(Gs).slice(1)}`
        }
        const nf = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Mf {
          constructor(ss) {
            this.window = ss, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ss) {}
          }
        }

        function tf(ss, ds, xs) {
          let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Ys = Math.max((window.screen.availHeight - Gs) / 2, 0).toString(),
            Xs = Math.max((window.screen.availWidth - Bs) / 2, 0).toString();
          let rs = "";
          const Es = Object.assign(Object.assign({}, nf), {
              width: Bs.toString(),
              height: Gs.toString(),
              top: Ys,
              left: Xs
            }),
            qs = (0, fs.L)().toLowerCase();
          xs && (rs = wj(qs) ? "_blank" : xs), Nj(qs) && (ds = ds || "http://localhost", Es.scrollbars = "yes");
          const Ns = Object.entries(Es).reduce(((ss, ds) => {
            let [xs, fs] = ds;
            return `${ss}${xs}=${fs},`
          }), "");
          if (function() {
              var ss;
              return Oj(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fs.L)()) && !!(null === (ss = window.navigator) || void 0 === ss ? void 0 : ss.standalone)
            }(qs) && "_self" !== rs) return function(ss, ds) {
            const xs = document.createElement("a");
            xs.href = ss, xs.target = ds;
            const fs = document.createEvent("MouseEvent");
            fs.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), xs.dispatchEvent(fs)
          }(ds || "", rs), new Mf(null);
          const Ks = window.open(ds || "", rs, Ns);
          bs(Ks, ss, "popup-blocked");
          try {
            Ks.focus()
          } catch (ws) {}
          return new Mf(Ks)
        }
        const hf = "__/auth/handler",
          Df = "emulator/auth/handler",
          sJ = encodeURIComponent("fac");
        async function jJ(ss, ds, xs, Gs, Ys, Xs) {
            bs(ss.config.authDomain, ss, "auth-domain-config-required"), bs(ss.config.apiKey, ss, "invalid-api-key");
            const rs = {
              apiKey: ss.config.apiKey,
              appName: ss.name,
              authType: xs,
              redirectUrl: Gs,
              v: Bs.g,
              eventId: Ys
            };
            if (ds instanceof dd) {
              ds.setDefaultLanguage(ss.languageCode), rs.providerId = ds.providerId || "", (0, fs.P)(ds.getCustomParameters()) || (rs.customParameters = JSON.stringify(ds.getCustomParameters()));
              for (const [ss, ds] of Object.entries(Xs || {})) rs[ss] = ds
            }
            if (ds instanceof xd) {
              const ss = ds.getScopes().filter((ss => "" !== ss));
              ss.length > 0 && (rs.scopes = ss.join(","))
            }
            ss.tenantId && (rs.tid = ss.tenantId);
            const Es = rs;
            for (const fs of Object.keys(Es)) void 0 === Es[fs] && delete Es[fs];
            const qs = await ss._getAppCheckToken(),
              Ns = qs ? `#${sJ}=${encodeURIComponent(qs)}` : "";
            return `${function(ss){let{config:ds}=ss;if(!ds.emulator)return`
            https: //${ds.authDomain}/${hf}`;return ys(ds,Df)}(ss)}?${(0,fs.fb)(Es).slice(1)}${Ns}`}const dJ="webStorageSupport";const xJ=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Rx,this._completeRedirectFn=Hf,this._overrideRedirectResult=uf}async _openPopup(ss,ds,xs,fs){var Bs;cs(null===(Bs=this.eventManagers[ss._key()])||void 0===Bs?void 0:Bs.manager,"_initialize() not called before _openPopup()");return tf(ss,await jJ(ss,ds,xs,Hs(),fs),bx())}async _openRedirect(ss,ds,xs,fs){await this._originValidation(ss);return function(ss){cx().location.href=ss}(await jJ(ss,ds,xs,Hs(),fs)),new Promise((()=>{}))}_initialize(ss){const ds=ss._key();if(this.eventManagers[ds]){const{manager:ss,promise:xs}=this.eventManagers[ds];return ss?Promise.resolve(ss):(cs(xs,"If manager is not set, promise should be"),xs)}const xs=this.initAndGetManager(ss);return this.eventManagers[ds]={promise:xs},xs.catch((()=>{delete this.eventManagers[ds]})),xs}async initAndGetManager(ss){const ds=await async function(ss){const ds=await mf(ss),xs=cx().gapi;return bs(xs,ss,"internal-error"),ds.open({where:document.body,url:Pf(ss),messageHandlersFilter:xs.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Qf,dontclear:!0},(ds=>new Promise((async(xs,fs)=>{await ds.restyle({setHideOnLeave:!1});const Bs=gs(ss,"network-request-failed"),Gs=cx().setTimeout((()=>{fs(Bs)}),If.get());function Ys(){cx().clearTimeout(Gs),xs(ds)}ds.ping(Ys).then(Ys,(()=>{fs(Bs)}))}))))}(ss),xs=new Uf(ss);return ds.register("authEvent",(ds=>{bs(null===ds||void 0===ds?void 0:ds.authEvent,ss,"invalid-auth-event");return{status:xs.onEvent(ds.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ss._key()]={manager:xs},this.iframes[ss._key()]=ds,xs}_isIframeWebStorageSupported(ss,ds){this.iframes[ss._key()].send(dJ,{type:dJ},(xs=>{var fs;const Bs=null===(fs=null===xs||void 0===xs?void 0:xs[0])||void 0===fs?void 0:fs[dJ];void 0!==Bs&&ds(!!Bs),us(ss,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ss){const ds=ss._key();return this.originValidationPromises[ds]||(this.originValidationPromises[ds]=Af(ss)),this.originValidationPromises[ds]}get _shouldInitProactively(){return pj()||Kj()||Oj()}};class fJ{constructor(ss){this.factorId=ss}_process(ss,ds,xs){switch(ds.type){case"enroll":return this._finalizeEnroll(ss,ds.credential,xs);case"signin":return this._finalizeSignIn(ss,ds.credential);default:return Ws("unexpected MultiFactorSessionType")}}}class JJ extends fJ{constructor(ss){super("phone"),this.credential=ss}static _fromCredential(ss){return new JJ(ss)}_finalizeEnroll(ss,ds,xs){return function(ss,ds){return as(ss,"POST","/v2/accounts/mfaEnrollment:finalize",zs(ss,ds))}(ss,{idToken:ds,displayName:xs,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ss,ds){return function(ss,ds){return as(ss,"POST","/v2/accounts/mfaSignIn:finalize",zs(ss,ds))}(ss,{mfaPendingCredential:ds,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class BJ{constructor(){}static assertion(ss){return JJ._fromCredential(ss)}}BJ.FACTOR_ID="phone";class GJ{static assertionForEnrollment(ss,ds){return YJ._fromSecret(ss,ds)}static assertionForSignIn(ss,ds){return YJ._fromEnrollmentId(ss,ds)}static async generateSecret(ss){const ds=ss;bs("undefined"!==typeof ds.auth,"internal-error");const xs=await(fs=ds.auth,Bs={idToken:ds.credential,totpEnrollmentInfo:{}},as(fs,"POST","/v2/accounts/mfaEnrollment:start",zs(fs,Bs)));var fs,Bs;return XJ._fromStartTotpMfaEnrollmentResponse(xs,ds.auth)}}GJ.FACTOR_ID="totp";class YJ extends fJ{constructor(ss,ds,xs){super("totp"),this.otp=ss,this.enrollmentId=ds,this.secret=xs}static _fromSecret(ss,ds){return new YJ(ds,void 0,ss)}static _fromEnrollmentId(ss,ds){return new YJ(ds,ss)}async _finalizeEnroll(ss,ds,xs){return bs("undefined"!==typeof this.secret,ss,"argument-error"),function(ss,ds){return as(ss,"POST","/v2/accounts/mfaEnrollment:finalize",zs(ss,ds))}(ss,{idToken:ds,displayName:xs,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ss,ds){bs(void 0!==this.enrollmentId&&void 0!==this.otp,ss,"argument-error");const xs={verificationCode:this.otp};return function(ss,ds){return as(ss,"POST","/v2/accounts/mfaSignIn:finalize",zs(ss,ds))}(ss,{mfaPendingCredential:ds,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:xs})}}class XJ{constructor(ss,ds,xs,fs,Bs,Gs,Ys){this.sessionInfo=Gs,this.auth=Ys,this.secretKey=ss,this.hashingAlgorithm=ds,this.codeLength=xs,this.codeIntervalSeconds=fs,this.enrollmentCompletionDeadline=Bs}static _fromStartTotpMfaEnrollmentResponse(ss,ds){return new XJ(ss.totpSessionInfo.sharedSecretKey,ss.totpSessionInfo.hashingAlgorithm,ss.totpSessionInfo.verificationCodeLength,ss.totpSessionInfo.periodSec,new Date(ss.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ss.totpSessionInfo.sessionInfo,ds)}_makeTotpVerificationInfo(ss){return{sessionInfo:this.sessionInfo,verificationCode:ss}}generateQrCodeUrl(ss,ds){var xs;let fs=!1;return(rJ(ss)||rJ(ds))&&(fs=!0),fs&&(rJ(ss)&&(ss=(null===(xs=this.auth.currentUser)||void 0===xs?void 0:xs.email)||"unknownuser"),rJ(ds)&&(ds=this.auth.name)),`otpauth://totp/${ds}:${ss}?secret=${this.secretKey}&issuer=${ds}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function rJ(ss){return"undefined"===typeof ss||0===(null===ss||void 0===ss?void 0:ss.length)}var EJ="@firebase/auth",qJ="0.23.2";class NJ{constructor(ss){this.auth=ss,this.internalListeners=new Map}getUid(){var ss;return this.assertAuthConfigured(),(null===(ss=this.auth.currentUser)||void 0===ss?void 0:ss.uid)||null}async getToken(ss){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ss)}}addAuthTokenListener(ss){if(this.assertAuthConfigured(),this.internalListeners.has(ss))return;const ds=this.auth.onIdTokenChanged((ds=>{ss((null===ds||void 0===ds?void 0:ds.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ss,ds),this.updateProactiveRefresh()}removeAuthTokenListener(ss){this.assertAuthConfigured();const ds=this.internalListeners.get(ss);ds&&(this.internalListeners.delete(ss),ds(),this.updateProactiveRefresh())}assertAuthConfigured(){bs(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const KJ=(0,fs.I)("authIdTokenMaxAge")||300;let wJ=null;const LJ=ss=>async ds=>{const xs=ds&&await ds.getIdTokenResult(),fs=xs&&((new Date).getTime()-Date.parse(xs.issuedAtTime))/1e3;if(fs&&fs>KJ)return;const Bs=null===xs||void 0===xs?void 0:xs.token;wJ!==Bs&&(wJ=Bs,await fetch(ss,{method:Bs?"POST":"DELETE",headers:Bs?{Authorization:`Bearer ${Bs}`}:{}}))};function VJ(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Bs.I)();const ds=(0,Bs.y)(ss,"auth");if(ds.isInitialized())return ds.getImmediate();const xs=Zj(ss,{popupRedirectResolver:xJ,persistence:[lx,gx,Rx]}),Gs=(0,fs.I)("authTokenSyncURL");if(Gs){const ss=LJ(Gs);Yx(xs,ss,(()=>ss(xs.currentUser))),Gx(xs,(ds=>ss(ds)))}const Ys=(0,fs.G)("auth");return Ys&&Cj(xs,`http://${Ys}`),xs}var FJ;FJ="Browser",(0,Bs.z)(new Xs.f("auth",((ss,ds)=>{let{options:xs}=ds;const fs=ss.getProvider("app").getImmediate(),Bs=ss.getProvider("heartbeat"),Gs=ss.getProvider("app-check-internal"),{apiKey:Ys,authDomain:Xs}=fs.options;bs(Ys&&!Ys.includes(":"),"invalid-api-key",{appName:fs.name});const rs={apiKey:Ys,authDomain:Xs,clientPlatform:FJ,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:uj(FJ)},Es=new Uj(fs,Bs,Gs,rs);return function(ss,ds){const xs=(null===ds||void 0===ds?void 0:ds.persistence)||[],fs=(Array.isArray(xs)?xs:[xs]).map(Gj);(null===ds||void 0===ds?void 0:ds.errorMap)&&ss._updateErrorMap(ds.errorMap),ss._initializeWithPersistence(fs,null===ds||void 0===ds?void 0:ds.popupRedirectResolver)}(Es,xs),Es}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ss,ds,xs)=>{ss.getProvider("auth-internal").initialize()}))),(0,Bs.z)(new Xs.f("auth-internal",(ss=>(ss=>new NJ(ss))(Tj(ss.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Bs.T)(EJ,qJ,function(ss){switch(ss){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(FJ)),(0,Bs.T)(EJ,qJ,"esm2017")}};Object.freeze(modules);for(const ss in modules)Object.freeze(modules[ss]);