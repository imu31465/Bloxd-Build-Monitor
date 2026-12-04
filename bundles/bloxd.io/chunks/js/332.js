/*! For license information please see 03psyh.332.570b54bf.chunk.js.LICENSE.txt */
export const id = 332;
export const ids = [332];
export const modules = {
    44070: (ss, Ms, qs) => {
        qs.r(Ms), qs.d(Ms, {
          ActionCodeOperation: () => ds,
          ActionCodeURL: () => mM,
          AuthCredential: () => fM,
          AuthErrorCodes: () => Ds,
          EmailAuthCredential: () => uM,
          EmailAuthProvider: () => Mq,
          FacebookAuthProvider: () => Yq,
          FactorId: () => vs,
          GithubAuthProvider: () => gq,
          GoogleAuthProvider: () => bq,
          OAuthCredential: () => wM,
          OAuthProvider: () => aq,
          OperationType: () => Xs,
          PhoneAuthCredential: () => jM,
          PhoneAuthProvider: () => Pa,
          PhoneMultiFactorGenerator: () => qY,
          ProviderId: () => Fs,
          RecaptchaVerifier: () => wP,
          SAMLAuthProvider: () => Fq,
          SignInMethod: () => zs,
          TotpMultiFactorGenerator: () => PY,
          TotpSecret: () => YY,
          TwitterAuthProvider: () => zq,
          applyActionCode: () => kq,
          beforeAuthStateChanged: () => bP,
          browserLocalPersistence: () => ZP,
          browserPopupRedirectResolver: () => ma,
          browserSessionPersistence: () => QP,
          checkActionCode: () => xq,
          confirmPasswordReset: () => Iq,
          connectAuthEmulator: () => TM,
          createUserWithEmailAndPassword: () => Tq,
          debugErrorMap: () => Bs,
          deleteUser: () => XP,
          fetchSignInMethodsForEmail: () => yq,
          getAdditionalUserInfo: () => qP,
          getAuth: () => oY,
          getIdToken: () => Ns,
          getIdTokenResult: () => us,
          getMultiFactorResolver: () => BP,
          getRedirectResult: () => Ea,
          inMemoryPersistence: () => FM,
          indexedDBLocalPersistence: () => AP,
          initializeAuth: () => LM,
          initializeRecaptchaConfig: () => aP,
          isSignInWithEmailLink: () => fq,
          linkWithCredential: () => Wq,
          linkWithPhoneNumber: () => mP,
          linkWithPopup: () => oa,
          linkWithRedirect: () => Wa,
          multiFactor: () => iP,
          onAuthStateChanged: () => gP,
          onIdTokenChanged: () => YP,
          parseActionCodeURL: () => sq,
          prodErrorMap: () => Os,
          reauthenticateWithCredential: () => Eq,
          reauthenticateWithPhoneNumber: () => sa,
          reauthenticateWithPopup: () => da,
          reauthenticateWithRedirect: () => Qa,
          reload: () => qM,
          sendEmailVerification: () => Cq,
          sendPasswordResetEmail: () => nq,
          sendSignInLinkToEmail: () => Aq,
          setPersistence: () => PP,
          signInAnonymously: () => Bq,
          signInWithCredential: () => Qq,
          signInWithCustomToken: () => cq,
          signInWithEmailAndPassword: () => lq,
          signInWithEmailLink: () => Rq,
          signInWithPhoneNumber: () => jP,
          signInWithPopup: () => Xa,
          signInWithRedirect: () => Ua,
          signOut: () => zP,
          unlink: () => Dq,
          updateCurrentUser: () => FP,
          updateEmail: () => Nq,
          updatePassword: () => uq,
          updatePhoneNumber: () => qa,
          updateProfile: () => hq,
          useDeviceLanguage: () => vP,
          verifyBeforeUpdateEmail: () => eq,
          verifyPasswordResetCode: () => Lq
        });
        var Ps = qs(44055),
          as = qs(44048);

        function Ys(ss, Ms) {
          var qs = {};
          for (var Ps in ss) Object.prototype.hasOwnProperty.call(ss, Ps) && Ms.indexOf(Ps) < 0 && (qs[Ps] = ss[Ps]);
          if (null != ss && "function" === typeof Object.getOwnPropertySymbols) {
            var as = 0;
            for (Ps = Object.getOwnPropertySymbols(ss); as < Ps.length; as++) Ms.indexOf(Ps[as]) < 0 && Object.prototype.propertyIsEnumerable.call(ss, Ps[as]) && (qs[Ps[as]] = ss[Ps[as]])
          }
          return qs
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var bs = qs(44060),
          gs = qs(44051);
        const vs = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Fs = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          zs = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Xs = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          ds = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function os() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Bs = function() {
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
          Os = os,
          is = new Ps.e("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          Ds = {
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
          ts = new bs.f("@firebase/auth");

        function Gs(ss) {
          if (ts.logLevel <= bs.d.ERROR) {
            for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
            ts.error(`Auth (${as.g}): ${ss}`, ...qs)
          }
        }

        function Zs(ss) {
          for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
          throw Es(ss, ...qs)
        }

        function Us(ss) {
          for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
          return Es(ss, ...qs)
        }

        function Qs(ss, Ms, qs) {
          const as = Object.assign(Object.assign({}, Os()), {
            [Ms]: qs
          });
          return new Ps.e("auth", "Firebase", as).create(Ms, {
            appName: ss.name
          })
        }

        function Ws(ss, Ms, qs) {
          if (!(Ms instanceof qs)) throw qs.name !== Ms.constructor.name && Zs(ss, "argument-error"), Qs(ss, "argument-error", `Type of ${Ms.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Es(ss) {
          for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
          if ("string" !== typeof ss) {
            const Ms = qs[0],
              Ps = [...qs.slice(1)];
            return Ps[0] && (Ps[0].appName = ss.name), ss._errorFactory.create(Ms, ...Ps)
          }
          return is.create(ss, ...qs)
        }

        function cs(ss, Ms) {
          if (!ss) {
            for (var qs = arguments.length, Ps = new Array(qs > 2 ? qs - 2 : 0), as = 2; as < qs; as++) Ps[as - 2] = arguments[as];
            throw Es(Ms, ...Ps)
          }
        }

        function Ss(ss) {
          const Ms = "INTERNAL ASSERTION FAILED: " + ss;
          throw Gs(Ms), new Error(Ms)
        }

        function ps(ss, Ms) {
          ss || Ss(Ms)
        }

        function Hs() {
          var ss;
          return "undefined" !== typeof self && (null === (ss = self.location) || void 0 === ss ? void 0 : ss.href) || ""
        }

        function Ks() {
          return "http:" === ns() || "https:" === ns()
        }

        function ns() {
          var ss;
          return "undefined" !== typeof self && (null === (ss = self.location) || void 0 === ss ? void 0 : ss.protocol) || null
        }
        class Is {
          constructor(ss, Ms) {
            this.shortDelay = ss, this.longDelay = Ms, ps(Ms > ss, "Short delay should be less than long delay!"), this.isMobile = (0, Ps.R)() || (0, Ps.V)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Ks() || (0, Ps.J)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function ks(ss, Ms) {
          ps(ss.emulator, "Emulator should always be set here");
          const {
            url: qs
          } = ss.emulator;
          return Ms ? `${qs}${Ms.startsWith("/")?Ms.slice(1):Ms}` : qs
        }
        class xs {
          static initialize(ss, Ms, qs) {
            this.fetchImpl = ss, Ms && (this.headersImpl = Ms), qs && (this.responseImpl = qs)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Ss("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Ss("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Ss("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Ls = {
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
          Ts = new Is(3e4, 6e4);

        function ls(ss, Ms) {
          return ss.tenantId && !Ms.tenantId ? Object.assign(Object.assign({}, Ms), {
            tenantId: ss.tenantId
          }) : Ms
        }
        async function As(ss, Ms, qs, as) {
          return fs(ss, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Ys = {},
              bs = {};
            as && ("GET" === Ms ? bs = as : Ys = {
              body: JSON.stringify(as)
            });
            const gs = (0, Ps.X)(Object.assign({
                key: ss.config.apiKey
              }, bs)).slice(1),
              vs = await ss._getAdditionalHeaders();
            return vs["Content-Type"] = "application/json", ss.languageCode && (vs["X-Firebase-Locale"] = ss.languageCode), xs.fetch()(ys(ss, ss.config.apiHost, qs, gs), Object.assign({
              method: Ms,
              headers: vs,
              referrerPolicy: "no-referrer"
            }, Ys))
          }))
        }
        async function fs(ss, Ms, qs) {
          ss._canInitEmulator = !1;
          const as = Object.assign(Object.assign({}, Ls), Ms);
          try {
            const Ms = new Cs(ss),
              Ps = await Promise.race([qs(), Ms.promise]);
            Ms.clearNetworkTimeout();
            const Ys = await Ps.json();
            if ("needConfirmation" in Ys) throw es(ss, "account-exists-with-different-credential", Ys);
            if (Ps.ok && !("errorMessage" in Ys)) return Ys;
            {
              const Ms = Ps.ok ? Ys.errorMessage : Ys.error.message,
                [qs, bs] = Ms.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === qs) throw es(ss, "credential-already-in-use", Ys);
              if ("EMAIL_EXISTS" === qs) throw es(ss, "email-already-in-use", Ys);
              if ("USER_DISABLED" === qs) throw es(ss, "user-disabled", Ys);
              const gs = as[qs] || qs.toLowerCase().replace(/[_\s]+/g, "-");
              if (bs) throw Qs(ss, gs, bs);
              Zs(ss, gs)
            }
          } catch (Ys) {
            if (Ys instanceof Ps.h) throw Ys;
            Zs(ss, "network-request-failed", {
              message: String(Ys)
            })
          }
        }
        async function Rs(ss, Ms, qs, Ps) {
          let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Ys = await As(ss, Ms, qs, Ps, as);
          return "mfaPendingCredential" in Ys && Zs(ss, "multi-factor-auth-required", {
            _serverResponse: Ys
          }), Ys
        }

        function ys(ss, Ms, qs, Ps) {
          const as = `${Ms}${qs}?${Ps}`;
          return ss.config.emulator ? ks(ss.config, as) : `${ss.config.apiScheme}://${as}`
        }
        class Cs {
          constructor(ss) {
            this.auth = ss, this.timer = null, this.promise = new Promise(((ss, Ms) => {
              this.timer = setTimeout((() => Ms(Us(this.auth, "network-request-failed"))), Ts.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function es(ss, Ms, qs) {
          const Ps = {
            appName: ss.name
          };
          qs.email && (Ps.email = qs.email), qs.phoneNumber && (Ps.phoneNumber = qs.phoneNumber);
          const as = Us(ss, Ms, Ps);
          return as.customData._tokenResponse = qs, as
        }

        function hs(ss) {
          if (ss) try {
            const Ms = new Date(Number(ss));
            if (!isNaN(Ms.getTime())) return Ms.toUTCString()
          } catch (Ms) {}
        }

        function Ns(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Ps.G)(ss).getIdToken(Ms)
        }
        async function us(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const qs = (0, Ps.G)(ss),
            as = await qs.getIdToken(Ms),
            Ys = ws(as);
          cs(Ys && Ys.exp && Ys.auth_time && Ys.iat, qs.auth, "internal-error");
          const bs = "object" === typeof Ys.firebase ? Ys.firebase : void 0,
            gs = null === bs || void 0 === bs ? void 0 : bs.sign_in_provider;
          return {
            claims: Ys,
            token: as,
            authTime: hs(Vs(Ys.auth_time)),
            issuedAtTime: hs(Vs(Ys.iat)),
            expirationTime: hs(Vs(Ys.exp)),
            signInProvider: gs || null,
            signInSecondFactor: (null === bs || void 0 === bs ? void 0 : bs.sign_in_second_factor) || null
          }
        }

        function Vs(ss) {
          return 1e3 * Number(ss)
        }

        function ws(ss) {
          const [Ms, qs, as] = ss.split(".");
          if (void 0 === Ms || void 0 === qs || void 0 === as) return Gs("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ss = (0, Ps.p)(qs);
            return ss ? JSON.parse(ss) : (Gs("Failed to decode base64 JWT payload"), null)
          } catch (Ys) {
            return Gs("Caught error parsing JWT payload as JSON", null === Ys || void 0 === Ys ? void 0 : Ys.toString()), null
          }
        }
        async function rs(ss, Ms) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Ms;
          try {
            return await Ms
          } catch (qs) {
            throw qs instanceof Ps.h && function(ss) {
              let {
                code: Ms
              } = ss;
              return "auth/user-disabled" === Ms || "auth/user-token-expired" === Ms
            }(qs) && ss.auth.currentUser === ss && await ss.auth.signOut(), qs
          }
        }
        class ms {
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
            var Ms;
            if (ss) {
              const ss = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ss
            } {
              this.errorBackoff = 3e4;
              const ss = (null !== (Ms = this.user.stsTokenManager.expirationTime) && void 0 !== Ms ? Ms : 0) - Date.now() - 3e5;
              return Math.max(0, ss)
            }
          }
          schedule() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Ms = this.getInterval(ss);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Ms)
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
        class sM {
          constructor(ss, Ms) {
            this.createdAt = ss, this.lastLoginAt = Ms, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = hs(this.lastLoginAt), this.creationTime = hs(this.createdAt)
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
        async function MM(ss) {
          var Ms;
          const qs = ss.auth,
            Ps = await ss.getIdToken(),
            as = await rs(ss, async function(ss, Ms) {
              return As(ss, "POST", "/v1/accounts:lookup", Ms)
            }(qs, {
              idToken: Ps
            }));
          cs(null === as || void 0 === as ? void 0 : as.users.length, qs, "internal-error");
          const bs = as.users[0];
          ss._notifyReloadListener(bs);
          const gs = (null === (Ms = bs.providerUserInfo) || void 0 === Ms ? void 0 : Ms.length) ? bs.providerUserInfo.map((ss => {
            var {
              providerId: Ms
            } = ss, qs = Ys(ss, ["providerId"]);
            return {
              providerId: Ms,
              uid: qs.rawId || "",
              displayName: qs.displayName || null,
              email: qs.email || null,
              phoneNumber: qs.phoneNumber || null,
              photoURL: qs.photoUrl || null
            }
          })) : [];
          const vs = (Fs = ss.providerData, zs = gs, [...Fs.filter((ss => !zs.some((Ms => Ms.providerId === ss.providerId)))), ...zs]);
          var Fs, zs;
          const Xs = ss.isAnonymous,
            ds = !(ss.email && bs.passwordHash) && !(null === vs || void 0 === vs ? void 0 : vs.length),
            os = !!Xs && ds,
            Bs = {
              uid: bs.localId,
              displayName: bs.displayName || null,
              photoURL: bs.photoUrl || null,
              email: bs.email || null,
              emailVerified: bs.emailVerified || !1,
              phoneNumber: bs.phoneNumber || null,
              tenantId: bs.tenantId || null,
              providerData: vs,
              metadata: new sM(bs.createdAt, bs.lastLoginAt),
              isAnonymous: os
            };
          Object.assign(ss, Bs)
        }
        async function qM(ss) {
          const Ms = (0, Ps.G)(ss);
          await MM(Ms), await Ms.auth._persistUserIfCurrent(Ms), Ms.auth._notifyListenersIfCurrent(Ms)
        }
        class PM {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ss) {
            cs(ss.idToken, "internal-error"), cs("undefined" !== typeof ss.idToken, "internal-error"), cs("undefined" !== typeof ss.refreshToken, "internal-error");
            const Ms = "expiresIn" in ss && "undefined" !== typeof ss.expiresIn ? Number(ss.expiresIn) : function(ss) {
              const Ms = ws(ss);
              return cs(Ms, "internal-error"), cs("undefined" !== typeof Ms.exp, "internal-error"), cs("undefined" !== typeof Ms.iat, "internal-error"), Number(Ms.exp) - Number(Ms.iat)
            }(ss.idToken);
            this.updateTokensAndExpiration(ss.idToken, ss.refreshToken, Ms)
          }
          async getToken(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return cs(!this.accessToken || this.refreshToken, ss, "user-token-expired"), Ms || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ss, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ss, Ms) {
            const {
              accessToken: qs,
              refreshToken: as,
              expiresIn: Ys
            } = await async function(ss, Ms) {
              const qs = await fs(ss, {}, (async () => {
                const qs = (0, Ps.X)({
                    grant_type: "refresh_token",
                    refresh_token: Ms
                  }).slice(1),
                  {
                    tokenApiHost: as,
                    apiKey: Ys
                  } = ss.config,
                  bs = ys(ss, as, "/v1/token", `key=${Ys}`),
                  gs = await ss._getAdditionalHeaders();
                return gs["Content-Type"] = "application/x-www-form-urlencoded", xs.fetch()(bs, {
                  method: "POST",
                  headers: gs,
                  body: qs
                })
              }));
              return {
                accessToken: qs.access_token,
                expiresIn: qs.expires_in,
                refreshToken: qs.refresh_token
              }
            }(ss, Ms);
            this.updateTokensAndExpiration(qs, as, Number(Ys))
          }
          updateTokensAndExpiration(ss, Ms, qs) {
            this.refreshToken = Ms || null, this.accessToken = ss || null, this.expirationTime = Date.now() + 1e3 * qs
          }
          static fromJSON(ss, Ms) {
            const {
              refreshToken: qs,
              accessToken: Ps,
              expirationTime: as
            } = Ms, Ys = new PM;
            return qs && (cs("string" === typeof qs, "internal-error", {
              appName: ss
            }), Ys.refreshToken = qs), Ps && (cs("string" === typeof Ps, "internal-error", {
              appName: ss
            }), Ys.accessToken = Ps), as && (cs("number" === typeof as, "internal-error", {
              appName: ss
            }), Ys.expirationTime = as), Ys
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
            return Object.assign(new PM, this.toJSON())
          }
          _performRefresh() {
            return Ss("not implemented")
          }
        }

        function aM(ss, Ms) {
          cs("string" === typeof ss || "undefined" === typeof ss, "internal-error", {
            appName: Ms
          })
        }
        class YM {
          constructor(ss) {
            var {
              uid: Ms,
              auth: qs,
              stsTokenManager: Ps
            } = ss, as = Ys(ss, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new ms(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Ms, this.auth = qs, this.stsTokenManager = Ps, this.accessToken = Ps.accessToken, this.displayName = as.displayName || null, this.email = as.email || null, this.emailVerified = as.emailVerified || !1, this.phoneNumber = as.phoneNumber || null, this.photoURL = as.photoURL || null, this.isAnonymous = as.isAnonymous || !1, this.tenantId = as.tenantId || null, this.providerData = as.providerData ? [...as.providerData] : [], this.metadata = new sM(as.createdAt || void 0, as.lastLoginAt || void 0)
          }
          async getIdToken(ss) {
            const Ms = await rs(this, this.stsTokenManager.getToken(this.auth, ss));
            return cs(Ms, this.auth, "internal-error"), this.accessToken !== Ms && (this.accessToken = Ms, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Ms
          }
          getIdTokenResult(ss) {
            return us(this, ss)
          }
          reload() {
            return qM(this)
          }
          _assign(ss) {
            this !== ss && (cs(this.uid === ss.uid, this.auth, "internal-error"), this.displayName = ss.displayName, this.photoURL = ss.photoURL, this.email = ss.email, this.emailVerified = ss.emailVerified, this.phoneNumber = ss.phoneNumber, this.isAnonymous = ss.isAnonymous, this.tenantId = ss.tenantId, this.providerData = ss.providerData.map((ss => Object.assign({}, ss))), this.metadata._copy(ss.metadata), this.stsTokenManager._assign(ss.stsTokenManager))
          }
          _clone(ss) {
            const Ms = new YM(Object.assign(Object.assign({}, this), {
              auth: ss,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Ms.metadata._copy(this.metadata), Ms
          }
          _onReload(ss) {
            cs(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ss, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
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
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              qs = !1;
            ss.idToken && ss.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ss), qs = !0), Ms && await MM(this), await this.auth._persistUserIfCurrent(this), qs && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ss = await this.getIdToken();
            return await rs(this, async function(ss, Ms) {
              return As(ss, "POST", "/v1/accounts:delete", Ms)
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
          static _fromJSON(ss, Ms) {
            var qs, Ps, as, Ys, bs, gs, vs, Fs;
            const zs = null !== (qs = Ms.displayName) && void 0 !== qs ? qs : void 0,
              Xs = null !== (Ps = Ms.email) && void 0 !== Ps ? Ps : void 0,
              ds = null !== (as = Ms.phoneNumber) && void 0 !== as ? as : void 0,
              os = null !== (Ys = Ms.photoURL) && void 0 !== Ys ? Ys : void 0,
              Bs = null !== (bs = Ms.tenantId) && void 0 !== bs ? bs : void 0,
              Os = null !== (gs = Ms._redirectEventId) && void 0 !== gs ? gs : void 0,
              is = null !== (vs = Ms.createdAt) && void 0 !== vs ? vs : void 0,
              Ds = null !== (Fs = Ms.lastLoginAt) && void 0 !== Fs ? Fs : void 0,
              {
                uid: ts,
                emailVerified: Gs,
                isAnonymous: Zs,
                providerData: Us,
                stsTokenManager: Qs
              } = Ms;
            cs(ts && Qs, ss, "internal-error");
            const Ws = PM.fromJSON(this.name, Qs);
            cs("string" === typeof ts, ss, "internal-error"), aM(zs, ss.name), aM(Xs, ss.name), cs("boolean" === typeof Gs, ss, "internal-error"), cs("boolean" === typeof Zs, ss, "internal-error"), aM(ds, ss.name), aM(os, ss.name), aM(Bs, ss.name), aM(Os, ss.name), aM(is, ss.name), aM(Ds, ss.name);
            const Es = new YM({
              uid: ts,
              auth: ss,
              email: Xs,
              emailVerified: Gs,
              displayName: zs,
              isAnonymous: Zs,
              photoURL: os,
              phoneNumber: ds,
              tenantId: Bs,
              stsTokenManager: Ws,
              createdAt: is,
              lastLoginAt: Ds
            });
            return Us && Array.isArray(Us) && (Es.providerData = Us.map((ss => Object.assign({}, ss)))), Os && (Es._redirectEventId = Os), Es
          }
          static async _fromIdTokenResponse(ss, Ms) {
            let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Ps = new PM;
            Ps.updateFromServerResponse(Ms);
            const as = new YM({
              uid: Ms.localId,
              auth: ss,
              stsTokenManager: Ps,
              isAnonymous: qs
            });
            return await MM(as), as
          }
        }
        const bM = new Map;

        function gM(ss) {
          ps(ss instanceof Function, "Expected a class definition");
          let Ms = bM.get(ss);
          return Ms ? (ps(Ms instanceof ss, "Instance stored in cache mismatched with class"), Ms) : (Ms = new ss, bM.set(ss, Ms), Ms)
        }
        class vM {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ss, Ms) {
            this.storage[ss] = Ms
          }
          async _get(ss) {
            const Ms = this.storage[ss];
            return void 0 === Ms ? null : Ms
          }
          async _remove(ss) {
            delete this.storage[ss]
          }
          _addListener(ss, Ms) {}
          _removeListener(ss, Ms) {}
        }
        vM.type = "NONE";
        const FM = vM;

        function zM(ss, Ms, qs) {
          return `firebase:${ss}:${Ms}:${qs}`
        }
        class XM {
          constructor(ss, Ms, qs) {
            this.persistence = ss, this.auth = Ms, this.userKey = qs;
            const {
              config: Ps,
              name: as
            } = this.auth;
            this.fullUserKey = zM(this.userKey, Ps.apiKey, as), this.fullPersistenceKey = zM("persistence", Ps.apiKey, as), this.boundEventHandler = Ms._onStorageEvent.bind(Ms), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ss) {
            return this.persistence._set(this.fullUserKey, ss.toJSON())
          }
          async getCurrentUser() {
            const ss = await this.persistence._get(this.fullUserKey);
            return ss ? YM._fromJSON(this.auth, ss) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ss) {
            if (this.persistence === ss) return;
            const Ms = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ss, Ms ? this.setCurrentUser(Ms) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ss, Ms) {
            let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Ms.length) return new XM(gM(FM), ss, qs);
            const Ps = (await Promise.all(Ms.map((async ss => {
              if (await ss._isAvailable()) return ss
            })))).filter((ss => ss));
            let as = Ps[0] || gM(FM);
            const Ys = zM(qs, ss.config.apiKey, ss.name);
            let bs = null;
            for (const Fs of Ms) try {
              const Ms = await Fs._get(Ys);
              if (Ms) {
                const qs = YM._fromJSON(ss, Ms);
                Fs !== as && (bs = qs), as = Fs;
                break
              }
            } catch (vs) {}
            const gs = Ps.filter((ss => ss._shouldAllowMigration));
            return as._shouldAllowMigration && gs.length ? (as = gs[0], bs && await as._set(Ys, bs.toJSON()), await Promise.all(Ms.map((async ss => {
              if (ss !== as) try {
                await ss._remove(Ys)
              } catch (vs) {}
            }))), new XM(as, ss, qs)) : new XM(as, ss, qs)
          }
        }

        function dM(ss) {
          const Ms = ss.toLowerCase();
          if (Ms.includes("opera/") || Ms.includes("opr/") || Ms.includes("opios/")) return "Opera";
          if (JM(Ms)) return "IEMobile";
          if (Ms.includes("msie") || Ms.includes("trident/")) return "IE";
          if (Ms.includes("edge/")) return "Edge";
          if (oM(Ms)) return "Firefox";
          if (Ms.includes("silk/")) return "Silk";
          if (DM(Ms)) return "Blackberry";
          if (tM(Ms)) return "Webos";
          if (BM(Ms)) return "Safari";
          if ((Ms.includes("chrome/") || OM(Ms)) && !Ms.includes("edge/")) return "Chrome";
          if (iM(Ms)) return "Android";
          {
            const Ms = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              qs = ss.match(Ms);
            if (2 === (null === qs || void 0 === qs ? void 0 : qs.length)) return qs[1]
          }
          return "Other"
        }

        function oM() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ps.I)();
          return /firefox\//i.test(ss)
        }

        function BM() {
          const ss = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ps.I)()).toLowerCase();
          return ss.includes("safari/") && !ss.includes("chrome/") && !ss.includes("crios/") && !ss.includes("android")
        }

        function OM() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ps.I)();
          return /crios\//i.test(ss)
        }

        function JM() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ps.I)();
          return /iemobile/i.test(ss)
        }

        function iM() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ps.I)();
          return /android/i.test(ss)
        }

        function DM() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ps.I)();
          return /blackberry/i.test(ss)
        }

        function tM() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ps.I)();
          return /webos/i.test(ss)
        }

        function GM() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ps.I)();
          return /iphone|ipad|ipod/i.test(ss) || /macintosh/i.test(ss) && /mobile/i.test(ss)
        }

        function ZM() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ps.I)();
          return GM(ss) || iM(ss) || tM(ss) || DM(ss) || /windows phone/i.test(ss) || JM(ss)
        }

        function UM(ss) {
          let Ms, qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ss) {
            case "Browser":
              Ms = dM((0, Ps.I)());
              break;
            case "Worker":
              Ms = `${dM((0,Ps.I)())}-${ss}`;
              break;
            default:
              Ms = ss
          }
          const Ys = qs.length ? qs.join(",") : "FirebaseCore-web";
          return `${Ms}/JsCore/${as.g}/${Ys}`
        }
        async function QM(ss, Ms) {
          return As(ss, "GET", "/v2/recaptchaConfig", ls(ss, Ms))
        }

        function WM(ss) {
          return void 0 !== ss && void 0 !== ss.getResponse
        }

        function EM(ss) {
          return void 0 !== ss && void 0 !== ss.enterprise
        }
        class cM {
          constructor(ss) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ss.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ss.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ss.recaptchaEnforcementState.some((ss => "EMAIL_PASSWORD_PROVIDER" === ss.provider && "OFF" !== ss.enforcementState))
          }
        }

        function SM(ss) {
          return new Promise(((Ms, qs) => {
            const Ps = document.createElement("script");
            Ps.setAttribute("src", ss), Ps.onload = Ms, Ps.onerror = ss => {
                const Ms = Us("internal-error");
                Ms.customData = ss, qs(Ms)
              }, Ps.type = "text/javascript", Ps.charset = "UTF-8",
              function() {
                var ss, Ms;
                return null !== (Ms = null === (ss = document.getElementsByTagName("head")) || void 0 === ss ? void 0 : ss[0]) && void 0 !== Ms ? Ms : document
              }().appendChild(Ps)
          }))
        }

        function pM(ss) {
          return `__${ss}${Math.floor(1e6*Math.random())}`
        }
        class HM {
          constructor(ss) {
            this.type = "recaptcha-enterprise", this.auth = kM(ss)
          }
          async verify() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function qs(Ms, qs, Ps) {
              const as = window.grecaptcha;
              EM(as) ? as.enterprise.ready((() => {
                as.enterprise.execute(Ms, {
                  action: ss
                }).then((ss => {
                  qs(ss)
                })).catch((() => {
                  qs("NO_RECAPTCHA")
                }))
              })) : Ps(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ss, Ps) => {
              (async function(ss) {
                if (!Ms) {
                  if (null == ss.tenantId && null != ss._agentRecaptchaConfig) return ss._agentRecaptchaConfig.siteKey;
                  if (null != ss.tenantId && void 0 !== ss._tenantRecaptchaConfigs[ss.tenantId]) return ss._tenantRecaptchaConfigs[ss.tenantId].siteKey
                }
                return new Promise((async (Ms, qs) => {
                  QM(ss, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Ps => {
                    if (void 0 !== Ps.recaptchaKey) {
                      const qs = new cM(Ps);
                      return null == ss.tenantId ? ss._agentRecaptchaConfig = qs : ss._tenantRecaptchaConfigs[ss.tenantId] = qs, Ms(qs.siteKey)
                    }
                    qs(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ss => {
                    qs(ss)
                  }))
                }))
              })(this.auth).then((as => {
                if (!Ms && EM(window.grecaptcha)) qs(as, ss, Ps);
                else {
                  if ("undefined" === typeof window) return void Ps(new Error("RecaptchaVerifier is only supported in browser"));
                  SM("https://www.google.com/recaptcha/enterprise.js?render=" + as).then((() => {
                    qs(as, ss, Ps)
                  })).catch((ss => {
                    Ps(ss)
                  }))
                }
              })).catch((ss => {
                Ps(ss)
              }))
            }))
          }
        }
        async function KM(ss, Ms, qs) {
          let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const as = new HM(ss);
          let Ys;
          try {
            Ys = await as.verify(qs)
          } catch (gs) {
            Ys = await as.verify(qs, !0)
          }
          const bs = Object.assign({}, Ms);
          return Ps ? Object.assign(bs, {
            captchaResp: Ys
          }) : Object.assign(bs, {
            captchaResponse: Ys
          }), Object.assign(bs, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(bs, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), bs
        }
        class nM {
          constructor(ss) {
            this.auth = ss, this.queue = []
          }
          pushCallback(ss, Ms) {
            const qs = Ms => new Promise(((qs, Ps) => {
              try {
                qs(ss(Ms))
              } catch (as) {
                Ps(as)
              }
            }));
            qs.onAbort = Ms, this.queue.push(qs);
            const Ps = this.queue.length - 1;
            return () => {
              this.queue[Ps] = () => Promise.resolve()
            }
          }
          async runMiddleware(ss) {
            if (this.auth.currentUser === ss) return;
            const Ms = [];
            try {
              for (const qs of this.queue) await qs(ss), qs.onAbort && Ms.push(qs.onAbort)
            } catch (qs) {
              Ms.reverse();
              for (const ss of Ms) try {
                ss()
              } catch (Ps) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === qs || void 0 === qs ? void 0 : qs.message
              })
            }
          }
        }
        class IM {
          constructor(ss, Ms, qs, Ps) {
            this.app = ss, this.heartbeatServiceProvider = Ms, this.appCheckServiceProvider = qs, this.config = Ps, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new xM(this), this.idTokenSubscription = new xM(this), this.beforeStateQueue = new nM(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = is, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ss.name, this.clientVersion = Ps.sdkClientVersion
          }
          _initializeWithPersistence(ss, Ms) {
            return Ms && (this._popupRedirectResolver = gM(Ms)), this._initializationPromise = this.queue((async () => {
              var qs, Ps;
              if (!this._deleted && (this.persistenceManager = await XM.create(this, ss), !this._deleted)) {
                if (null === (qs = this._popupRedirectResolver) || void 0 === qs ? void 0 : qs._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (as) {}
                await this.initializeCurrentUser(Ms), this.lastNotifiedUid = (null === (Ps = this.currentUser) || void 0 === Ps ? void 0 : Ps.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ss = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ss ? this.currentUser && ss && this.currentUser.uid === ss.uid ? (this._currentUser._assign(ss), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ss, !0) : void 0
          }
          async initializeCurrentUser(ss) {
            var Ms;
            const qs = await this.assertedPersistence.getCurrentUser();
            let Ps = qs,
              as = !1;
            if (ss && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const qs = null === (Ms = this.redirectUser) || void 0 === Ms ? void 0 : Ms._redirectEventId,
                Ys = null === Ps || void 0 === Ps ? void 0 : Ps._redirectEventId,
                bs = await this.tryRedirectSignIn(ss);
              qs && qs !== Ys || !(null === bs || void 0 === bs ? void 0 : bs.user) || (Ps = bs.user, as = !0)
            }
            if (!Ps) return this.directlySetCurrentUser(null);
            if (!Ps._redirectEventId) {
              if (as) try {
                await this.beforeStateQueue.runMiddleware(Ps)
              } catch (Ys) {
                Ps = qs, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Ys)))
              }
              return Ps ? this.reloadAndSetCurrentUserOrClear(Ps) : this.directlySetCurrentUser(null)
            }
            return cs(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Ps._redirectEventId ? this.directlySetCurrentUser(Ps) : this.reloadAndSetCurrentUserOrClear(Ps)
          }
          async tryRedirectSignIn(ss) {
            let Ms = null;
            try {
              Ms = await this._popupRedirectResolver._completeRedirectFn(this, ss, !0)
            } catch (qs) {
              await this._setRedirectUser(null)
            }
            return Ms
          }
          async reloadAndSetCurrentUserOrClear(ss) {
            try {
              await MM(ss)
            } catch (Ms) {
              if ("auth/network-request-failed" !== (null === Ms || void 0 === Ms ? void 0 : Ms.code)) return this.directlySetCurrentUser(null)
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
            const Ms = ss ? (0, Ps.G)(ss) : null;
            return Ms && cs(Ms.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Ms && Ms._clone(this))
          }
          async _updateCurrentUser(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ss && cs(this.tenantId === ss.tenantId, this, "tenant-id-mismatch"), Ms || await this.beforeStateQueue.runMiddleware(ss), this.queue((async () => {
              await this.directlySetCurrentUser(ss), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ss) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(gM(ss))
            }))
          }
          async initializeRecaptchaConfig() {
            const ss = await QM(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Ms = new cM(ss);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Ms : this._tenantRecaptchaConfigs[this.tenantId] = Ms, Ms.emailPasswordEnabled) {
              new HM(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ss) {
            this._errorFactory = new Ps.e("auth", "Firebase", ss())
          }
          onAuthStateChanged(ss, Ms, qs) {
            return this.registerStateListener(this.authStateSubscription, ss, Ms, qs)
          }
          beforeAuthStateChanged(ss, Ms) {
            return this.beforeStateQueue.pushCallback(ss, Ms)
          }
          onIdTokenChanged(ss, Ms, qs) {
            return this.registerStateListener(this.idTokenSubscription, ss, Ms, qs)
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
          async _setRedirectUser(ss, Ms) {
            const qs = await this.getOrInitRedirectPersistenceManager(Ms);
            return null === ss ? qs.removeCurrentUser() : qs.setCurrentUser(ss)
          }
          async getOrInitRedirectPersistenceManager(ss) {
            if (!this.redirectPersistenceManager) {
              const Ms = ss && gM(ss) || this._popupRedirectResolver;
              cs(Ms, this, "argument-error"), this.redirectPersistenceManager = await XM.create(this, [gM(Ms._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ss) {
            var Ms, qs;
            return this._isInitialized && await this.queue((async () => {})), (null === (Ms = this._currentUser) || void 0 === Ms ? void 0 : Ms._redirectEventId) === ss ? this._currentUser : (null === (qs = this.redirectUser) || void 0 === qs ? void 0 : qs._redirectEventId) === ss ? this.redirectUser : null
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
            var ss, Ms;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const qs = null !== (Ms = null === (ss = this.currentUser) || void 0 === ss ? void 0 : ss.uid) && void 0 !== Ms ? Ms : null;
            this.lastNotifiedUid !== qs && (this.lastNotifiedUid = qs, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ss, Ms, qs, Ps) {
            if (this._deleted) return () => {};
            const as = "function" === typeof Ms ? Ms : Ms.next.bind(Ms),
              Ys = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return cs(Ys, this, "internal-error"), Ys.then((() => as(this.currentUser))), "function" === typeof Ms ? ss.addObserver(Ms, qs, Ps) : ss.addObserver(Ms)
          }
          async directlySetCurrentUser(ss) {
            this.currentUser && this.currentUser !== ss && this._currentUser._stopProactiveRefresh(), ss && this.isProactiveRefreshEnabled && ss._startProactiveRefresh(), this.currentUser = ss, ss ? await this.assertedPersistence.setCurrentUser(ss) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ss) {
            return this.operations = this.operations.then(ss, ss), this.operations
          }
          get assertedPersistence() {
            return cs(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ss) {
            ss && !this.frameworks.includes(ss) && (this.frameworks.push(ss), this.frameworks.sort(), this.clientVersion = UM(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ss;
            const Ms = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Ms["X-Firebase-gmpid"] = this.app.options.appId);
            const qs = await (null === (ss = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ss ? void 0 : ss.getHeartbeatsHeader());
            qs && (Ms["X-Firebase-Client"] = qs);
            const Ps = await this._getAppCheckToken();
            return Ps && (Ms["X-Firebase-AppCheck"] = Ps), Ms
          }
          async _getAppCheckToken() {
            var ss;
            const Ms = await (null === (ss = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ss ? void 0 : ss.getToken());
            return (null === Ms || void 0 === Ms ? void 0 : Ms.error) && function(ss) {
              if (ts.logLevel <= bs.d.WARN) {
                for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
                ts.warn(`Auth (${as.g}): ${ss}`, ...qs)
              }
            }(`Error while retrieving App Check token: ${Ms.error}`), null === Ms || void 0 === Ms ? void 0 : Ms.token
          }
        }

        function kM(ss) {
          return (0, Ps.G)(ss)
        }
        class xM {
          constructor(ss) {
            this.auth = ss, this.observer = null, this.addObserver = (0, Ps.u)((ss => this.observer = ss))
          }
          get next() {
            return cs(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function LM(ss, Ms) {
          const qs = (0, as.v)(ss, "auth");
          if (qs.isInitialized()) {
            const ss = qs.getImmediate(),
              as = qs.getOptions();
            if ((0, Ps.y)(as, null !== Ms && void 0 !== Ms ? Ms : {})) return ss;
            Zs(ss, "already-initialized")
          }
          return qs.initialize({
            options: Ms
          })
        }

        function TM(ss, Ms, qs) {
          const Ps = kM(ss);
          cs(Ps._canInitEmulator, Ps, "emulator-config-failed"), cs(/^https?:\/\//.test(Ms), Ps, "invalid-emulator-scheme");
          const as = !!(null === qs || void 0 === qs ? void 0 : qs.disableWarnings),
            Ys = lM(Ms),
            {
              host: bs,
              port: gs
            } = function(ss) {
              const Ms = lM(ss),
                qs = /(\/\/)?([^?#/]+)/.exec(ss.substr(Ms.length));
              if (!qs) return {
                host: "",
                port: null
              };
              const Ps = qs[2].split("@").pop() || "",
                as = /^(\[[^\]]+\])(:|$)/.exec(Ps);
              if (as) {
                const ss = as[1];
                return {
                  host: ss,
                  port: AM(Ps.substr(ss.length + 1))
                }
              } {
                const [ss, Ms] = Ps.split(":");
                return {
                  host: ss,
                  port: AM(Ms)
                }
              }
            }(Ms),
            vs = null === gs ? "" : `:${gs}`;
          Ps.config.emulator = {
            url: `${Ys}//${bs}${vs}/`
          }, Ps.settings.appVerificationDisabledForTesting = !0, Ps.emulatorConfig = Object.freeze({
            host: bs,
            port: gs,
            protocol: Ys.replace(":", ""),
            options: Object.freeze({
              disableWarnings: as
            })
          }), as || function() {
            function ss() {
              const ss = document.createElement("p"),
                Ms = ss.style;
              ss.innerText = "Running in emulator mode. Do not use with production credentials.", Ms.position = "fixed", Ms.width = "100%", Ms.backgroundColor = "#ffffff", Ms.border = ".1em solid #000000", Ms.color = "#b50000", Ms.bottom = "0px", Ms.left = "0px", Ms.margin = "0px", Ms.zIndex = "10000", Ms.textAlign = "center", ss.classList.add("firebase-emulator-warning"), document.body.appendChild(ss)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ss) : ss())
          }()
        }

        function lM(ss) {
          const Ms = ss.indexOf(":");
          return Ms < 0 ? "" : ss.substr(0, Ms + 1)
        }

        function AM(ss) {
          if (!ss) return null;
          const Ms = Number(ss);
          return isNaN(Ms) ? null : Ms
        }
        class fM {
          constructor(ss, Ms) {
            this.providerId = ss, this.signInMethod = Ms
          }
          toJSON() {
            return Ss("not implemented")
          }
          _getIdTokenResponse(ss) {
            return Ss("not implemented")
          }
          _linkToIdToken(ss, Ms) {
            return Ss("not implemented")
          }
          _getReauthenticationResolver(ss) {
            return Ss("not implemented")
          }
        }
        async function RM(ss, Ms) {
          return As(ss, "POST", "/v1/accounts:resetPassword", ls(ss, Ms))
        }
        async function yM(ss, Ms) {
          return As(ss, "POST", "/v1/accounts:update", Ms)
        }
        async function CM(ss, Ms) {
          return Rs(ss, "POST", "/v1/accounts:signInWithPassword", ls(ss, Ms))
        }
        async function eM(ss, Ms) {
          return As(ss, "POST", "/v1/accounts:sendOobCode", ls(ss, Ms))
        }
        async function hM(ss, Ms) {
          return eM(ss, Ms)
        }
        async function NM(ss, Ms) {
          return eM(ss, Ms)
        }
        class uM extends fM {
          constructor(ss, Ms, qs) {
            let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", qs), this._email = ss, this._password = Ms, this._tenantId = Ps
          }
          static _fromEmailAndPassword(ss, Ms) {
            return new uM(ss, Ms, "password")
          }
          static _fromEmailAndCode(ss, Ms) {
            return new uM(ss, Ms, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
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
            const Ms = "string" === typeof ss ? JSON.parse(ss) : ss;
            if ((null === Ms || void 0 === Ms ? void 0 : Ms.email) && (null === Ms || void 0 === Ms ? void 0 : Ms.password)) {
              if ("password" === Ms.signInMethod) return this._fromEmailAndPassword(Ms.email, Ms.password);
              if ("emailLink" === Ms.signInMethod) return this._fromEmailAndCode(Ms.email, Ms.password, Ms.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ss) {
            var Ms;
            switch (this.signInMethod) {
              case "password":
                const qs = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Ms = ss._getRecaptchaConfig()) || void 0 === Ms ? void 0 : Ms.emailPasswordEnabled) {
                  const Ms = await KM(ss, qs, "signInWithPassword");
                  return CM(ss, Ms)
                }
                return CM(ss, qs).catch((async Ms => {
                  if ("auth/missing-recaptcha-token" === Ms.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Ms = await KM(ss, qs, "signInWithPassword");
                    return CM(ss, Ms)
                  }
                  return Promise.reject(Ms)
                }));
              case "emailLink":
                return async function(ss, Ms) {
                  return Rs(ss, "POST", "/v1/accounts:signInWithEmailLink", ls(ss, Ms))
                }(ss, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Zs(ss, "internal-error")
            }
          }
          async _linkToIdToken(ss, Ms) {
            switch (this.signInMethod) {
              case "password":
                return yM(ss, {
                  idToken: Ms,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ss, Ms) {
                  return Rs(ss, "POST", "/v1/accounts:signInWithEmailLink", ls(ss, Ms))
                }(ss, {
                  idToken: Ms,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Zs(ss, "internal-error")
            }
          }
          _getReauthenticationResolver(ss) {
            return this._getIdTokenResponse(ss)
          }
        }
        async function VM(ss, Ms) {
          return Rs(ss, "POST", "/v1/accounts:signInWithIdp", ls(ss, Ms))
        }
        class wM extends fM {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ss) {
            const Ms = new wM(ss.providerId, ss.signInMethod);
            return ss.idToken || ss.accessToken ? (ss.idToken && (Ms.idToken = ss.idToken), ss.accessToken && (Ms.accessToken = ss.accessToken), ss.nonce && !ss.pendingToken && (Ms.nonce = ss.nonce), ss.pendingToken && (Ms.pendingToken = ss.pendingToken)) : ss.oauthToken && ss.oauthTokenSecret ? (Ms.accessToken = ss.oauthToken, Ms.secret = ss.oauthTokenSecret) : Zs("argument-error"), Ms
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
            const Ms = "string" === typeof ss ? JSON.parse(ss) : ss,
              {
                providerId: qs,
                signInMethod: Ps
              } = Ms,
              as = Ys(Ms, ["providerId", "signInMethod"]);
            if (!qs || !Ps) return null;
            const bs = new wM(qs, Ps);
            return bs.idToken = as.idToken || void 0, bs.accessToken = as.accessToken || void 0, bs.secret = as.secret, bs.nonce = as.nonce, bs.pendingToken = as.pendingToken || null, bs
          }
          _getIdTokenResponse(ss) {
            return VM(ss, this.buildRequest())
          }
          _linkToIdToken(ss, Ms) {
            const qs = this.buildRequest();
            return qs.idToken = Ms, VM(ss, qs)
          }
          _getReauthenticationResolver(ss) {
            const Ms = this.buildRequest();
            return Ms.autoCreate = !1, VM(ss, Ms)
          }
          buildRequest() {
            const ss = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ss.pendingToken = this.pendingToken;
            else {
              const Ms = {};
              this.idToken && (Ms.id_token = this.idToken), this.accessToken && (Ms.access_token = this.accessToken), this.secret && (Ms.oauth_token_secret = this.secret), Ms.providerId = this.providerId, this.nonce && !this.pendingToken && (Ms.nonce = this.nonce), ss.postBody = (0, Ps.X)(Ms)
            }
            return ss
          }
        }
        const rM = {
          USER_NOT_FOUND: "user-not-found"
        };
        class jM extends fM {
          constructor(ss) {
            super("phone", "phone"), this.params = ss
          }
          static _fromVerification(ss, Ms) {
            return new jM({
              verificationId: ss,
              verificationCode: Ms
            })
          }
          static _fromTokenResponse(ss, Ms) {
            return new jM({
              phoneNumber: ss,
              temporaryProof: Ms
            })
          }
          _getIdTokenResponse(ss) {
            return async function(ss, Ms) {
              return Rs(ss, "POST", "/v1/accounts:signInWithPhoneNumber", ls(ss, Ms))
            }(ss, this._makeVerificationRequest())
          }
          _linkToIdToken(ss, Ms) {
            return async function(ss, Ms) {
              const qs = await Rs(ss, "POST", "/v1/accounts:signInWithPhoneNumber", ls(ss, Ms));
              if (qs.temporaryProof) throw es(ss, "account-exists-with-different-credential", qs);
              return qs
            }(ss, Object.assign({
              idToken: Ms
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ss) {
            return async function(ss, Ms) {
              return Rs(ss, "POST", "/v1/accounts:signInWithPhoneNumber", ls(ss, Object.assign(Object.assign({}, Ms), {
                operation: "REAUTH"
              })), rM)
            }(ss, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ss,
              phoneNumber: Ms,
              verificationId: qs,
              verificationCode: Ps
            } = this.params;
            return ss && Ms ? {
              temporaryProof: ss,
              phoneNumber: Ms
            } : {
              sessionInfo: qs,
              code: Ps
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
              verificationId: Ms,
              verificationCode: qs,
              phoneNumber: Ps,
              temporaryProof: as
            } = ss;
            return qs || Ms || Ps || as ? new jM({
              verificationId: Ms,
              verificationCode: qs,
              phoneNumber: Ps,
              temporaryProof: as
            }) : null
          }
        }
        class mM {
          constructor(ss) {
            var Ms, qs, as, Ys, bs, gs;
            const vs = (0, Ps.W)((0, Ps.z)(ss)),
              Fs = null !== (Ms = vs.apiKey) && void 0 !== Ms ? Ms : null,
              zs = null !== (qs = vs.oobCode) && void 0 !== qs ? qs : null,
              Xs = function(ss) {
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
              }(null !== (as = vs.mode) && void 0 !== as ? as : null);
            cs(Fs && zs && Xs, "argument-error"), this.apiKey = Fs, this.operation = Xs, this.code = zs, this.continueUrl = null !== (Ys = vs.continueUrl) && void 0 !== Ys ? Ys : null, this.languageCode = null !== (bs = vs.languageCode) && void 0 !== bs ? bs : null, this.tenantId = null !== (gs = vs.tenantId) && void 0 !== gs ? gs : null
          }
          static parseLink(ss) {
            const Ms = function(ss) {
              const Ms = (0, Ps.W)((0, Ps.z)(ss)).link,
                qs = Ms ? (0, Ps.W)((0, Ps.z)(Ms)).deep_link_id : null,
                as = (0, Ps.W)((0, Ps.z)(ss)).deep_link_id;
              return (as ? (0, Ps.W)((0, Ps.z)(as)).link : null) || as || qs || Ms || ss
            }(ss);
            try {
              return new mM(Ms)
            } catch (qs) {
              return null
            }
          }
        }

        function sq(ss) {
          return mM.parseLink(ss)
        }
        class Mq {
          constructor() {
            this.providerId = Mq.PROVIDER_ID
          }
          static credential(ss, Ms) {
            return uM._fromEmailAndPassword(ss, Ms)
          }
          static credentialWithLink(ss, Ms) {
            const qs = mM.parseLink(Ms);
            return cs(qs, "argument-error"), uM._fromEmailAndCode(ss, qs.code, qs.tenantId)
          }
        }
        Mq.PROVIDER_ID = "password", Mq.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", Mq.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class qq {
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
        class Pq extends qq {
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
        class aq extends Pq {
          static credentialFromJSON(ss) {
            const Ms = "string" === typeof ss ? JSON.parse(ss) : ss;
            return cs("providerId" in Ms && "signInMethod" in Ms, "argument-error"), wM._fromParams(Ms)
          }
          credential(ss) {
            return this._credential(Object.assign(Object.assign({}, ss), {
              nonce: ss.rawNonce
            }))
          }
          _credential(ss) {
            return cs(ss.idToken || ss.accessToken, "argument-error"), wM._fromParams(Object.assign(Object.assign({}, ss), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ss) {
            return aq.oauthCredentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return aq.oauthCredentialFromTaggedObject(ss.customData || {})
          }
          static oauthCredentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Ms
            } = ss;
            if (!Ms) return null;
            const {
              oauthIdToken: qs,
              oauthAccessToken: Ps,
              oauthTokenSecret: as,
              pendingToken: Ys,
              nonce: bs,
              providerId: gs
            } = Ms;
            if (!Ps && !as && !qs && !Ys) return null;
            if (!gs) return null;
            try {
              return new aq(gs)._credential({
                idToken: qs,
                accessToken: Ps,
                nonce: bs,
                pendingToken: Ys
              })
            } catch (vs) {
              return null
            }
          }
        }
        class Yq extends Pq {
          constructor() {
            super("facebook.com")
          }
          static credential(ss) {
            return wM._fromParams({
              providerId: Yq.PROVIDER_ID,
              signInMethod: Yq.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ss
            })
          }
          static credentialFromResult(ss) {
            return Yq.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Yq.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Ms
            } = ss;
            if (!Ms || !("oauthAccessToken" in Ms)) return null;
            if (!Ms.oauthAccessToken) return null;
            try {
              return Yq.credential(Ms.oauthAccessToken)
            } catch (qs) {
              return null
            }
          }
        }
        Yq.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Yq.PROVIDER_ID = "facebook.com";
        class bq extends Pq {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ss, Ms) {
            return wM._fromParams({
              providerId: bq.PROVIDER_ID,
              signInMethod: bq.GOOGLE_SIGN_IN_METHOD,
              idToken: ss,
              accessToken: Ms
            })
          }
          static credentialFromResult(ss) {
            return bq.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return bq.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Ms
            } = ss;
            if (!Ms) return null;
            const {
              oauthIdToken: qs,
              oauthAccessToken: Ps
            } = Ms;
            if (!qs && !Ps) return null;
            try {
              return bq.credential(qs, Ps)
            } catch (as) {
              return null
            }
          }
        }
        bq.GOOGLE_SIGN_IN_METHOD = "google.com", bq.PROVIDER_ID = "google.com";
        class gq extends Pq {
          constructor() {
            super("github.com")
          }
          static credential(ss) {
            return wM._fromParams({
              providerId: gq.PROVIDER_ID,
              signInMethod: gq.GITHUB_SIGN_IN_METHOD,
              accessToken: ss
            })
          }
          static credentialFromResult(ss) {
            return gq.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return gq.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Ms
            } = ss;
            if (!Ms || !("oauthAccessToken" in Ms)) return null;
            if (!Ms.oauthAccessToken) return null;
            try {
              return gq.credential(Ms.oauthAccessToken)
            } catch (qs) {
              return null
            }
          }
        }
        gq.GITHUB_SIGN_IN_METHOD = "github.com", gq.PROVIDER_ID = "github.com";
        class vq extends fM {
          constructor(ss, Ms) {
            super(ss, ss), this.pendingToken = Ms
          }
          _getIdTokenResponse(ss) {
            return VM(ss, this.buildRequest())
          }
          _linkToIdToken(ss, Ms) {
            const qs = this.buildRequest();
            return qs.idToken = Ms, VM(ss, qs)
          }
          _getReauthenticationResolver(ss) {
            const Ms = this.buildRequest();
            return Ms.autoCreate = !1, VM(ss, Ms)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ss) {
            const Ms = "string" === typeof ss ? JSON.parse(ss) : ss,
              {
                providerId: qs,
                signInMethod: Ps,
                pendingToken: as
              } = Ms;
            return qs && Ps && as && qs === Ps ? new vq(qs, as) : null
          }
          static _create(ss, Ms) {
            return new vq(ss, Ms)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class Fq extends qq {
          constructor(ss) {
            cs(ss.startsWith("saml."), "argument-error"), super(ss)
          }
          static credentialFromResult(ss) {
            return Fq.samlCredentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Fq.samlCredentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromJSON(ss) {
            const Ms = vq.fromJSON(ss);
            return cs(Ms, "argument-error"), Ms
          }
          static samlCredentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Ms
            } = ss;
            if (!Ms) return null;
            const {
              pendingToken: qs,
              providerId: Ps
            } = Ms;
            if (!qs || !Ps) return null;
            try {
              return vq._create(Ps, qs)
            } catch (as) {
              return null
            }
          }
        }
        class zq extends Pq {
          constructor() {
            super("twitter.com")
          }
          static credential(ss, Ms) {
            return wM._fromParams({
              providerId: zq.PROVIDER_ID,
              signInMethod: zq.TWITTER_SIGN_IN_METHOD,
              oauthToken: ss,
              oauthTokenSecret: Ms
            })
          }
          static credentialFromResult(ss) {
            return zq.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return zq.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Ms
            } = ss;
            if (!Ms) return null;
            const {
              oauthAccessToken: qs,
              oauthTokenSecret: Ps
            } = Ms;
            if (!qs || !Ps) return null;
            try {
              return zq.credential(qs, Ps)
            } catch (as) {
              return null
            }
          }
        }
        async function Xq(ss, Ms) {
          return Rs(ss, "POST", "/v1/accounts:signUp", ls(ss, Ms))
        }
        zq.TWITTER_SIGN_IN_METHOD = "twitter.com", zq.PROVIDER_ID = "twitter.com";
        class dq {
          constructor(ss) {
            this.user = ss.user, this.providerId = ss.providerId, this._tokenResponse = ss._tokenResponse, this.operationType = ss.operationType
          }
          static async _fromIdTokenResponse(ss, Ms, qs) {
            let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const as = await YM._fromIdTokenResponse(ss, qs, Ps),
              Ys = oq(qs);
            return new dq({
              user: as,
              providerId: Ys,
              _tokenResponse: qs,
              operationType: Ms
            })
          }
          static async _forOperation(ss, Ms, qs) {
            await ss._updateTokensIfNecessary(qs, !0);
            const Ps = oq(qs);
            return new dq({
              user: ss,
              providerId: Ps,
              _tokenResponse: qs,
              operationType: Ms
            })
          }
        }

        function oq(ss) {
          return ss.providerId ? ss.providerId : "phoneNumber" in ss ? "phone" : null
        }
        async function Bq(ss) {
          var Ms;
          const qs = kM(ss);
          if (await qs._initializationPromise, null === (Ms = qs.currentUser) || void 0 === Ms ? void 0 : Ms.isAnonymous) return new dq({
            user: qs.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Ps = await Xq(qs, {
              returnSecureToken: !0
            }),
            as = await dq._fromIdTokenResponse(qs, "signIn", Ps, !0);
          return await qs._updateCurrentUser(as.user), as
        }
        class Oq extends Ps.h {
          constructor(ss, Ms, qs, Ps) {
            var as;
            super(Ms.code, Ms.message), this.operationType = qs, this.user = Ps, Object.setPrototypeOf(this, Oq.prototype), this.customData = {
              appName: ss.name,
              tenantId: null !== (as = ss.tenantId) && void 0 !== as ? as : void 0,
              _serverResponse: Ms.customData._serverResponse,
              operationType: qs
            }
          }
          static _fromErrorAndOperation(ss, Ms, qs, Ps) {
            return new Oq(ss, Ms, qs, Ps)
          }
        }

        function Jq(ss, Ms, qs, Ps) {
          return ("reauthenticate" === Ms ? qs._getReauthenticationResolver(ss) : qs._getIdTokenResponse(ss)).catch((qs => {
            if ("auth/multi-factor-auth-required" === qs.code) throw Oq._fromErrorAndOperation(ss, qs, Ms, Ps);
            throw qs
          }))
        }

        function iq(ss) {
          return new Set(ss.map((ss => {
            let {
              providerId: Ms
            } = ss;
            return Ms
          })).filter((ss => !!ss)))
        }
        async function Dq(ss, Ms) {
          const qs = (0, Ps.G)(ss);
          await Gq(!0, qs, Ms);
          const {
            providerUserInfo: as
          } = await async function(ss, Ms) {
            return As(ss, "POST", "/v1/accounts:update", Ms)
          }(qs.auth, {
            idToken: await qs.getIdToken(),
            deleteProvider: [Ms]
          }), Ys = iq(as || []);
          return qs.providerData = qs.providerData.filter((ss => Ys.has(ss.providerId))), Ys.has("phone") || (qs.phoneNumber = null), await qs.auth._persistUserIfCurrent(qs), qs
        }
        async function tq(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Ps = await rs(ss, Ms._linkToIdToken(ss.auth, await ss.getIdToken()), qs);
          return dq._forOperation(ss, "link", Ps)
        }
        async function Gq(ss, Ms, qs) {
          await MM(Ms);
          const Ps = !1 === ss ? "provider-already-linked" : "no-such-provider";
          cs(iq(Ms.providerData).has(qs) === ss, Ms.auth, Ps)
        }
        async function Zq(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Ps
          } = ss, as = "reauthenticate";
          try {
            const Ys = await rs(ss, Jq(Ps, as, Ms, ss), qs);
            cs(Ys.idToken, Ps, "internal-error");
            const bs = ws(Ys.idToken);
            cs(bs, Ps, "internal-error");
            const {
              sub: gs
            } = bs;
            return cs(ss.uid === gs, Ps, "user-mismatch"), dq._forOperation(ss, as, Ys)
          } catch (Ys) {
            throw "auth/user-not-found" === (null === Ys || void 0 === Ys ? void 0 : Ys.code) && Zs(Ps, "user-mismatch"), Ys
          }
        }
        async function Uq(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Ps = "signIn",
            as = await Jq(ss, Ps, Ms),
            Ys = await dq._fromIdTokenResponse(ss, Ps, as);
          return qs || await ss._updateCurrentUser(Ys.user), Ys
        }
        async function Qq(ss, Ms) {
          return Uq(kM(ss), Ms)
        }
        async function Wq(ss, Ms) {
          const qs = (0, Ps.G)(ss);
          return await Gq(!1, qs, Ms.providerId), tq(qs, Ms)
        }
        async function Eq(ss, Ms) {
          return Zq((0, Ps.G)(ss), Ms)
        }
        async function cq(ss, Ms) {
          const qs = kM(ss),
            Ps = await async function(ss, Ms) {
              return Rs(ss, "POST", "/v1/accounts:signInWithCustomToken", ls(ss, Ms))
            }(qs, {
              token: Ms,
              returnSecureToken: !0
            }), as = await dq._fromIdTokenResponse(qs, "signIn", Ps);
          return await qs._updateCurrentUser(as.user), as
        }
        class Sq {
          constructor(ss, Ms) {
            this.factorId = ss, this.uid = Ms.mfaEnrollmentId, this.enrollmentTime = new Date(Ms.enrolledAt).toUTCString(), this.displayName = Ms.displayName
          }
          static _fromServerResponse(ss, Ms) {
            return "phoneInfo" in Ms ? pq._fromServerResponse(ss, Ms) : "totpInfo" in Ms ? Hq._fromServerResponse(ss, Ms) : Zs(ss, "internal-error")
          }
        }
        class pq extends Sq {
          constructor(ss) {
            super("phone", ss), this.phoneNumber = ss.phoneInfo
          }
          static _fromServerResponse(ss, Ms) {
            return new pq(Ms)
          }
        }
        class Hq extends Sq {
          constructor(ss) {
            super("totp", ss)
          }
          static _fromServerResponse(ss, Ms) {
            return new Hq(Ms)
          }
        }

        function Kq(ss, Ms, qs) {
          var Ps;
          cs((null === (Ps = qs.url) || void 0 === Ps ? void 0 : Ps.length) > 0, ss, "invalid-continue-uri"), cs("undefined" === typeof qs.dynamicLinkDomain || qs.dynamicLinkDomain.length > 0, ss, "invalid-dynamic-link-domain"), Ms.continueUrl = qs.url, Ms.dynamicLinkDomain = qs.dynamicLinkDomain, Ms.canHandleCodeInApp = qs.handleCodeInApp, qs.iOS && (cs(qs.iOS.bundleId.length > 0, ss, "missing-ios-bundle-id"), Ms.iOSBundleId = qs.iOS.bundleId), qs.android && (cs(qs.android.packageName.length > 0, ss, "missing-android-pkg-name"), Ms.androidInstallApp = qs.android.installApp, Ms.androidMinimumVersionCode = qs.android.minimumVersion, Ms.androidPackageName = qs.android.packageName)
        }
        async function nq(ss, Ms, qs) {
          var Ps;
          const as = kM(ss),
            Ys = {
              requestType: "PASSWORD_RESET",
              email: Ms,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Ps = as._getRecaptchaConfig()) || void 0 === Ps ? void 0 : Ps.emailPasswordEnabled) {
            const ss = await KM(as, Ys, "getOobCode", !0);
            qs && Kq(as, ss, qs), await hM(as, ss)
          } else qs && Kq(as, Ys, qs), await hM(as, Ys).catch((async ss => {
            if ("auth/missing-recaptcha-token" !== ss.code) return Promise.reject(ss);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ss = await KM(as, Ys, "getOobCode", !0);
              qs && Kq(as, ss, qs), await hM(as, ss)
            }
          }))
        }
        async function Iq(ss, Ms, qs) {
          await RM((0, Ps.G)(ss), {
            oobCode: Ms,
            newPassword: qs
          })
        }
        async function kq(ss, Ms) {
          await async function(ss, Ms) {
            return As(ss, "POST", "/v1/accounts:update", ls(ss, Ms))
          }((0, Ps.G)(ss), {
            oobCode: Ms
          })
        }
        async function xq(ss, Ms) {
          const qs = (0, Ps.G)(ss),
            as = await RM(qs, {
              oobCode: Ms
            }),
            Ys = as.requestType;
          switch (cs(Ys, qs, "internal-error"), Ys) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              cs(as.newEmail, qs, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              cs(as.mfaInfo, qs, "internal-error");
            default:
              cs(as.email, qs, "internal-error")
          }
          let bs = null;
          return as.mfaInfo && (bs = Sq._fromServerResponse(kM(qs), as.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === as.requestType ? as.newEmail : as.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === as.requestType ? as.email : as.newEmail) || null,
              multiFactorInfo: bs
            },
            operation: Ys
          }
        }
        async function Lq(ss, Ms) {
          const {
            data: qs
          } = await xq((0, Ps.G)(ss), Ms);
          return qs.email
        }
        async function Tq(ss, Ms, qs) {
          var Ps;
          const as = kM(ss),
            Ys = {
              returnSecureToken: !0,
              email: Ms,
              password: qs,
              clientType: "CLIENT_TYPE_WEB"
            };
          let bs;
          if (null === (Ps = as._getRecaptchaConfig()) || void 0 === Ps ? void 0 : Ps.emailPasswordEnabled) {
            const ss = await KM(as, Ys, "signUpPassword");
            bs = Xq(as, ss)
          } else bs = Xq(as, Ys).catch((async ss => {
            if ("auth/missing-recaptcha-token" === ss.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ss = await KM(as, Ys, "signUpPassword");
              return Xq(as, ss)
            }
            return Promise.reject(ss)
          }));
          const gs = await bs.catch((ss => Promise.reject(ss))),
            vs = await dq._fromIdTokenResponse(as, "signIn", gs);
          return await as._updateCurrentUser(vs.user), vs
        }

        function lq(ss, Ms, qs) {
          return Qq((0, Ps.G)(ss), Mq.credential(Ms, qs))
        }
        async function Aq(ss, Ms, qs) {
          var Ps;
          const as = kM(ss),
            Ys = {
              requestType: "EMAIL_SIGNIN",
              email: Ms,
              clientType: "CLIENT_TYPE_WEB"
            };

          function bs(ss, Ms) {
            cs(Ms.handleCodeInApp, as, "argument-error"), Ms && Kq(as, ss, Ms)
          }
          if (null === (Ps = as._getRecaptchaConfig()) || void 0 === Ps ? void 0 : Ps.emailPasswordEnabled) {
            const ss = await KM(as, Ys, "getOobCode", !0);
            bs(ss, qs), await NM(as, ss)
          } else bs(Ys, qs), await NM(as, Ys).catch((async ss => {
            if ("auth/missing-recaptcha-token" !== ss.code) return Promise.reject(ss);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ss = await KM(as, Ys, "getOobCode", !0);
              bs(ss, qs), await NM(as, ss)
            }
          }))
        }

        function fq(ss, Ms) {
          const qs = mM.parseLink(Ms);
          return "EMAIL_SIGNIN" === (null === qs || void 0 === qs ? void 0 : qs.operation)
        }
        async function Rq(ss, Ms, qs) {
          const as = (0, Ps.G)(ss),
            Ys = Mq.credentialWithLink(Ms, qs || Hs());
          return cs(Ys._tenantId === (as.tenantId || null), as, "tenant-id-mismatch"), Qq(as, Ys)
        }
        async function yq(ss, Ms) {
          const qs = {
              identifier: Ms,
              continueUri: Ks() ? Hs() : "http://localhost"
            },
            {
              signinMethods: as
            } = await async function(ss, Ms) {
              return As(ss, "POST", "/v1/accounts:createAuthUri", ls(ss, Ms))
            }((0, Ps.G)(ss), qs);
          return as || []
        }
        async function Cq(ss, Ms) {
          const qs = (0, Ps.G)(ss),
            as = {
              requestType: "VERIFY_EMAIL",
              idToken: await ss.getIdToken()
            };
          Ms && Kq(qs.auth, as, Ms);
          const {
            email: Ys
          } = await async function(ss, Ms) {
            return eM(ss, Ms)
          }(qs.auth, as);
          Ys !== ss.email && await ss.reload()
        }
        async function eq(ss, Ms, qs) {
          const as = (0, Ps.G)(ss),
            Ys = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ss.getIdToken(),
              newEmail: Ms
            };
          qs && Kq(as.auth, Ys, qs);
          const {
            email: bs
          } = await async function(ss, Ms) {
            return eM(ss, Ms)
          }(as.auth, Ys);
          bs !== ss.email && await ss.reload()
        }
        async function hq(ss, Ms) {
          let {
            displayName: qs,
            photoURL: as
          } = Ms;
          if (void 0 === qs && void 0 === as) return;
          const Ys = (0, Ps.G)(ss),
            bs = {
              idToken: await Ys.getIdToken(),
              displayName: qs,
              photoUrl: as,
              returnSecureToken: !0
            },
            gs = await rs(Ys, async function(ss, Ms) {
              return As(ss, "POST", "/v1/accounts:update", Ms)
            }(Ys.auth, bs));
          Ys.displayName = gs.displayName || null, Ys.photoURL = gs.photoUrl || null;
          const vs = Ys.providerData.find((ss => {
            let {
              providerId: Ms
            } = ss;
            return "password" === Ms
          }));
          vs && (vs.displayName = Ys.displayName, vs.photoURL = Ys.photoURL), await Ys._updateTokensIfNecessary(gs)
        }

        function Nq(ss, Ms) {
          return Vq((0, Ps.G)(ss), Ms, null)
        }

        function uq(ss, Ms) {
          return Vq((0, Ps.G)(ss), null, Ms)
        }
        async function Vq(ss, Ms, qs) {
          const {
            auth: Ps
          } = ss, as = {
            idToken: await ss.getIdToken(),
            returnSecureToken: !0
          };
          Ms && (as.email = Ms), qs && (as.password = qs);
          const Ys = await rs(ss, yM(Ps, as));
          await ss._updateTokensIfNecessary(Ys, !0)
        }
        class wq {
          constructor(ss, Ms) {
            let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ss, this.providerId = Ms, this.profile = qs
          }
        }
        class rq extends wq {
          constructor(ss, Ms, qs, Ps) {
            super(ss, Ms, qs), this.username = Ps
          }
        }
        class jq extends wq {
          constructor(ss, Ms) {
            super(ss, "facebook.com", Ms)
          }
        }
        class mq extends rq {
          constructor(ss, Ms) {
            super(ss, "github.com", Ms, "string" === typeof(null === Ms || void 0 === Ms ? void 0 : Ms.login) ? null === Ms || void 0 === Ms ? void 0 : Ms.login : null)
          }
        }
        class sP extends wq {
          constructor(ss, Ms) {
            super(ss, "google.com", Ms)
          }
        }
        class MP extends rq {
          constructor(ss, Ms, qs) {
            super(ss, "twitter.com", Ms, qs)
          }
        }

        function qP(ss) {
          const {
            user: Ms,
            _tokenResponse: qs
          } = ss;
          return Ms.isAnonymous && !qs ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ss) {
            var Ms, qs;
            if (!ss) return null;
            const {
              providerId: Ps
            } = ss, as = ss.rawUserInfo ? JSON.parse(ss.rawUserInfo) : {}, Ys = ss.isNewUser || "identitytoolkit#SignupNewUserResponse" === ss.kind;
            if (!Ps && (null === ss || void 0 === ss ? void 0 : ss.idToken)) {
              const Ps = null === (qs = null === (Ms = ws(ss.idToken)) || void 0 === Ms ? void 0 : Ms.firebase) || void 0 === qs ? void 0 : qs.sign_in_provider;
              if (Ps) return new wq(Ys, "anonymous" !== Ps && "custom" !== Ps ? Ps : null)
            }
            if (!Ps) return null;
            switch (Ps) {
              case "facebook.com":
                return new jq(Ys, as);
              case "github.com":
                return new mq(Ys, as);
              case "google.com":
                return new sP(Ys, as);
              case "twitter.com":
                return new MP(Ys, as, ss.screenName || null);
              case "custom":
              case "anonymous":
                return new wq(Ys, null);
              default:
                return new wq(Ys, Ps, as)
            }
          }(qs)
        }

        function PP(ss, Ms) {
          return (0, Ps.G)(ss).setPersistence(Ms)
        }

        function aP(ss) {
          return kM(ss).initializeRecaptchaConfig()
        }

        function YP(ss, Ms, qs, as) {
          return (0, Ps.G)(ss).onIdTokenChanged(Ms, qs, as)
        }

        function bP(ss, Ms, qs) {
          return (0, Ps.G)(ss).beforeAuthStateChanged(Ms, qs)
        }

        function gP(ss, Ms, qs, as) {
          return (0, Ps.G)(ss).onAuthStateChanged(Ms, qs, as)
        }

        function vP(ss) {
          (0, Ps.G)(ss).useDeviceLanguage()
        }

        function FP(ss, Ms) {
          return (0, Ps.G)(ss).updateCurrentUser(Ms)
        }

        function zP(ss) {
          return (0, Ps.G)(ss).signOut()
        }
        async function XP(ss) {
          return (0, Ps.G)(ss).delete()
        }
        class dP {
          constructor(ss, Ms, qs) {
            this.type = ss, this.credential = Ms, this.auth = qs
          }
          static _fromIdtoken(ss, Ms) {
            return new dP("enroll", ss, Ms)
          }
          static _fromMfaPendingCredential(ss) {
            return new dP("signin", ss)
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
            var Ms, qs;
            if (null === ss || void 0 === ss ? void 0 : ss.multiFactorSession) {
              if (null === (Ms = ss.multiFactorSession) || void 0 === Ms ? void 0 : Ms.pendingCredential) return dP._fromMfaPendingCredential(ss.multiFactorSession.pendingCredential);
              if (null === (qs = ss.multiFactorSession) || void 0 === qs ? void 0 : qs.idToken) return dP._fromIdtoken(ss.multiFactorSession.idToken)
            }
            return null
          }
        }
        class oP {
          constructor(ss, Ms, qs) {
            this.session = ss, this.hints = Ms, this.signInResolver = qs
          }
          static _fromError(ss, Ms) {
            const qs = kM(ss),
              Ps = Ms.customData._serverResponse,
              as = (Ps.mfaInfo || []).map((ss => Sq._fromServerResponse(qs, ss)));
            cs(Ps.mfaPendingCredential, qs, "internal-error");
            const Ys = dP._fromMfaPendingCredential(Ps.mfaPendingCredential);
            return new oP(Ys, as, (async ss => {
              const as = await ss._process(qs, Ys);
              delete Ps.mfaInfo, delete Ps.mfaPendingCredential;
              const bs = Object.assign(Object.assign({}, Ps), {
                idToken: as.idToken,
                refreshToken: as.refreshToken
              });
              switch (Ms.operationType) {
                case "signIn":
                  const ss = await dq._fromIdTokenResponse(qs, Ms.operationType, bs);
                  return await qs._updateCurrentUser(ss.user), ss;
                case "reauthenticate":
                  return cs(Ms.user, qs, "internal-error"), dq._forOperation(Ms.user, Ms.operationType, bs);
                default:
                  Zs(qs, "internal-error")
              }
            }))
          }
          async resolveSignIn(ss) {
            const Ms = ss;
            return this.signInResolver(Ms)
          }
        }

        function BP(ss, Ms) {
          var qs;
          const as = (0, Ps.G)(ss),
            Ys = Ms;
          return cs(Ms.customData.operationType, as, "argument-error"), cs(null === (qs = Ys.customData._serverResponse) || void 0 === qs ? void 0 : qs.mfaPendingCredential, as, "argument-error"), oP._fromError(as, Ys)
        }
        class OP {
          constructor(ss) {
            this.user = ss, this.enrolledFactors = [], ss._onReload((Ms => {
              Ms.mfaInfo && (this.enrolledFactors = Ms.mfaInfo.map((Ms => Sq._fromServerResponse(ss.auth, Ms))))
            }))
          }
          static _fromUser(ss) {
            return new OP(ss)
          }
          async getSession() {
            return dP._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ss, Ms) {
            const qs = ss,
              Ps = await this.getSession(),
              as = await rs(this.user, qs._process(this.user.auth, Ps, Ms));
            return await this.user._updateTokensIfNecessary(as), this.user.reload()
          }
          async unenroll(ss) {
            const Ms = "string" === typeof ss ? ss : ss.uid,
              qs = await this.user.getIdToken();
            try {
              const ss = await rs(this.user, (Ps = this.user.auth, as = {
                idToken: qs,
                mfaEnrollmentId: Ms
              }, As(Ps, "POST", "/v2/accounts/mfaEnrollment:withdraw", ls(Ps, as))));
              this.enrolledFactors = this.enrolledFactors.filter((ss => {
                let {
                  uid: qs
                } = ss;
                return qs !== Ms
              })), await this.user._updateTokensIfNecessary(ss), await this.user.reload()
            } catch (Ys) {
              throw Ys
            }
            var Ps, as
          }
        }
        const JP = new WeakMap;

        function iP(ss) {
          const Ms = (0, Ps.G)(ss);
          return JP.has(Ms) || JP.set(Ms, OP._fromUser(Ms)), JP.get(Ms)
        }
        const DP = "__sak";
        class tP {
          constructor(ss, Ms) {
            this.storageRetriever = ss, this.type = Ms
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(DP, "1"), this.storage.removeItem(DP), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ss) {
              return Promise.resolve(!1)
            }
          }
          _set(ss, Ms) {
            return this.storage.setItem(ss, JSON.stringify(Ms)), Promise.resolve()
          }
          _get(ss) {
            const Ms = this.storage.getItem(ss);
            return Promise.resolve(Ms ? JSON.parse(Ms) : null)
          }
          _remove(ss) {
            return this.storage.removeItem(ss), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class GP extends tP {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ss, Ms) => this.onStorageEvent(ss, Ms), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ss = (0, Ps.I)();
              return BM(ss) || GM(ss)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ss) {
                return !1
              }
            }(), this.fallbackToPolling = ZM(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ss) {
            for (const Ms of Object.keys(this.listeners)) {
              const qs = this.storage.getItem(Ms),
                Ps = this.localCache[Ms];
              qs !== Ps && ss(Ms, Ps, qs)
            }
          }
          onStorageEvent(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ss.key) return void this.forAllChangedKeys(((ss, Ms, qs) => {
              this.notifyListeners(ss, qs)
            }));
            const qs = ss.key;
            if (Ms ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Ps = this.storage.getItem(qs);
              if (ss.newValue !== Ps) null !== ss.newValue ? this.storage.setItem(qs, ss.newValue) : this.storage.removeItem(qs);
              else if (this.localCache[qs] === ss.newValue && !Ms) return
            }
            const as = () => {
                const ss = this.storage.getItem(qs);
                (Ms || this.localCache[qs] !== ss) && this.notifyListeners(qs, ss)
              },
              Ys = this.storage.getItem(qs);
            (0, Ps.O)() && 10 === document.documentMode && Ys !== ss.newValue && ss.newValue !== ss.oldValue ? setTimeout(as, 10) : as()
          }
          notifyListeners(ss, Ms) {
            this.localCache[ss] = Ms;
            const qs = this.listeners[ss];
            if (qs)
              for (const Ps of Array.from(qs)) Ps(Ms ? JSON.parse(Ms) : Ms)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ss, Ms, qs) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ss,
                  oldValue: Ms,
                  newValue: qs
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
          _addListener(ss, Ms) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ss] || (this.listeners[ss] = new Set, this.localCache[ss] = this.storage.getItem(ss)), this.listeners[ss].add(Ms)
          }
          _removeListener(ss, Ms) {
            this.listeners[ss] && (this.listeners[ss].delete(Ms), 0 === this.listeners[ss].size && delete this.listeners[ss]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ss, Ms) {
            await super._set(ss, Ms), this.localCache[ss] = JSON.stringify(Ms)
          }
          async _get(ss) {
            const Ms = await super._get(ss);
            return this.localCache[ss] = JSON.stringify(Ms), Ms
          }
          async _remove(ss) {
            await super._remove(ss), delete this.localCache[ss]
          }
        }
        GP.type = "LOCAL";
        const ZP = GP;
        class UP extends tP {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ss, Ms) {}
          _removeListener(ss, Ms) {}
        }
        UP.type = "SESSION";
        const QP = UP;
        class WP {
          constructor(ss) {
            this.eventTarget = ss, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ss) {
            const Ms = this.receivers.find((Ms => Ms.isListeningto(ss)));
            if (Ms) return Ms;
            const qs = new WP(ss);
            return this.receivers.push(qs), qs
          }
          isListeningto(ss) {
            return this.eventTarget === ss
          }
          async handleEvent(ss) {
            const Ms = ss,
              {
                eventId: qs,
                eventType: Ps,
                data: as
              } = Ms.data,
              Ys = this.handlersMap[Ps];
            if (!(null === Ys || void 0 === Ys ? void 0 : Ys.size)) return;
            Ms.ports[0].postMessage({
              status: "ack",
              eventId: qs,
              eventType: Ps
            });
            const bs = Array.from(Ys).map((async ss => ss(Ms.origin, as))),
              gs = await
            function(ss) {
              return Promise.all(ss.map((async ss => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ss
                  }
                } catch (Ms) {
                  return {
                    fulfilled: !1,
                    reason: Ms
                  }
                }
              })))
            }(bs);
            Ms.ports[0].postMessage({
              status: "done",
              eventId: qs,
              eventType: Ps,
              response: gs
            })
          }
          _subscribe(ss, Ms) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ss] || (this.handlersMap[ss] = new Set), this.handlersMap[ss].add(Ms)
          }
          _unsubscribe(ss, Ms) {
            this.handlersMap[ss] && Ms && this.handlersMap[ss].delete(Ms), Ms && 0 !== this.handlersMap[ss].size || delete this.handlersMap[ss], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function EP() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            qs = "";
          for (let Ps = 0; Ps < Ms; Ps++) qs += Math.floor(10 * Math.random());
          return ss + qs
        }
        WP.receivers = [];
        class cP {
          constructor(ss) {
            this.target = ss, this.handlers = new Set
          }
          removeMessageHandler(ss) {
            ss.messageChannel && (ss.messageChannel.port1.removeEventListener("message", ss.CJ), ss.messageChannel.port1.close()), this.handlers.delete(ss)
          }
          async _send(ss, Ms) {
            let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Ps = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Ps) throw new Error("connection_unavailable");
            let as, Ys;
            return new Promise(((bs, gs) => {
              const vs = EP("", 20);
              Ps.port1.start();
              const Fs = setTimeout((() => {
                gs(new Error("unsupported_event"))
              }), qs);
              Ys = {
                messageChannel: Ps,
                CJ(ss) {
                  const Ms = ss;
                  if (Ms.data.eventId === vs) switch (Ms.data.status) {
                    case "ack":
                      clearTimeout(Fs), as = setTimeout((() => {
                        gs(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(as), bs(Ms.data.response);
                      break;
                    default:
                      clearTimeout(Fs), clearTimeout(as), gs(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Ys), Ps.port1.addEventListener("message", Ys.CJ), this.target.postMessage({
                eventType: ss,
                eventId: vs,
                data: Ms
              }, [Ps.port2])
            })).finally((() => {
              Ys && this.removeMessageHandler(Ys)
            }))
          }
        }

        function SP() {
          return window
        }

        function pP() {
          return "undefined" !== typeof SP().WorkerGlobalScope && "function" === typeof SP().importScripts
        }
        const HP = "firebaseLocalStorageDb",
          KP = "firebaseLocalStorage",
          nP = "fbase_key";
        class IP {
          constructor(ss) {
            this.request = ss
          }
          toPromise() {
            return new Promise(((ss, Ms) => {
              this.request.addEventListener("success", (() => {
                ss(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Ms(this.request.error)
              }))
            }))
          }
        }

        function kP(ss, Ms) {
          return ss.transaction([KP], Ms ? "readwrite" : "readonly").objectStore(KP)
        }

        function xP() {
          const ss = indexedDB.open(HP, 1);
          return new Promise(((Ms, qs) => {
            ss.addEventListener("error", (() => {
              qs(ss.error)
            })), ss.addEventListener("upgradeneeded", (() => {
              const Ms = ss.result;
              try {
                Ms.createObjectStore(KP, {
                  keyPath: nP
                })
              } catch (Ps) {
                qs(Ps)
              }
            })), ss.addEventListener("success", (async () => {
              const qs = ss.result;
              qs.objectStoreNames.contains(KP) ? Ms(qs) : (qs.close(), await
                function() {
                  const ss = indexedDB.deleteDatabase(HP);
                  return new IP(ss).toPromise()
                }(), Ms(await xP()))
            }))
          }))
        }
        async function LP(ss, Ms, qs) {
          const Ps = kP(ss, !0).put({
            [nP]: Ms,
            value: qs
          });
          return new IP(Ps).toPromise()
        }

        function TP(ss, Ms) {
          const qs = kP(ss, !0).delete(Ms);
          return new IP(qs).toPromise()
        }
        class lP {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await xP()), this.db
          }
          async _withRetries(ss) {
            let Ms = 0;
            for (;;) try {
              const Ms = await this._openDb();
              return await ss(Ms)
            } catch (qs) {
              if (Ms++ > 3) throw qs;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return pP() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = WP._getInstance(pP() ? self : null), this.receiver._subscribe("keyChanged", (async (ss, Ms) => ({
              keyProcessed: (await this._poll()).includes(Ms.key)
            }))), this.receiver._subscribe("ping", (async (ss, Ms) => ["keyChanged"]))
          }
          async initializeSender() {
            var ss, Ms;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ss) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new cP(this.activeServiceWorker);
            const qs = await this.sender._send("ping", {}, 800);
            qs && (null === (ss = qs[0]) || void 0 === ss ? void 0 : ss.fulfilled) && (null === (Ms = qs[0]) || void 0 === Ms ? void 0 : Ms.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ss) {
            if (this.sender && this.activeServiceWorker && function() {
                var ss;
                return (null === (ss = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ss ? void 0 : ss.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ss
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Ms) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ss = await xP();
              return await LP(ss, DP, "1"), await TP(ss, DP), !0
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
          async _set(ss, Ms) {
            return this._withPendingWrite((async () => (await this._withRetries((qs => LP(qs, ss, Ms))), this.localCache[ss] = Ms, this.notifyServiceWorker(ss))))
          }
          async _get(ss) {
            const Ms = await this._withRetries((Ms => async function(ss, Ms) {
              const qs = kP(ss, !1).get(Ms),
                Ps = await new IP(qs).toPromise();
              return void 0 === Ps ? null : Ps.value
            }(Ms, ss)));
            return this.localCache[ss] = Ms, Ms
          }
          async _remove(ss) {
            return this._withPendingWrite((async () => (await this._withRetries((Ms => TP(Ms, ss))), delete this.localCache[ss], this.notifyServiceWorker(ss))))
          }
          async _poll() {
            const ss = await this._withRetries((ss => {
              const Ms = kP(ss, !1).getAll();
              return new IP(Ms).toPromise()
            }));
            if (!ss) return [];
            if (0 !== this.pendingWrites) return [];
            const Ms = [],
              qs = new Set;
            for (const {
                fbase_key: Ps,
                value: as
              }
              of ss) qs.add(Ps), JSON.stringify(this.localCache[Ps]) !== JSON.stringify(as) && (this.notifyListeners(Ps, as), Ms.push(Ps));
            for (const Ps of Object.keys(this.localCache)) this.localCache[Ps] && !qs.has(Ps) && (this.notifyListeners(Ps, null), Ms.push(Ps));
            return Ms
          }
          notifyListeners(ss, Ms) {
            this.localCache[ss] = Ms;
            const qs = this.listeners[ss];
            if (qs)
              for (const Ps of Array.from(qs)) Ps(Ms)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ss, Ms) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ss] || (this.listeners[ss] = new Set, this._get(ss)), this.listeners[ss].add(Ms)
          }
          _removeListener(ss, Ms) {
            this.listeners[ss] && (this.listeners[ss].delete(Ms), 0 === this.listeners[ss].size && delete this.listeners[ss]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        lP.type = "LOCAL";
        const AP = lP;
        const fP = 1e12;
        class RP {
          constructor(ss) {
            this.auth = ss, this.counter = fP, this._widgets = new Map
          }
          render(ss, Ms) {
            const qs = this.counter;
            return this._widgets.set(qs, new yP(ss, this.auth.name, Ms || {})), this.counter++, qs
          }
          reset(ss) {
            var Ms;
            const qs = ss || fP;
            null === (Ms = this._widgets.get(qs)) || void 0 === Ms || Ms.delete(), this._widgets.delete(qs)
          }
          getResponse(ss) {
            var Ms;
            const qs = ss || fP;
            return (null === (Ms = this._widgets.get(qs)) || void 0 === Ms ? void 0 : Ms.getResponse()) || ""
          }
          async execute(ss) {
            var Ms;
            const qs = ss || fP;
            return null === (Ms = this._widgets.get(qs)) || void 0 === Ms || Ms.execute(), ""
          }
        }
        class yP {
          constructor(ss, Ms, qs) {
            this.params = qs, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Ps = "string" === typeof ss ? document.getElementById(ss) : ss;
            cs(Ps, "argument-error", {
              appName: Ms
            }), this.container = Ps, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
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
                const Ms = [],
                  qs = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Ps = 0; Ps < ss; Ps++) Ms.push(qs.charAt(Math.floor(Math.random() * qs.length)));
                return Ms.join("")
              }(50);
              const {
                callback: ss,
                "expired-callback": Ms
              } = this.params;
              if (ss) try {
                ss(this.responseToken)
              } catch (qs) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Ms) try {
                  Ms()
                } catch (qs) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const CP = pM("rcb"),
          eP = new Is(3e4, 6e4);
        class hP {
          constructor() {
            var ss;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ss = SP().grecaptcha) || void 0 === ss ? void 0 : ss.render)
          }
          load(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return cs(function(ss) {
              return ss.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ss)
            }(Ms), ss, "argument-error"), this.shouldResolveImmediately(Ms) && WM(SP().grecaptcha) ? Promise.resolve(SP().grecaptcha) : new Promise(((qs, as) => {
              const Ys = SP().setTimeout((() => {
                as(Us(ss, "network-request-failed"))
              }), eP.get());
              SP()[CP] = () => {
                SP().clearTimeout(Ys), delete SP()[CP];
                const Ps = SP().grecaptcha;
                if (!Ps || !WM(Ps)) return void as(Us(ss, "internal-error"));
                const bs = Ps.render;
                Ps.render = (ss, Ms) => {
                  const qs = bs(ss, Ms);
                  return this.counter++, qs
                }, this.hostLanguage = Ms, qs(Ps)
              };
              SM(`https://www.google.com/recaptcha/api.js??${(0,Ps.X)({onload:CP,render:"explicit",hl:Ms})}`).catch((() => {
                clearTimeout(Ys), as(Us(ss, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ss) {
            var Ms;
            return !!(null === (Ms = SP().grecaptcha) || void 0 === Ms ? void 0 : Ms.render) && (ss === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class NP {
          async load(ss) {
            return new RP(ss)
          }
          clearedOneInstance() {}
        }
        const uP = "recaptcha",
          VP = {
            theme: "light",
            type: "image"
          };
        class wP {
          constructor(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, VP),
              qs = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Ms, this.type = uP, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = kM(qs), this.isInvisible = "invisible" === this.parameters.size, cs("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Ps = "string" === typeof ss ? document.getElementById(ss) : ss;
            cs(Ps, this.auth, "argument-error"), this.container = Ps, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new NP : new hP, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ss = await this.render(),
              Ms = this.getAssertedRecaptcha(),
              qs = Ms.getResponse(ss);
            return qs || new Promise((qs => {
              const Ps = ss => {
                ss && (this.tokenChangeListeners.delete(Ps), qs(ss))
              };
              this.tokenChangeListeners.add(Ps), this.isInvisible && Ms.execute(ss)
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
            cs(!this.parameters.sitekey, this.auth, "argument-error"), cs(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), cs("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ss) {
            return Ms => {
              if (this.tokenChangeListeners.forEach((ss => ss(Ms))), "function" === typeof ss) ss(Ms);
              else if ("string" === typeof ss) {
                const qs = SP()[ss];
                "function" === typeof qs && qs(Ms)
              }
            }
          }
          assertNotDestroyed() {
            cs(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ss = this.container;
              if (!this.isInvisible) {
                const Ms = document.createElement("div");
                ss.appendChild(Ms), ss = Ms
              }
              this.widgetId = this.getAssertedRecaptcha().render(ss, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            cs(Ks() && !pP(), this.auth, "internal-error"), await
            function() {
              let ss = null;
              return new Promise((Ms => {
                "complete" !== document.readyState ? (ss = () => Ms(), window.addEventListener("load", ss)) : Ms()
              })).catch((Ms => {
                throw ss && window.removeEventListener("load", ss), Ms
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ss = await async function(ss) {
              return (await As(ss, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            cs(ss, this.auth, "internal-error"), this.parameters.sitekey = ss
          }
          getAssertedRecaptcha() {
            return cs(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class rP {
          constructor(ss, Ms) {
            this.verificationId = ss, this.onConfirmation = Ms
          }
          confirm(ss) {
            const Ms = jM._fromVerification(this.verificationId, ss);
            return this.onConfirmation(Ms)
          }
        }
        async function jP(ss, Ms, qs) {
          const as = kM(ss),
            Ys = await Ma(as, Ms, (0, Ps.G)(qs));
          return new rP(Ys, (ss => Qq(as, ss)))
        }
        async function mP(ss, Ms, qs) {
          const as = (0, Ps.G)(ss);
          await Gq(!1, as, "phone");
          const Ys = await Ma(as.auth, Ms, (0, Ps.G)(qs));
          return new rP(Ys, (ss => Wq(as, ss)))
        }
        async function sa(ss, Ms, qs) {
          const as = (0, Ps.G)(ss),
            Ys = await Ma(as.auth, Ms, (0, Ps.G)(qs));
          return new rP(Ys, (ss => Eq(as, ss)))
        }
        async function Ma(ss, Ms, qs) {
          var Ps;
          const as = await qs.verify();
          try {
            let Ys;
            if (cs("string" === typeof as, ss, "argument-error"), cs(qs.type === uP, ss, "argument-error"), Ys = "string" === typeof Ms ? {
                phoneNumber: Ms
              } : Ms, "session" in Ys) {
              const Ms = Ys.session;
              if ("phoneNumber" in Ys) {
                cs("enroll" === Ms.type, ss, "internal-error");
                const qs = await
                function(ss, Ms) {
                  return As(ss, "POST", "/v2/accounts/mfaEnrollment:start", ls(ss, Ms))
                }(ss, {
                  idToken: Ms.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Ys.phoneNumber,
                    recaptchaToken: as
                  }
                });
                return qs.phoneSessionInfo.sessionInfo
              } {
                cs("signin" === Ms.type, ss, "internal-error");
                const qs = (null === (Ps = Ys.multiFactorHint) || void 0 === Ps ? void 0 : Ps.uid) || Ys.multiFactorUid;
                cs(qs, ss, "missing-multi-factor-info");
                const bs = await
                function(ss, Ms) {
                  return As(ss, "POST", "/v2/accounts/mfaSignIn:start", ls(ss, Ms))
                }(ss, {
                  mfaPendingCredential: Ms.credential,
                  mfaEnrollmentId: qs,
                  phoneSignInInfo: {
                    recaptchaToken: as
                  }
                });
                return bs.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Ms
              } = await async function(ss, Ms) {
                return As(ss, "POST", "/v1/accounts:sendVerificationCode", ls(ss, Ms))
              }(ss, {
                phoneNumber: Ys.phoneNumber,
                recaptchaToken: as
              });
              return Ms
            }
          } finally {
            qs._reset()
          }
        }
        async function qa(ss, Ms) {
          await tq((0, Ps.G)(ss), Ms)
        }
        class Pa {
          constructor(ss) {
            this.providerId = Pa.PROVIDER_ID, this.auth = kM(ss)
          }
          verifyPhoneNumber(ss, Ms) {
            return Ma(this.auth, ss, (0, Ps.G)(Ms))
          }
          static credential(ss, Ms) {
            return jM._fromVerification(ss, Ms)
          }
          static credentialFromResult(ss) {
            const Ms = ss;
            return Pa.credentialFromTaggedObject(Ms)
          }
          static credentialFromError(ss) {
            return Pa.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Ms
            } = ss;
            if (!Ms) return null;
            const {
              phoneNumber: qs,
              temporaryProof: Ps
            } = Ms;
            return qs && Ps ? jM._fromTokenResponse(qs, Ps) : null
          }
        }

        function aa(ss, Ms) {
          return Ms ? gM(Ms) : (cs(ss._popupRedirectResolver, ss, "argument-error"), ss._popupRedirectResolver)
        }
        Pa.PROVIDER_ID = "phone", Pa.PHONE_SIGN_IN_METHOD = "phone";
        class Ya extends fM {
          constructor(ss) {
            super("custom", "custom"), this.params = ss
          }
          _getIdTokenResponse(ss) {
            return VM(ss, this._buildIdpRequest())
          }
          _linkToIdToken(ss, Ms) {
            return VM(ss, this._buildIdpRequest(Ms))
          }
          _getReauthenticationResolver(ss) {
            return VM(ss, this._buildIdpRequest())
          }
          _buildIdpRequest(ss) {
            const Ms = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ss && (Ms.idToken = ss), Ms
          }
        }

        function ba(ss) {
          return Uq(ss.auth, new Ya(ss), ss.bypassAuthState)
        }

        function ga(ss) {
          const {
            auth: Ms,
            user: qs
          } = ss;
          return cs(qs, Ms, "internal-error"), Zq(qs, new Ya(ss), ss.bypassAuthState)
        }
        async function va(ss) {
          const {
            auth: Ms,
            user: qs
          } = ss;
          return cs(qs, Ms, "internal-error"), tq(qs, new Ya(ss), ss.bypassAuthState)
        }
        class Fa {
          constructor(ss, Ms, qs, Ps) {
            let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ss, this.resolver = qs, this.user = Ps, this.bypassAuthState = as, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Ms) ? Ms : [Ms]
          }
          execute() {
            return new Promise((async (ss, Ms) => {
              this.pendingPromise = {
                resolve: ss,
                reject: Ms
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (qs) {
                this.reject(qs)
              }
            }))
          }
          async onAuthEvent(ss) {
            const {
              urlResponse: Ms,
              sessionId: qs,
              postBody: Ps,
              tenantId: as,
              error: Ys,
              type: bs
            } = ss;
            if (Ys) return void this.reject(Ys);
            const gs = {
              auth: this.auth,
              requestUri: Ms,
              sessionId: qs,
              tenantId: as || void 0,
              postBody: Ps || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(bs)(gs))
            } catch (vs) {
              this.reject(vs)
            }
          }
          onError(ss) {
            this.reject(ss)
          }
          getIdpTask(ss) {
            switch (ss) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return ba;
              case "linkViaPopup":
              case "linkViaRedirect":
                return va;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return ga;
              default:
                Zs(this.auth, "internal-error")
            }
          }
          resolve(ss) {
            ps(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ss), this.unregisterAndCleanUp()
          }
          reject(ss) {
            ps(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ss), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const za = new Is(2e3, 1e4);
        async function Xa(ss, Ms, qs) {
          const Ps = kM(ss);
          Ws(ss, Ms, qq);
          const as = aa(Ps, qs);
          return new Ba(Ps, "signInViaPopup", Ms, as).executeNotNull()
        }
        async function da(ss, Ms, qs) {
          const as = (0, Ps.G)(ss);
          Ws(as.auth, Ms, qq);
          const Ys = aa(as.auth, qs);
          return new Ba(as.auth, "reauthViaPopup", Ms, Ys, as).executeNotNull()
        }
        async function oa(ss, Ms, qs) {
          const as = (0, Ps.G)(ss);
          Ws(as.auth, Ms, qq);
          const Ys = aa(as.auth, qs);
          return new Ba(as.auth, "linkViaPopup", Ms, Ys, as).executeNotNull()
        }
        class Ba extends Fa {
          constructor(ss, Ms, qs, Ps, as) {
            super(ss, Ms, Ps, as), this.provider = qs, this.authWindow = null, this.pollId = null, Ba.currentPopupAction && Ba.currentPopupAction.cancel(), Ba.currentPopupAction = this
          }
          async executeNotNull() {
            const ss = await this.execute();
            return cs(ss, this.auth, "internal-error"), ss
          }
          async onExecution() {
            ps(1 === this.filter.length, "Popup operations only handle one event");
            const ss = EP();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ss), this.authWindow.associatedEvent = ss, this.resolver._originValidation(this.auth).catch((ss => {
              this.reject(ss)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ss => {
              ss || this.reject(Us(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ss;
            return (null === (ss = this.authWindow) || void 0 === ss ? void 0 : ss.associatedEvent) || null
          }
          cancel() {
            this.reject(Us(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Ba.currentPopupAction = null
          }
          pollUserCancellation() {
            const ss = () => {
              var Ms, qs;
              (null === (qs = null === (Ms = this.authWindow) || void 0 === Ms ? void 0 : Ms.window) || void 0 === qs ? void 0 : qs.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Us(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ss, za.get())
            };
            ss()
          }
        }
        Ba.currentPopupAction = null;
        const Oa = "pendingRedirect",
          Ja = new Map;
        class ia extends Fa {
          constructor(ss, Ms) {
            super(ss, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Ms, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ss = Ja.get(this.auth._key());
            if (!ss) {
              try {
                const Ms = await async function(ss, Ms) {
                  const qs = Za(Ms),
                    Ps = Ga(ss);
                  if (!await Ps._isAvailable()) return !1;
                  const as = "true" === await Ps._get(qs);
                  return await Ps._remove(qs), as
                }(this.resolver, this.auth) ? await super.execute() : null;
                ss = () => Promise.resolve(Ms)
              } catch (Ms) {
                ss = () => Promise.reject(Ms)
              }
              Ja.set(this.auth._key(), ss)
            }
            return this.bypassAuthState || Ja.set(this.auth._key(), (() => Promise.resolve(null))), ss()
          }
          async onAuthEvent(ss) {
            if ("signInViaRedirect" === ss.type) return super.onAuthEvent(ss);
            if ("unknown" !== ss.type) {
              if (ss.eventId) {
                const Ms = await this.auth._redirectUserForId(ss.eventId);
                if (Ms) return this.user = Ms, super.onAuthEvent(ss);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Da(ss, Ms) {
          return Ga(ss)._set(Za(Ms), "true")
        }

        function ta(ss, Ms) {
          Ja.set(ss._key(), Ms)
        }

        function Ga(ss) {
          return gM(ss._redirectPersistence)
        }

        function Za(ss) {
          return zM(Oa, ss.config.apiKey, ss.name)
        }

        function Ua(ss, Ms, qs) {
          return async function(ss, Ms, qs) {
            const Ps = kM(ss);
            Ws(ss, Ms, qq), await Ps._initializationPromise;
            const as = aa(Ps, qs);
            return await Da(as, Ps), as._openRedirect(Ps, Ms, "signInViaRedirect")
          }(ss, Ms, qs)
        }

        function Qa(ss, Ms, qs) {
          return async function(ss, Ms, qs) {
            const as = (0, Ps.G)(ss);
            Ws(as.auth, Ms, qq), await as.auth._initializationPromise;
            const Ys = aa(as.auth, qs);
            await Da(Ys, as.auth);
            const bs = await Sa(as);
            return Ys._openRedirect(as.auth, Ms, "reauthViaRedirect", bs)
          }(ss, Ms, qs)
        }

        function Wa(ss, Ms, qs) {
          return async function(ss, Ms, qs) {
            const as = (0, Ps.G)(ss);
            Ws(as.auth, Ms, qq), await as.auth._initializationPromise;
            const Ys = aa(as.auth, qs);
            await Gq(!1, as, Ms.providerId), await Da(Ys, as.auth);
            const bs = await Sa(as);
            return Ys._openRedirect(as.auth, Ms, "linkViaRedirect", bs)
          }(ss, Ms, qs)
        }
        async function Ea(ss, Ms) {
          return await kM(ss)._initializationPromise, ca(ss, Ms, !1)
        }
        async function ca(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Ps = kM(ss),
            as = aa(Ps, Ms),
            Ys = new ia(Ps, as, qs),
            bs = await Ys.execute();
          return bs && !qs && (delete bs.user._redirectEventId, await Ps._persistUserIfCurrent(bs.user), await Ps._setRedirectUser(null, Ms)), bs
        }
        async function Sa(ss) {
          const Ms = EP(`${ss.uid}:::`);
          return ss._redirectEventId = Ms, await ss.auth._setRedirectUser(ss), await ss.auth._persistUserIfCurrent(ss), Ms
        }
        class pa {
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
            let Ms = !1;
            return this.consumers.forEach((qs => {
              this.isEventForConsumer(ss, qs) && (Ms = !0, this.sendToConsumer(ss, qs), this.saveEventToCache(ss))
            })), this.hasHandledPotentialRedirect || ! function(ss) {
              switch (ss.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Ka(ss);
                default:
                  return !1
              }
            }(ss) || (this.hasHandledPotentialRedirect = !0, Ms || (this.queuedRedirectEvent = ss, Ms = !0)), Ms
          }
          sendToConsumer(ss, Ms) {
            var qs;
            if (ss.error && !Ka(ss)) {
              const Ps = (null === (qs = ss.error.code) || void 0 === qs ? void 0 : qs.split("auth/")[1]) || "internal-error";
              Ms.onError(Us(this.auth, Ps))
            } else Ms.onAuthEvent(ss)
          }
          isEventForConsumer(ss, Ms) {
            const qs = null === Ms.eventId || !!ss.eventId && ss.eventId === Ms.eventId;
            return Ms.filter.includes(ss.type) && qs
          }
          hasEventBeenHandled(ss) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ha(ss))
          }
          saveEventToCache(ss) {
            this.cachedEventUids.add(Ha(ss)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Ha(ss) {
          return [ss.type, ss.eventId, ss.sessionId, ss.tenantId].filter((ss => ss)).join("-")
        }

        function Ka(ss) {
          let {
            type: Ms,
            error: qs
          } = ss;
          return "unknown" === Ms && "auth/no-auth-event" === (null === qs || void 0 === qs ? void 0 : qs.code)
        }
        const na = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Ia = /^https?/;
        async function ka(ss) {
          if (ss.config.emulator) return;
          const {
            authorizedDomains: Ms
          } = await async function(ss) {
            return As(ss, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ss);
          for (const Ps of Ms) try {
            if (xa(Ps)) return
          } catch (qs) {}
          Zs(ss, "unauthorized-domain")
        }

        function xa(ss) {
          const Ms = Hs(),
            {
              protocol: qs,
              hostname: Ps
            } = new URL(Ms);
          if (ss.startsWith("chrome-extension://")) {
            const as = new URL(ss);
            return "" === as.hostname && "" === Ps ? "chrome-extension:" === qs && ss.replace("chrome-extension://", "") === Ms.replace("chrome-extension://", "") : "chrome-extension:" === qs && as.hostname === Ps
          }
          if (!Ia.test(qs)) return !1;
          if (na.test(ss)) return Ps === ss;
          const as = ss.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + as + "|" + as + ")$", "i").test(Ps)
        }
        const La = new Is(3e4, 6e4);

        function Ta() {
          const ss = SP().___jsl;
          if (null === ss || void 0 === ss ? void 0 : ss.H)
            for (const Ms of Object.keys(ss.H))
              if (ss.H[Ms].r = ss.H[Ms].r || [], ss.H[Ms].L = ss.H[Ms].L || [], ss.H[Ms].r = [...ss.H[Ms].L], ss.CP)
                for (let qs = 0; qs < ss.CP.length; qs++) ss.CP[qs] = null
        }
        let la = null;

        function Aa(ss) {
          return la = la || function(ss) {
            return new Promise(((Ms, qs) => {
              var Ps, as, Ys;

              function bs() {
                Ta(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Ms(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Ta(), qs(Us(ss, "network-request-failed"))
                  },
                  timeout: La.get()
                })
              }
              if (null === (as = null === (Ps = SP().gapi) || void 0 === Ps ? void 0 : Ps.iframes) || void 0 === as ? void 0 : as.Iframe) Ms(gapi.iframes.getContext());
              else {
                if (!(null === (Ys = SP().gapi) || void 0 === Ys ? void 0 : Ys.load)) {
                  const Ms = pM("iframefcb");
                  return SP()[Ms] = () => {
                    gapi.load ? bs() : qs(Us(ss, "network-request-failed"))
                  }, SM(`https://apis.google.com/js/api.js?onload=${Ms}`).catch((ss => qs(ss)))
                }
                bs()
              }
            })).catch((ss => {
              throw la = null, ss
            }))
          }(ss), la
        }
        const fa = new Is(5e3, 15e3),
          Ra = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          ya = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Ca(ss) {
          const Ms = ss.config;
          cs(Ms.authDomain, ss, "auth-domain-config-required");
          const qs = Ms.emulator ? ks(Ms, "emulator/auth/iframe") : `https://${ss.config.authDomain}/__/auth/iframe`,
            Ys = {
              apiKey: Ms.apiKey,
              appName: ss.name,
              v: as.g
            },
            bs = ya.get(ss.config.apiHost);
          bs && (Ys.eid = bs);
          const gs = ss._getFrameworks();
          return gs.length && (Ys.fw = gs.join(",")), `${qs}?${(0,Ps.X)(Ys).slice(1)}`
        }
        const ea = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class ha {
          constructor(ss) {
            this.window = ss, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ss) {}
          }
        }

        function Na(ss, Ms, qs) {
          let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const bs = Math.max((window.screen.availHeight - Ys) / 2, 0).toString(),
            gs = Math.max((window.screen.availWidth - as) / 2, 0).toString();
          let vs = "";
          const Fs = Object.assign(Object.assign({}, ea), {
              width: as.toString(),
              height: Ys.toString(),
              top: bs,
              left: gs
            }),
            zs = (0, Ps.I)().toLowerCase();
          qs && (vs = OM(zs) ? "_blank" : qs), oM(zs) && (Ms = Ms || "http://localhost", Fs.scrollbars = "yes");
          const Xs = Object.entries(Fs).reduce(((ss, Ms) => {
            let [qs, Ps] = Ms;
            return `${ss}${qs}=${Ps},`
          }), "");
          if (function() {
              var ss;
              return GM(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ps.I)()) && !!(null === (ss = window.navigator) || void 0 === ss ? void 0 : ss.standalone)
            }(zs) && "_self" !== vs) return function(ss, Ms) {
            const qs = document.createElement("a");
            qs.href = ss, qs.target = Ms;
            const Ps = document.createEvent("MouseEvent");
            Ps.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), qs.dispatchEvent(Ps)
          }(Ms || "", vs), new ha(null);
          const ds = window.open(Ms || "", vs, Xs);
          cs(ds, ss, "popup-blocked");
          try {
            ds.focus()
          } catch (os) {}
          return new ha(ds)
        }
        const ua = "__/auth/handler",
          Va = "emulator/auth/handler",
          wa = encodeURIComponent("fac");
        async function ra(ss, Ms, qs, Ys, bs, gs) {
            cs(ss.config.authDomain, ss, "auth-domain-config-required"), cs(ss.config.apiKey, ss, "invalid-api-key");
            const vs = {
              apiKey: ss.config.apiKey,
              appName: ss.name,
              authType: qs,
              redirectUrl: Ys,
              v: as.g,
              eventId: bs
            };
            if (Ms instanceof qq) {
              Ms.setDefaultLanguage(ss.languageCode), vs.providerId = Ms.providerId || "", (0, Ps.K)(Ms.getCustomParameters()) || (vs.customParameters = JSON.stringify(Ms.getCustomParameters()));
              for (const [ss, Ms] of Object.entries(gs || {})) vs[ss] = Ms
            }
            if (Ms instanceof Pq) {
              const ss = Ms.getScopes().filter((ss => "" !== ss));
              ss.length > 0 && (vs.scopes = ss.join(","))
            }
            ss.tenantId && (vs.tid = ss.tenantId);
            const Fs = vs;
            for (const Ps of Object.keys(Fs)) void 0 === Fs[Ps] && delete Fs[Ps];
            const zs = await ss._getAppCheckToken(),
              Xs = zs ? `#${wa}=${encodeURIComponent(zs)}` : "";
            return `${function(ss){let{config:Ms}=ss;if(!Ms.emulator)return`
            https: //${Ms.authDomain}/${ua}`;return ks(Ms,Va)}(ss)}?${(0,Ps.X)(Fs).slice(1)}${Xs}`}const ja="webStorageSupport";const ma=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=QP,this._completeRedirectFn=ca,this._overrideRedirectResult=ta}async _openPopup(ss,Ms,qs,Ps){var as;ps(null===(as=this.eventManagers[ss._key()])||void 0===as?void 0:as.manager,"_initialize() not called before _openPopup()");return Na(ss,await ra(ss,Ms,qs,Hs(),Ps),EP())}async _openRedirect(ss,Ms,qs,Ps){await this._originValidation(ss);return function(ss){SP().location.href=ss}(await ra(ss,Ms,qs,Hs(),Ps)),new Promise((()=>{}))}_initialize(ss){const Ms=ss._key();if(this.eventManagers[Ms]){const{manager:ss,promise:qs}=this.eventManagers[Ms];return ss?Promise.resolve(ss):(ps(qs,"If manager is not set, promise should be"),qs)}const qs=this.initAndGetManager(ss);return this.eventManagers[Ms]={promise:qs},qs.catch((()=>{delete this.eventManagers[Ms]})),qs}async initAndGetManager(ss){const Ms=await async function(ss){const Ms=await Aa(ss),qs=SP().gapi;return cs(qs,ss,"internal-error"),Ms.open({where:document.body,url:Ca(ss),messageHandlersFilter:qs.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Ra,dontclear:!0},(Ms=>new Promise((async(qs,Ps)=>{await Ms.restyle({setHideOnLeave:!1});const as=Us(ss,"network-request-failed"),Ys=SP().setTimeout((()=>{Ps(as)}),fa.get());function bs(){SP().clearTimeout(Ys),qs(Ms)}Ms.ping(bs).then(bs,(()=>{Ps(as)}))}))))}(ss),qs=new pa(ss);return Ms.register("authEvent",(Ms=>{cs(null===Ms||void 0===Ms?void 0:Ms.authEvent,ss,"invalid-auth-event");return{status:qs.onEvent(Ms.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ss._key()]={manager:qs},this.iframes[ss._key()]=Ms,qs}_isIframeWebStorageSupported(ss,Ms){this.iframes[ss._key()].send(ja,{type:ja},(qs=>{var Ps;const as=null===(Ps=null===qs||void 0===qs?void 0:qs[0])||void 0===Ps?void 0:Ps[ja];void 0!==as&&Ms(!!as),Zs(ss,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ss){const Ms=ss._key();return this.originValidationPromises[Ms]||(this.originValidationPromises[Ms]=ka(ss)),this.originValidationPromises[Ms]}get _shouldInitProactively(){return ZM()||BM()||GM()}};class sY{constructor(ss){this.factorId=ss}_process(ss,Ms,qs){switch(Ms.type){case"enroll":return this._finalizeEnroll(ss,Ms.credential,qs);case"signin":return this._finalizeSignIn(ss,Ms.credential);default:return Ss("unexpected MultiFactorSessionType")}}}class MY extends sY{constructor(ss){super("phone"),this.credential=ss}static _fromCredential(ss){return new MY(ss)}_finalizeEnroll(ss,Ms,qs){return function(ss,Ms){return As(ss,"POST","/v2/accounts/mfaEnrollment:finalize",ls(ss,Ms))}(ss,{idToken:Ms,displayName:qs,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ss,Ms){return function(ss,Ms){return As(ss,"POST","/v2/accounts/mfaSignIn:finalize",ls(ss,Ms))}(ss,{mfaPendingCredential:Ms,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class qY{constructor(){}static assertion(ss){return MY._fromCredential(ss)}}qY.FACTOR_ID="phone";class PY{static assertionForEnrollment(ss,Ms){return aY._fromSecret(ss,Ms)}static assertionForSignIn(ss,Ms){return aY._fromEnrollmentId(ss,Ms)}static async generateSecret(ss){const Ms=ss;cs("undefined"!==typeof Ms.auth,"internal-error");const qs=await(Ps=Ms.auth,as={idToken:Ms.credential,totpEnrollmentInfo:{}},As(Ps,"POST","/v2/accounts/mfaEnrollment:start",ls(Ps,as)));var Ps,as;return YY._fromStartTotpMfaEnrollmentResponse(qs,Ms.auth)}}PY.FACTOR_ID="totp";class aY extends sY{constructor(ss,Ms,qs){super("totp"),this.otp=ss,this.enrollmentId=Ms,this.secret=qs}static _fromSecret(ss,Ms){return new aY(Ms,void 0,ss)}static _fromEnrollmentId(ss,Ms){return new aY(Ms,ss)}async _finalizeEnroll(ss,Ms,qs){return cs("undefined"!==typeof this.secret,ss,"argument-error"),function(ss,Ms){return As(ss,"POST","/v2/accounts/mfaEnrollment:finalize",ls(ss,Ms))}(ss,{idToken:Ms,displayName:qs,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ss,Ms){cs(void 0!==this.enrollmentId&&void 0!==this.otp,ss,"argument-error");const qs={verificationCode:this.otp};return function(ss,Ms){return As(ss,"POST","/v2/accounts/mfaSignIn:finalize",ls(ss,Ms))}(ss,{mfaPendingCredential:Ms,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:qs})}}class YY{constructor(ss,Ms,qs,Ps,as,Ys,bs){this.sessionInfo=Ys,this.auth=bs,this.secretKey=ss,this.hashingAlgorithm=Ms,this.codeLength=qs,this.codeIntervalSeconds=Ps,this.enrollmentCompletionDeadline=as}static _fromStartTotpMfaEnrollmentResponse(ss,Ms){return new YY(ss.totpSessionInfo.sharedSecretKey,ss.totpSessionInfo.hashingAlgorithm,ss.totpSessionInfo.verificationCodeLength,ss.totpSessionInfo.periodSec,new Date(ss.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ss.totpSessionInfo.sessionInfo,Ms)}_makeTotpVerificationInfo(ss){return{sessionInfo:this.sessionInfo,verificationCode:ss}}generateQrCodeUrl(ss,Ms){var qs;let Ps=!1;return(bY(ss)||bY(Ms))&&(Ps=!0),Ps&&(bY(ss)&&(ss=(null===(qs=this.auth.currentUser)||void 0===qs?void 0:qs.email)||"unknownuser"),bY(Ms)&&(Ms=this.auth.name)),`otpauth://totp/${Ms}:${ss}?secret=${this.secretKey}&issuer=${Ms}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function bY(ss){return"undefined"===typeof ss||0===(null===ss||void 0===ss?void 0:ss.length)}var gY="@firebase/auth",vY="0.23.2";class FY{constructor(ss){this.auth=ss,this.internalListeners=new Map}getUid(){var ss;return this.assertAuthConfigured(),(null===(ss=this.auth.currentUser)||void 0===ss?void 0:ss.uid)||null}async getToken(ss){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ss)}}addAuthTokenListener(ss){if(this.assertAuthConfigured(),this.internalListeners.has(ss))return;const Ms=this.auth.onIdTokenChanged((Ms=>{ss((null===Ms||void 0===Ms?void 0:Ms.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ss,Ms),this.updateProactiveRefresh()}removeAuthTokenListener(ss){this.assertAuthConfigured();const Ms=this.internalListeners.get(ss);Ms&&(this.internalListeners.delete(ss),Ms(),this.updateProactiveRefresh())}assertAuthConfigured(){cs(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const zY=(0,Ps.F)("authIdTokenMaxAge")||300;let XY=null;const dY=ss=>async Ms=>{const qs=Ms&&await Ms.getIdTokenResult(),Ps=qs&&((new Date).getTime()-Date.parse(qs.issuedAtTime))/1e3;if(Ps&&Ps>zY)return;const as=null===qs||void 0===qs?void 0:qs.token;XY!==as&&(XY=as,await fetch(ss,{method:as?"POST":"DELETE",headers:as?{Authorization:`Bearer ${as}`}:{}}))};function oY(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,as.M)();const Ms=(0,as.v)(ss,"auth");if(Ms.isInitialized())return Ms.getImmediate();const qs=LM(ss,{popupRedirectResolver:ma,persistence:[AP,ZP,QP]}),Ys=(0,Ps.F)("authTokenSyncURL");if(Ys){const ss=dY(Ys);bP(qs,ss,(()=>ss(qs.currentUser))),YP(qs,(Ms=>ss(Ms)))}const bs=(0,Ps.B)("auth");return bs&&TM(qs,`http://${bs}`),qs}var BY;BY="Browser",(0,as.y)(new gs.d("auth",((ss,Ms)=>{let{options:qs}=Ms;const Ps=ss.getProvider("app").getImmediate(),as=ss.getProvider("heartbeat"),Ys=ss.getProvider("app-check-internal"),{apiKey:bs,authDomain:gs}=Ps.options;cs(bs&&!bs.includes(":"),"invalid-api-key",{appName:Ps.name});const vs={apiKey:bs,authDomain:gs,clientPlatform:BY,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:UM(BY)},Fs=new IM(Ps,as,Ys,vs);return function(ss,Ms){const qs=(null===Ms||void 0===Ms?void 0:Ms.persistence)||[],Ps=(Array.isArray(qs)?qs:[qs]).map(gM);(null===Ms||void 0===Ms?void 0:Ms.errorMap)&&ss._updateErrorMap(Ms.errorMap),ss._initializeWithPersistence(Ps,null===Ms||void 0===Ms?void 0:Ms.popupRedirectResolver)}(Fs,qs),Fs}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ss,Ms,qs)=>{ss.getProvider("auth-internal").initialize()}))),(0,as.y)(new gs.d("auth-internal",(ss=>(ss=>new FY(ss))(kM(ss.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,as.W)(gY,vY,function(ss){switch(ss){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(BY)),(0,as.W)(gY,vY,"esm2017")}};Object.freeze(modules);for(const ss in modules)Object.freeze(modules[ss]);