/*! For license information please see usu52f.345.01fc934b.chunk.js.LICENSE.txt */
export const id = 345;
export const ids = [345];
export const modules = {
    45042: (ss, ws, Gs) => {
        Gs.r(ws), Gs.d(ws, {
          ActionCodeOperation: () => Ps,
          ActionCodeURL: () => sG,
          AuthCredential: () => Vw,
          AuthErrorCodes: () => Ms,
          EmailAuthCredential: () => Nw,
          EmailAuthProvider: () => GG,
          FacebookAuthProvider: () => EG,
          FactorId: () => bs,
          GithubAuthProvider: () => KG,
          GoogleAuthProvider: () => JG,
          OAuthCredential: () => Aw,
          OAuthProvider: () => cG,
          OperationType: () => Us,
          PhoneAuthCredential: () => iw,
          PhoneAuthProvider: () => nn,
          PhoneMultiFactorGenerator: () => Ec,
          ProviderId: () => os,
          RecaptchaVerifier: () => Au,
          SAMLAuthProvider: () => bG,
          SignInMethod: () => Zs,
          TotpMultiFactorGenerator: () => Jc,
          TotpSecret: () => jc,
          TwitterAuthProvider: () => oG,
          applyActionCode: () => TG,
          beforeAuthStateChanged: () => Ju,
          browserLocalPersistence: () => mu,
          browserPopupRedirectResolver: () => uc,
          browserSessionPersistence: () => ru,
          checkActionCode: () => hG,
          confirmPasswordReset: () => HG,
          connectAuthEmulator: () => tw,
          createUserWithEmailAndPassword: () => tG,
          debugErrorMap: () => qs,
          deleteUser: () => Zu,
          fetchSignInMethodsForEmail: () => pG,
          getAdditionalUserInfo: () => uu,
          getAuth: () => kc,
          getIdToken: () => fs,
          getIdTokenResult: () => Ns,
          getMultiFactorResolver: () => xu,
          getRedirectResult: () => zn,
          inMemoryPersistence: () => bw,
          indexedDBLocalPersistence: () => Wu,
          initializeAuth: () => Sw,
          initializeRecaptchaConfig: () => cu,
          isSignInWithEmailLink: () => VG,
          linkWithCredential: () => DG,
          linkWithPhoneNumber: () => sn,
          linkWithPopup: () => xn,
          linkWithRedirect: () => Fn,
          multiFactor: () => Qu,
          onAuthStateChanged: () => Ku,
          onIdTokenChanged: () => Eu,
          parseActionCodeURL: () => wG,
          prodErrorMap: () => ks,
          reauthenticateWithCredential: () => yG,
          reauthenticateWithPhoneNumber: () => wn,
          reauthenticateWithPopup: () => Pn,
          reauthenticateWithRedirect: () => yn,
          reload: () => Gw,
          sendEmailVerification: () => vG,
          sendPasswordResetEmail: () => BG,
          sendSignInLinkToEmail: () => WG,
          setPersistence: () => nu,
          signInAnonymously: () => xG,
          signInWithCredential: () => rG,
          signInWithCustomToken: () => FG,
          signInWithEmailAndPassword: () => RG,
          signInWithEmailLink: () => LG,
          signInWithPhoneNumber: () => iu,
          signInWithPopup: () => Un,
          signInWithRedirect: () => Dn,
          signOut: () => ou,
          unlink: () => MG,
          updateCurrentUser: () => bu,
          updateEmail: () => fG,
          updatePassword: () => NG,
          updatePhoneNumber: () => un,
          updateProfile: () => aG,
          useDeviceLanguage: () => ju,
          verifyBeforeUpdateEmail: () => YG,
          verifyPasswordResetCode: () => SG
        });
        var us = Gs(45023),
          ns = Gs(45012);

        function cs(ss, ws) {
          var Gs = {};
          for (var us in ss) Object.prototype.hasOwnProperty.call(ss, us) && ws.indexOf(us) < 0 && (Gs[us] = ss[us]);
          if (null != ss && "function" === typeof Object.getOwnPropertySymbols) {
            var ns = 0;
            for (us = Object.getOwnPropertySymbols(ss); ns < us.length; ns++) ws.indexOf(us[ns]) < 0 && Object.prototype.propertyIsEnumerable.call(ss, us[ns]) && (Gs[us[ns]] = ss[us[ns]])
          }
          return Gs
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Es = Gs(45027),
          Ks = Gs(45021);
        const bs = {
            PHONE: "phone",
            TOTP: "totp"
          },
          os = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Zs = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Us = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          Ps = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function xs() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const qs = function() {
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
          ks = xs,
          Qs = new us.e("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          Ms = {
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
          ls = new Es.i("@firebase/auth");

        function Cs(ss) {
          if (ls.logLevel <= Es.e.ERROR) {
            for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
            ls.error(`Auth (${ns.e}): ${ss}`, ...Gs)
          }
        }

        function ms(ss) {
          for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
          throw ys(ss, ...Gs)
        }

        function gs(ss) {
          for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
          return ys(ss, ...Gs)
        }

        function rs(ss, ws, Gs) {
          const ns = Object.assign(Object.assign({}, ks()), {
            [ws]: Gs
          });
          return new us.e("auth", "Firebase", ns).create(ws, {
            appName: ss.name
          })
        }

        function Ds(ss, ws, Gs) {
          if (!(ws instanceof Gs)) throw Gs.name !== ws.constructor.name && ms(ss, "argument-error"), rs(ss, "argument-error", `Type of ${ws.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function ys(ss) {
          for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
          if ("string" !== typeof ss) {
            const ws = Gs[0],
              us = [...Gs.slice(1)];
            return us[0] && (us[0].appName = ss.name), ss._errorFactory.create(ws, ...us)
          }
          return Qs.create(ss, ...Gs)
        }

        function Fs(ss, ws) {
          if (!ss) {
            for (var Gs = arguments.length, us = new Array(Gs > 2 ? Gs - 2 : 0), ns = 2; ns < Gs; ns++) us[ns - 2] = arguments[ns];
            throw ys(ws, ...us)
          }
        }

        function zs(ss) {
          const ws = "INTERNAL ASSERTION FAILED: " + ss;
          throw Cs(ws), new Error(ws)
        }

        function Os(ss, ws) {
          ss || zs(ws)
        }

        function Is() {
          var ss;
          return "undefined" !== typeof self && (null === (ss = self.location) || void 0 === ss ? void 0 : ss.href) || ""
        }

        function es() {
          return "http:" === Bs() || "https:" === Bs()
        }

        function Bs() {
          var ss;
          return "undefined" !== typeof self && (null === (ss = self.location) || void 0 === ss ? void 0 : ss.protocol) || null
        }
        class Hs {
          constructor(ss, ws) {
            this.shortDelay = ss, this.longDelay = ws, Os(ws > ss, "Short delay should be less than long delay!"), this.isMobile = (0, us.Q)() || (0, us.S)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (es() || (0, us.L)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function Ts(ss, ws) {
          Os(ss.emulator, "Emulator should always be set here");
          const {
            url: Gs
          } = ss.emulator;
          return ws ? `${Gs}${ws.startsWith("/")?ws.slice(1):ws}` : Gs
        }
        class hs {
          static initialize(ss, ws, Gs) {
            this.fetchImpl = ss, ws && (this.headersImpl = ws), Gs && (this.responseImpl = Gs)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void zs("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void zs("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void zs("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Ss = {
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
          ts = new Hs(3e4, 6e4);

        function Rs(ss, ws) {
          return ss.tenantId && !ws.tenantId ? Object.assign(Object.assign({}, ws), {
            tenantId: ss.tenantId
          }) : ws
        }
        async function Ws(ss, ws, Gs, ns) {
          return Vs(ss, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let cs = {},
              Es = {};
            ns && ("GET" === ws ? Es = ns : cs = {
              body: JSON.stringify(ns)
            });
            const Ks = (0, us.Y)(Object.assign({
                key: ss.config.apiKey
              }, Es)).slice(1),
              bs = await ss._getAdditionalHeaders();
            return bs["Content-Type"] = "application/json", ss.languageCode && (bs["X-Firebase-Locale"] = ss.languageCode), hs.fetch()(ps(ss, ss.config.apiHost, Gs, Ks), Object.assign({
              method: ws,
              headers: bs,
              referrerPolicy: "no-referrer"
            }, cs))
          }))
        }
        async function Vs(ss, ws, Gs) {
          ss._canInitEmulator = !1;
          const ns = Object.assign(Object.assign({}, Ss), ws);
          try {
            const ws = new vs(ss),
              us = await Promise.race([Gs(), ws.promise]);
            ws.clearNetworkTimeout();
            const cs = await us.json();
            if ("needConfirmation" in cs) throw Ys(ss, "account-exists-with-different-credential", cs);
            if (us.ok && !("errorMessage" in cs)) return cs;
            {
              const ws = us.ok ? cs.errorMessage : cs.error.message,
                [Gs, Es] = ws.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Gs) throw Ys(ss, "credential-already-in-use", cs);
              if ("EMAIL_EXISTS" === Gs) throw Ys(ss, "email-already-in-use", cs);
              if ("USER_DISABLED" === Gs) throw Ys(ss, "user-disabled", cs);
              const Ks = ns[Gs] || Gs.toLowerCase().replace(/[_\s]+/g, "-");
              if (Es) throw rs(ss, Ks, Es);
              ms(ss, Ks)
            }
          } catch (cs) {
            if (cs instanceof us.f) throw cs;
            ms(ss, "network-request-failed", {
              message: String(cs)
            })
          }
        }
        async function Ls(ss, ws, Gs, us) {
          let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const cs = await Ws(ss, ws, Gs, us, ns);
          return "mfaPendingCredential" in cs && ms(ss, "multi-factor-auth-required", {
            _serverResponse: cs
          }), cs
        }

        function ps(ss, ws, Gs, us) {
          const ns = `${ws}${Gs}?${us}`;
          return ss.config.emulator ? Ts(ss.config, ns) : `${ss.config.apiScheme}://${ns}`
        }
        class vs {
          constructor(ss) {
            this.auth = ss, this.timer = null, this.promise = new Promise(((ss, ws) => {
              this.timer = setTimeout((() => ws(gs(this.auth, "network-request-failed"))), ts.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Ys(ss, ws, Gs) {
          const us = {
            appName: ss.name
          };
          Gs.email && (us.email = Gs.email), Gs.phoneNumber && (us.phoneNumber = Gs.phoneNumber);
          const ns = gs(ss, ws, us);
          return ns.customData._tokenResponse = Gs, ns
        }

        function as(ss) {
          if (ss) try {
            const ws = new Date(Number(ss));
            if (!isNaN(ws.getTime())) return ws.toUTCString()
          } catch (ws) {}
        }

        function fs(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, us.E)(ss).getIdToken(ws)
        }
        async function Ns(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Gs = (0, us.E)(ss),
            ns = await Gs.getIdToken(ws),
            cs = As(ns);
          Fs(cs && cs.exp && cs.auth_time && cs.iat, Gs.auth, "internal-error");
          const Es = "object" === typeof cs.firebase ? cs.firebase : void 0,
            Ks = null === Es || void 0 === Es ? void 0 : Es.sign_in_provider;
          return {
            claims: cs,
            token: ns,
            authTime: as(Xs(cs.auth_time)),
            issuedAtTime: as(Xs(cs.iat)),
            expirationTime: as(Xs(cs.exp)),
            signInProvider: Ks || null,
            signInSecondFactor: (null === Es || void 0 === Es ? void 0 : Es.sign_in_second_factor) || null
          }
        }

        function Xs(ss) {
          return 1e3 * Number(ss)
        }

        function As(ss) {
          const [ws, Gs, ns] = ss.split(".");
          if (void 0 === ws || void 0 === Gs || void 0 === ns) return Cs("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ss = (0, us.j)(Gs);
            return ss ? JSON.parse(ss) : (Cs("Failed to decode base64 JWT payload"), null)
          } catch (cs) {
            return Cs("Caught error parsing JWT payload as JSON", null === cs || void 0 === cs ? void 0 : cs.toString()), null
          }
        }
        async function ds(ss, ws) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return ws;
          try {
            return await ws
          } catch (Gs) {
            throw Gs instanceof us.f && function(ss) {
              let {
                code: ws
              } = ss;
              return "auth/user-disabled" === ws || "auth/user-token-expired" === ws
            }(Gs) && ss.auth.currentUser === ss && await ss.auth.signOut(), Gs
          }
        }
        class is {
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
            var ws;
            if (ss) {
              const ss = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ss
            } {
              this.errorBackoff = 3e4;
              const ss = (null !== (ws = this.user.stsTokenManager.expirationTime) && void 0 !== ws ? ws : 0) - Date.now() - 3e5;
              return Math.max(0, ss)
            }
          }
          schedule() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const ws = this.getInterval(ss);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), ws)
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
        class sw {
          constructor(ss, ws) {
            this.createdAt = ss, this.lastLoginAt = ws, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = as(this.lastLoginAt), this.creationTime = as(this.createdAt)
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
        async function ww(ss) {
          var ws;
          const Gs = ss.auth,
            us = await ss.getIdToken(),
            ns = await ds(ss, async function(ss, ws) {
              return Ws(ss, "POST", "/v1/accounts:lookup", ws)
            }(Gs, {
              idToken: us
            }));
          Fs(null === ns || void 0 === ns ? void 0 : ns.users.length, Gs, "internal-error");
          const Es = ns.users[0];
          ss._notifyReloadListener(Es);
          const Ks = (null === (ws = Es.providerUserInfo) || void 0 === ws ? void 0 : ws.length) ? Es.providerUserInfo.map((ss => {
            var {
              providerId: ws
            } = ss, Gs = cs(ss, ["providerId"]);
            return {
              providerId: ws,
              uid: Gs.rawId || "",
              displayName: Gs.displayName || null,
              email: Gs.email || null,
              phoneNumber: Gs.phoneNumber || null,
              photoURL: Gs.photoUrl || null
            }
          })) : [];
          const bs = (os = ss.providerData, Zs = Ks, [...os.filter((ss => !Zs.some((ws => ws.providerId === ss.providerId)))), ...Zs]);
          var os, Zs;
          const Us = ss.isAnonymous,
            Ps = !(ss.email && Es.passwordHash) && !(null === bs || void 0 === bs ? void 0 : bs.length),
            xs = !!Us && Ps,
            qs = {
              uid: Es.localId,
              displayName: Es.displayName || null,
              photoURL: Es.photoUrl || null,
              email: Es.email || null,
              emailVerified: Es.emailVerified || !1,
              phoneNumber: Es.phoneNumber || null,
              tenantId: Es.tenantId || null,
              providerData: bs,
              metadata: new sw(Es.createdAt, Es.lastLoginAt),
              isAnonymous: xs
            };
          Object.assign(ss, qs)
        }
        async function Gw(ss) {
          const ws = (0, us.E)(ss);
          await ww(ws), await ws.auth._persistUserIfCurrent(ws), ws.auth._notifyListenersIfCurrent(ws)
        }
        class uw {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ss) {
            Fs(ss.idToken, "internal-error"), Fs("undefined" !== typeof ss.idToken, "internal-error"), Fs("undefined" !== typeof ss.refreshToken, "internal-error");
            const ws = "expiresIn" in ss && "undefined" !== typeof ss.expiresIn ? Number(ss.expiresIn) : function(ss) {
              const ws = As(ss);
              return Fs(ws, "internal-error"), Fs("undefined" !== typeof ws.exp, "internal-error"), Fs("undefined" !== typeof ws.iat, "internal-error"), Number(ws.exp) - Number(ws.iat)
            }(ss.idToken);
            this.updateTokensAndExpiration(ss.idToken, ss.refreshToken, ws)
          }
          async getToken(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return Fs(!this.accessToken || this.refreshToken, ss, "user-token-expired"), ws || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ss, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ss, ws) {
            const {
              accessToken: Gs,
              refreshToken: ns,
              expiresIn: cs
            } = await async function(ss, ws) {
              const Gs = await Vs(ss, {}, (async () => {
                const Gs = (0, us.Y)({
                    grant_type: "refresh_token",
                    refresh_token: ws
                  }).slice(1),
                  {
                    tokenApiHost: ns,
                    apiKey: cs
                  } = ss.config,
                  Es = ps(ss, ns, "/v1/token", `key=${cs}`),
                  Ks = await ss._getAdditionalHeaders();
                return Ks["Content-Type"] = "application/x-www-form-urlencoded", hs.fetch()(Es, {
                  method: "POST",
                  headers: Ks,
                  body: Gs
                })
              }));
              return {
                accessToken: Gs.access_token,
                expiresIn: Gs.expires_in,
                refreshToken: Gs.refresh_token
              }
            }(ss, ws);
            this.updateTokensAndExpiration(Gs, ns, Number(cs))
          }
          updateTokensAndExpiration(ss, ws, Gs) {
            this.refreshToken = ws || null, this.accessToken = ss || null, this.expirationTime = Date.now() + 1e3 * Gs
          }
          static fromJSON(ss, ws) {
            const {
              refreshToken: Gs,
              accessToken: us,
              expirationTime: ns
            } = ws, cs = new uw;
            return Gs && (Fs("string" === typeof Gs, "internal-error", {
              appName: ss
            }), cs.refreshToken = Gs), us && (Fs("string" === typeof us, "internal-error", {
              appName: ss
            }), cs.accessToken = us), ns && (Fs("number" === typeof ns, "internal-error", {
              appName: ss
            }), cs.expirationTime = ns), cs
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
            return Object.assign(new uw, this.toJSON())
          }
          _performRefresh() {
            return zs("not implemented")
          }
        }

        function nw(ss, ws) {
          Fs("string" === typeof ss || "undefined" === typeof ss, "internal-error", {
            appName: ws
          })
        }
        class Ew {
          constructor(ss) {
            var {
              uid: ws,
              auth: Gs,
              stsTokenManager: us
            } = ss, ns = cs(ss, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new is(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = ws, this.auth = Gs, this.stsTokenManager = us, this.accessToken = us.accessToken, this.displayName = ns.displayName || null, this.email = ns.email || null, this.emailVerified = ns.emailVerified || !1, this.phoneNumber = ns.phoneNumber || null, this.photoURL = ns.photoURL || null, this.isAnonymous = ns.isAnonymous || !1, this.tenantId = ns.tenantId || null, this.providerData = ns.providerData ? [...ns.providerData] : [], this.metadata = new sw(ns.createdAt || void 0, ns.lastLoginAt || void 0)
          }
          async getIdToken(ss) {
            const ws = await ds(this, this.stsTokenManager.getToken(this.auth, ss));
            return Fs(ws, this.auth, "internal-error"), this.accessToken !== ws && (this.accessToken = ws, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), ws
          }
          getIdTokenResult(ss) {
            return Ns(this, ss)
          }
          reload() {
            return Gw(this)
          }
          _assign(ss) {
            this !== ss && (Fs(this.uid === ss.uid, this.auth, "internal-error"), this.displayName = ss.displayName, this.photoURL = ss.photoURL, this.email = ss.email, this.emailVerified = ss.emailVerified, this.phoneNumber = ss.phoneNumber, this.isAnonymous = ss.isAnonymous, this.tenantId = ss.tenantId, this.providerData = ss.providerData.map((ss => Object.assign({}, ss))), this.metadata._copy(ss.metadata), this.stsTokenManager._assign(ss.stsTokenManager))
          }
          _clone(ss) {
            const ws = new Ew(Object.assign(Object.assign({}, this), {
              auth: ss,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return ws.metadata._copy(this.metadata), ws
          }
          _onReload(ss) {
            Fs(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ss, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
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
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Gs = !1;
            ss.idToken && ss.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ss), Gs = !0), ws && await ww(this), await this.auth._persistUserIfCurrent(this), Gs && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ss = await this.getIdToken();
            return await ds(this, async function(ss, ws) {
              return Ws(ss, "POST", "/v1/accounts:delete", ws)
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
          static _fromJSON(ss, ws) {
            var Gs, us, ns, cs, Es, Ks, bs, os;
            const Zs = null !== (Gs = ws.displayName) && void 0 !== Gs ? Gs : void 0,
              Us = null !== (us = ws.email) && void 0 !== us ? us : void 0,
              Ps = null !== (ns = ws.phoneNumber) && void 0 !== ns ? ns : void 0,
              xs = null !== (cs = ws.photoURL) && void 0 !== cs ? cs : void 0,
              qs = null !== (Es = ws.tenantId) && void 0 !== Es ? Es : void 0,
              ks = null !== (Ks = ws._redirectEventId) && void 0 !== Ks ? Ks : void 0,
              Qs = null !== (bs = ws.createdAt) && void 0 !== bs ? bs : void 0,
              Ms = null !== (os = ws.lastLoginAt) && void 0 !== os ? os : void 0,
              {
                uid: ls,
                emailVerified: Cs,
                isAnonymous: ms,
                providerData: gs,
                stsTokenManager: rs
              } = ws;
            Fs(ls && rs, ss, "internal-error");
            const Ds = uw.fromJSON(this.name, rs);
            Fs("string" === typeof ls, ss, "internal-error"), nw(Zs, ss.name), nw(Us, ss.name), Fs("boolean" === typeof Cs, ss, "internal-error"), Fs("boolean" === typeof ms, ss, "internal-error"), nw(Ps, ss.name), nw(xs, ss.name), nw(qs, ss.name), nw(ks, ss.name), nw(Qs, ss.name), nw(Ms, ss.name);
            const ys = new Ew({
              uid: ls,
              auth: ss,
              email: Us,
              emailVerified: Cs,
              displayName: Zs,
              isAnonymous: ms,
              photoURL: xs,
              phoneNumber: Ps,
              tenantId: qs,
              stsTokenManager: Ds,
              createdAt: Qs,
              lastLoginAt: Ms
            });
            return gs && Array.isArray(gs) && (ys.providerData = gs.map((ss => Object.assign({}, ss)))), ks && (ys._redirectEventId = ks), ys
          }
          static async _fromIdTokenResponse(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const us = new uw;
            us.updateFromServerResponse(ws);
            const ns = new Ew({
              uid: ws.localId,
              auth: ss,
              stsTokenManager: us,
              isAnonymous: Gs
            });
            return await ww(ns), ns
          }
        }
        const Jw = new Map;

        function Kw(ss) {
          Os(ss instanceof Function, "Expected a class definition");
          let ws = Jw.get(ss);
          return ws ? (Os(ws instanceof ss, "Instance stored in cache mismatched with class"), ws) : (ws = new ss, Jw.set(ss, ws), ws)
        }
        class jw {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ss, ws) {
            this.storage[ss] = ws
          }
          async _get(ss) {
            const ws = this.storage[ss];
            return void 0 === ws ? null : ws
          }
          async _remove(ss) {
            delete this.storage[ss]
          }
          _addListener(ss, ws) {}
          _removeListener(ss, ws) {}
        }
        jw.type = "NONE";
        const bw = jw;

        function ow(ss, ws, Gs) {
          return `firebase:${ss}:${ws}:${Gs}`
        }
        class Zw {
          constructor(ss, ws, Gs) {
            this.persistence = ss, this.auth = ws, this.userKey = Gs;
            const {
              config: us,
              name: ns
            } = this.auth;
            this.fullUserKey = ow(this.userKey, us.apiKey, ns), this.fullPersistenceKey = ow("persistence", us.apiKey, ns), this.boundEventHandler = ws._onStorageEvent.bind(ws), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ss) {
            return this.persistence._set(this.fullUserKey, ss.toJSON())
          }
          async getCurrentUser() {
            const ss = await this.persistence._get(this.fullUserKey);
            return ss ? Ew._fromJSON(this.auth, ss) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ss) {
            if (this.persistence === ss) return;
            const ws = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ss, ws ? this.setCurrentUser(ws) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!ws.length) return new Zw(Kw(bw), ss, Gs);
            const us = (await Promise.all(ws.map((async ss => {
              if (await ss._isAvailable()) return ss
            })))).filter((ss => ss));
            let ns = us[0] || Kw(bw);
            const cs = ow(Gs, ss.config.apiKey, ss.name);
            let Es = null;
            for (const os of ws) try {
              const ws = await os._get(cs);
              if (ws) {
                const Gs = Ew._fromJSON(ss, ws);
                os !== ns && (Es = Gs), ns = os;
                break
              }
            } catch (bs) {}
            const Ks = us.filter((ss => ss._shouldAllowMigration));
            return ns._shouldAllowMigration && Ks.length ? (ns = Ks[0], Es && await ns._set(cs, Es.toJSON()), await Promise.all(ws.map((async ss => {
              if (ss !== ns) try {
                await ss._remove(cs)
              } catch (bs) {}
            }))), new Zw(ns, ss, Gs)) : new Zw(ns, ss, Gs)
          }
        }

        function Uw(ss) {
          const ws = ss.toLowerCase();
          if (ws.includes("opera/") || ws.includes("opr/") || ws.includes("opios/")) return "Opera";
          if (kw(ws)) return "IEMobile";
          if (ws.includes("msie") || ws.includes("trident/")) return "IE";
          if (ws.includes("edge/")) return "Edge";
          if (Pw(ws)) return "Firefox";
          if (ws.includes("silk/")) return "Silk";
          if (Mw(ws)) return "Blackberry";
          if (lw(ws)) return "Webos";
          if (xw(ws)) return "Safari";
          if ((ws.includes("chrome/") || qw(ws)) && !ws.includes("edge/")) return "Chrome";
          if (Qw(ws)) return "Android";
          {
            const ws = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Gs = ss.match(ws);
            if (2 === (null === Gs || void 0 === Gs ? void 0 : Gs.length)) return Gs[1]
          }
          return "Other"
        }

        function Pw() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, us.I)();
          return /firefox\//i.test(ss)
        }

        function xw() {
          const ss = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, us.I)()).toLowerCase();
          return ss.includes("safari/") && !ss.includes("chrome/") && !ss.includes("crios/") && !ss.includes("android")
        }

        function qw() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, us.I)();
          return /crios\//i.test(ss)
        }

        function kw() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, us.I)();
          return /iemobile/i.test(ss)
        }

        function Qw() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, us.I)();
          return /android/i.test(ss)
        }

        function Mw() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, us.I)();
          return /blackberry/i.test(ss)
        }

        function lw() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, us.I)();
          return /webos/i.test(ss)
        }

        function Cw() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, us.I)();
          return /iphone|ipad|ipod/i.test(ss) || /macintosh/i.test(ss) && /mobile/i.test(ss)
        }

        function mw() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, us.I)();
          return Cw(ss) || Qw(ss) || lw(ss) || Mw(ss) || /windows phone/i.test(ss) || kw(ss)
        }

        function gw(ss) {
          let ws, Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ss) {
            case "Browser":
              ws = Uw((0, us.I)());
              break;
            case "Worker":
              ws = `${Uw((0,us.I)())}-${ss}`;
              break;
            default:
              ws = ss
          }
          const cs = Gs.length ? Gs.join(",") : "FirebaseCore-web";
          return `${ws}/JsCore/${ns.e}/${cs}`
        }
        async function rw(ss, ws) {
          return Ws(ss, "GET", "/v2/recaptchaConfig", Rs(ss, ws))
        }

        function Dw(ss) {
          return void 0 !== ss && void 0 !== ss.getResponse
        }

        function yw(ss) {
          return void 0 !== ss && void 0 !== ss.enterprise
        }
        class Fw {
          constructor(ss) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ss.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ss.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ss.recaptchaEnforcementState.some((ss => "EMAIL_PASSWORD_PROVIDER" === ss.provider && "OFF" !== ss.enforcementState))
          }
        }

        function zw(ss) {
          return new Promise(((ws, Gs) => {
            const us = document.createElement("script");
            us.setAttribute("src", ss), us.onload = ws, us.onerror = ss => {
                const ws = gs("internal-error");
                ws.customData = ss, Gs(ws)
              }, us.type = "text/javascript", us.charset = "UTF-8",
              function() {
                var ss, ws;
                return null !== (ws = null === (ss = document.getElementsByTagName("head")) || void 0 === ss ? void 0 : ss[0]) && void 0 !== ws ? ws : document
              }().appendChild(us)
          }))
        }

        function Ow(ss) {
          return `__${ss}${Math.floor(1e6*Math.random())}`
        }
        class Iw {
          constructor(ss) {
            this.type = "recaptcha-enterprise", this.auth = Tw(ss)
          }
          async verify() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Gs(ws, Gs, us) {
              const ns = window.grecaptcha;
              yw(ns) ? ns.enterprise.ready((() => {
                ns.enterprise.execute(ws, {
                  action: ss
                }).then((ss => {
                  Gs(ss)
                })).catch((() => {
                  Gs("NO_RECAPTCHA")
                }))
              })) : us(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ss, us) => {
              (async function(ss) {
                if (!ws) {
                  if (null == ss.tenantId && null != ss._agentRecaptchaConfig) return ss._agentRecaptchaConfig.siteKey;
                  if (null != ss.tenantId && void 0 !== ss._tenantRecaptchaConfigs[ss.tenantId]) return ss._tenantRecaptchaConfigs[ss.tenantId].siteKey
                }
                return new Promise((async (ws, Gs) => {
                  rw(ss, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((us => {
                    if (void 0 !== us.recaptchaKey) {
                      const Gs = new Fw(us);
                      return null == ss.tenantId ? ss._agentRecaptchaConfig = Gs : ss._tenantRecaptchaConfigs[ss.tenantId] = Gs, ws(Gs.siteKey)
                    }
                    Gs(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ss => {
                    Gs(ss)
                  }))
                }))
              })(this.auth).then((ns => {
                if (!ws && yw(window.grecaptcha)) Gs(ns, ss, us);
                else {
                  if ("undefined" === typeof window) return void us(new Error("RecaptchaVerifier is only supported in browser"));
                  zw("https://www.google.com/recaptcha/enterprise.js?render=" + ns).then((() => {
                    Gs(ns, ss, us)
                  })).catch((ss => {
                    us(ss)
                  }))
                }
              })).catch((ss => {
                us(ss)
              }))
            }))
          }
        }
        async function ew(ss, ws, Gs) {
          let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const ns = new Iw(ss);
          let cs;
          try {
            cs = await ns.verify(Gs)
          } catch (Ks) {
            cs = await ns.verify(Gs, !0)
          }
          const Es = Object.assign({}, ws);
          return us ? Object.assign(Es, {
            captchaResp: cs
          }) : Object.assign(Es, {
            captchaResponse: cs
          }), Object.assign(Es, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Es, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Es
        }
        class Bw {
          constructor(ss) {
            this.auth = ss, this.queue = []
          }
          pushCallback(ss, ws) {
            const Gs = ws => new Promise(((Gs, us) => {
              try {
                Gs(ss(ws))
              } catch (ns) {
                us(ns)
              }
            }));
            Gs.onAbort = ws, this.queue.push(Gs);
            const us = this.queue.length - 1;
            return () => {
              this.queue[us] = () => Promise.resolve()
            }
          }
          async runMiddleware(ss) {
            if (this.auth.currentUser === ss) return;
            const ws = [];
            try {
              for (const Gs of this.queue) await Gs(ss), Gs.onAbort && ws.push(Gs.onAbort)
            } catch (Gs) {
              ws.reverse();
              for (const ss of ws) try {
                ss()
              } catch (us) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Gs || void 0 === Gs ? void 0 : Gs.message
              })
            }
          }
        }
        class Hw {
          constructor(ss, ws, Gs, us) {
            this.app = ss, this.heartbeatServiceProvider = ws, this.appCheckServiceProvider = Gs, this.config = us, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new hw(this), this.idTokenSubscription = new hw(this), this.beforeStateQueue = new Bw(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Qs, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ss.name, this.clientVersion = us.sdkClientVersion
          }
          _initializeWithPersistence(ss, ws) {
            return ws && (this._popupRedirectResolver = Kw(ws)), this._initializationPromise = this.queue((async () => {
              var Gs, us;
              if (!this._deleted && (this.persistenceManager = await Zw.create(this, ss), !this._deleted)) {
                if (null === (Gs = this._popupRedirectResolver) || void 0 === Gs ? void 0 : Gs._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (ns) {}
                await this.initializeCurrentUser(ws), this.lastNotifiedUid = (null === (us = this.currentUser) || void 0 === us ? void 0 : us.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ss = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ss ? this.currentUser && ss && this.currentUser.uid === ss.uid ? (this._currentUser._assign(ss), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ss, !0) : void 0
          }
          async initializeCurrentUser(ss) {
            var ws;
            const Gs = await this.assertedPersistence.getCurrentUser();
            let us = Gs,
              ns = !1;
            if (ss && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Gs = null === (ws = this.redirectUser) || void 0 === ws ? void 0 : ws._redirectEventId,
                cs = null === us || void 0 === us ? void 0 : us._redirectEventId,
                Es = await this.tryRedirectSignIn(ss);
              Gs && Gs !== cs || !(null === Es || void 0 === Es ? void 0 : Es.user) || (us = Es.user, ns = !0)
            }
            if (!us) return this.directlySetCurrentUser(null);
            if (!us._redirectEventId) {
              if (ns) try {
                await this.beforeStateQueue.runMiddleware(us)
              } catch (cs) {
                us = Gs, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(cs)))
              }
              return us ? this.reloadAndSetCurrentUserOrClear(us) : this.directlySetCurrentUser(null)
            }
            return Fs(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === us._redirectEventId ? this.directlySetCurrentUser(us) : this.reloadAndSetCurrentUserOrClear(us)
          }
          async tryRedirectSignIn(ss) {
            let ws = null;
            try {
              ws = await this._popupRedirectResolver._completeRedirectFn(this, ss, !0)
            } catch (Gs) {
              await this._setRedirectUser(null)
            }
            return ws
          }
          async reloadAndSetCurrentUserOrClear(ss) {
            try {
              await ww(ss)
            } catch (ws) {
              if ("auth/network-request-failed" !== (null === ws || void 0 === ws ? void 0 : ws.code)) return this.directlySetCurrentUser(null)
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
            const ws = ss ? (0, us.E)(ss) : null;
            return ws && Fs(ws.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(ws && ws._clone(this))
          }
          async _updateCurrentUser(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ss && Fs(this.tenantId === ss.tenantId, this, "tenant-id-mismatch"), ws || await this.beforeStateQueue.runMiddleware(ss), this.queue((async () => {
              await this.directlySetCurrentUser(ss), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ss) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Kw(ss))
            }))
          }
          async initializeRecaptchaConfig() {
            const ss = await rw(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              ws = new Fw(ss);
            if (null == this.tenantId ? this._agentRecaptchaConfig = ws : this._tenantRecaptchaConfigs[this.tenantId] = ws, ws.emailPasswordEnabled) {
              new Iw(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ss) {
            this._errorFactory = new us.e("auth", "Firebase", ss())
          }
          onAuthStateChanged(ss, ws, Gs) {
            return this.registerStateListener(this.authStateSubscription, ss, ws, Gs)
          }
          beforeAuthStateChanged(ss, ws) {
            return this.beforeStateQueue.pushCallback(ss, ws)
          }
          onIdTokenChanged(ss, ws, Gs) {
            return this.registerStateListener(this.idTokenSubscription, ss, ws, Gs)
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
          async _setRedirectUser(ss, ws) {
            const Gs = await this.getOrInitRedirectPersistenceManager(ws);
            return null === ss ? Gs.removeCurrentUser() : Gs.setCurrentUser(ss)
          }
          async getOrInitRedirectPersistenceManager(ss) {
            if (!this.redirectPersistenceManager) {
              const ws = ss && Kw(ss) || this._popupRedirectResolver;
              Fs(ws, this, "argument-error"), this.redirectPersistenceManager = await Zw.create(this, [Kw(ws._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ss) {
            var ws, Gs;
            return this._isInitialized && await this.queue((async () => {})), (null === (ws = this._currentUser) || void 0 === ws ? void 0 : ws._redirectEventId) === ss ? this._currentUser : (null === (Gs = this.redirectUser) || void 0 === Gs ? void 0 : Gs._redirectEventId) === ss ? this.redirectUser : null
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
            var ss, ws;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Gs = null !== (ws = null === (ss = this.currentUser) || void 0 === ss ? void 0 : ss.uid) && void 0 !== ws ? ws : null;
            this.lastNotifiedUid !== Gs && (this.lastNotifiedUid = Gs, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ss, ws, Gs, us) {
            if (this._deleted) return () => {};
            const ns = "function" === typeof ws ? ws : ws.next.bind(ws),
              cs = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return Fs(cs, this, "internal-error"), cs.then((() => ns(this.currentUser))), "function" === typeof ws ? ss.addObserver(ws, Gs, us) : ss.addObserver(ws)
          }
          async directlySetCurrentUser(ss) {
            this.currentUser && this.currentUser !== ss && this._currentUser._stopProactiveRefresh(), ss && this.isProactiveRefreshEnabled && ss._startProactiveRefresh(), this.currentUser = ss, ss ? await this.assertedPersistence.setCurrentUser(ss) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ss) {
            return this.operations = this.operations.then(ss, ss), this.operations
          }
          get assertedPersistence() {
            return Fs(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ss) {
            ss && !this.frameworks.includes(ss) && (this.frameworks.push(ss), this.frameworks.sort(), this.clientVersion = gw(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ss;
            const ws = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (ws["X-Firebase-gmpid"] = this.app.options.appId);
            const Gs = await (null === (ss = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ss ? void 0 : ss.getHeartbeatsHeader());
            Gs && (ws["X-Firebase-Client"] = Gs);
            const us = await this._getAppCheckToken();
            return us && (ws["X-Firebase-AppCheck"] = us), ws
          }
          async _getAppCheckToken() {
            var ss;
            const ws = await (null === (ss = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ss ? void 0 : ss.getToken());
            return (null === ws || void 0 === ws ? void 0 : ws.error) && function(ss) {
              if (ls.logLevel <= Es.e.WARN) {
                for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
                ls.warn(`Auth (${ns.e}): ${ss}`, ...Gs)
              }
            }(`Error while retrieving App Check token: ${ws.error}`), null === ws || void 0 === ws ? void 0 : ws.token
          }
        }

        function Tw(ss) {
          return (0, us.E)(ss)
        }
        class hw {
          constructor(ss) {
            this.auth = ss, this.observer = null, this.addObserver = (0, us.s)((ss => this.observer = ss))
          }
          get next() {
            return Fs(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function Sw(ss, ws) {
          const Gs = (0, ns.C)(ss, "auth");
          if (Gs.isInitialized()) {
            const ss = Gs.getImmediate(),
              ns = Gs.getOptions();
            if ((0, us.v)(ns, null !== ws && void 0 !== ws ? ws : {})) return ss;
            ms(ss, "already-initialized")
          }
          return Gs.initialize({
            options: ws
          })
        }

        function tw(ss, ws, Gs) {
          const us = Tw(ss);
          Fs(us._canInitEmulator, us, "emulator-config-failed"), Fs(/^https?:\/\//.test(ws), us, "invalid-emulator-scheme");
          const ns = !!(null === Gs || void 0 === Gs ? void 0 : Gs.disableWarnings),
            cs = Rw(ws),
            {
              host: Es,
              port: Ks
            } = function(ss) {
              const ws = Rw(ss),
                Gs = /(\/\/)?([^?#/]+)/.exec(ss.substr(ws.length));
              if (!Gs) return {
                host: "",
                port: null
              };
              const us = Gs[2].split("@").pop() || "",
                ns = /^(\[[^\]]+\])(:|$)/.exec(us);
              if (ns) {
                const ss = ns[1];
                return {
                  host: ss,
                  port: Ww(us.substr(ss.length + 1))
                }
              } {
                const [ss, ws] = us.split(":");
                return {
                  host: ss,
                  port: Ww(ws)
                }
              }
            }(ws),
            bs = null === Ks ? "" : `:${Ks}`;
          us.config.emulator = {
            url: `${cs}//${Es}${bs}/`
          }, us.settings.appVerificationDisabledForTesting = !0, us.emulatorConfig = Object.freeze({
            host: Es,
            port: Ks,
            protocol: cs.replace(":", ""),
            options: Object.freeze({
              disableWarnings: ns
            })
          }), ns || function() {
            function ss() {
              const ss = document.createElement("p"),
                ws = ss.style;
              ss.innerText = "Running in emulator mode. Do not use with production credentials.", ws.position = "fixed", ws.width = "100%", ws.backgroundColor = "#ffffff", ws.border = ".1em solid #000000", ws.color = "#b50000", ws.bottom = "0px", ws.left = "0px", ws.margin = "0px", ws.zIndex = "10000", ws.textAlign = "center", ss.classList.add("firebase-emulator-warning"), document.body.appendChild(ss)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ss) : ss())
          }()
        }

        function Rw(ss) {
          const ws = ss.indexOf(":");
          return ws < 0 ? "" : ss.substr(0, ws + 1)
        }

        function Ww(ss) {
          if (!ss) return null;
          const ws = Number(ss);
          return isNaN(ws) ? null : ws
        }
        class Vw {
          constructor(ss, ws) {
            this.providerId = ss, this.signInMethod = ws
          }
          toJSON() {
            return zs("not implemented")
          }
          _getIdTokenResponse(ss) {
            return zs("not implemented")
          }
          _linkToIdToken(ss, ws) {
            return zs("not implemented")
          }
          _getReauthenticationResolver(ss) {
            return zs("not implemented")
          }
        }
        async function Lw(ss, ws) {
          return Ws(ss, "POST", "/v1/accounts:resetPassword", Rs(ss, ws))
        }
        async function pw(ss, ws) {
          return Ws(ss, "POST", "/v1/accounts:update", ws)
        }
        async function vw(ss, ws) {
          return Ls(ss, "POST", "/v1/accounts:signInWithPassword", Rs(ss, ws))
        }
        async function Yw(ss, ws) {
          return Ws(ss, "POST", "/v1/accounts:sendOobCode", Rs(ss, ws))
        }
        async function aw(ss, ws) {
          return Yw(ss, ws)
        }
        async function fw(ss, ws) {
          return Yw(ss, ws)
        }
        class Nw extends Vw {
          constructor(ss, ws, Gs) {
            let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Gs), this._email = ss, this._password = ws, this._tenantId = us
          }
          static _fromEmailAndPassword(ss, ws) {
            return new Nw(ss, ws, "password")
          }
          static _fromEmailAndCode(ss, ws) {
            return new Nw(ss, ws, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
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
            const ws = "string" === typeof ss ? JSON.parse(ss) : ss;
            if ((null === ws || void 0 === ws ? void 0 : ws.email) && (null === ws || void 0 === ws ? void 0 : ws.password)) {
              if ("password" === ws.signInMethod) return this._fromEmailAndPassword(ws.email, ws.password);
              if ("emailLink" === ws.signInMethod) return this._fromEmailAndCode(ws.email, ws.password, ws.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ss) {
            var ws;
            switch (this.signInMethod) {
              case "password":
                const Gs = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (ws = ss._getRecaptchaConfig()) || void 0 === ws ? void 0 : ws.emailPasswordEnabled) {
                  const ws = await ew(ss, Gs, "signInWithPassword");
                  return vw(ss, ws)
                }
                return vw(ss, Gs).catch((async ws => {
                  if ("auth/missing-recaptcha-token" === ws.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const ws = await ew(ss, Gs, "signInWithPassword");
                    return vw(ss, ws)
                  }
                  return Promise.reject(ws)
                }));
              case "emailLink":
                return async function(ss, ws) {
                  return Ls(ss, "POST", "/v1/accounts:signInWithEmailLink", Rs(ss, ws))
                }(ss, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                ms(ss, "internal-error")
            }
          }
          async _linkToIdToken(ss, ws) {
            switch (this.signInMethod) {
              case "password":
                return pw(ss, {
                  idToken: ws,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ss, ws) {
                  return Ls(ss, "POST", "/v1/accounts:signInWithEmailLink", Rs(ss, ws))
                }(ss, {
                  idToken: ws,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                ms(ss, "internal-error")
            }
          }
          _getReauthenticationResolver(ss) {
            return this._getIdTokenResponse(ss)
          }
        }
        async function Xw(ss, ws) {
          return Ls(ss, "POST", "/v1/accounts:signInWithIdp", Rs(ss, ws))
        }
        class Aw extends Vw {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ss) {
            const ws = new Aw(ss.providerId, ss.signInMethod);
            return ss.idToken || ss.accessToken ? (ss.idToken && (ws.idToken = ss.idToken), ss.accessToken && (ws.accessToken = ss.accessToken), ss.nonce && !ss.pendingToken && (ws.nonce = ss.nonce), ss.pendingToken && (ws.pendingToken = ss.pendingToken)) : ss.oauthToken && ss.oauthTokenSecret ? (ws.accessToken = ss.oauthToken, ws.secret = ss.oauthTokenSecret) : ms("argument-error"), ws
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
            const ws = "string" === typeof ss ? JSON.parse(ss) : ss,
              {
                providerId: Gs,
                signInMethod: us
              } = ws,
              ns = cs(ws, ["providerId", "signInMethod"]);
            if (!Gs || !us) return null;
            const Es = new Aw(Gs, us);
            return Es.idToken = ns.idToken || void 0, Es.accessToken = ns.accessToken || void 0, Es.secret = ns.secret, Es.nonce = ns.nonce, Es.pendingToken = ns.pendingToken || null, Es
          }
          _getIdTokenResponse(ss) {
            return Xw(ss, this.buildRequest())
          }
          _linkToIdToken(ss, ws) {
            const Gs = this.buildRequest();
            return Gs.idToken = ws, Xw(ss, Gs)
          }
          _getReauthenticationResolver(ss) {
            const ws = this.buildRequest();
            return ws.autoCreate = !1, Xw(ss, ws)
          }
          buildRequest() {
            const ss = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ss.pendingToken = this.pendingToken;
            else {
              const ws = {};
              this.idToken && (ws.id_token = this.idToken), this.accessToken && (ws.access_token = this.accessToken), this.secret && (ws.oauth_token_secret = this.secret), ws.providerId = this.providerId, this.nonce && !this.pendingToken && (ws.nonce = this.nonce), ss.postBody = (0, us.Y)(ws)
            }
            return ss
          }
        }
        const dw = {
          USER_NOT_FOUND: "user-not-found"
        };
        class iw extends Vw {
          constructor(ss) {
            super("phone", "phone"), this.params = ss
          }
          static _fromVerification(ss, ws) {
            return new iw({
              verificationId: ss,
              verificationCode: ws
            })
          }
          static _fromTokenResponse(ss, ws) {
            return new iw({
              phoneNumber: ss,
              temporaryProof: ws
            })
          }
          _getIdTokenResponse(ss) {
            return async function(ss, ws) {
              return Ls(ss, "POST", "/v1/accounts:signInWithPhoneNumber", Rs(ss, ws))
            }(ss, this._makeVerificationRequest())
          }
          _linkToIdToken(ss, ws) {
            return async function(ss, ws) {
              const Gs = await Ls(ss, "POST", "/v1/accounts:signInWithPhoneNumber", Rs(ss, ws));
              if (Gs.temporaryProof) throw Ys(ss, "account-exists-with-different-credential", Gs);
              return Gs
            }(ss, Object.assign({
              idToken: ws
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ss) {
            return async function(ss, ws) {
              return Ls(ss, "POST", "/v1/accounts:signInWithPhoneNumber", Rs(ss, Object.assign(Object.assign({}, ws), {
                operation: "REAUTH"
              })), dw)
            }(ss, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ss,
              phoneNumber: ws,
              verificationId: Gs,
              verificationCode: us
            } = this.params;
            return ss && ws ? {
              temporaryProof: ss,
              phoneNumber: ws
            } : {
              sessionInfo: Gs,
              code: us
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
              verificationId: ws,
              verificationCode: Gs,
              phoneNumber: us,
              temporaryProof: ns
            } = ss;
            return Gs || ws || us || ns ? new iw({
              verificationId: ws,
              verificationCode: Gs,
              phoneNumber: us,
              temporaryProof: ns
            }) : null
          }
        }
        class sG {
          constructor(ss) {
            var ws, Gs, ns, cs, Es, Ks;
            const bs = (0, us.U)((0, us.w)(ss)),
              os = null !== (ws = bs.apiKey) && void 0 !== ws ? ws : null,
              Zs = null !== (Gs = bs.oobCode) && void 0 !== Gs ? Gs : null,
              Us = function(ss) {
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
              }(null !== (ns = bs.mode) && void 0 !== ns ? ns : null);
            Fs(os && Zs && Us, "argument-error"), this.apiKey = os, this.operation = Us, this.code = Zs, this.continueUrl = null !== (cs = bs.continueUrl) && void 0 !== cs ? cs : null, this.languageCode = null !== (Es = bs.languageCode) && void 0 !== Es ? Es : null, this.tenantId = null !== (Ks = bs.tenantId) && void 0 !== Ks ? Ks : null
          }
          static parseLink(ss) {
            const ws = function(ss) {
              const ws = (0, us.U)((0, us.w)(ss)).link,
                Gs = ws ? (0, us.U)((0, us.w)(ws)).deep_link_id : null,
                ns = (0, us.U)((0, us.w)(ss)).deep_link_id;
              return (ns ? (0, us.U)((0, us.w)(ns)).link : null) || ns || Gs || ws || ss
            }(ss);
            try {
              return new sG(ws)
            } catch (Gs) {
              return null
            }
          }
        }

        function wG(ss) {
          return sG.parseLink(ss)
        }
        class GG {
          constructor() {
            this.providerId = GG.PROVIDER_ID
          }
          static credential(ss, ws) {
            return Nw._fromEmailAndPassword(ss, ws)
          }
          static credentialWithLink(ss, ws) {
            const Gs = sG.parseLink(ws);
            return Fs(Gs, "argument-error"), Nw._fromEmailAndCode(ss, Gs.code, Gs.tenantId)
          }
        }
        GG.PROVIDER_ID = "password", GG.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", GG.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class uG {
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
        class nG extends uG {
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
        class cG extends nG {
          static credentialFromJSON(ss) {
            const ws = "string" === typeof ss ? JSON.parse(ss) : ss;
            return Fs("providerId" in ws && "signInMethod" in ws, "argument-error"), Aw._fromParams(ws)
          }
          credential(ss) {
            return this._credential(Object.assign(Object.assign({}, ss), {
              nonce: ss.rawNonce
            }))
          }
          _credential(ss) {
            return Fs(ss.idToken || ss.accessToken, "argument-error"), Aw._fromParams(Object.assign(Object.assign({}, ss), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ss) {
            return cG.oauthCredentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return cG.oauthCredentialFromTaggedObject(ss.customData || {})
          }
          static oauthCredentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ws
            } = ss;
            if (!ws) return null;
            const {
              oauthIdToken: Gs,
              oauthAccessToken: us,
              oauthTokenSecret: ns,
              pendingToken: cs,
              nonce: Es,
              providerId: Ks
            } = ws;
            if (!us && !ns && !Gs && !cs) return null;
            if (!Ks) return null;
            try {
              return new cG(Ks)._credential({
                idToken: Gs,
                accessToken: us,
                nonce: Es,
                pendingToken: cs
              })
            } catch (bs) {
              return null
            }
          }
        }
        class EG extends nG {
          constructor() {
            super("facebook.com")
          }
          static credential(ss) {
            return Aw._fromParams({
              providerId: EG.PROVIDER_ID,
              signInMethod: EG.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ss
            })
          }
          static credentialFromResult(ss) {
            return EG.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return EG.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ws
            } = ss;
            if (!ws || !("oauthAccessToken" in ws)) return null;
            if (!ws.oauthAccessToken) return null;
            try {
              return EG.credential(ws.oauthAccessToken)
            } catch (Gs) {
              return null
            }
          }
        }
        EG.FACEBOOK_SIGN_IN_METHOD = "facebook.com", EG.PROVIDER_ID = "facebook.com";
        class JG extends nG {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ss, ws) {
            return Aw._fromParams({
              providerId: JG.PROVIDER_ID,
              signInMethod: JG.GOOGLE_SIGN_IN_METHOD,
              idToken: ss,
              accessToken: ws
            })
          }
          static credentialFromResult(ss) {
            return JG.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return JG.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ws
            } = ss;
            if (!ws) return null;
            const {
              oauthIdToken: Gs,
              oauthAccessToken: us
            } = ws;
            if (!Gs && !us) return null;
            try {
              return JG.credential(Gs, us)
            } catch (ns) {
              return null
            }
          }
        }
        JG.GOOGLE_SIGN_IN_METHOD = "google.com", JG.PROVIDER_ID = "google.com";
        class KG extends nG {
          constructor() {
            super("github.com")
          }
          static credential(ss) {
            return Aw._fromParams({
              providerId: KG.PROVIDER_ID,
              signInMethod: KG.GITHUB_SIGN_IN_METHOD,
              accessToken: ss
            })
          }
          static credentialFromResult(ss) {
            return KG.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return KG.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ws
            } = ss;
            if (!ws || !("oauthAccessToken" in ws)) return null;
            if (!ws.oauthAccessToken) return null;
            try {
              return KG.credential(ws.oauthAccessToken)
            } catch (Gs) {
              return null
            }
          }
        }
        KG.GITHUB_SIGN_IN_METHOD = "github.com", KG.PROVIDER_ID = "github.com";
        class jG extends Vw {
          constructor(ss, ws) {
            super(ss, ss), this.pendingToken = ws
          }
          _getIdTokenResponse(ss) {
            return Xw(ss, this.buildRequest())
          }
          _linkToIdToken(ss, ws) {
            const Gs = this.buildRequest();
            return Gs.idToken = ws, Xw(ss, Gs)
          }
          _getReauthenticationResolver(ss) {
            const ws = this.buildRequest();
            return ws.autoCreate = !1, Xw(ss, ws)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ss) {
            const ws = "string" === typeof ss ? JSON.parse(ss) : ss,
              {
                providerId: Gs,
                signInMethod: us,
                pendingToken: ns
              } = ws;
            return Gs && us && ns && Gs === us ? new jG(Gs, ns) : null
          }
          static _create(ss, ws) {
            return new jG(ss, ws)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class bG extends uG {
          constructor(ss) {
            Fs(ss.startsWith("saml."), "argument-error"), super(ss)
          }
          static credentialFromResult(ss) {
            return bG.samlCredentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return bG.samlCredentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromJSON(ss) {
            const ws = jG.fromJSON(ss);
            return Fs(ws, "argument-error"), ws
          }
          static samlCredentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ws
            } = ss;
            if (!ws) return null;
            const {
              pendingToken: Gs,
              providerId: us
            } = ws;
            if (!Gs || !us) return null;
            try {
              return jG._create(us, Gs)
            } catch (ns) {
              return null
            }
          }
        }
        class oG extends nG {
          constructor() {
            super("twitter.com")
          }
          static credential(ss, ws) {
            return Aw._fromParams({
              providerId: oG.PROVIDER_ID,
              signInMethod: oG.TWITTER_SIGN_IN_METHOD,
              oauthToken: ss,
              oauthTokenSecret: ws
            })
          }
          static credentialFromResult(ss) {
            return oG.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return oG.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ws
            } = ss;
            if (!ws) return null;
            const {
              oauthAccessToken: Gs,
              oauthTokenSecret: us
            } = ws;
            if (!Gs || !us) return null;
            try {
              return oG.credential(Gs, us)
            } catch (ns) {
              return null
            }
          }
        }
        async function ZG(ss, ws) {
          return Ls(ss, "POST", "/v1/accounts:signUp", Rs(ss, ws))
        }
        oG.TWITTER_SIGN_IN_METHOD = "twitter.com", oG.PROVIDER_ID = "twitter.com";
        class UG {
          constructor(ss) {
            this.user = ss.user, this.providerId = ss.providerId, this._tokenResponse = ss._tokenResponse, this.operationType = ss.operationType
          }
          static async _fromIdTokenResponse(ss, ws, Gs) {
            let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const ns = await Ew._fromIdTokenResponse(ss, Gs, us),
              cs = PG(Gs);
            return new UG({
              user: ns,
              providerId: cs,
              _tokenResponse: Gs,
              operationType: ws
            })
          }
          static async _forOperation(ss, ws, Gs) {
            await ss._updateTokensIfNecessary(Gs, !0);
            const us = PG(Gs);
            return new UG({
              user: ss,
              providerId: us,
              _tokenResponse: Gs,
              operationType: ws
            })
          }
        }

        function PG(ss) {
          return ss.providerId ? ss.providerId : "phoneNumber" in ss ? "phone" : null
        }
        async function xG(ss) {
          var ws;
          const Gs = Tw(ss);
          if (await Gs._initializationPromise, null === (ws = Gs.currentUser) || void 0 === ws ? void 0 : ws.isAnonymous) return new UG({
            user: Gs.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const us = await ZG(Gs, {
              returnSecureToken: !0
            }),
            ns = await UG._fromIdTokenResponse(Gs, "signIn", us, !0);
          return await Gs._updateCurrentUser(ns.user), ns
        }
        class qG extends us.f {
          constructor(ss, ws, Gs, us) {
            var ns;
            super(ws.code, ws.message), this.operationType = Gs, this.user = us, Object.setPrototypeOf(this, qG.prototype), this.customData = {
              appName: ss.name,
              tenantId: null !== (ns = ss.tenantId) && void 0 !== ns ? ns : void 0,
              _serverResponse: ws.customData._serverResponse,
              operationType: Gs
            }
          }
          static _fromErrorAndOperation(ss, ws, Gs, us) {
            return new qG(ss, ws, Gs, us)
          }
        }

        function kG(ss, ws, Gs, us) {
          return ("reauthenticate" === ws ? Gs._getReauthenticationResolver(ss) : Gs._getIdTokenResponse(ss)).catch((Gs => {
            if ("auth/multi-factor-auth-required" === Gs.code) throw qG._fromErrorAndOperation(ss, Gs, ws, us);
            throw Gs
          }))
        }

        function QG(ss) {
          return new Set(ss.map((ss => {
            let {
              providerId: ws
            } = ss;
            return ws
          })).filter((ss => !!ss)))
        }
        async function MG(ss, ws) {
          const Gs = (0, us.E)(ss);
          await CG(!0, Gs, ws);
          const {
            providerUserInfo: ns
          } = await async function(ss, ws) {
            return Ws(ss, "POST", "/v1/accounts:update", ws)
          }(Gs.auth, {
            idToken: await Gs.getIdToken(),
            deleteProvider: [ws]
          }), cs = QG(ns || []);
          return Gs.providerData = Gs.providerData.filter((ss => cs.has(ss.providerId))), cs.has("phone") || (Gs.phoneNumber = null), await Gs.auth._persistUserIfCurrent(Gs), Gs
        }
        async function lG(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const us = await ds(ss, ws._linkToIdToken(ss.auth, await ss.getIdToken()), Gs);
          return UG._forOperation(ss, "link", us)
        }
        async function CG(ss, ws, Gs) {
          await ww(ws);
          const us = !1 === ss ? "provider-already-linked" : "no-such-provider";
          Fs(QG(ws.providerData).has(Gs) === ss, ws.auth, us)
        }
        async function mG(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: us
          } = ss, ns = "reauthenticate";
          try {
            const cs = await ds(ss, kG(us, ns, ws, ss), Gs);
            Fs(cs.idToken, us, "internal-error");
            const Es = As(cs.idToken);
            Fs(Es, us, "internal-error");
            const {
              sub: Ks
            } = Es;
            return Fs(ss.uid === Ks, us, "user-mismatch"), UG._forOperation(ss, ns, cs)
          } catch (cs) {
            throw "auth/user-not-found" === (null === cs || void 0 === cs ? void 0 : cs.code) && ms(us, "user-mismatch"), cs
          }
        }
        async function gG(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const us = "signIn",
            ns = await kG(ss, us, ws),
            cs = await UG._fromIdTokenResponse(ss, us, ns);
          return Gs || await ss._updateCurrentUser(cs.user), cs
        }
        async function rG(ss, ws) {
          return gG(Tw(ss), ws)
        }
        async function DG(ss, ws) {
          const Gs = (0, us.E)(ss);
          return await CG(!1, Gs, ws.providerId), lG(Gs, ws)
        }
        async function yG(ss, ws) {
          return mG((0, us.E)(ss), ws)
        }
        async function FG(ss, ws) {
          const Gs = Tw(ss),
            us = await async function(ss, ws) {
              return Ls(ss, "POST", "/v1/accounts:signInWithCustomToken", Rs(ss, ws))
            }(Gs, {
              token: ws,
              returnSecureToken: !0
            }), ns = await UG._fromIdTokenResponse(Gs, "signIn", us);
          return await Gs._updateCurrentUser(ns.user), ns
        }
        class zG {
          constructor(ss, ws) {
            this.factorId = ss, this.uid = ws.mfaEnrollmentId, this.enrollmentTime = new Date(ws.enrolledAt).toUTCString(), this.displayName = ws.displayName
          }
          static _fromServerResponse(ss, ws) {
            return "phoneInfo" in ws ? OG._fromServerResponse(ss, ws) : "totpInfo" in ws ? IG._fromServerResponse(ss, ws) : ms(ss, "internal-error")
          }
        }
        class OG extends zG {
          constructor(ss) {
            super("phone", ss), this.phoneNumber = ss.phoneInfo
          }
          static _fromServerResponse(ss, ws) {
            return new OG(ws)
          }
        }
        class IG extends zG {
          constructor(ss) {
            super("totp", ss)
          }
          static _fromServerResponse(ss, ws) {
            return new IG(ws)
          }
        }

        function eG(ss, ws, Gs) {
          var us;
          Fs((null === (us = Gs.url) || void 0 === us ? void 0 : us.length) > 0, ss, "invalid-continue-uri"), Fs("undefined" === typeof Gs.dynamicLinkDomain || Gs.dynamicLinkDomain.length > 0, ss, "invalid-dynamic-link-domain"), ws.continueUrl = Gs.url, ws.dynamicLinkDomain = Gs.dynamicLinkDomain, ws.canHandleCodeInApp = Gs.handleCodeInApp, Gs.iOS && (Fs(Gs.iOS.bundleId.length > 0, ss, "missing-ios-bundle-id"), ws.iOSBundleId = Gs.iOS.bundleId), Gs.android && (Fs(Gs.android.packageName.length > 0, ss, "missing-android-pkg-name"), ws.androidInstallApp = Gs.android.installApp, ws.androidMinimumVersionCode = Gs.android.minimumVersion, ws.androidPackageName = Gs.android.packageName)
        }
        async function BG(ss, ws, Gs) {
          var us;
          const ns = Tw(ss),
            cs = {
              requestType: "PASSWORD_RESET",
              email: ws,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (us = ns._getRecaptchaConfig()) || void 0 === us ? void 0 : us.emailPasswordEnabled) {
            const ss = await ew(ns, cs, "getOobCode", !0);
            Gs && eG(ns, ss, Gs), await aw(ns, ss)
          } else Gs && eG(ns, cs, Gs), await aw(ns, cs).catch((async ss => {
            if ("auth/missing-recaptcha-token" !== ss.code) return Promise.reject(ss);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ss = await ew(ns, cs, "getOobCode", !0);
              Gs && eG(ns, ss, Gs), await aw(ns, ss)
            }
          }))
        }
        async function HG(ss, ws, Gs) {
          await Lw((0, us.E)(ss), {
            oobCode: ws,
            newPassword: Gs
          })
        }
        async function TG(ss, ws) {
          await async function(ss, ws) {
            return Ws(ss, "POST", "/v1/accounts:update", Rs(ss, ws))
          }((0, us.E)(ss), {
            oobCode: ws
          })
        }
        async function hG(ss, ws) {
          const Gs = (0, us.E)(ss),
            ns = await Lw(Gs, {
              oobCode: ws
            }),
            cs = ns.requestType;
          switch (Fs(cs, Gs, "internal-error"), cs) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              Fs(ns.newEmail, Gs, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              Fs(ns.mfaInfo, Gs, "internal-error");
            default:
              Fs(ns.email, Gs, "internal-error")
          }
          let Es = null;
          return ns.mfaInfo && (Es = zG._fromServerResponse(Tw(Gs), ns.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === ns.requestType ? ns.newEmail : ns.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === ns.requestType ? ns.email : ns.newEmail) || null,
              multiFactorInfo: Es
            },
            operation: cs
          }
        }
        async function SG(ss, ws) {
          const {
            data: Gs
          } = await hG((0, us.E)(ss), ws);
          return Gs.email
        }
        async function tG(ss, ws, Gs) {
          var us;
          const ns = Tw(ss),
            cs = {
              returnSecureToken: !0,
              email: ws,
              password: Gs,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Es;
          if (null === (us = ns._getRecaptchaConfig()) || void 0 === us ? void 0 : us.emailPasswordEnabled) {
            const ss = await ew(ns, cs, "signUpPassword");
            Es = ZG(ns, ss)
          } else Es = ZG(ns, cs).catch((async ss => {
            if ("auth/missing-recaptcha-token" === ss.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ss = await ew(ns, cs, "signUpPassword");
              return ZG(ns, ss)
            }
            return Promise.reject(ss)
          }));
          const Ks = await Es.catch((ss => Promise.reject(ss))),
            bs = await UG._fromIdTokenResponse(ns, "signIn", Ks);
          return await ns._updateCurrentUser(bs.user), bs
        }

        function RG(ss, ws, Gs) {
          return rG((0, us.E)(ss), GG.credential(ws, Gs))
        }
        async function WG(ss, ws, Gs) {
          var us;
          const ns = Tw(ss),
            cs = {
              requestType: "EMAIL_SIGNIN",
              email: ws,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Es(ss, ws) {
            Fs(ws.handleCodeInApp, ns, "argument-error"), ws && eG(ns, ss, ws)
          }
          if (null === (us = ns._getRecaptchaConfig()) || void 0 === us ? void 0 : us.emailPasswordEnabled) {
            const ss = await ew(ns, cs, "getOobCode", !0);
            Es(ss, Gs), await fw(ns, ss)
          } else Es(cs, Gs), await fw(ns, cs).catch((async ss => {
            if ("auth/missing-recaptcha-token" !== ss.code) return Promise.reject(ss);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ss = await ew(ns, cs, "getOobCode", !0);
              Es(ss, Gs), await fw(ns, ss)
            }
          }))
        }

        function VG(ss, ws) {
          const Gs = sG.parseLink(ws);
          return "EMAIL_SIGNIN" === (null === Gs || void 0 === Gs ? void 0 : Gs.operation)
        }
        async function LG(ss, ws, Gs) {
          const ns = (0, us.E)(ss),
            cs = GG.credentialWithLink(ws, Gs || Is());
          return Fs(cs._tenantId === (ns.tenantId || null), ns, "tenant-id-mismatch"), rG(ns, cs)
        }
        async function pG(ss, ws) {
          const Gs = {
              identifier: ws,
              continueUri: es() ? Is() : "http://localhost"
            },
            {
              signinMethods: ns
            } = await async function(ss, ws) {
              return Ws(ss, "POST", "/v1/accounts:createAuthUri", Rs(ss, ws))
            }((0, us.E)(ss), Gs);
          return ns || []
        }
        async function vG(ss, ws) {
          const Gs = (0, us.E)(ss),
            ns = {
              requestType: "VERIFY_EMAIL",
              idToken: await ss.getIdToken()
            };
          ws && eG(Gs.auth, ns, ws);
          const {
            email: cs
          } = await async function(ss, ws) {
            return Yw(ss, ws)
          }(Gs.auth, ns);
          cs !== ss.email && await ss.reload()
        }
        async function YG(ss, ws, Gs) {
          const ns = (0, us.E)(ss),
            cs = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ss.getIdToken(),
              newEmail: ws
            };
          Gs && eG(ns.auth, cs, Gs);
          const {
            email: Es
          } = await async function(ss, ws) {
            return Yw(ss, ws)
          }(ns.auth, cs);
          Es !== ss.email && await ss.reload()
        }
        async function aG(ss, ws) {
          let {
            displayName: Gs,
            photoURL: ns
          } = ws;
          if (void 0 === Gs && void 0 === ns) return;
          const cs = (0, us.E)(ss),
            Es = {
              idToken: await cs.getIdToken(),
              displayName: Gs,
              photoUrl: ns,
              returnSecureToken: !0
            },
            Ks = await ds(cs, async function(ss, ws) {
              return Ws(ss, "POST", "/v1/accounts:update", ws)
            }(cs.auth, Es));
          cs.displayName = Ks.displayName || null, cs.photoURL = Ks.photoUrl || null;
          const bs = cs.providerData.find((ss => {
            let {
              providerId: ws
            } = ss;
            return "password" === ws
          }));
          bs && (bs.displayName = cs.displayName, bs.photoURL = cs.photoURL), await cs._updateTokensIfNecessary(Ks)
        }

        function fG(ss, ws) {
          return XG((0, us.E)(ss), ws, null)
        }

        function NG(ss, ws) {
          return XG((0, us.E)(ss), null, ws)
        }
        async function XG(ss, ws, Gs) {
          const {
            auth: us
          } = ss, ns = {
            idToken: await ss.getIdToken(),
            returnSecureToken: !0
          };
          ws && (ns.email = ws), Gs && (ns.password = Gs);
          const cs = await ds(ss, pw(us, ns));
          await ss._updateTokensIfNecessary(cs, !0)
        }
        class AG {
          constructor(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ss, this.providerId = ws, this.profile = Gs
          }
        }
        class dG extends AG {
          constructor(ss, ws, Gs, us) {
            super(ss, ws, Gs), this.username = us
          }
        }
        class iG extends AG {
          constructor(ss, ws) {
            super(ss, "facebook.com", ws)
          }
        }
        class su extends dG {
          constructor(ss, ws) {
            super(ss, "github.com", ws, "string" === typeof(null === ws || void 0 === ws ? void 0 : ws.login) ? null === ws || void 0 === ws ? void 0 : ws.login : null)
          }
        }
        class wu extends AG {
          constructor(ss, ws) {
            super(ss, "google.com", ws)
          }
        }
        class Gu extends dG {
          constructor(ss, ws, Gs) {
            super(ss, "twitter.com", ws, Gs)
          }
        }

        function uu(ss) {
          const {
            user: ws,
            _tokenResponse: Gs
          } = ss;
          return ws.isAnonymous && !Gs ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ss) {
            var ws, Gs;
            if (!ss) return null;
            const {
              providerId: us
            } = ss, ns = ss.rawUserInfo ? JSON.parse(ss.rawUserInfo) : {}, cs = ss.isNewUser || "identitytoolkit#SignupNewUserResponse" === ss.kind;
            if (!us && (null === ss || void 0 === ss ? void 0 : ss.idToken)) {
              const us = null === (Gs = null === (ws = As(ss.idToken)) || void 0 === ws ? void 0 : ws.firebase) || void 0 === Gs ? void 0 : Gs.sign_in_provider;
              if (us) return new AG(cs, "anonymous" !== us && "custom" !== us ? us : null)
            }
            if (!us) return null;
            switch (us) {
              case "facebook.com":
                return new iG(cs, ns);
              case "github.com":
                return new su(cs, ns);
              case "google.com":
                return new wu(cs, ns);
              case "twitter.com":
                return new Gu(cs, ns, ss.screenName || null);
              case "custom":
              case "anonymous":
                return new AG(cs, null);
              default:
                return new AG(cs, us, ns)
            }
          }(Gs)
        }

        function nu(ss, ws) {
          return (0, us.E)(ss).setPersistence(ws)
        }

        function cu(ss) {
          return Tw(ss).initializeRecaptchaConfig()
        }

        function Eu(ss, ws, Gs, ns) {
          return (0, us.E)(ss).onIdTokenChanged(ws, Gs, ns)
        }

        function Ju(ss, ws, Gs) {
          return (0, us.E)(ss).beforeAuthStateChanged(ws, Gs)
        }

        function Ku(ss, ws, Gs, ns) {
          return (0, us.E)(ss).onAuthStateChanged(ws, Gs, ns)
        }

        function ju(ss) {
          (0, us.E)(ss).useDeviceLanguage()
        }

        function bu(ss, ws) {
          return (0, us.E)(ss).updateCurrentUser(ws)
        }

        function ou(ss) {
          return (0, us.E)(ss).signOut()
        }
        async function Zu(ss) {
          return (0, us.E)(ss).delete()
        }
        class Uu {
          constructor(ss, ws, Gs) {
            this.type = ss, this.credential = ws, this.auth = Gs
          }
          static _fromIdtoken(ss, ws) {
            return new Uu("enroll", ss, ws)
          }
          static _fromMfaPendingCredential(ss) {
            return new Uu("signin", ss)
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
            var ws, Gs;
            if (null === ss || void 0 === ss ? void 0 : ss.multiFactorSession) {
              if (null === (ws = ss.multiFactorSession) || void 0 === ws ? void 0 : ws.pendingCredential) return Uu._fromMfaPendingCredential(ss.multiFactorSession.pendingCredential);
              if (null === (Gs = ss.multiFactorSession) || void 0 === Gs ? void 0 : Gs.idToken) return Uu._fromIdtoken(ss.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Pu {
          constructor(ss, ws, Gs) {
            this.session = ss, this.hints = ws, this.signInResolver = Gs
          }
          static _fromError(ss, ws) {
            const Gs = Tw(ss),
              us = ws.customData._serverResponse,
              ns = (us.mfaInfo || []).map((ss => zG._fromServerResponse(Gs, ss)));
            Fs(us.mfaPendingCredential, Gs, "internal-error");
            const cs = Uu._fromMfaPendingCredential(us.mfaPendingCredential);
            return new Pu(cs, ns, (async ss => {
              const ns = await ss._process(Gs, cs);
              delete us.mfaInfo, delete us.mfaPendingCredential;
              const Es = Object.assign(Object.assign({}, us), {
                idToken: ns.idToken,
                refreshToken: ns.refreshToken
              });
              switch (ws.operationType) {
                case "signIn":
                  const ss = await UG._fromIdTokenResponse(Gs, ws.operationType, Es);
                  return await Gs._updateCurrentUser(ss.user), ss;
                case "reauthenticate":
                  return Fs(ws.user, Gs, "internal-error"), UG._forOperation(ws.user, ws.operationType, Es);
                default:
                  ms(Gs, "internal-error")
              }
            }))
          }
          async resolveSignIn(ss) {
            const ws = ss;
            return this.signInResolver(ws)
          }
        }

        function xu(ss, ws) {
          var Gs;
          const ns = (0, us.E)(ss),
            cs = ws;
          return Fs(ws.customData.operationType, ns, "argument-error"), Fs(null === (Gs = cs.customData._serverResponse) || void 0 === Gs ? void 0 : Gs.mfaPendingCredential, ns, "argument-error"), Pu._fromError(ns, cs)
        }
        class qu {
          constructor(ss) {
            this.user = ss, this.enrolledFactors = [], ss._onReload((ws => {
              ws.mfaInfo && (this.enrolledFactors = ws.mfaInfo.map((ws => zG._fromServerResponse(ss.auth, ws))))
            }))
          }
          static _fromUser(ss) {
            return new qu(ss)
          }
          async getSession() {
            return Uu._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ss, ws) {
            const Gs = ss,
              us = await this.getSession(),
              ns = await ds(this.user, Gs._process(this.user.auth, us, ws));
            return await this.user._updateTokensIfNecessary(ns), this.user.reload()
          }
          async unenroll(ss) {
            const ws = "string" === typeof ss ? ss : ss.uid,
              Gs = await this.user.getIdToken();
            try {
              const ss = await ds(this.user, (us = this.user.auth, ns = {
                idToken: Gs,
                mfaEnrollmentId: ws
              }, Ws(us, "POST", "/v2/accounts/mfaEnrollment:withdraw", Rs(us, ns))));
              this.enrolledFactors = this.enrolledFactors.filter((ss => {
                let {
                  uid: Gs
                } = ss;
                return Gs !== ws
              })), await this.user._updateTokensIfNecessary(ss), await this.user.reload()
            } catch (cs) {
              throw cs
            }
            var us, ns
          }
        }
        const ku = new WeakMap;

        function Qu(ss) {
          const ws = (0, us.E)(ss);
          return ku.has(ws) || ku.set(ws, qu._fromUser(ws)), ku.get(ws)
        }
        const Mu = "__sak";
        class lu {
          constructor(ss, ws) {
            this.storageRetriever = ss, this.type = ws
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Mu, "1"), this.storage.removeItem(Mu), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ss) {
              return Promise.resolve(!1)
            }
          }
          _set(ss, ws) {
            return this.storage.setItem(ss, JSON.stringify(ws)), Promise.resolve()
          }
          _get(ss) {
            const ws = this.storage.getItem(ss);
            return Promise.resolve(ws ? JSON.parse(ws) : null)
          }
          _remove(ss) {
            return this.storage.removeItem(ss), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Cu extends lu {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ss, ws) => this.onStorageEvent(ss, ws), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ss = (0, us.I)();
              return xw(ss) || Cw(ss)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ss) {
                return !1
              }
            }(), this.fallbackToPolling = mw(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ss) {
            for (const ws of Object.keys(this.listeners)) {
              const Gs = this.storage.getItem(ws),
                us = this.localCache[ws];
              Gs !== us && ss(ws, us, Gs)
            }
          }
          onStorageEvent(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ss.key) return void this.forAllChangedKeys(((ss, ws, Gs) => {
              this.notifyListeners(ss, Gs)
            }));
            const Gs = ss.key;
            if (ws ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const us = this.storage.getItem(Gs);
              if (ss.newValue !== us) null !== ss.newValue ? this.storage.setItem(Gs, ss.newValue) : this.storage.removeItem(Gs);
              else if (this.localCache[Gs] === ss.newValue && !ws) return
            }
            const ns = () => {
                const ss = this.storage.getItem(Gs);
                (ws || this.localCache[Gs] !== ss) && this.notifyListeners(Gs, ss)
              },
              cs = this.storage.getItem(Gs);
            (0, us.O)() && 10 === document.documentMode && cs !== ss.newValue && ss.newValue !== ss.oldValue ? setTimeout(ns, 10) : ns()
          }
          notifyListeners(ss, ws) {
            this.localCache[ss] = ws;
            const Gs = this.listeners[ss];
            if (Gs)
              for (const us of Array.from(Gs)) us(ws ? JSON.parse(ws) : ws)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ss, ws, Gs) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ss,
                  oldValue: ws,
                  newValue: Gs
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
          _addListener(ss, ws) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ss] || (this.listeners[ss] = new Set, this.localCache[ss] = this.storage.getItem(ss)), this.listeners[ss].add(ws)
          }
          _removeListener(ss, ws) {
            this.listeners[ss] && (this.listeners[ss].delete(ws), 0 === this.listeners[ss].size && delete this.listeners[ss]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ss, ws) {
            await super._set(ss, ws), this.localCache[ss] = JSON.stringify(ws)
          }
          async _get(ss) {
            const ws = await super._get(ss);
            return this.localCache[ss] = JSON.stringify(ws), ws
          }
          async _remove(ss) {
            await super._remove(ss), delete this.localCache[ss]
          }
        }
        Cu.type = "LOCAL";
        const mu = Cu;
        class gu extends lu {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ss, ws) {}
          _removeListener(ss, ws) {}
        }
        gu.type = "SESSION";
        const ru = gu;
        class Du {
          constructor(ss) {
            this.eventTarget = ss, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ss) {
            const ws = this.receivers.find((ws => ws.isListeningto(ss)));
            if (ws) return ws;
            const Gs = new Du(ss);
            return this.receivers.push(Gs), Gs
          }
          isListeningto(ss) {
            return this.eventTarget === ss
          }
          async handleEvent(ss) {
            const ws = ss,
              {
                eventId: Gs,
                eventType: us,
                data: ns
              } = ws.data,
              cs = this.handlersMap[us];
            if (!(null === cs || void 0 === cs ? void 0 : cs.size)) return;
            ws.ports[0].postMessage({
              status: "ack",
              eventId: Gs,
              eventType: us
            });
            const Es = Array.from(cs).map((async ss => ss(ws.origin, ns))),
              Ks = await
            function(ss) {
              return Promise.all(ss.map((async ss => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ss
                  }
                } catch (ws) {
                  return {
                    fulfilled: !1,
                    reason: ws
                  }
                }
              })))
            }(Es);
            ws.ports[0].postMessage({
              status: "done",
              eventId: Gs,
              eventType: us,
              response: Ks
            })
          }
          _subscribe(ss, ws) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ss] || (this.handlersMap[ss] = new Set), this.handlersMap[ss].add(ws)
          }
          _unsubscribe(ss, ws) {
            this.handlersMap[ss] && ws && this.handlersMap[ss].delete(ws), ws && 0 !== this.handlersMap[ss].size || delete this.handlersMap[ss], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function yu() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Gs = "";
          for (let us = 0; us < ws; us++) Gs += Math.floor(10 * Math.random());
          return ss + Gs
        }
        Du.receivers = [];
        class Fu {
          constructor(ss) {
            this.target = ss, this.handlers = new Set
          }
          removeMessageHandler(ss) {
            ss.messageChannel && (ss.messageChannel.port1.removeEventListener("message", ss.Ek), ss.messageChannel.port1.close()), this.handlers.delete(ss)
          }
          async _send(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const us = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!us) throw new Error("connection_unavailable");
            let ns, cs;
            return new Promise(((Es, Ks) => {
              const bs = yu("", 20);
              us.port1.start();
              const os = setTimeout((() => {
                Ks(new Error("unsupported_event"))
              }), Gs);
              cs = {
                messageChannel: us,
                Ek(ss) {
                  const ws = ss;
                  if (ws.data.eventId === bs) switch (ws.data.status) {
                    case "ack":
                      clearTimeout(os), ns = setTimeout((() => {
                        Ks(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(ns), Es(ws.data.response);
                      break;
                    default:
                      clearTimeout(os), clearTimeout(ns), Ks(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(cs), us.port1.addEventListener("message", cs.Ek), this.target.postMessage({
                eventType: ss,
                eventId: bs,
                data: ws
              }, [us.port2])
            })).finally((() => {
              cs && this.removeMessageHandler(cs)
            }))
          }
        }

        function zu() {
          return window
        }

        function Ou() {
          return "undefined" !== typeof zu().WorkerGlobalScope && "function" === typeof zu().importScripts
        }
        const Iu = "firebaseLocalStorageDb",
          eu = "firebaseLocalStorage",
          Bu = "fbase_key";
        class Hu {
          constructor(ss) {
            this.request = ss
          }
          toPromise() {
            return new Promise(((ss, ws) => {
              this.request.addEventListener("success", (() => {
                ss(this.request.result)
              })), this.request.addEventListener("error", (() => {
                ws(this.request.error)
              }))
            }))
          }
        }

        function Tu(ss, ws) {
          return ss.transaction([eu], ws ? "readwrite" : "readonly").objectStore(eu)
        }

        function hu() {
          const ss = indexedDB.open(Iu, 1);
          return new Promise(((ws, Gs) => {
            ss.addEventListener("error", (() => {
              Gs(ss.error)
            })), ss.addEventListener("upgradeneeded", (() => {
              const ws = ss.result;
              try {
                ws.createObjectStore(eu, {
                  keyPath: Bu
                })
              } catch (us) {
                Gs(us)
              }
            })), ss.addEventListener("success", (async () => {
              const Gs = ss.result;
              Gs.objectStoreNames.contains(eu) ? ws(Gs) : (Gs.close(), await
                function() {
                  const ss = indexedDB.deleteDatabase(Iu);
                  return new Hu(ss).toPromise()
                }(), ws(await hu()))
            }))
          }))
        }
        async function Su(ss, ws, Gs) {
          const us = Tu(ss, !0).put({
            [Bu]: ws,
            value: Gs
          });
          return new Hu(us).toPromise()
        }

        function tu(ss, ws) {
          const Gs = Tu(ss, !0).delete(ws);
          return new Hu(Gs).toPromise()
        }
        class Ru {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await hu()), this.db
          }
          async _withRetries(ss) {
            let ws = 0;
            for (;;) try {
              const ws = await this._openDb();
              return await ss(ws)
            } catch (Gs) {
              if (ws++ > 3) throw Gs;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Ou() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Du._getInstance(Ou() ? self : null), this.receiver._subscribe("keyChanged", (async (ss, ws) => ({
              keyProcessed: (await this._poll()).includes(ws.key)
            }))), this.receiver._subscribe("ping", (async (ss, ws) => ["keyChanged"]))
          }
          async initializeSender() {
            var ss, ws;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ss) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Fu(this.activeServiceWorker);
            const Gs = await this.sender._send("ping", {}, 800);
            Gs && (null === (ss = Gs[0]) || void 0 === ss ? void 0 : ss.fulfilled) && (null === (ws = Gs[0]) || void 0 === ws ? void 0 : ws.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ss) {
            if (this.sender && this.activeServiceWorker && function() {
                var ss;
                return (null === (ss = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ss ? void 0 : ss.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ss
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (ws) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ss = await hu();
              return await Su(ss, Mu, "1"), await tu(ss, Mu), !0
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
          async _set(ss, ws) {
            return this._withPendingWrite((async () => (await this._withRetries((Gs => Su(Gs, ss, ws))), this.localCache[ss] = ws, this.notifyServiceWorker(ss))))
          }
          async _get(ss) {
            const ws = await this._withRetries((ws => async function(ss, ws) {
              const Gs = Tu(ss, !1).get(ws),
                us = await new Hu(Gs).toPromise();
              return void 0 === us ? null : us.value
            }(ws, ss)));
            return this.localCache[ss] = ws, ws
          }
          async _remove(ss) {
            return this._withPendingWrite((async () => (await this._withRetries((ws => tu(ws, ss))), delete this.localCache[ss], this.notifyServiceWorker(ss))))
          }
          async _poll() {
            const ss = await this._withRetries((ss => {
              const ws = Tu(ss, !1).getAll();
              return new Hu(ws).toPromise()
            }));
            if (!ss) return [];
            if (0 !== this.pendingWrites) return [];
            const ws = [],
              Gs = new Set;
            for (const {
                fbase_key: us,
                value: ns
              }
              of ss) Gs.add(us), JSON.stringify(this.localCache[us]) !== JSON.stringify(ns) && (this.notifyListeners(us, ns), ws.push(us));
            for (const us of Object.keys(this.localCache)) this.localCache[us] && !Gs.has(us) && (this.notifyListeners(us, null), ws.push(us));
            return ws
          }
          notifyListeners(ss, ws) {
            this.localCache[ss] = ws;
            const Gs = this.listeners[ss];
            if (Gs)
              for (const us of Array.from(Gs)) us(ws)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ss, ws) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ss] || (this.listeners[ss] = new Set, this._get(ss)), this.listeners[ss].add(ws)
          }
          _removeListener(ss, ws) {
            this.listeners[ss] && (this.listeners[ss].delete(ws), 0 === this.listeners[ss].size && delete this.listeners[ss]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Ru.type = "LOCAL";
        const Wu = Ru;
        const Vu = 1e12;
        class Lu {
          constructor(ss) {
            this.auth = ss, this.counter = Vu, this._widgets = new Map
          }
          render(ss, ws) {
            const Gs = this.counter;
            return this._widgets.set(Gs, new pu(ss, this.auth.name, ws || {})), this.counter++, Gs
          }
          reset(ss) {
            var ws;
            const Gs = ss || Vu;
            null === (ws = this._widgets.get(Gs)) || void 0 === ws || ws.delete(), this._widgets.delete(Gs)
          }
          getResponse(ss) {
            var ws;
            const Gs = ss || Vu;
            return (null === (ws = this._widgets.get(Gs)) || void 0 === ws ? void 0 : ws.getResponse()) || ""
          }
          async execute(ss) {
            var ws;
            const Gs = ss || Vu;
            return null === (ws = this._widgets.get(Gs)) || void 0 === ws || ws.execute(), ""
          }
        }
        class pu {
          constructor(ss, ws, Gs) {
            this.params = Gs, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const us = "string" === typeof ss ? document.getElementById(ss) : ss;
            Fs(us, "argument-error", {
              appName: ws
            }), this.container = us, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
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
                const ws = [],
                  Gs = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let us = 0; us < ss; us++) ws.push(Gs.charAt(Math.floor(Math.random() * Gs.length)));
                return ws.join("")
              }(50);
              const {
                callback: ss,
                "expired-callback": ws
              } = this.params;
              if (ss) try {
                ss(this.responseToken)
              } catch (Gs) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, ws) try {
                  ws()
                } catch (Gs) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const vu = Ow("rcb"),
          Yu = new Hs(3e4, 6e4);
        class au {
          constructor() {
            var ss;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ss = zu().grecaptcha) || void 0 === ss ? void 0 : ss.render)
          }
          load(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return Fs(function(ss) {
              return ss.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ss)
            }(ws), ss, "argument-error"), this.shouldResolveImmediately(ws) && Dw(zu().grecaptcha) ? Promise.resolve(zu().grecaptcha) : new Promise(((Gs, ns) => {
              const cs = zu().setTimeout((() => {
                ns(gs(ss, "network-request-failed"))
              }), Yu.get());
              zu()[vu] = () => {
                zu().clearTimeout(cs), delete zu()[vu];
                const us = zu().grecaptcha;
                if (!us || !Dw(us)) return void ns(gs(ss, "internal-error"));
                const Es = us.render;
                us.render = (ss, ws) => {
                  const Gs = Es(ss, ws);
                  return this.counter++, Gs
                }, this.hostLanguage = ws, Gs(us)
              };
              zw(`https://www.google.com/recaptcha/api.js??${(0,us.Y)({onload:vu,render:"explicit",hl:ws})}`).catch((() => {
                clearTimeout(cs), ns(gs(ss, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ss) {
            var ws;
            return !!(null === (ws = zu().grecaptcha) || void 0 === ws ? void 0 : ws.render) && (ss === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class fu {
          async load(ss) {
            return new Lu(ss)
          }
          clearedOneInstance() {}
        }
        const Nu = "recaptcha",
          Xu = {
            theme: "light",
            type: "image"
          };
        class Au {
          constructor(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Xu),
              Gs = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = ws, this.type = Nu, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Tw(Gs), this.isInvisible = "invisible" === this.parameters.size, Fs("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const us = "string" === typeof ss ? document.getElementById(ss) : ss;
            Fs(us, this.auth, "argument-error"), this.container = us, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new fu : new au, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ss = await this.render(),
              ws = this.getAssertedRecaptcha(),
              Gs = ws.getResponse(ss);
            return Gs || new Promise((Gs => {
              const us = ss => {
                ss && (this.tokenChangeListeners.delete(us), Gs(ss))
              };
              this.tokenChangeListeners.add(us), this.isInvisible && ws.execute(ss)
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
            Fs(!this.parameters.sitekey, this.auth, "argument-error"), Fs(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Fs("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ss) {
            return ws => {
              if (this.tokenChangeListeners.forEach((ss => ss(ws))), "function" === typeof ss) ss(ws);
              else if ("string" === typeof ss) {
                const Gs = zu()[ss];
                "function" === typeof Gs && Gs(ws)
              }
            }
          }
          assertNotDestroyed() {
            Fs(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ss = this.container;
              if (!this.isInvisible) {
                const ws = document.createElement("div");
                ss.appendChild(ws), ss = ws
              }
              this.widgetId = this.getAssertedRecaptcha().render(ss, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            Fs(es() && !Ou(), this.auth, "internal-error"), await
            function() {
              let ss = null;
              return new Promise((ws => {
                "complete" !== document.readyState ? (ss = () => ws(), window.addEventListener("load", ss)) : ws()
              })).catch((ws => {
                throw ss && window.removeEventListener("load", ss), ws
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ss = await async function(ss) {
              return (await Ws(ss, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            Fs(ss, this.auth, "internal-error"), this.parameters.sitekey = ss
          }
          getAssertedRecaptcha() {
            return Fs(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class du {
          constructor(ss, ws) {
            this.verificationId = ss, this.onConfirmation = ws
          }
          confirm(ss) {
            const ws = iw._fromVerification(this.verificationId, ss);
            return this.onConfirmation(ws)
          }
        }
        async function iu(ss, ws, Gs) {
          const ns = Tw(ss),
            cs = await Gn(ns, ws, (0, us.E)(Gs));
          return new du(cs, (ss => rG(ns, ss)))
        }
        async function sn(ss, ws, Gs) {
          const ns = (0, us.E)(ss);
          await CG(!1, ns, "phone");
          const cs = await Gn(ns.auth, ws, (0, us.E)(Gs));
          return new du(cs, (ss => DG(ns, ss)))
        }
        async function wn(ss, ws, Gs) {
          const ns = (0, us.E)(ss),
            cs = await Gn(ns.auth, ws, (0, us.E)(Gs));
          return new du(cs, (ss => yG(ns, ss)))
        }
        async function Gn(ss, ws, Gs) {
          var us;
          const ns = await Gs.verify();
          try {
            let cs;
            if (Fs("string" === typeof ns, ss, "argument-error"), Fs(Gs.type === Nu, ss, "argument-error"), cs = "string" === typeof ws ? {
                phoneNumber: ws
              } : ws, "session" in cs) {
              const ws = cs.session;
              if ("phoneNumber" in cs) {
                Fs("enroll" === ws.type, ss, "internal-error");
                const Gs = await
                function(ss, ws) {
                  return Ws(ss, "POST", "/v2/accounts/mfaEnrollment:start", Rs(ss, ws))
                }(ss, {
                  idToken: ws.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: cs.phoneNumber,
                    recaptchaToken: ns
                  }
                });
                return Gs.phoneSessionInfo.sessionInfo
              } {
                Fs("signin" === ws.type, ss, "internal-error");
                const Gs = (null === (us = cs.multiFactorHint) || void 0 === us ? void 0 : us.uid) || cs.multiFactorUid;
                Fs(Gs, ss, "missing-multi-factor-info");
                const Es = await
                function(ss, ws) {
                  return Ws(ss, "POST", "/v2/accounts/mfaSignIn:start", Rs(ss, ws))
                }(ss, {
                  mfaPendingCredential: ws.credential,
                  mfaEnrollmentId: Gs,
                  phoneSignInInfo: {
                    recaptchaToken: ns
                  }
                });
                return Es.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: ws
              } = await async function(ss, ws) {
                return Ws(ss, "POST", "/v1/accounts:sendVerificationCode", Rs(ss, ws))
              }(ss, {
                phoneNumber: cs.phoneNumber,
                recaptchaToken: ns
              });
              return ws
            }
          } finally {
            Gs._reset()
          }
        }
        async function un(ss, ws) {
          await lG((0, us.E)(ss), ws)
        }
        class nn {
          constructor(ss) {
            this.providerId = nn.PROVIDER_ID, this.auth = Tw(ss)
          }
          verifyPhoneNumber(ss, ws) {
            return Gn(this.auth, ss, (0, us.E)(ws))
          }
          static credential(ss, ws) {
            return iw._fromVerification(ss, ws)
          }
          static credentialFromResult(ss) {
            const ws = ss;
            return nn.credentialFromTaggedObject(ws)
          }
          static credentialFromError(ss) {
            return nn.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: ws
            } = ss;
            if (!ws) return null;
            const {
              phoneNumber: Gs,
              temporaryProof: us
            } = ws;
            return Gs && us ? iw._fromTokenResponse(Gs, us) : null
          }
        }

        function cn(ss, ws) {
          return ws ? Kw(ws) : (Fs(ss._popupRedirectResolver, ss, "argument-error"), ss._popupRedirectResolver)
        }
        nn.PROVIDER_ID = "phone", nn.PHONE_SIGN_IN_METHOD = "phone";
        class En extends Vw {
          constructor(ss) {
            super("custom", "custom"), this.params = ss
          }
          _getIdTokenResponse(ss) {
            return Xw(ss, this._buildIdpRequest())
          }
          _linkToIdToken(ss, ws) {
            return Xw(ss, this._buildIdpRequest(ws))
          }
          _getReauthenticationResolver(ss) {
            return Xw(ss, this._buildIdpRequest())
          }
          _buildIdpRequest(ss) {
            const ws = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ss && (ws.idToken = ss), ws
          }
        }

        function Jn(ss) {
          return gG(ss.auth, new En(ss), ss.bypassAuthState)
        }

        function Kn(ss) {
          const {
            auth: ws,
            user: Gs
          } = ss;
          return Fs(Gs, ws, "internal-error"), mG(Gs, new En(ss), ss.bypassAuthState)
        }
        async function jn(ss) {
          const {
            auth: ws,
            user: Gs
          } = ss;
          return Fs(Gs, ws, "internal-error"), lG(Gs, new En(ss), ss.bypassAuthState)
        }
        class bn {
          constructor(ss, ws, Gs, us) {
            let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ss, this.resolver = Gs, this.user = us, this.bypassAuthState = ns, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(ws) ? ws : [ws]
          }
          execute() {
            return new Promise((async (ss, ws) => {
              this.pendingPromise = {
                resolve: ss,
                reject: ws
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Gs) {
                this.reject(Gs)
              }
            }))
          }
          async onAuthEvent(ss) {
            const {
              urlResponse: ws,
              sessionId: Gs,
              postBody: us,
              tenantId: ns,
              error: cs,
              type: Es
            } = ss;
            if (cs) return void this.reject(cs);
            const Ks = {
              auth: this.auth,
              requestUri: ws,
              sessionId: Gs,
              tenantId: ns || void 0,
              postBody: us || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Es)(Ks))
            } catch (bs) {
              this.reject(bs)
            }
          }
          onError(ss) {
            this.reject(ss)
          }
          getIdpTask(ss) {
            switch (ss) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return Jn;
              case "linkViaPopup":
              case "linkViaRedirect":
                return jn;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Kn;
              default:
                ms(this.auth, "internal-error")
            }
          }
          resolve(ss) {
            Os(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ss), this.unregisterAndCleanUp()
          }
          reject(ss) {
            Os(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ss), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const Zn = new Hs(2e3, 1e4);
        async function Un(ss, ws, Gs) {
          const us = Tw(ss);
          Ds(ss, ws, uG);
          const ns = cn(us, Gs);
          return new qn(us, "signInViaPopup", ws, ns).executeNotNull()
        }
        async function Pn(ss, ws, Gs) {
          const ns = (0, us.E)(ss);
          Ds(ns.auth, ws, uG);
          const cs = cn(ns.auth, Gs);
          return new qn(ns.auth, "reauthViaPopup", ws, cs, ns).executeNotNull()
        }
        async function xn(ss, ws, Gs) {
          const ns = (0, us.E)(ss);
          Ds(ns.auth, ws, uG);
          const cs = cn(ns.auth, Gs);
          return new qn(ns.auth, "linkViaPopup", ws, cs, ns).executeNotNull()
        }
        class qn extends bn {
          constructor(ss, ws, Gs, us, ns) {
            super(ss, ws, us, ns), this.provider = Gs, this.authWindow = null, this.pollId = null, qn.currentPopupAction && qn.currentPopupAction.cancel(), qn.currentPopupAction = this
          }
          async executeNotNull() {
            const ss = await this.execute();
            return Fs(ss, this.auth, "internal-error"), ss
          }
          async onExecution() {
            Os(1 === this.filter.length, "Popup operations only handle one event");
            const ss = yu();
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
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, qn.currentPopupAction = null
          }
          pollUserCancellation() {
            const ss = () => {
              var ws, Gs;
              (null === (Gs = null === (ws = this.authWindow) || void 0 === ws ? void 0 : ws.window) || void 0 === Gs ? void 0 : Gs.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(gs(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ss, Zn.get())
            };
            ss()
          }
        }
        qn.currentPopupAction = null;
        const kn = "pendingRedirect",
          Qn = new Map;
        class Mn extends bn {
          constructor(ss, ws) {
            super(ss, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], ws, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ss = Qn.get(this.auth._key());
            if (!ss) {
              try {
                const ws = await async function(ss, ws) {
                  const Gs = rn(ws),
                    us = gn(ss);
                  if (!await us._isAvailable()) return !1;
                  const ns = "true" === await us._get(Gs);
                  return await us._remove(Gs), ns
                }(this.resolver, this.auth) ? await super.execute() : null;
                ss = () => Promise.resolve(ws)
              } catch (ws) {
                ss = () => Promise.reject(ws)
              }
              Qn.set(this.auth._key(), ss)
            }
            return this.bypassAuthState || Qn.set(this.auth._key(), (() => Promise.resolve(null))), ss()
          }
          async onAuthEvent(ss) {
            if ("signInViaRedirect" === ss.type) return super.onAuthEvent(ss);
            if ("unknown" !== ss.type) {
              if (ss.eventId) {
                const ws = await this.auth._redirectUserForId(ss.eventId);
                if (ws) return this.user = ws, super.onAuthEvent(ss);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Cn(ss, ws) {
          return gn(ss)._set(rn(ws), "true")
        }

        function mn(ss, ws) {
          Qn.set(ss._key(), ws)
        }

        function gn(ss) {
          return Kw(ss._redirectPersistence)
        }

        function rn(ss) {
          return ow(kn, ss.config.apiKey, ss.name)
        }

        function Dn(ss, ws, Gs) {
          return async function(ss, ws, Gs) {
            const us = Tw(ss);
            Ds(ss, ws, uG), await us._initializationPromise;
            const ns = cn(us, Gs);
            return await Cn(ns, us), ns._openRedirect(us, ws, "signInViaRedirect")
          }(ss, ws, Gs)
        }

        function yn(ss, ws, Gs) {
          return async function(ss, ws, Gs) {
            const ns = (0, us.E)(ss);
            Ds(ns.auth, ws, uG), await ns.auth._initializationPromise;
            const cs = cn(ns.auth, Gs);
            await Cn(cs, ns.auth);
            const Es = await In(ns);
            return cs._openRedirect(ns.auth, ws, "reauthViaRedirect", Es)
          }(ss, ws, Gs)
        }

        function Fn(ss, ws, Gs) {
          return async function(ss, ws, Gs) {
            const ns = (0, us.E)(ss);
            Ds(ns.auth, ws, uG), await ns.auth._initializationPromise;
            const cs = cn(ns.auth, Gs);
            await CG(!1, ns, ws.providerId), await Cn(cs, ns.auth);
            const Es = await In(ns);
            return cs._openRedirect(ns.auth, ws, "linkViaRedirect", Es)
          }(ss, ws, Gs)
        }
        async function zn(ss, ws) {
          return await Tw(ss)._initializationPromise, On(ss, ws, !1)
        }
        async function On(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const us = Tw(ss),
            ns = cn(us, ws),
            cs = new Mn(us, ns, Gs),
            Es = await cs.execute();
          return Es && !Gs && (delete Es.user._redirectEventId, await us._persistUserIfCurrent(Es.user), await us._setRedirectUser(null, ws)), Es
        }
        async function In(ss) {
          const ws = yu(`${ss.uid}:::`);
          return ss._redirectEventId = ws, await ss.auth._setRedirectUser(ss), await ss.auth._persistUserIfCurrent(ss), ws
        }
        class en {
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
            let ws = !1;
            return this.consumers.forEach((Gs => {
              this.isEventForConsumer(ss, Gs) && (ws = !0, this.sendToConsumer(ss, Gs), this.saveEventToCache(ss))
            })), this.hasHandledPotentialRedirect || ! function(ss) {
              switch (ss.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Hn(ss);
                default:
                  return !1
              }
            }(ss) || (this.hasHandledPotentialRedirect = !0, ws || (this.queuedRedirectEvent = ss, ws = !0)), ws
          }
          sendToConsumer(ss, ws) {
            var Gs;
            if (ss.error && !Hn(ss)) {
              const us = (null === (Gs = ss.error.code) || void 0 === Gs ? void 0 : Gs.split("auth/")[1]) || "internal-error";
              ws.onError(gs(this.auth, us))
            } else ws.onAuthEvent(ss)
          }
          isEventForConsumer(ss, ws) {
            const Gs = null === ws.eventId || !!ss.eventId && ss.eventId === ws.eventId;
            return ws.filter.includes(ss.type) && Gs
          }
          hasEventBeenHandled(ss) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Bn(ss))
          }
          saveEventToCache(ss) {
            this.cachedEventUids.add(Bn(ss)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Bn(ss) {
          return [ss.type, ss.eventId, ss.sessionId, ss.tenantId].filter((ss => ss)).join("-")
        }

        function Hn(ss) {
          let {
            type: ws,
            error: Gs
          } = ss;
          return "unknown" === ws && "auth/no-auth-event" === (null === Gs || void 0 === Gs ? void 0 : Gs.code)
        }
        const Tn = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          hn = /^https?/;
        async function Sn(ss) {
          if (ss.config.emulator) return;
          const {
            authorizedDomains: ws
          } = await async function(ss) {
            return Ws(ss, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ss);
          for (const us of ws) try {
            if (tn(us)) return
          } catch (Gs) {}
          ms(ss, "unauthorized-domain")
        }

        function tn(ss) {
          const ws = Is(),
            {
              protocol: Gs,
              hostname: us
            } = new URL(ws);
          if (ss.startsWith("chrome-extension://")) {
            const ns = new URL(ss);
            return "" === ns.hostname && "" === us ? "chrome-extension:" === Gs && ss.replace("chrome-extension://", "") === ws.replace("chrome-extension://", "") : "chrome-extension:" === Gs && ns.hostname === us
          }
          if (!hn.test(Gs)) return !1;
          if (Tn.test(ss)) return us === ss;
          const ns = ss.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + ns + "|" + ns + ")$", "i").test(us)
        }
        const Rn = new Hs(3e4, 6e4);

        function Wn() {
          const ss = zu().___jsl;
          if (null === ss || void 0 === ss ? void 0 : ss.H)
            for (const ws of Object.keys(ss.H))
              if (ss.H[ws].r = ss.H[ws].r || [], ss.H[ws].L = ss.H[ws].L || [], ss.H[ws].r = [...ss.H[ws].L], ss.CP)
                for (let Gs = 0; Gs < ss.CP.length; Gs++) ss.CP[Gs] = null
        }
        let Vn = null;

        function Ln(ss) {
          return Vn = Vn || function(ss) {
            return new Promise(((ws, Gs) => {
              var us, ns, cs;

              function Es() {
                Wn(), gapi.load("gapi.iframes", {
                  callback: () => {
                    ws(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Wn(), Gs(gs(ss, "network-request-failed"))
                  },
                  timeout: Rn.get()
                })
              }
              if (null === (ns = null === (us = zu().gapi) || void 0 === us ? void 0 : us.iframes) || void 0 === ns ? void 0 : ns.Iframe) ws(gapi.iframes.getContext());
              else {
                if (!(null === (cs = zu().gapi) || void 0 === cs ? void 0 : cs.load)) {
                  const ws = Ow("iframefcb");
                  return zu()[ws] = () => {
                    gapi.load ? Es() : Gs(gs(ss, "network-request-failed"))
                  }, zw(`https://apis.google.com/js/api.js?onload=${ws}`).catch((ss => Gs(ss)))
                }
                Es()
              }
            })).catch((ss => {
              throw Vn = null, ss
            }))
          }(ss), Vn
        }
        const pn = new Hs(5e3, 15e3),
          vn = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Yn = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function an(ss) {
          const ws = ss.config;
          Fs(ws.authDomain, ss, "auth-domain-config-required");
          const Gs = ws.emulator ? Ts(ws, "emulator/auth/iframe") : `https://${ss.config.authDomain}/__/auth/iframe`,
            cs = {
              apiKey: ws.apiKey,
              appName: ss.name,
              v: ns.e
            },
            Es = Yn.get(ss.config.apiHost);
          Es && (cs.eid = Es);
          const Ks = ss._getFrameworks();
          return Ks.length && (cs.fw = Ks.join(",")), `${Gs}?${(0,us.Y)(cs).slice(1)}`
        }
        const fn = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Nn {
          constructor(ss) {
            this.window = ss, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ss) {}
          }
        }

        function Xn(ss, ws, Gs) {
          let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Es = Math.max((window.screen.availHeight - cs) / 2, 0).toString(),
            Ks = Math.max((window.screen.availWidth - ns) / 2, 0).toString();
          let bs = "";
          const os = Object.assign(Object.assign({}, fn), {
              width: ns.toString(),
              height: cs.toString(),
              top: Es,
              left: Ks
            }),
            Zs = (0, us.I)().toLowerCase();
          Gs && (bs = qw(Zs) ? "_blank" : Gs), Pw(Zs) && (ws = ws || "http://localhost", os.scrollbars = "yes");
          const Us = Object.entries(os).reduce(((ss, ws) => {
            let [Gs, us] = ws;
            return `${ss}${Gs}=${us},`
          }), "");
          if (function() {
              var ss;
              return Cw(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, us.I)()) && !!(null === (ss = window.navigator) || void 0 === ss ? void 0 : ss.standalone)
            }(Zs) && "_self" !== bs) return function(ss, ws) {
            const Gs = document.createElement("a");
            Gs.href = ss, Gs.target = ws;
            const us = document.createEvent("MouseEvent");
            us.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Gs.dispatchEvent(us)
          }(ws || "", bs), new Nn(null);
          const Ps = window.open(ws || "", bs, Us);
          Fs(Ps, ss, "popup-blocked");
          try {
            Ps.focus()
          } catch (xs) {}
          return new Nn(Ps)
        }
        const An = "__/auth/handler",
          dn = "emulator/auth/handler",
          sc = encodeURIComponent("fac");
        async function wc(ss, ws, Gs, cs, Es, Ks) {
            Fs(ss.config.authDomain, ss, "auth-domain-config-required"), Fs(ss.config.apiKey, ss, "invalid-api-key");
            const bs = {
              apiKey: ss.config.apiKey,
              appName: ss.name,
              authType: Gs,
              redirectUrl: cs,
              v: ns.e,
              eventId: Es
            };
            if (ws instanceof uG) {
              ws.setDefaultLanguage(ss.languageCode), bs.providerId = ws.providerId || "", (0, us.M)(ws.getCustomParameters()) || (bs.customParameters = JSON.stringify(ws.getCustomParameters()));
              for (const [ss, ws] of Object.entries(Ks || {})) bs[ss] = ws
            }
            if (ws instanceof nG) {
              const ss = ws.getScopes().filter((ss => "" !== ss));
              ss.length > 0 && (bs.scopes = ss.join(","))
            }
            ss.tenantId && (bs.tid = ss.tenantId);
            const os = bs;
            for (const us of Object.keys(os)) void 0 === os[us] && delete os[us];
            const Zs = await ss._getAppCheckToken(),
              Us = Zs ? `#${sc}=${encodeURIComponent(Zs)}` : "";
            return `${function(ss){let{config:ws}=ss;if(!ws.emulator)return`
            https: //${ws.authDomain}/${An}`;return Ts(ws,dn)}(ss)}?${(0,us.Y)(os).slice(1)}${Us}`}const Gc="webStorageSupport";const uc=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ru,this._completeRedirectFn=On,this._overrideRedirectResult=mn}async _openPopup(ss,ws,Gs,us){var ns;Os(null===(ns=this.eventManagers[ss._key()])||void 0===ns?void 0:ns.manager,"_initialize() not called before _openPopup()");return Xn(ss,await wc(ss,ws,Gs,Is(),us),yu())}async _openRedirect(ss,ws,Gs,us){await this._originValidation(ss);return function(ss){zu().location.href=ss}(await wc(ss,ws,Gs,Is(),us)),new Promise((()=>{}))}_initialize(ss){const ws=ss._key();if(this.eventManagers[ws]){const{manager:ss,promise:Gs}=this.eventManagers[ws];return ss?Promise.resolve(ss):(Os(Gs,"If manager is not set, promise should be"),Gs)}const Gs=this.initAndGetManager(ss);return this.eventManagers[ws]={promise:Gs},Gs.catch((()=>{delete this.eventManagers[ws]})),Gs}async initAndGetManager(ss){const ws=await async function(ss){const ws=await Ln(ss),Gs=zu().gapi;return Fs(Gs,ss,"internal-error"),ws.open({where:document.body,url:an(ss),messageHandlersFilter:Gs.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:vn,dontclear:!0},(ws=>new Promise((async(Gs,us)=>{await ws.restyle({setHideOnLeave:!1});const ns=gs(ss,"network-request-failed"),cs=zu().setTimeout((()=>{us(ns)}),pn.get());function Es(){zu().clearTimeout(cs),Gs(ws)}ws.ping(Es).then(Es,(()=>{us(ns)}))}))))}(ss),Gs=new en(ss);return ws.register("authEvent",(ws=>{Fs(null===ws||void 0===ws?void 0:ws.authEvent,ss,"invalid-auth-event");return{status:Gs.onEvent(ws.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ss._key()]={manager:Gs},this.iframes[ss._key()]=ws,Gs}_isIframeWebStorageSupported(ss,ws){this.iframes[ss._key()].send(Gc,{type:Gc},(Gs=>{var us;const ns=null===(us=null===Gs||void 0===Gs?void 0:Gs[0])||void 0===us?void 0:us[Gc];void 0!==ns&&ws(!!ns),ms(ss,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ss){const ws=ss._key();return this.originValidationPromises[ws]||(this.originValidationPromises[ws]=Sn(ss)),this.originValidationPromises[ws]}get _shouldInitProactively(){return mw()||xw()||Cw()}};class nc{constructor(ss){this.factorId=ss}_process(ss,ws,Gs){switch(ws.type){case"enroll":return this._finalizeEnroll(ss,ws.credential,Gs);case"signin":return this._finalizeSignIn(ss,ws.credential);default:return zs("unexpected MultiFactorSessionType")}}}class cc extends nc{constructor(ss){super("phone"),this.credential=ss}static _fromCredential(ss){return new cc(ss)}_finalizeEnroll(ss,ws,Gs){return function(ss,ws){return Ws(ss,"POST","/v2/accounts/mfaEnrollment:finalize",Rs(ss,ws))}(ss,{idToken:ws,displayName:Gs,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ss,ws){return function(ss,ws){return Ws(ss,"POST","/v2/accounts/mfaSignIn:finalize",Rs(ss,ws))}(ss,{mfaPendingCredential:ws,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Ec{constructor(){}static assertion(ss){return cc._fromCredential(ss)}}Ec.FACTOR_ID="phone";class Jc{static assertionForEnrollment(ss,ws){return Kc._fromSecret(ss,ws)}static assertionForSignIn(ss,ws){return Kc._fromEnrollmentId(ss,ws)}static async generateSecret(ss){const ws=ss;Fs("undefined"!==typeof ws.auth,"internal-error");const Gs=await(us=ws.auth,ns={idToken:ws.credential,totpEnrollmentInfo:{}},Ws(us,"POST","/v2/accounts/mfaEnrollment:start",Rs(us,ns)));var us,ns;return jc._fromStartTotpMfaEnrollmentResponse(Gs,ws.auth)}}Jc.FACTOR_ID="totp";class Kc extends nc{constructor(ss,ws,Gs){super("totp"),this.otp=ss,this.enrollmentId=ws,this.secret=Gs}static _fromSecret(ss,ws){return new Kc(ws,void 0,ss)}static _fromEnrollmentId(ss,ws){return new Kc(ws,ss)}async _finalizeEnroll(ss,ws,Gs){return Fs("undefined"!==typeof this.secret,ss,"argument-error"),function(ss,ws){return Ws(ss,"POST","/v2/accounts/mfaEnrollment:finalize",Rs(ss,ws))}(ss,{idToken:ws,displayName:Gs,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ss,ws){Fs(void 0!==this.enrollmentId&&void 0!==this.otp,ss,"argument-error");const Gs={verificationCode:this.otp};return function(ss,ws){return Ws(ss,"POST","/v2/accounts/mfaSignIn:finalize",Rs(ss,ws))}(ss,{mfaPendingCredential:ws,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Gs})}}class jc{constructor(ss,ws,Gs,us,ns,cs,Es){this.sessionInfo=cs,this.auth=Es,this.secretKey=ss,this.hashingAlgorithm=ws,this.codeLength=Gs,this.codeIntervalSeconds=us,this.enrollmentCompletionDeadline=ns}static _fromStartTotpMfaEnrollmentResponse(ss,ws){return new jc(ss.totpSessionInfo.sharedSecretKey,ss.totpSessionInfo.hashingAlgorithm,ss.totpSessionInfo.verificationCodeLength,ss.totpSessionInfo.periodSec,new Date(ss.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ss.totpSessionInfo.sessionInfo,ws)}_makeTotpVerificationInfo(ss){return{sessionInfo:this.sessionInfo,verificationCode:ss}}generateQrCodeUrl(ss,ws){var Gs;let us=!1;return(bc(ss)||bc(ws))&&(us=!0),us&&(bc(ss)&&(ss=(null===(Gs=this.auth.currentUser)||void 0===Gs?void 0:Gs.email)||"unknownuser"),bc(ws)&&(ws=this.auth.name)),`otpauth://totp/${ws}:${ss}?secret=${this.secretKey}&issuer=${ws}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function bc(ss){return"undefined"===typeof ss||0===(null===ss||void 0===ss?void 0:ss.length)}var oc="@firebase/auth",Zc="0.23.2";class Uc{constructor(ss){this.auth=ss,this.internalListeners=new Map}getUid(){var ss;return this.assertAuthConfigured(),(null===(ss=this.auth.currentUser)||void 0===ss?void 0:ss.uid)||null}async getToken(ss){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ss)}}addAuthTokenListener(ss){if(this.assertAuthConfigured(),this.internalListeners.has(ss))return;const ws=this.auth.onIdTokenChanged((ws=>{ss((null===ws||void 0===ws?void 0:ws.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ss,ws),this.updateProactiveRefresh()}removeAuthTokenListener(ss){this.assertAuthConfigured();const ws=this.internalListeners.get(ss);ws&&(this.internalListeners.delete(ss),ws(),this.updateProactiveRefresh())}assertAuthConfigured(){Fs(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Pc=(0,us.D)("authIdTokenMaxAge")||300;let xc=null;const qc=ss=>async ws=>{const Gs=ws&&await ws.getIdTokenResult(),us=Gs&&((new Date).getTime()-Date.parse(Gs.issuedAtTime))/1e3;if(us&&us>Pc)return;const ns=null===Gs||void 0===Gs?void 0:Gs.token;xc!==ns&&(xc=ns,await fetch(ss,{method:ns?"POST":"DELETE",headers:ns?{Authorization:`Bearer ${ns}`}:{}}))};function kc(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,ns.Q)();const ws=(0,ns.C)(ss,"auth");if(ws.isInitialized())return ws.getImmediate();const Gs=Sw(ss,{popupRedirectResolver:uc,persistence:[Wu,mu,ru]}),cs=(0,us.D)("authTokenSyncURL");if(cs){const ss=qc(cs);Ju(Gs,ss,(()=>ss(Gs.currentUser))),Eu(Gs,(ws=>ss(ws)))}const Es=(0,us.B)("auth");return Es&&tw(Gs,`http://${Es}`),Gs}var Qc;Qc="Browser",(0,ns.E)(new Ks.h("auth",((ss,ws)=>{let{options:Gs}=ws;const us=ss.getProvider("app").getImmediate(),ns=ss.getProvider("heartbeat"),cs=ss.getProvider("app-check-internal"),{apiKey:Es,authDomain:Ks}=us.options;Fs(Es&&!Es.includes(":"),"invalid-api-key",{appName:us.name});const bs={apiKey:Es,authDomain:Ks,clientPlatform:Qc,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:gw(Qc)},os=new Hw(us,ns,cs,bs);return function(ss,ws){const Gs=(null===ws||void 0===ws?void 0:ws.persistence)||[],us=(Array.isArray(Gs)?Gs:[Gs]).map(Kw);(null===ws||void 0===ws?void 0:ws.errorMap)&&ss._updateErrorMap(ws.errorMap),ss._initializeWithPersistence(us,null===ws||void 0===ws?void 0:ws.popupRedirectResolver)}(os,Gs),os}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ss,ws,Gs)=>{ss.getProvider("auth-internal").initialize()}))),(0,ns.E)(new Ks.h("auth-internal",(ss=>(ss=>new Uc(ss))(Tw(ss.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,ns.Y)(oc,Zc,function(ss){switch(ss){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Qc)),(0,ns.Y)(oc,Zc,"esm2017")}};Object.freeze(modules);for(const ss in modules)Object.freeze(modules[ss]);