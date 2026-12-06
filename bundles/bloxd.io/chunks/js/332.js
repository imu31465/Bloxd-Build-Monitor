/*! For license information please see g2svyd.332.f6177ba1.chunk.js.LICENSE.txt */
export const id = 332;
export const ids = [332];
export const modules = {
    44095: (ss, Cs, ts) => {
        ts.r(Cs), ts.d(Cs, {
          ActionCodeOperation: () => Ds,
          ActionCodeURL: () => jC,
          AuthCredential: () => WC,
          AuthErrorCodes: () => Ms,
          EmailAuthCredential: () => YC,
          EmailAuthProvider: () => Ct,
          FacebookAuthProvider: () => Et,
          FactorId: () => zs,
          GithubAuthProvider: () => Ot,
          GoogleAuthProvider: () => Pt,
          OAuthCredential: () => eC,
          OAuthProvider: () => ot,
          OperationType: () => xs,
          PhoneAuthCredential: () => mC,
          PhoneAuthProvider: () => Eo,
          PhoneMultiFactorGenerator: () => PE,
          ProviderId: () => hs,
          RecaptchaVerifier: () => mk,
          SAMLAuthProvider: () => ht,
          SignInMethod: () => ps,
          TotpMultiFactorGenerator: () => OE,
          TotpSecret: () => hE,
          TwitterAuthProvider: () => pt,
          applyActionCode: () => Rt,
          beforeAuthStateChanged: () => zk,
          browserLocalPersistence: () => nk,
          browserPopupRedirectResolver: () => kE,
          browserSessionPersistence: () => lk,
          checkActionCode: () => Lt,
          confirmPasswordReset: () => Kt,
          connectAuthEmulator: () => gC,
          createUserWithEmailAndPassword: () => Ut,
          debugErrorMap: () => fs,
          deleteUser: () => qk,
          fetchSignInMethodsForEmail: () => Zt,
          getAdditionalUserInfo: () => kk,
          getAuth: () => ME,
          getIdToken: () => Is,
          getIdTokenResult: () => Ys,
          getMultiFactorResolver: () => Tk,
          getRedirectResult: () => ao,
          inMemoryPersistence: () => hC,
          indexedDBLocalPersistence: () => ik,
          initializeAuth: () => LC,
          initializeRecaptchaConfig: () => Pk,
          isSignInWithEmailLink: () => it,
          linkWithCredential: () => vt,
          linkWithPhoneNumber: () => Co,
          linkWithPopup: () => Ho,
          linkWithRedirect: () => Go,
          multiFactor: () => Xk,
          onAuthStateChanged: () => hk,
          onIdTokenChanged: () => Ok,
          parseActionCodeURL: () => st,
          prodErrorMap: () => Hs,
          reauthenticateWithCredential: () => lt,
          reauthenticateWithPhoneNumber: () => to,
          reauthenticateWithPopup: () => fo,
          reauthenticateWithRedirect: () => Vo,
          reload: () => tC,
          sendEmailVerification: () => Qt,
          sendPasswordResetEmail: () => ct,
          sendSignInLinkToEmail: () => Wt,
          setPersistence: () => Ek,
          signInAnonymously: () => ft,
          signInWithCredential: () => nt,
          signInWithCustomToken: () => Vt,
          signInWithEmailAndPassword: () => yt,
          signInWithEmailLink: () => rt,
          signInWithPhoneNumber: () => so,
          signInWithPopup: () => qo,
          signInWithRedirect: () => vo,
          signOut: () => Dk,
          unlink: () => wt,
          updateCurrentUser: () => xk,
          updateEmail: () => Yt,
          updatePassword: () => dt,
          updatePhoneNumber: () => oo,
          updateProfile: () => It,
          useDeviceLanguage: () => pk,
          verifyBeforeUpdateEmail: () => Jt,
          verifyPasswordResetCode: () => gt
        });
        var ks = ts(44082),
          os = ts(44070);

        function Es(ss, Cs) {
          var ts = {};
          for (var ks in ss) Object.prototype.hasOwnProperty.call(ss, ks) && Cs.indexOf(ks) < 0 && (ts[ks] = ss[ks]);
          if (null != ss && "function" === typeof Object.getOwnPropertySymbols) {
            var os = 0;
            for (ks = Object.getOwnPropertySymbols(ss); os < ks.length; os++) Cs.indexOf(ks[os]) < 0 && Object.prototype.propertyIsEnumerable.call(ss, ks[os]) && (ts[ks[os]] = ss[ks[os]])
          }
          return ts
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Ps = ts(44084),
          Os = ts(44078);
        const zs = {
            PHONE: "phone",
            TOTP: "totp"
          },
          hs = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          ps = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          xs = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          Ds = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function qs() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const fs = function() {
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
          Hs = qs,
          Ts = new ks.d("auth", "Firebase", {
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
          ws = new Ps.i("@firebase/auth");

        function Xs(ss) {
          if (ws.logLevel <= Ps.e.ERROR) {
            for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
            ws.error(`Auth (${os.h}): ${ss}`, ...ts)
          }
        }

        function As(ss) {
          for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
          throw vs(ss, ...ts)
        }

        function Ss(ss) {
          for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
          return vs(ss, ...ts)
        }

        function us(ss, Cs, ts) {
          const os = Object.assign(Object.assign({}, Hs()), {
            [Cs]: ts
          });
          return new ks.d("auth", "Firebase", os).create(Cs, {
            appName: ss.name
          })
        }

        function ns(ss, Cs, ts) {
          if (!(Cs instanceof ts)) throw ts.name !== Cs.constructor.name && As(ss, "argument-error"), us(ss, "argument-error", `Type of ${Cs.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function vs(ss) {
          for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
          if ("string" !== typeof ss) {
            const Cs = ts[0],
              ks = [...ts.slice(1)];
            return ks[0] && (ks[0].appName = ss.name), ss._errorFactory.create(Cs, ...ks)
          }
          return Ts.create(ss, ...ts)
        }

        function ls(ss, Cs) {
          if (!ss) {
            for (var ts = arguments.length, ks = new Array(ts > 2 ? ts - 2 : 0), os = 2; os < ts; os++) ks[os - 2] = arguments[os];
            throw vs(Cs, ...ks)
          }
        }

        function Vs(ss) {
          const Cs = "INTERNAL ASSERTION FAILED: " + ss;
          throw Xs(Cs), new Error(Cs)
        }

        function Gs(ss, Cs) {
          ss || Vs(Cs)
        }

        function as() {
          var ss;
          return "undefined" !== typeof self && (null === (ss = self.location) || void 0 === ss ? void 0 : ss.href) || ""
        }

        function Fs() {
          return "http:" === Bs() || "https:" === Bs()
        }

        function Bs() {
          var ss;
          return "undefined" !== typeof self && (null === (ss = self.location) || void 0 === ss ? void 0 : ss.protocol) || null
        }
        class bs {
          constructor(ss, Cs) {
            this.shortDelay = ss, this.longDelay = Cs, Gs(Cs > ss, "Short delay should be less than long delay!"), this.isMobile = (0, ks.O)() || (0, ks.P)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Fs() || (0, ks.E)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function cs(ss, Cs) {
          Gs(ss.emulator, "Emulator should always be set here");
          const {
            url: ts
          } = ss.emulator;
          return Cs ? `${ts}${Cs.startsWith("/")?Cs.slice(1):Cs}` : ts
        }
        class Ks {
          static initialize(ss, Cs, ts) {
            this.fetchImpl = ss, Cs && (this.headersImpl = Cs), ts && (this.responseImpl = ts)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Vs("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Vs("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Vs("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Rs = {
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
          Ls = new bs(3e4, 6e4);

        function gs(ss, Cs) {
          return ss.tenantId && !Cs.tenantId ? Object.assign(Object.assign({}, Cs), {
            tenantId: ss.tenantId
          }) : Cs
        }
        async function Us(ss, Cs, ts, os) {
          return ys(ss, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Es = {},
              Ps = {};
            os && ("GET" === Cs ? Ps = os : Es = {
              body: JSON.stringify(os)
            });
            const Os = (0, ks.R)(Object.assign({
                key: ss.config.apiKey
              }, Ps)).slice(1),
              zs = await ss._getAdditionalHeaders();
            return zs["Content-Type"] = "application/json", ss.languageCode && (zs["X-Firebase-Locale"] = ss.languageCode), Ks.fetch()(is(ss, ss.config.apiHost, ts, Os), Object.assign({
              method: Cs,
              headers: zs,
              referrerPolicy: "no-referrer"
            }, Es))
          }))
        }
        async function ys(ss, Cs, ts) {
          ss._canInitEmulator = !1;
          const os = Object.assign(Object.assign({}, Rs), Cs);
          try {
            const Cs = new rs(ss),
              ks = await Promise.race([ts(), Cs.promise]);
            Cs.clearNetworkTimeout();
            const Es = await ks.json();
            if ("needConfirmation" in Es) throw Zs(ss, "account-exists-with-different-credential", Es);
            if (ks.ok && !("errorMessage" in Es)) return Es;
            {
              const Cs = ks.ok ? Es.errorMessage : Es.error.message,
                [ts, Ps] = Cs.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === ts) throw Zs(ss, "credential-already-in-use", Es);
              if ("EMAIL_EXISTS" === ts) throw Zs(ss, "email-already-in-use", Es);
              if ("USER_DISABLED" === ts) throw Zs(ss, "user-disabled", Es);
              const Os = os[ts] || ts.toLowerCase().replace(/[_\s]+/g, "-");
              if (Ps) throw us(ss, Os, Ps);
              As(ss, Os)
            }
          } catch (Es) {
            if (Es instanceof ks.e) throw Es;
            As(ss, "network-request-failed", {
              message: String(Es)
            })
          }
        }
        async function Ws(ss, Cs, ts, ks) {
          let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Es = await Us(ss, Cs, ts, ks, os);
          return "mfaPendingCredential" in Es && As(ss, "multi-factor-auth-required", {
            _serverResponse: Es
          }), Es
        }

        function is(ss, Cs, ts, ks) {
          const os = `${Cs}${ts}?${ks}`;
          return ss.config.emulator ? cs(ss.config, os) : `${ss.config.apiScheme}://${os}`
        }
        class rs {
          constructor(ss) {
            this.auth = ss, this.timer = null, this.promise = new Promise(((ss, Cs) => {
              this.timer = setTimeout((() => Cs(Ss(this.auth, "network-request-failed"))), Ls.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Zs(ss, Cs, ts) {
          const ks = {
            appName: ss.name
          };
          ts.email && (ks.email = ts.email), ts.phoneNumber && (ks.phoneNumber = ts.phoneNumber);
          const os = Ss(ss, Cs, ks);
          return os.customData._tokenResponse = ts, os
        }

        function Qs(ss) {
          if (ss) try {
            const Cs = new Date(Number(ss));
            if (!isNaN(Cs.getTime())) return Cs.toUTCString()
          } catch (Cs) {}
        }

        function Is(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, ks.B)(ss).getIdToken(Cs)
        }
        async function Ys(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const ts = (0, ks.B)(ss),
            os = await ts.getIdToken(Cs),
            Es = es(os);
          ls(Es && Es.exp && Es.auth_time && Es.iat, ts.auth, "internal-error");
          const Ps = "object" === typeof Es.firebase ? Es.firebase : void 0,
            Os = null === Ps || void 0 === Ps ? void 0 : Ps.sign_in_provider;
          return {
            claims: Es,
            token: os,
            authTime: Qs(ds(Es.auth_time)),
            issuedAtTime: Qs(ds(Es.iat)),
            expirationTime: Qs(ds(Es.exp)),
            signInProvider: Os || null,
            signInSecondFactor: (null === Ps || void 0 === Ps ? void 0 : Ps.sign_in_second_factor) || null
          }
        }

        function ds(ss) {
          return 1e3 * Number(ss)
        }

        function es(ss) {
          const [Cs, ts, os] = ss.split(".");
          if (void 0 === Cs || void 0 === ts || void 0 === os) return Xs("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ss = (0, ks.g)(ts);
            return ss ? JSON.parse(ss) : (Xs("Failed to decode base64 JWT payload"), null)
          } catch (Es) {
            return Xs("Caught error parsing JWT payload as JSON", null === Es || void 0 === Es ? void 0 : Es.toString()), null
          }
        }
        async function Ns(ss, Cs) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Cs;
          try {
            return await Cs
          } catch (ts) {
            throw ts instanceof ks.e && function(ss) {
              let {
                code: Cs
              } = ss;
              return "auth/user-disabled" === Cs || "auth/user-token-expired" === Cs
            }(ts) && ss.auth.currentUser === ss && await ss.auth.signOut(), ts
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
            var Cs;
            if (ss) {
              const ss = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ss
            } {
              this.errorBackoff = 3e4;
              const ss = (null !== (Cs = this.user.stsTokenManager.expirationTime) && void 0 !== Cs ? Cs : 0) - Date.now() - 3e5;
              return Math.max(0, ss)
            }
          }
          schedule() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Cs = this.getInterval(ss);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Cs)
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
        class sC {
          constructor(ss, Cs) {
            this.createdAt = ss, this.lastLoginAt = Cs, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Qs(this.lastLoginAt), this.creationTime = Qs(this.createdAt)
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
        async function CC(ss) {
          var Cs;
          const ts = ss.auth,
            ks = await ss.getIdToken(),
            os = await Ns(ss, async function(ss, Cs) {
              return Us(ss, "POST", "/v1/accounts:lookup", Cs)
            }(ts, {
              idToken: ks
            }));
          ls(null === os || void 0 === os ? void 0 : os.users.length, ts, "internal-error");
          const Ps = os.users[0];
          ss._notifyReloadListener(Ps);
          const Os = (null === (Cs = Ps.providerUserInfo) || void 0 === Cs ? void 0 : Cs.length) ? Ps.providerUserInfo.map((ss => {
            var {
              providerId: Cs
            } = ss, ts = Es(ss, ["providerId"]);
            return {
              providerId: Cs,
              uid: ts.rawId || "",
              displayName: ts.displayName || null,
              email: ts.email || null,
              phoneNumber: ts.phoneNumber || null,
              photoURL: ts.photoUrl || null
            }
          })) : [];
          const zs = (hs = ss.providerData, ps = Os, [...hs.filter((ss => !ps.some((Cs => Cs.providerId === ss.providerId)))), ...ps]);
          var hs, ps;
          const xs = ss.isAnonymous,
            Ds = !(ss.email && Ps.passwordHash) && !(null === zs || void 0 === zs ? void 0 : zs.length),
            qs = !!xs && Ds,
            fs = {
              uid: Ps.localId,
              displayName: Ps.displayName || null,
              photoURL: Ps.photoUrl || null,
              email: Ps.email || null,
              emailVerified: Ps.emailVerified || !1,
              phoneNumber: Ps.phoneNumber || null,
              tenantId: Ps.tenantId || null,
              providerData: zs,
              metadata: new sC(Ps.createdAt, Ps.lastLoginAt),
              isAnonymous: qs
            };
          Object.assign(ss, fs)
        }
        async function tC(ss) {
          const Cs = (0, ks.B)(ss);
          await CC(Cs), await Cs.auth._persistUserIfCurrent(Cs), Cs.auth._notifyListenersIfCurrent(Cs)
        }
        class kC {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ss) {
            ls(ss.idToken, "internal-error"), ls("undefined" !== typeof ss.idToken, "internal-error"), ls("undefined" !== typeof ss.refreshToken, "internal-error");
            const Cs = "expiresIn" in ss && "undefined" !== typeof ss.expiresIn ? Number(ss.expiresIn) : function(ss) {
              const Cs = es(ss);
              return ls(Cs, "internal-error"), ls("undefined" !== typeof Cs.exp, "internal-error"), ls("undefined" !== typeof Cs.iat, "internal-error"), Number(Cs.exp) - Number(Cs.iat)
            }(ss.idToken);
            this.updateTokensAndExpiration(ss.idToken, ss.refreshToken, Cs)
          }
          async getToken(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return ls(!this.accessToken || this.refreshToken, ss, "user-token-expired"), Cs || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ss, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ss, Cs) {
            const {
              accessToken: ts,
              refreshToken: os,
              expiresIn: Es
            } = await async function(ss, Cs) {
              const ts = await ys(ss, {}, (async () => {
                const ts = (0, ks.R)({
                    grant_type: "refresh_token",
                    refresh_token: Cs
                  }).slice(1),
                  {
                    tokenApiHost: os,
                    apiKey: Es
                  } = ss.config,
                  Ps = is(ss, os, "/v1/token", `key=${Es}`),
                  Os = await ss._getAdditionalHeaders();
                return Os["Content-Type"] = "application/x-www-form-urlencoded", Ks.fetch()(Ps, {
                  method: "POST",
                  headers: Os,
                  body: ts
                })
              }));
              return {
                accessToken: ts.access_token,
                expiresIn: ts.expires_in,
                refreshToken: ts.refresh_token
              }
            }(ss, Cs);
            this.updateTokensAndExpiration(ts, os, Number(Es))
          }
          updateTokensAndExpiration(ss, Cs, ts) {
            this.refreshToken = Cs || null, this.accessToken = ss || null, this.expirationTime = Date.now() + 1e3 * ts
          }
          static fromJSON(ss, Cs) {
            const {
              refreshToken: ts,
              accessToken: ks,
              expirationTime: os
            } = Cs, Es = new kC;
            return ts && (ls("string" === typeof ts, "internal-error", {
              appName: ss
            }), Es.refreshToken = ts), ks && (ls("string" === typeof ks, "internal-error", {
              appName: ss
            }), Es.accessToken = ks), os && (ls("number" === typeof os, "internal-error", {
              appName: ss
            }), Es.expirationTime = os), Es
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
            return Object.assign(new kC, this.toJSON())
          }
          _performRefresh() {
            return Vs("not implemented")
          }
        }

        function oC(ss, Cs) {
          ls("string" === typeof ss || "undefined" === typeof ss, "internal-error", {
            appName: Cs
          })
        }
        class EC {
          constructor(ss) {
            var {
              uid: Cs,
              auth: ts,
              stsTokenManager: ks
            } = ss, os = Es(ss, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new ms(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Cs, this.auth = ts, this.stsTokenManager = ks, this.accessToken = ks.accessToken, this.displayName = os.displayName || null, this.email = os.email || null, this.emailVerified = os.emailVerified || !1, this.phoneNumber = os.phoneNumber || null, this.photoURL = os.photoURL || null, this.isAnonymous = os.isAnonymous || !1, this.tenantId = os.tenantId || null, this.providerData = os.providerData ? [...os.providerData] : [], this.metadata = new sC(os.createdAt || void 0, os.lastLoginAt || void 0)
          }
          async getIdToken(ss) {
            const Cs = await Ns(this, this.stsTokenManager.getToken(this.auth, ss));
            return ls(Cs, this.auth, "internal-error"), this.accessToken !== Cs && (this.accessToken = Cs, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Cs
          }
          getIdTokenResult(ss) {
            return Ys(this, ss)
          }
          reload() {
            return tC(this)
          }
          _assign(ss) {
            this !== ss && (ls(this.uid === ss.uid, this.auth, "internal-error"), this.displayName = ss.displayName, this.photoURL = ss.photoURL, this.email = ss.email, this.emailVerified = ss.emailVerified, this.phoneNumber = ss.phoneNumber, this.isAnonymous = ss.isAnonymous, this.tenantId = ss.tenantId, this.providerData = ss.providerData.map((ss => Object.assign({}, ss))), this.metadata._copy(ss.metadata), this.stsTokenManager._assign(ss.stsTokenManager))
          }
          _clone(ss) {
            const Cs = new EC(Object.assign(Object.assign({}, this), {
              auth: ss,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Cs.metadata._copy(this.metadata), Cs
          }
          _onReload(ss) {
            ls(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ss, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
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
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ts = !1;
            ss.idToken && ss.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ss), ts = !0), Cs && await CC(this), await this.auth._persistUserIfCurrent(this), ts && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ss = await this.getIdToken();
            return await Ns(this, async function(ss, Cs) {
              return Us(ss, "POST", "/v1/accounts:delete", Cs)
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
          static _fromJSON(ss, Cs) {
            var ts, ks, os, Es, Ps, Os, zs, hs;
            const ps = null !== (ts = Cs.displayName) && void 0 !== ts ? ts : void 0,
              xs = null !== (ks = Cs.email) && void 0 !== ks ? ks : void 0,
              Ds = null !== (os = Cs.phoneNumber) && void 0 !== os ? os : void 0,
              qs = null !== (Es = Cs.photoURL) && void 0 !== Es ? Es : void 0,
              fs = null !== (Ps = Cs.tenantId) && void 0 !== Ps ? Ps : void 0,
              Hs = null !== (Os = Cs._redirectEventId) && void 0 !== Os ? Os : void 0,
              Ts = null !== (zs = Cs.createdAt) && void 0 !== zs ? zs : void 0,
              Ms = null !== (hs = Cs.lastLoginAt) && void 0 !== hs ? hs : void 0,
              {
                uid: ws,
                emailVerified: Xs,
                isAnonymous: As,
                providerData: Ss,
                stsTokenManager: us
              } = Cs;
            ls(ws && us, ss, "internal-error");
            const ns = kC.fromJSON(this.name, us);
            ls("string" === typeof ws, ss, "internal-error"), oC(ps, ss.name), oC(xs, ss.name), ls("boolean" === typeof Xs, ss, "internal-error"), ls("boolean" === typeof As, ss, "internal-error"), oC(Ds, ss.name), oC(qs, ss.name), oC(fs, ss.name), oC(Hs, ss.name), oC(Ts, ss.name), oC(Ms, ss.name);
            const vs = new EC({
              uid: ws,
              auth: ss,
              email: xs,
              emailVerified: Xs,
              displayName: ps,
              isAnonymous: As,
              photoURL: qs,
              phoneNumber: Ds,
              tenantId: fs,
              stsTokenManager: ns,
              createdAt: Ts,
              lastLoginAt: Ms
            });
            return Ss && Array.isArray(Ss) && (vs.providerData = Ss.map((ss => Object.assign({}, ss)))), Hs && (vs._redirectEventId = Hs), vs
          }
          static async _fromIdTokenResponse(ss, Cs) {
            let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const ks = new kC;
            ks.updateFromServerResponse(Cs);
            const os = new EC({
              uid: Cs.localId,
              auth: ss,
              stsTokenManager: ks,
              isAnonymous: ts
            });
            return await CC(os), os
          }
        }
        const PC = new Map;

        function OC(ss) {
          Gs(ss instanceof Function, "Expected a class definition");
          let Cs = PC.get(ss);
          return Cs ? (Gs(Cs instanceof ss, "Instance stored in cache mismatched with class"), Cs) : (Cs = new ss, PC.set(ss, Cs), Cs)
        }
        class zC {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ss, Cs) {
            this.storage[ss] = Cs
          }
          async _get(ss) {
            const Cs = this.storage[ss];
            return void 0 === Cs ? null : Cs
          }
          async _remove(ss) {
            delete this.storage[ss]
          }
          _addListener(ss, Cs) {}
          _removeListener(ss, Cs) {}
        }
        zC.type = "NONE";
        const hC = zC;

        function pC(ss, Cs, ts) {
          return `firebase:${ss}:${Cs}:${ts}`
        }
        class xC {
          constructor(ss, Cs, ts) {
            this.persistence = ss, this.auth = Cs, this.userKey = ts;
            const {
              config: ks,
              name: os
            } = this.auth;
            this.fullUserKey = pC(this.userKey, ks.apiKey, os), this.fullPersistenceKey = pC("persistence", ks.apiKey, os), this.boundEventHandler = Cs._onStorageEvent.bind(Cs), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ss) {
            return this.persistence._set(this.fullUserKey, ss.toJSON())
          }
          async getCurrentUser() {
            const ss = await this.persistence._get(this.fullUserKey);
            return ss ? EC._fromJSON(this.auth, ss) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ss) {
            if (this.persistence === ss) return;
            const Cs = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ss, Cs ? this.setCurrentUser(Cs) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ss, Cs) {
            let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Cs.length) return new xC(OC(hC), ss, ts);
            const ks = (await Promise.all(Cs.map((async ss => {
              if (await ss._isAvailable()) return ss
            })))).filter((ss => ss));
            let os = ks[0] || OC(hC);
            const Es = pC(ts, ss.config.apiKey, ss.name);
            let Ps = null;
            for (const hs of Cs) try {
              const Cs = await hs._get(Es);
              if (Cs) {
                const ts = EC._fromJSON(ss, Cs);
                hs !== os && (Ps = ts), os = hs;
                break
              }
            } catch (zs) {}
            const Os = ks.filter((ss => ss._shouldAllowMigration));
            return os._shouldAllowMigration && Os.length ? (os = Os[0], Ps && await os._set(Es, Ps.toJSON()), await Promise.all(Cs.map((async ss => {
              if (ss !== os) try {
                await ss._remove(Es)
              } catch (zs) {}
            }))), new xC(os, ss, ts)) : new xC(os, ss, ts)
          }
        }

        function DC(ss) {
          const Cs = ss.toLowerCase();
          if (Cs.includes("opera/") || Cs.includes("opr/") || Cs.includes("opios/")) return "Opera";
          if (TC(Cs)) return "IEMobile";
          if (Cs.includes("msie") || Cs.includes("trident/")) return "IE";
          if (Cs.includes("edge/")) return "Edge";
          if (qC(Cs)) return "Firefox";
          if (Cs.includes("silk/")) return "Silk";
          if (wC(Cs)) return "Blackberry";
          if (XC(Cs)) return "Webos";
          if (fC(Cs)) return "Safari";
          if ((Cs.includes("chrome/") || HC(Cs)) && !Cs.includes("edge/")) return "Chrome";
          if (MC(Cs)) return "Android";
          {
            const Cs = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              ts = ss.match(Cs);
            if (2 === (null === ts || void 0 === ts ? void 0 : ts.length)) return ts[1]
          }
          return "Other"
        }

        function qC() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.C)();
          return /firefox\//i.test(ss)
        }

        function fC() {
          const ss = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.C)()).toLowerCase();
          return ss.includes("safari/") && !ss.includes("chrome/") && !ss.includes("crios/") && !ss.includes("android")
        }

        function HC() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.C)();
          return /crios\//i.test(ss)
        }

        function TC() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.C)();
          return /iemobile/i.test(ss)
        }

        function MC() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.C)();
          return /android/i.test(ss)
        }

        function wC() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.C)();
          return /blackberry/i.test(ss)
        }

        function XC() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.C)();
          return /webos/i.test(ss)
        }

        function AC() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.C)();
          return /iphone|ipad|ipod/i.test(ss) || /macintosh/i.test(ss) && /mobile/i.test(ss)
        }

        function SC() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.C)();
          return AC(ss) || MC(ss) || XC(ss) || wC(ss) || /windows phone/i.test(ss) || TC(ss)
        }

        function uC(ss) {
          let Cs, ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ss) {
            case "Browser":
              Cs = DC((0, ks.C)());
              break;
            case "Worker":
              Cs = `${DC((0,ks.C)())}-${ss}`;
              break;
            default:
              Cs = ss
          }
          const Es = ts.length ? ts.join(",") : "FirebaseCore-web";
          return `${Cs}/JsCore/${os.h}/${Es}`
        }
        async function nC(ss, Cs) {
          return Us(ss, "GET", "/v2/recaptchaConfig", gs(ss, Cs))
        }

        function vC(ss) {
          return void 0 !== ss && void 0 !== ss.getResponse
        }

        function lC(ss) {
          return void 0 !== ss && void 0 !== ss.enterprise
        }
        class VC {
          constructor(ss) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ss.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ss.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ss.recaptchaEnforcementState.some((ss => "EMAIL_PASSWORD_PROVIDER" === ss.provider && "OFF" !== ss.enforcementState))
          }
        }

        function GC(ss) {
          return new Promise(((Cs, ts) => {
            const ks = document.createElement("script");
            ks.setAttribute("src", ss), ks.onload = Cs, ks.onerror = ss => {
                const Cs = Ss("internal-error");
                Cs.customData = ss, ts(Cs)
              }, ks.type = "text/javascript", ks.charset = "UTF-8",
              function() {
                var ss, Cs;
                return null !== (Cs = null === (ss = document.getElementsByTagName("head")) || void 0 === ss ? void 0 : ss[0]) && void 0 !== Cs ? Cs : document
              }().appendChild(ks)
          }))
        }

        function aC(ss) {
          return `__${ss}${Math.floor(1e6*Math.random())}`
        }
        class FC {
          constructor(ss) {
            this.type = "recaptcha-enterprise", this.auth = KC(ss)
          }
          async verify() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function ts(Cs, ts, ks) {
              const os = window.grecaptcha;
              lC(os) ? os.enterprise.ready((() => {
                os.enterprise.execute(Cs, {
                  action: ss
                }).then((ss => {
                  ts(ss)
                })).catch((() => {
                  ts("NO_RECAPTCHA")
                }))
              })) : ks(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ss, ks) => {
              (async function(ss) {
                if (!Cs) {
                  if (null == ss.tenantId && null != ss._agentRecaptchaConfig) return ss._agentRecaptchaConfig.siteKey;
                  if (null != ss.tenantId && void 0 !== ss._tenantRecaptchaConfigs[ss.tenantId]) return ss._tenantRecaptchaConfigs[ss.tenantId].siteKey
                }
                return new Promise((async (Cs, ts) => {
                  nC(ss, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((ks => {
                    if (void 0 !== ks.recaptchaKey) {
                      const ts = new VC(ks);
                      return null == ss.tenantId ? ss._agentRecaptchaConfig = ts : ss._tenantRecaptchaConfigs[ss.tenantId] = ts, Cs(ts.siteKey)
                    }
                    ts(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ss => {
                    ts(ss)
                  }))
                }))
              })(this.auth).then((os => {
                if (!Cs && lC(window.grecaptcha)) ts(os, ss, ks);
                else {
                  if ("undefined" === typeof window) return void ks(new Error("RecaptchaVerifier is only supported in browser"));
                  GC("https://www.google.com/recaptcha/enterprise.js?render=" + os).then((() => {
                    ts(os, ss, ks)
                  })).catch((ss => {
                    ks(ss)
                  }))
                }
              })).catch((ss => {
                ks(ss)
              }))
            }))
          }
        }
        async function BC(ss, Cs, ts) {
          let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const os = new FC(ss);
          let Es;
          try {
            Es = await os.verify(ts)
          } catch (Os) {
            Es = await os.verify(ts, !0)
          }
          const Ps = Object.assign({}, Cs);
          return ks ? Object.assign(Ps, {
            captchaResp: Es
          }) : Object.assign(Ps, {
            captchaResponse: Es
          }), Object.assign(Ps, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Ps, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Ps
        }
        class bC {
          constructor(ss) {
            this.auth = ss, this.queue = []
          }
          pushCallback(ss, Cs) {
            const ts = Cs => new Promise(((ts, ks) => {
              try {
                ts(ss(Cs))
              } catch (os) {
                ks(os)
              }
            }));
            ts.onAbort = Cs, this.queue.push(ts);
            const ks = this.queue.length - 1;
            return () => {
              this.queue[ks] = () => Promise.resolve()
            }
          }
          async runMiddleware(ss) {
            if (this.auth.currentUser === ss) return;
            const Cs = [];
            try {
              for (const ts of this.queue) await ts(ss), ts.onAbort && Cs.push(ts.onAbort)
            } catch (ts) {
              Cs.reverse();
              for (const ss of Cs) try {
                ss()
              } catch (ks) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === ts || void 0 === ts ? void 0 : ts.message
              })
            }
          }
        }
        class cC {
          constructor(ss, Cs, ts, ks) {
            this.app = ss, this.heartbeatServiceProvider = Cs, this.appCheckServiceProvider = ts, this.config = ks, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new RC(this), this.idTokenSubscription = new RC(this), this.beforeStateQueue = new bC(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Ts, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ss.name, this.clientVersion = ks.sdkClientVersion
          }
          _initializeWithPersistence(ss, Cs) {
            return Cs && (this._popupRedirectResolver = OC(Cs)), this._initializationPromise = this.queue((async () => {
              var ts, ks;
              if (!this._deleted && (this.persistenceManager = await xC.create(this, ss), !this._deleted)) {
                if (null === (ts = this._popupRedirectResolver) || void 0 === ts ? void 0 : ts._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (os) {}
                await this.initializeCurrentUser(Cs), this.lastNotifiedUid = (null === (ks = this.currentUser) || void 0 === ks ? void 0 : ks.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ss = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ss ? this.currentUser && ss && this.currentUser.uid === ss.uid ? (this._currentUser._assign(ss), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ss, !0) : void 0
          }
          async initializeCurrentUser(ss) {
            var Cs;
            const ts = await this.assertedPersistence.getCurrentUser();
            let ks = ts,
              os = !1;
            if (ss && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const ts = null === (Cs = this.redirectUser) || void 0 === Cs ? void 0 : Cs._redirectEventId,
                Es = null === ks || void 0 === ks ? void 0 : ks._redirectEventId,
                Ps = await this.tryRedirectSignIn(ss);
              ts && ts !== Es || !(null === Ps || void 0 === Ps ? void 0 : Ps.user) || (ks = Ps.user, os = !0)
            }
            if (!ks) return this.directlySetCurrentUser(null);
            if (!ks._redirectEventId) {
              if (os) try {
                await this.beforeStateQueue.runMiddleware(ks)
              } catch (Es) {
                ks = ts, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Es)))
              }
              return ks ? this.reloadAndSetCurrentUserOrClear(ks) : this.directlySetCurrentUser(null)
            }
            return ls(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === ks._redirectEventId ? this.directlySetCurrentUser(ks) : this.reloadAndSetCurrentUserOrClear(ks)
          }
          async tryRedirectSignIn(ss) {
            let Cs = null;
            try {
              Cs = await this._popupRedirectResolver._completeRedirectFn(this, ss, !0)
            } catch (ts) {
              await this._setRedirectUser(null)
            }
            return Cs
          }
          async reloadAndSetCurrentUserOrClear(ss) {
            try {
              await CC(ss)
            } catch (Cs) {
              if ("auth/network-request-failed" !== (null === Cs || void 0 === Cs ? void 0 : Cs.code)) return this.directlySetCurrentUser(null)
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
            const Cs = ss ? (0, ks.B)(ss) : null;
            return Cs && ls(Cs.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Cs && Cs._clone(this))
          }
          async _updateCurrentUser(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ss && ls(this.tenantId === ss.tenantId, this, "tenant-id-mismatch"), Cs || await this.beforeStateQueue.runMiddleware(ss), this.queue((async () => {
              await this.directlySetCurrentUser(ss), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ss) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(OC(ss))
            }))
          }
          async initializeRecaptchaConfig() {
            const ss = await nC(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Cs = new VC(ss);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Cs : this._tenantRecaptchaConfigs[this.tenantId] = Cs, Cs.emailPasswordEnabled) {
              new FC(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ss) {
            this._errorFactory = new ks.d("auth", "Firebase", ss())
          }
          onAuthStateChanged(ss, Cs, ts) {
            return this.registerStateListener(this.authStateSubscription, ss, Cs, ts)
          }
          beforeAuthStateChanged(ss, Cs) {
            return this.beforeStateQueue.pushCallback(ss, Cs)
          }
          onIdTokenChanged(ss, Cs, ts) {
            return this.registerStateListener(this.idTokenSubscription, ss, Cs, ts)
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
          async _setRedirectUser(ss, Cs) {
            const ts = await this.getOrInitRedirectPersistenceManager(Cs);
            return null === ss ? ts.removeCurrentUser() : ts.setCurrentUser(ss)
          }
          async getOrInitRedirectPersistenceManager(ss) {
            if (!this.redirectPersistenceManager) {
              const Cs = ss && OC(ss) || this._popupRedirectResolver;
              ls(Cs, this, "argument-error"), this.redirectPersistenceManager = await xC.create(this, [OC(Cs._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ss) {
            var Cs, ts;
            return this._isInitialized && await this.queue((async () => {})), (null === (Cs = this._currentUser) || void 0 === Cs ? void 0 : Cs._redirectEventId) === ss ? this._currentUser : (null === (ts = this.redirectUser) || void 0 === ts ? void 0 : ts._redirectEventId) === ss ? this.redirectUser : null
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
            var ss, Cs;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const ts = null !== (Cs = null === (ss = this.currentUser) || void 0 === ss ? void 0 : ss.uid) && void 0 !== Cs ? Cs : null;
            this.lastNotifiedUid !== ts && (this.lastNotifiedUid = ts, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ss, Cs, ts, ks) {
            if (this._deleted) return () => {};
            const os = "function" === typeof Cs ? Cs : Cs.next.bind(Cs),
              Es = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return ls(Es, this, "internal-error"), Es.then((() => os(this.currentUser))), "function" === typeof Cs ? ss.addObserver(Cs, ts, ks) : ss.addObserver(Cs)
          }
          async directlySetCurrentUser(ss) {
            this.currentUser && this.currentUser !== ss && this._currentUser._stopProactiveRefresh(), ss && this.isProactiveRefreshEnabled && ss._startProactiveRefresh(), this.currentUser = ss, ss ? await this.assertedPersistence.setCurrentUser(ss) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ss) {
            return this.operations = this.operations.then(ss, ss), this.operations
          }
          get assertedPersistence() {
            return ls(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ss) {
            ss && !this.frameworks.includes(ss) && (this.frameworks.push(ss), this.frameworks.sort(), this.clientVersion = uC(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ss;
            const Cs = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Cs["X-Firebase-gmpid"] = this.app.options.appId);
            const ts = await (null === (ss = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ss ? void 0 : ss.getHeartbeatsHeader());
            ts && (Cs["X-Firebase-Client"] = ts);
            const ks = await this._getAppCheckToken();
            return ks && (Cs["X-Firebase-AppCheck"] = ks), Cs
          }
          async _getAppCheckToken() {
            var ss;
            const Cs = await (null === (ss = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ss ? void 0 : ss.getToken());
            return (null === Cs || void 0 === Cs ? void 0 : Cs.error) && function(ss) {
              if (ws.logLevel <= Ps.e.WARN) {
                for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
                ws.warn(`Auth (${os.h}): ${ss}`, ...ts)
              }
            }(`Error while retrieving App Check token: ${Cs.error}`), null === Cs || void 0 === Cs ? void 0 : Cs.token
          }
        }

        function KC(ss) {
          return (0, ks.B)(ss)
        }
        class RC {
          constructor(ss) {
            this.auth = ss, this.observer = null, this.addObserver = (0, ks.n)((ss => this.observer = ss))
          }
          get next() {
            return ls(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function LC(ss, Cs) {
          const ts = (0, os.w)(ss, "auth");
          if (ts.isInitialized()) {
            const ss = ts.getImmediate(),
              os = ts.getOptions();
            if ((0, ks.p)(os, null !== Cs && void 0 !== Cs ? Cs : {})) return ss;
            As(ss, "already-initialized")
          }
          return ts.initialize({
            options: Cs
          })
        }

        function gC(ss, Cs, ts) {
          const ks = KC(ss);
          ls(ks._canInitEmulator, ks, "emulator-config-failed"), ls(/^https?:\/\//.test(Cs), ks, "invalid-emulator-scheme");
          const os = !!(null === ts || void 0 === ts ? void 0 : ts.disableWarnings),
            Es = UC(Cs),
            {
              host: Ps,
              port: Os
            } = function(ss) {
              const Cs = UC(ss),
                ts = /(\/\/)?([^?#/]+)/.exec(ss.substr(Cs.length));
              if (!ts) return {
                host: "",
                port: null
              };
              const ks = ts[2].split("@").pop() || "",
                os = /^(\[[^\]]+\])(:|$)/.exec(ks);
              if (os) {
                const ss = os[1];
                return {
                  host: ss,
                  port: yC(ks.substr(ss.length + 1))
                }
              } {
                const [ss, Cs] = ks.split(":");
                return {
                  host: ss,
                  port: yC(Cs)
                }
              }
            }(Cs),
            zs = null === Os ? "" : `:${Os}`;
          ks.config.emulator = {
            url: `${Es}//${Ps}${zs}/`
          }, ks.settings.appVerificationDisabledForTesting = !0, ks.emulatorConfig = Object.freeze({
            host: Ps,
            port: Os,
            protocol: Es.replace(":", ""),
            options: Object.freeze({
              disableWarnings: os
            })
          }), os || function() {
            function ss() {
              const ss = document.createElement("p"),
                Cs = ss.style;
              ss.innerText = "Running in emulator mode. Do not use with production credentials.", Cs.position = "fixed", Cs.width = "100%", Cs.backgroundColor = "#ffffff", Cs.border = ".1em solid #000000", Cs.color = "#b50000", Cs.bottom = "0px", Cs.left = "0px", Cs.margin = "0px", Cs.zIndex = "10000", Cs.textAlign = "center", ss.classList.add("firebase-emulator-warning"), document.body.appendChild(ss)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ss) : ss())
          }()
        }

        function UC(ss) {
          const Cs = ss.indexOf(":");
          return Cs < 0 ? "" : ss.substr(0, Cs + 1)
        }

        function yC(ss) {
          if (!ss) return null;
          const Cs = Number(ss);
          return isNaN(Cs) ? null : Cs
        }
        class WC {
          constructor(ss, Cs) {
            this.providerId = ss, this.signInMethod = Cs
          }
          toJSON() {
            return Vs("not implemented")
          }
          _getIdTokenResponse(ss) {
            return Vs("not implemented")
          }
          _linkToIdToken(ss, Cs) {
            return Vs("not implemented")
          }
          _getReauthenticationResolver(ss) {
            return Vs("not implemented")
          }
        }
        async function iC(ss, Cs) {
          return Us(ss, "POST", "/v1/accounts:resetPassword", gs(ss, Cs))
        }
        async function rC(ss, Cs) {
          return Us(ss, "POST", "/v1/accounts:update", Cs)
        }
        async function ZC(ss, Cs) {
          return Ws(ss, "POST", "/v1/accounts:signInWithPassword", gs(ss, Cs))
        }
        async function QC(ss, Cs) {
          return Us(ss, "POST", "/v1/accounts:sendOobCode", gs(ss, Cs))
        }
        async function JC(ss, Cs) {
          return QC(ss, Cs)
        }
        async function IC(ss, Cs) {
          return QC(ss, Cs)
        }
        class YC extends WC {
          constructor(ss, Cs, ts) {
            let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", ts), this._email = ss, this._password = Cs, this._tenantId = ks
          }
          static _fromEmailAndPassword(ss, Cs) {
            return new YC(ss, Cs, "password")
          }
          static _fromEmailAndCode(ss, Cs) {
            return new YC(ss, Cs, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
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
            const Cs = "string" === typeof ss ? JSON.parse(ss) : ss;
            if ((null === Cs || void 0 === Cs ? void 0 : Cs.email) && (null === Cs || void 0 === Cs ? void 0 : Cs.password)) {
              if ("password" === Cs.signInMethod) return this._fromEmailAndPassword(Cs.email, Cs.password);
              if ("emailLink" === Cs.signInMethod) return this._fromEmailAndCode(Cs.email, Cs.password, Cs.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ss) {
            var Cs;
            switch (this.signInMethod) {
              case "password":
                const ts = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Cs = ss._getRecaptchaConfig()) || void 0 === Cs ? void 0 : Cs.emailPasswordEnabled) {
                  const Cs = await BC(ss, ts, "signInWithPassword");
                  return ZC(ss, Cs)
                }
                return ZC(ss, ts).catch((async Cs => {
                  if ("auth/missing-recaptcha-token" === Cs.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Cs = await BC(ss, ts, "signInWithPassword");
                    return ZC(ss, Cs)
                  }
                  return Promise.reject(Cs)
                }));
              case "emailLink":
                return async function(ss, Cs) {
                  return Ws(ss, "POST", "/v1/accounts:signInWithEmailLink", gs(ss, Cs))
                }(ss, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                As(ss, "internal-error")
            }
          }
          async _linkToIdToken(ss, Cs) {
            switch (this.signInMethod) {
              case "password":
                return rC(ss, {
                  idToken: Cs,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ss, Cs) {
                  return Ws(ss, "POST", "/v1/accounts:signInWithEmailLink", gs(ss, Cs))
                }(ss, {
                  idToken: Cs,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                As(ss, "internal-error")
            }
          }
          _getReauthenticationResolver(ss) {
            return this._getIdTokenResponse(ss)
          }
        }
        async function dC(ss, Cs) {
          return Ws(ss, "POST", "/v1/accounts:signInWithIdp", gs(ss, Cs))
        }
        class eC extends WC {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ss) {
            const Cs = new eC(ss.providerId, ss.signInMethod);
            return ss.idToken || ss.accessToken ? (ss.idToken && (Cs.idToken = ss.idToken), ss.accessToken && (Cs.accessToken = ss.accessToken), ss.nonce && !ss.pendingToken && (Cs.nonce = ss.nonce), ss.pendingToken && (Cs.pendingToken = ss.pendingToken)) : ss.oauthToken && ss.oauthTokenSecret ? (Cs.accessToken = ss.oauthToken, Cs.secret = ss.oauthTokenSecret) : As("argument-error"), Cs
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
            const Cs = "string" === typeof ss ? JSON.parse(ss) : ss,
              {
                providerId: ts,
                signInMethod: ks
              } = Cs,
              os = Es(Cs, ["providerId", "signInMethod"]);
            if (!ts || !ks) return null;
            const Ps = new eC(ts, ks);
            return Ps.idToken = os.idToken || void 0, Ps.accessToken = os.accessToken || void 0, Ps.secret = os.secret, Ps.nonce = os.nonce, Ps.pendingToken = os.pendingToken || null, Ps
          }
          _getIdTokenResponse(ss) {
            return dC(ss, this.buildRequest())
          }
          _linkToIdToken(ss, Cs) {
            const ts = this.buildRequest();
            return ts.idToken = Cs, dC(ss, ts)
          }
          _getReauthenticationResolver(ss) {
            const Cs = this.buildRequest();
            return Cs.autoCreate = !1, dC(ss, Cs)
          }
          buildRequest() {
            const ss = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ss.pendingToken = this.pendingToken;
            else {
              const Cs = {};
              this.idToken && (Cs.id_token = this.idToken), this.accessToken && (Cs.access_token = this.accessToken), this.secret && (Cs.oauth_token_secret = this.secret), Cs.providerId = this.providerId, this.nonce && !this.pendingToken && (Cs.nonce = this.nonce), ss.postBody = (0, ks.R)(Cs)
            }
            return ss
          }
        }
        const NC = {
          USER_NOT_FOUND: "user-not-found"
        };
        class mC extends WC {
          constructor(ss) {
            super("phone", "phone"), this.params = ss
          }
          static _fromVerification(ss, Cs) {
            return new mC({
              verificationId: ss,
              verificationCode: Cs
            })
          }
          static _fromTokenResponse(ss, Cs) {
            return new mC({
              phoneNumber: ss,
              temporaryProof: Cs
            })
          }
          _getIdTokenResponse(ss) {
            return async function(ss, Cs) {
              return Ws(ss, "POST", "/v1/accounts:signInWithPhoneNumber", gs(ss, Cs))
            }(ss, this._makeVerificationRequest())
          }
          _linkToIdToken(ss, Cs) {
            return async function(ss, Cs) {
              const ts = await Ws(ss, "POST", "/v1/accounts:signInWithPhoneNumber", gs(ss, Cs));
              if (ts.temporaryProof) throw Zs(ss, "account-exists-with-different-credential", ts);
              return ts
            }(ss, Object.assign({
              idToken: Cs
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ss) {
            return async function(ss, Cs) {
              return Ws(ss, "POST", "/v1/accounts:signInWithPhoneNumber", gs(ss, Object.assign(Object.assign({}, Cs), {
                operation: "REAUTH"
              })), NC)
            }(ss, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ss,
              phoneNumber: Cs,
              verificationId: ts,
              verificationCode: ks
            } = this.params;
            return ss && Cs ? {
              temporaryProof: ss,
              phoneNumber: Cs
            } : {
              sessionInfo: ts,
              code: ks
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
              verificationId: Cs,
              verificationCode: ts,
              phoneNumber: ks,
              temporaryProof: os
            } = ss;
            return ts || Cs || ks || os ? new mC({
              verificationId: Cs,
              verificationCode: ts,
              phoneNumber: ks,
              temporaryProof: os
            }) : null
          }
        }
        class jC {
          constructor(ss) {
            var Cs, ts, os, Es, Ps, Os;
            const zs = (0, ks.Q)((0, ks.s)(ss)),
              hs = null !== (Cs = zs.apiKey) && void 0 !== Cs ? Cs : null,
              ps = null !== (ts = zs.oobCode) && void 0 !== ts ? ts : null,
              xs = function(ss) {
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
              }(null !== (os = zs.mode) && void 0 !== os ? os : null);
            ls(hs && ps && xs, "argument-error"), this.apiKey = hs, this.operation = xs, this.code = ps, this.continueUrl = null !== (Es = zs.continueUrl) && void 0 !== Es ? Es : null, this.languageCode = null !== (Ps = zs.languageCode) && void 0 !== Ps ? Ps : null, this.tenantId = null !== (Os = zs.tenantId) && void 0 !== Os ? Os : null
          }
          static parseLink(ss) {
            const Cs = function(ss) {
              const Cs = (0, ks.Q)((0, ks.s)(ss)).link,
                ts = Cs ? (0, ks.Q)((0, ks.s)(Cs)).deep_link_id : null,
                os = (0, ks.Q)((0, ks.s)(ss)).deep_link_id;
              return (os ? (0, ks.Q)((0, ks.s)(os)).link : null) || os || ts || Cs || ss
            }(ss);
            try {
              return new jC(Cs)
            } catch (ts) {
              return null
            }
          }
        }

        function st(ss) {
          return jC.parseLink(ss)
        }
        class Ct {
          constructor() {
            this.providerId = Ct.PROVIDER_ID
          }
          static credential(ss, Cs) {
            return YC._fromEmailAndPassword(ss, Cs)
          }
          static credentialWithLink(ss, Cs) {
            const ts = jC.parseLink(Cs);
            return ls(ts, "argument-error"), YC._fromEmailAndCode(ss, ts.code, ts.tenantId)
          }
        }
        Ct.PROVIDER_ID = "password", Ct.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", Ct.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class tt {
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
        class kt extends tt {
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
        class ot extends kt {
          static credentialFromJSON(ss) {
            const Cs = "string" === typeof ss ? JSON.parse(ss) : ss;
            return ls("providerId" in Cs && "signInMethod" in Cs, "argument-error"), eC._fromParams(Cs)
          }
          credential(ss) {
            return this._credential(Object.assign(Object.assign({}, ss), {
              nonce: ss.rawNonce
            }))
          }
          _credential(ss) {
            return ls(ss.idToken || ss.accessToken, "argument-error"), eC._fromParams(Object.assign(Object.assign({}, ss), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ss) {
            return ot.oauthCredentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return ot.oauthCredentialFromTaggedObject(ss.customData || {})
          }
          static oauthCredentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Cs
            } = ss;
            if (!Cs) return null;
            const {
              oauthIdToken: ts,
              oauthAccessToken: ks,
              oauthTokenSecret: os,
              pendingToken: Es,
              nonce: Ps,
              providerId: Os
            } = Cs;
            if (!ks && !os && !ts && !Es) return null;
            if (!Os) return null;
            try {
              return new ot(Os)._credential({
                idToken: ts,
                accessToken: ks,
                nonce: Ps,
                pendingToken: Es
              })
            } catch (zs) {
              return null
            }
          }
        }
        class Et extends kt {
          constructor() {
            super("facebook.com")
          }
          static credential(ss) {
            return eC._fromParams({
              providerId: Et.PROVIDER_ID,
              signInMethod: Et.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ss
            })
          }
          static credentialFromResult(ss) {
            return Et.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Et.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Cs
            } = ss;
            if (!Cs || !("oauthAccessToken" in Cs)) return null;
            if (!Cs.oauthAccessToken) return null;
            try {
              return Et.credential(Cs.oauthAccessToken)
            } catch (ts) {
              return null
            }
          }
        }
        Et.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Et.PROVIDER_ID = "facebook.com";
        class Pt extends kt {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ss, Cs) {
            return eC._fromParams({
              providerId: Pt.PROVIDER_ID,
              signInMethod: Pt.GOOGLE_SIGN_IN_METHOD,
              idToken: ss,
              accessToken: Cs
            })
          }
          static credentialFromResult(ss) {
            return Pt.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Pt.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Cs
            } = ss;
            if (!Cs) return null;
            const {
              oauthIdToken: ts,
              oauthAccessToken: ks
            } = Cs;
            if (!ts && !ks) return null;
            try {
              return Pt.credential(ts, ks)
            } catch (os) {
              return null
            }
          }
        }
        Pt.GOOGLE_SIGN_IN_METHOD = "google.com", Pt.PROVIDER_ID = "google.com";
        class Ot extends kt {
          constructor() {
            super("github.com")
          }
          static credential(ss) {
            return eC._fromParams({
              providerId: Ot.PROVIDER_ID,
              signInMethod: Ot.GITHUB_SIGN_IN_METHOD,
              accessToken: ss
            })
          }
          static credentialFromResult(ss) {
            return Ot.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return Ot.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Cs
            } = ss;
            if (!Cs || !("oauthAccessToken" in Cs)) return null;
            if (!Cs.oauthAccessToken) return null;
            try {
              return Ot.credential(Cs.oauthAccessToken)
            } catch (ts) {
              return null
            }
          }
        }
        Ot.GITHUB_SIGN_IN_METHOD = "github.com", Ot.PROVIDER_ID = "github.com";
        class zt extends WC {
          constructor(ss, Cs) {
            super(ss, ss), this.pendingToken = Cs
          }
          _getIdTokenResponse(ss) {
            return dC(ss, this.buildRequest())
          }
          _linkToIdToken(ss, Cs) {
            const ts = this.buildRequest();
            return ts.idToken = Cs, dC(ss, ts)
          }
          _getReauthenticationResolver(ss) {
            const Cs = this.buildRequest();
            return Cs.autoCreate = !1, dC(ss, Cs)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ss) {
            const Cs = "string" === typeof ss ? JSON.parse(ss) : ss,
              {
                providerId: ts,
                signInMethod: ks,
                pendingToken: os
              } = Cs;
            return ts && ks && os && ts === ks ? new zt(ts, os) : null
          }
          static _create(ss, Cs) {
            return new zt(ss, Cs)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class ht extends tt {
          constructor(ss) {
            ls(ss.startsWith("saml."), "argument-error"), super(ss)
          }
          static credentialFromResult(ss) {
            return ht.samlCredentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return ht.samlCredentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromJSON(ss) {
            const Cs = zt.fromJSON(ss);
            return ls(Cs, "argument-error"), Cs
          }
          static samlCredentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Cs
            } = ss;
            if (!Cs) return null;
            const {
              pendingToken: ts,
              providerId: ks
            } = Cs;
            if (!ts || !ks) return null;
            try {
              return zt._create(ks, ts)
            } catch (os) {
              return null
            }
          }
        }
        class pt extends kt {
          constructor() {
            super("twitter.com")
          }
          static credential(ss, Cs) {
            return eC._fromParams({
              providerId: pt.PROVIDER_ID,
              signInMethod: pt.TWITTER_SIGN_IN_METHOD,
              oauthToken: ss,
              oauthTokenSecret: Cs
            })
          }
          static credentialFromResult(ss) {
            return pt.credentialFromTaggedObject(ss)
          }
          static credentialFromError(ss) {
            return pt.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Cs
            } = ss;
            if (!Cs) return null;
            const {
              oauthAccessToken: ts,
              oauthTokenSecret: ks
            } = Cs;
            if (!ts || !ks) return null;
            try {
              return pt.credential(ts, ks)
            } catch (os) {
              return null
            }
          }
        }
        async function xt(ss, Cs) {
          return Ws(ss, "POST", "/v1/accounts:signUp", gs(ss, Cs))
        }
        pt.TWITTER_SIGN_IN_METHOD = "twitter.com", pt.PROVIDER_ID = "twitter.com";
        class Dt {
          constructor(ss) {
            this.user = ss.user, this.providerId = ss.providerId, this._tokenResponse = ss._tokenResponse, this.operationType = ss.operationType
          }
          static async _fromIdTokenResponse(ss, Cs, ts) {
            let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const os = await EC._fromIdTokenResponse(ss, ts, ks),
              Es = qt(ts);
            return new Dt({
              user: os,
              providerId: Es,
              _tokenResponse: ts,
              operationType: Cs
            })
          }
          static async _forOperation(ss, Cs, ts) {
            await ss._updateTokensIfNecessary(ts, !0);
            const ks = qt(ts);
            return new Dt({
              user: ss,
              providerId: ks,
              _tokenResponse: ts,
              operationType: Cs
            })
          }
        }

        function qt(ss) {
          return ss.providerId ? ss.providerId : "phoneNumber" in ss ? "phone" : null
        }
        async function ft(ss) {
          var Cs;
          const ts = KC(ss);
          if (await ts._initializationPromise, null === (Cs = ts.currentUser) || void 0 === Cs ? void 0 : Cs.isAnonymous) return new Dt({
            user: ts.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const ks = await xt(ts, {
              returnSecureToken: !0
            }),
            os = await Dt._fromIdTokenResponse(ts, "signIn", ks, !0);
          return await ts._updateCurrentUser(os.user), os
        }
        class Ht extends ks.e {
          constructor(ss, Cs, ts, ks) {
            var os;
            super(Cs.code, Cs.message), this.operationType = ts, this.user = ks, Object.setPrototypeOf(this, Ht.prototype), this.customData = {
              appName: ss.name,
              tenantId: null !== (os = ss.tenantId) && void 0 !== os ? os : void 0,
              _serverResponse: Cs.customData._serverResponse,
              operationType: ts
            }
          }
          static _fromErrorAndOperation(ss, Cs, ts, ks) {
            return new Ht(ss, Cs, ts, ks)
          }
        }

        function Tt(ss, Cs, ts, ks) {
          return ("reauthenticate" === Cs ? ts._getReauthenticationResolver(ss) : ts._getIdTokenResponse(ss)).catch((ts => {
            if ("auth/multi-factor-auth-required" === ts.code) throw Ht._fromErrorAndOperation(ss, ts, Cs, ks);
            throw ts
          }))
        }

        function Mt(ss) {
          return new Set(ss.map((ss => {
            let {
              providerId: Cs
            } = ss;
            return Cs
          })).filter((ss => !!ss)))
        }
        async function wt(ss, Cs) {
          const ts = (0, ks.B)(ss);
          await At(!0, ts, Cs);
          const {
            providerUserInfo: os
          } = await async function(ss, Cs) {
            return Us(ss, "POST", "/v1/accounts:update", Cs)
          }(ts.auth, {
            idToken: await ts.getIdToken(),
            deleteProvider: [Cs]
          }), Es = Mt(os || []);
          return ts.providerData = ts.providerData.filter((ss => Es.has(ss.providerId))), Es.has("phone") || (ts.phoneNumber = null), await ts.auth._persistUserIfCurrent(ts), ts
        }
        async function Xt(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const ks = await Ns(ss, Cs._linkToIdToken(ss.auth, await ss.getIdToken()), ts);
          return Dt._forOperation(ss, "link", ks)
        }
        async function At(ss, Cs, ts) {
          await CC(Cs);
          const ks = !1 === ss ? "provider-already-linked" : "no-such-provider";
          ls(Mt(Cs.providerData).has(ts) === ss, Cs.auth, ks)
        }
        async function St(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: ks
          } = ss, os = "reauthenticate";
          try {
            const Es = await Ns(ss, Tt(ks, os, Cs, ss), ts);
            ls(Es.idToken, ks, "internal-error");
            const Ps = es(Es.idToken);
            ls(Ps, ks, "internal-error");
            const {
              sub: Os
            } = Ps;
            return ls(ss.uid === Os, ks, "user-mismatch"), Dt._forOperation(ss, os, Es)
          } catch (Es) {
            throw "auth/user-not-found" === (null === Es || void 0 === Es ? void 0 : Es.code) && As(ks, "user-mismatch"), Es
          }
        }
        async function ut(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const ks = "signIn",
            os = await Tt(ss, ks, Cs),
            Es = await Dt._fromIdTokenResponse(ss, ks, os);
          return ts || await ss._updateCurrentUser(Es.user), Es
        }
        async function nt(ss, Cs) {
          return ut(KC(ss), Cs)
        }
        async function vt(ss, Cs) {
          const ts = (0, ks.B)(ss);
          return await At(!1, ts, Cs.providerId), Xt(ts, Cs)
        }
        async function lt(ss, Cs) {
          return St((0, ks.B)(ss), Cs)
        }
        async function Vt(ss, Cs) {
          const ts = KC(ss),
            ks = await async function(ss, Cs) {
              return Ws(ss, "POST", "/v1/accounts:signInWithCustomToken", gs(ss, Cs))
            }(ts, {
              token: Cs,
              returnSecureToken: !0
            }), os = await Dt._fromIdTokenResponse(ts, "signIn", ks);
          return await ts._updateCurrentUser(os.user), os
        }
        class Gt {
          constructor(ss, Cs) {
            this.factorId = ss, this.uid = Cs.mfaEnrollmentId, this.enrollmentTime = new Date(Cs.enrolledAt).toUTCString(), this.displayName = Cs.displayName
          }
          static _fromServerResponse(ss, Cs) {
            return "phoneInfo" in Cs ? Ft._fromServerResponse(ss, Cs) : "totpInfo" in Cs ? Bt._fromServerResponse(ss, Cs) : As(ss, "internal-error")
          }
        }
        class Ft extends Gt {
          constructor(ss) {
            super("phone", ss), this.phoneNumber = ss.phoneInfo
          }
          static _fromServerResponse(ss, Cs) {
            return new Ft(Cs)
          }
        }
        class Bt extends Gt {
          constructor(ss) {
            super("totp", ss)
          }
          static _fromServerResponse(ss, Cs) {
            return new Bt(Cs)
          }
        }

        function bt(ss, Cs, ts) {
          var ks;
          ls((null === (ks = ts.url) || void 0 === ks ? void 0 : ks.length) > 0, ss, "invalid-continue-uri"), ls("undefined" === typeof ts.dynamicLinkDomain || ts.dynamicLinkDomain.length > 0, ss, "invalid-dynamic-link-domain"), Cs.continueUrl = ts.url, Cs.dynamicLinkDomain = ts.dynamicLinkDomain, Cs.canHandleCodeInApp = ts.handleCodeInApp, ts.iOS && (ls(ts.iOS.bundleId.length > 0, ss, "missing-ios-bundle-id"), Cs.iOSBundleId = ts.iOS.bundleId), ts.android && (ls(ts.android.packageName.length > 0, ss, "missing-android-pkg-name"), Cs.androidInstallApp = ts.android.installApp, Cs.androidMinimumVersionCode = ts.android.minimumVersion, Cs.androidPackageName = ts.android.packageName)
        }
        async function ct(ss, Cs, ts) {
          var ks;
          const os = KC(ss),
            Es = {
              requestType: "PASSWORD_RESET",
              email: Cs,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (ks = os._getRecaptchaConfig()) || void 0 === ks ? void 0 : ks.emailPasswordEnabled) {
            const ss = await BC(os, Es, "getOobCode", !0);
            ts && bt(os, ss, ts), await JC(os, ss)
          } else ts && bt(os, Es, ts), await JC(os, Es).catch((async ss => {
            if ("auth/missing-recaptcha-token" !== ss.code) return Promise.reject(ss);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ss = await BC(os, Es, "getOobCode", !0);
              ts && bt(os, ss, ts), await JC(os, ss)
            }
          }))
        }
        async function Kt(ss, Cs, ts) {
          await iC((0, ks.B)(ss), {
            oobCode: Cs,
            newPassword: ts
          })
        }
        async function Rt(ss, Cs) {
          await async function(ss, Cs) {
            return Us(ss, "POST", "/v1/accounts:update", gs(ss, Cs))
          }((0, ks.B)(ss), {
            oobCode: Cs
          })
        }
        async function Lt(ss, Cs) {
          const ts = (0, ks.B)(ss),
            os = await iC(ts, {
              oobCode: Cs
            }),
            Es = os.requestType;
          switch (ls(Es, ts, "internal-error"), Es) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              ls(os.newEmail, ts, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              ls(os.mfaInfo, ts, "internal-error");
            default:
              ls(os.email, ts, "internal-error")
          }
          let Ps = null;
          return os.mfaInfo && (Ps = Gt._fromServerResponse(KC(ts), os.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === os.requestType ? os.newEmail : os.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === os.requestType ? os.email : os.newEmail) || null,
              multiFactorInfo: Ps
            },
            operation: Es
          }
        }
        async function gt(ss, Cs) {
          const {
            data: ts
          } = await Lt((0, ks.B)(ss), Cs);
          return ts.email
        }
        async function Ut(ss, Cs, ts) {
          var ks;
          const os = KC(ss),
            Es = {
              returnSecureToken: !0,
              email: Cs,
              password: ts,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Ps;
          if (null === (ks = os._getRecaptchaConfig()) || void 0 === ks ? void 0 : ks.emailPasswordEnabled) {
            const ss = await BC(os, Es, "signUpPassword");
            Ps = xt(os, ss)
          } else Ps = xt(os, Es).catch((async ss => {
            if ("auth/missing-recaptcha-token" === ss.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ss = await BC(os, Es, "signUpPassword");
              return xt(os, ss)
            }
            return Promise.reject(ss)
          }));
          const Os = await Ps.catch((ss => Promise.reject(ss))),
            zs = await Dt._fromIdTokenResponse(os, "signIn", Os);
          return await os._updateCurrentUser(zs.user), zs
        }

        function yt(ss, Cs, ts) {
          return nt((0, ks.B)(ss), Ct.credential(Cs, ts))
        }
        async function Wt(ss, Cs, ts) {
          var ks;
          const os = KC(ss),
            Es = {
              requestType: "EMAIL_SIGNIN",
              email: Cs,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Ps(ss, Cs) {
            ls(Cs.handleCodeInApp, os, "argument-error"), Cs && bt(os, ss, Cs)
          }
          if (null === (ks = os._getRecaptchaConfig()) || void 0 === ks ? void 0 : ks.emailPasswordEnabled) {
            const ss = await BC(os, Es, "getOobCode", !0);
            Ps(ss, ts), await IC(os, ss)
          } else Ps(Es, ts), await IC(os, Es).catch((async ss => {
            if ("auth/missing-recaptcha-token" !== ss.code) return Promise.reject(ss);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ss = await BC(os, Es, "getOobCode", !0);
              Ps(ss, ts), await IC(os, ss)
            }
          }))
        }

        function it(ss, Cs) {
          const ts = jC.parseLink(Cs);
          return "EMAIL_SIGNIN" === (null === ts || void 0 === ts ? void 0 : ts.operation)
        }
        async function rt(ss, Cs, ts) {
          const os = (0, ks.B)(ss),
            Es = Ct.credentialWithLink(Cs, ts || as());
          return ls(Es._tenantId === (os.tenantId || null), os, "tenant-id-mismatch"), nt(os, Es)
        }
        async function Zt(ss, Cs) {
          const ts = {
              identifier: Cs,
              continueUri: Fs() ? as() : "http://localhost"
            },
            {
              signinMethods: os
            } = await async function(ss, Cs) {
              return Us(ss, "POST", "/v1/accounts:createAuthUri", gs(ss, Cs))
            }((0, ks.B)(ss), ts);
          return os || []
        }
        async function Qt(ss, Cs) {
          const ts = (0, ks.B)(ss),
            os = {
              requestType: "VERIFY_EMAIL",
              idToken: await ss.getIdToken()
            };
          Cs && bt(ts.auth, os, Cs);
          const {
            email: Es
          } = await async function(ss, Cs) {
            return QC(ss, Cs)
          }(ts.auth, os);
          Es !== ss.email && await ss.reload()
        }
        async function Jt(ss, Cs, ts) {
          const os = (0, ks.B)(ss),
            Es = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ss.getIdToken(),
              newEmail: Cs
            };
          ts && bt(os.auth, Es, ts);
          const {
            email: Ps
          } = await async function(ss, Cs) {
            return QC(ss, Cs)
          }(os.auth, Es);
          Ps !== ss.email && await ss.reload()
        }
        async function It(ss, Cs) {
          let {
            displayName: ts,
            photoURL: os
          } = Cs;
          if (void 0 === ts && void 0 === os) return;
          const Es = (0, ks.B)(ss),
            Ps = {
              idToken: await Es.getIdToken(),
              displayName: ts,
              photoUrl: os,
              returnSecureToken: !0
            },
            Os = await Ns(Es, async function(ss, Cs) {
              return Us(ss, "POST", "/v1/accounts:update", Cs)
            }(Es.auth, Ps));
          Es.displayName = Os.displayName || null, Es.photoURL = Os.photoUrl || null;
          const zs = Es.providerData.find((ss => {
            let {
              providerId: Cs
            } = ss;
            return "password" === Cs
          }));
          zs && (zs.displayName = Es.displayName, zs.photoURL = Es.photoURL), await Es._updateTokensIfNecessary(Os)
        }

        function Yt(ss, Cs) {
          return et((0, ks.B)(ss), Cs, null)
        }

        function dt(ss, Cs) {
          return et((0, ks.B)(ss), null, Cs)
        }
        async function et(ss, Cs, ts) {
          const {
            auth: ks
          } = ss, os = {
            idToken: await ss.getIdToken(),
            returnSecureToken: !0
          };
          Cs && (os.email = Cs), ts && (os.password = ts);
          const Es = await Ns(ss, rC(ks, os));
          await ss._updateTokensIfNecessary(Es, !0)
        }
        class Nt {
          constructor(ss, Cs) {
            let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ss, this.providerId = Cs, this.profile = ts
          }
        }
        class mt extends Nt {
          constructor(ss, Cs, ts, ks) {
            super(ss, Cs, ts), this.username = ks
          }
        }
        class jt extends Nt {
          constructor(ss, Cs) {
            super(ss, "facebook.com", Cs)
          }
        }
        class sk extends mt {
          constructor(ss, Cs) {
            super(ss, "github.com", Cs, "string" === typeof(null === Cs || void 0 === Cs ? void 0 : Cs.login) ? null === Cs || void 0 === Cs ? void 0 : Cs.login : null)
          }
        }
        class Ck extends Nt {
          constructor(ss, Cs) {
            super(ss, "google.com", Cs)
          }
        }
        class tk extends mt {
          constructor(ss, Cs, ts) {
            super(ss, "twitter.com", Cs, ts)
          }
        }

        function kk(ss) {
          const {
            user: Cs,
            _tokenResponse: ts
          } = ss;
          return Cs.isAnonymous && !ts ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ss) {
            var Cs, ts;
            if (!ss) return null;
            const {
              providerId: ks
            } = ss, os = ss.rawUserInfo ? JSON.parse(ss.rawUserInfo) : {}, Es = ss.isNewUser || "identitytoolkit#SignupNewUserResponse" === ss.kind;
            if (!ks && (null === ss || void 0 === ss ? void 0 : ss.idToken)) {
              const ks = null === (ts = null === (Cs = es(ss.idToken)) || void 0 === Cs ? void 0 : Cs.firebase) || void 0 === ts ? void 0 : ts.sign_in_provider;
              if (ks) return new Nt(Es, "anonymous" !== ks && "custom" !== ks ? ks : null)
            }
            if (!ks) return null;
            switch (ks) {
              case "facebook.com":
                return new jt(Es, os);
              case "github.com":
                return new sk(Es, os);
              case "google.com":
                return new Ck(Es, os);
              case "twitter.com":
                return new tk(Es, os, ss.screenName || null);
              case "custom":
              case "anonymous":
                return new Nt(Es, null);
              default:
                return new Nt(Es, ks, os)
            }
          }(ts)
        }

        function Ek(ss, Cs) {
          return (0, ks.B)(ss).setPersistence(Cs)
        }

        function Pk(ss) {
          return KC(ss).initializeRecaptchaConfig()
        }

        function Ok(ss, Cs, ts, os) {
          return (0, ks.B)(ss).onIdTokenChanged(Cs, ts, os)
        }

        function zk(ss, Cs, ts) {
          return (0, ks.B)(ss).beforeAuthStateChanged(Cs, ts)
        }

        function hk(ss, Cs, ts, os) {
          return (0, ks.B)(ss).onAuthStateChanged(Cs, ts, os)
        }

        function pk(ss) {
          (0, ks.B)(ss).useDeviceLanguage()
        }

        function xk(ss, Cs) {
          return (0, ks.B)(ss).updateCurrentUser(Cs)
        }

        function Dk(ss) {
          return (0, ks.B)(ss).signOut()
        }
        async function qk(ss) {
          return (0, ks.B)(ss).delete()
        }
        class fk {
          constructor(ss, Cs, ts) {
            this.type = ss, this.credential = Cs, this.auth = ts
          }
          static _fromIdtoken(ss, Cs) {
            return new fk("enroll", ss, Cs)
          }
          static _fromMfaPendingCredential(ss) {
            return new fk("signin", ss)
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
            var Cs, ts;
            if (null === ss || void 0 === ss ? void 0 : ss.multiFactorSession) {
              if (null === (Cs = ss.multiFactorSession) || void 0 === Cs ? void 0 : Cs.pendingCredential) return fk._fromMfaPendingCredential(ss.multiFactorSession.pendingCredential);
              if (null === (ts = ss.multiFactorSession) || void 0 === ts ? void 0 : ts.idToken) return fk._fromIdtoken(ss.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Hk {
          constructor(ss, Cs, ts) {
            this.session = ss, this.hints = Cs, this.signInResolver = ts
          }
          static _fromError(ss, Cs) {
            const ts = KC(ss),
              ks = Cs.customData._serverResponse,
              os = (ks.mfaInfo || []).map((ss => Gt._fromServerResponse(ts, ss)));
            ls(ks.mfaPendingCredential, ts, "internal-error");
            const Es = fk._fromMfaPendingCredential(ks.mfaPendingCredential);
            return new Hk(Es, os, (async ss => {
              const os = await ss._process(ts, Es);
              delete ks.mfaInfo, delete ks.mfaPendingCredential;
              const Ps = Object.assign(Object.assign({}, ks), {
                idToken: os.idToken,
                refreshToken: os.refreshToken
              });
              switch (Cs.operationType) {
                case "signIn":
                  const ss = await Dt._fromIdTokenResponse(ts, Cs.operationType, Ps);
                  return await ts._updateCurrentUser(ss.user), ss;
                case "reauthenticate":
                  return ls(Cs.user, ts, "internal-error"), Dt._forOperation(Cs.user, Cs.operationType, Ps);
                default:
                  As(ts, "internal-error")
              }
            }))
          }
          async resolveSignIn(ss) {
            const Cs = ss;
            return this.signInResolver(Cs)
          }
        }

        function Tk(ss, Cs) {
          var ts;
          const os = (0, ks.B)(ss),
            Es = Cs;
          return ls(Cs.customData.operationType, os, "argument-error"), ls(null === (ts = Es.customData._serverResponse) || void 0 === ts ? void 0 : ts.mfaPendingCredential, os, "argument-error"), Hk._fromError(os, Es)
        }
        class Mk {
          constructor(ss) {
            this.user = ss, this.enrolledFactors = [], ss._onReload((Cs => {
              Cs.mfaInfo && (this.enrolledFactors = Cs.mfaInfo.map((Cs => Gt._fromServerResponse(ss.auth, Cs))))
            }))
          }
          static _fromUser(ss) {
            return new Mk(ss)
          }
          async getSession() {
            return fk._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ss, Cs) {
            const ts = ss,
              ks = await this.getSession(),
              os = await Ns(this.user, ts._process(this.user.auth, ks, Cs));
            return await this.user._updateTokensIfNecessary(os), this.user.reload()
          }
          async unenroll(ss) {
            const Cs = "string" === typeof ss ? ss : ss.uid,
              ts = await this.user.getIdToken();
            try {
              const ss = await Ns(this.user, (ks = this.user.auth, os = {
                idToken: ts,
                mfaEnrollmentId: Cs
              }, Us(ks, "POST", "/v2/accounts/mfaEnrollment:withdraw", gs(ks, os))));
              this.enrolledFactors = this.enrolledFactors.filter((ss => {
                let {
                  uid: ts
                } = ss;
                return ts !== Cs
              })), await this.user._updateTokensIfNecessary(ss), await this.user.reload()
            } catch (Es) {
              throw Es
            }
            var ks, os
          }
        }
        const wk = new WeakMap;

        function Xk(ss) {
          const Cs = (0, ks.B)(ss);
          return wk.has(Cs) || wk.set(Cs, Mk._fromUser(Cs)), wk.get(Cs)
        }
        const Ak = "__sak";
        class Sk {
          constructor(ss, Cs) {
            this.storageRetriever = ss, this.type = Cs
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Ak, "1"), this.storage.removeItem(Ak), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ss) {
              return Promise.resolve(!1)
            }
          }
          _set(ss, Cs) {
            return this.storage.setItem(ss, JSON.stringify(Cs)), Promise.resolve()
          }
          _get(ss) {
            const Cs = this.storage.getItem(ss);
            return Promise.resolve(Cs ? JSON.parse(Cs) : null)
          }
          _remove(ss) {
            return this.storage.removeItem(ss), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class uk extends Sk {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ss, Cs) => this.onStorageEvent(ss, Cs), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ss = (0, ks.C)();
              return fC(ss) || AC(ss)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ss) {
                return !1
              }
            }(), this.fallbackToPolling = SC(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ss) {
            for (const Cs of Object.keys(this.listeners)) {
              const ts = this.storage.getItem(Cs),
                ks = this.localCache[Cs];
              ts !== ks && ss(Cs, ks, ts)
            }
          }
          onStorageEvent(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ss.key) return void this.forAllChangedKeys(((ss, Cs, ts) => {
              this.notifyListeners(ss, ts)
            }));
            const ts = ss.key;
            if (Cs ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const ks = this.storage.getItem(ts);
              if (ss.newValue !== ks) null !== ss.newValue ? this.storage.setItem(ts, ss.newValue) : this.storage.removeItem(ts);
              else if (this.localCache[ts] === ss.newValue && !Cs) return
            }
            const os = () => {
                const ss = this.storage.getItem(ts);
                (Cs || this.localCache[ts] !== ss) && this.notifyListeners(ts, ss)
              },
              Es = this.storage.getItem(ts);
            (0, ks.J)() && 10 === document.documentMode && Es !== ss.newValue && ss.newValue !== ss.oldValue ? setTimeout(os, 10) : os()
          }
          notifyListeners(ss, Cs) {
            this.localCache[ss] = Cs;
            const ts = this.listeners[ss];
            if (ts)
              for (const ks of Array.from(ts)) ks(Cs ? JSON.parse(Cs) : Cs)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ss, Cs, ts) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ss,
                  oldValue: Cs,
                  newValue: ts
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
          _addListener(ss, Cs) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ss] || (this.listeners[ss] = new Set, this.localCache[ss] = this.storage.getItem(ss)), this.listeners[ss].add(Cs)
          }
          _removeListener(ss, Cs) {
            this.listeners[ss] && (this.listeners[ss].delete(Cs), 0 === this.listeners[ss].size && delete this.listeners[ss]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ss, Cs) {
            await super._set(ss, Cs), this.localCache[ss] = JSON.stringify(Cs)
          }
          async _get(ss) {
            const Cs = await super._get(ss);
            return this.localCache[ss] = JSON.stringify(Cs), Cs
          }
          async _remove(ss) {
            await super._remove(ss), delete this.localCache[ss]
          }
        }
        uk.type = "LOCAL";
        const nk = uk;
        class vk extends Sk {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ss, Cs) {}
          _removeListener(ss, Cs) {}
        }
        vk.type = "SESSION";
        const lk = vk;
        class Vk {
          constructor(ss) {
            this.eventTarget = ss, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ss) {
            const Cs = this.receivers.find((Cs => Cs.isListeningto(ss)));
            if (Cs) return Cs;
            const ts = new Vk(ss);
            return this.receivers.push(ts), ts
          }
          isListeningto(ss) {
            return this.eventTarget === ss
          }
          async handleEvent(ss) {
            const Cs = ss,
              {
                eventId: ts,
                eventType: ks,
                data: os
              } = Cs.data,
              Es = this.handlersMap[ks];
            if (!(null === Es || void 0 === Es ? void 0 : Es.size)) return;
            Cs.ports[0].postMessage({
              status: "ack",
              eventId: ts,
              eventType: ks
            });
            const Ps = Array.from(Es).map((async ss => ss(Cs.origin, os))),
              Os = await
            function(ss) {
              return Promise.all(ss.map((async ss => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ss
                  }
                } catch (Cs) {
                  return {
                    fulfilled: !1,
                    reason: Cs
                  }
                }
              })))
            }(Ps);
            Cs.ports[0].postMessage({
              status: "done",
              eventId: ts,
              eventType: ks,
              response: Os
            })
          }
          _subscribe(ss, Cs) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ss] || (this.handlersMap[ss] = new Set), this.handlersMap[ss].add(Cs)
          }
          _unsubscribe(ss, Cs) {
            this.handlersMap[ss] && Cs && this.handlersMap[ss].delete(Cs), Cs && 0 !== this.handlersMap[ss].size || delete this.handlersMap[ss], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Gk() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            ts = "";
          for (let ks = 0; ks < Cs; ks++) ts += Math.floor(10 * Math.random());
          return ss + ts
        }
        Vk.receivers = [];
        class ak {
          constructor(ss) {
            this.target = ss, this.handlers = new Set
          }
          removeMessageHandler(ss) {
            ss.messageChannel && (ss.messageChannel.port1.removeEventListener("message", ss.oM), ss.messageChannel.port1.close()), this.handlers.delete(ss)
          }
          async _send(ss, Cs) {
            let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const ks = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!ks) throw new Error("connection_unavailable");
            let os, Es;
            return new Promise(((Ps, Os) => {
              const zs = Gk("", 20);
              ks.port1.start();
              const hs = setTimeout((() => {
                Os(new Error("unsupported_event"))
              }), ts);
              Es = {
                messageChannel: ks,
                oM(ss) {
                  const Cs = ss;
                  if (Cs.data.eventId === zs) switch (Cs.data.status) {
                    case "ack":
                      clearTimeout(hs), os = setTimeout((() => {
                        Os(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(os), Ps(Cs.data.response);
                      break;
                    default:
                      clearTimeout(hs), clearTimeout(os), Os(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Es), ks.port1.addEventListener("message", Es.oM), this.target.postMessage({
                eventType: ss,
                eventId: zs,
                data: Cs
              }, [ks.port2])
            })).finally((() => {
              Es && this.removeMessageHandler(Es)
            }))
          }
        }

        function Fk() {
          return window
        }

        function Bk() {
          return "undefined" !== typeof Fk().WorkerGlobalScope && "function" === typeof Fk().importScripts
        }
        const bk = "firebaseLocalStorageDb",
          ck = "firebaseLocalStorage",
          Kk = "fbase_key";
        class Rk {
          constructor(ss) {
            this.request = ss
          }
          toPromise() {
            return new Promise(((ss, Cs) => {
              this.request.addEventListener("success", (() => {
                ss(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Cs(this.request.error)
              }))
            }))
          }
        }

        function Lk(ss, Cs) {
          return ss.transaction([ck], Cs ? "readwrite" : "readonly").objectStore(ck)
        }

        function gk() {
          const ss = indexedDB.open(bk, 1);
          return new Promise(((Cs, ts) => {
            ss.addEventListener("error", (() => {
              ts(ss.error)
            })), ss.addEventListener("upgradeneeded", (() => {
              const Cs = ss.result;
              try {
                Cs.createObjectStore(ck, {
                  keyPath: Kk
                })
              } catch (ks) {
                ts(ks)
              }
            })), ss.addEventListener("success", (async () => {
              const ts = ss.result;
              ts.objectStoreNames.contains(ck) ? Cs(ts) : (ts.close(), await
                function() {
                  const ss = indexedDB.deleteDatabase(bk);
                  return new Rk(ss).toPromise()
                }(), Cs(await gk()))
            }))
          }))
        }
        async function Uk(ss, Cs, ts) {
          const ks = Lk(ss, !0).put({
            [Kk]: Cs,
            value: ts
          });
          return new Rk(ks).toPromise()
        }

        function yk(ss, Cs) {
          const ts = Lk(ss, !0).delete(Cs);
          return new Rk(ts).toPromise()
        }
        class Wk {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await gk()), this.db
          }
          async _withRetries(ss) {
            let Cs = 0;
            for (;;) try {
              const Cs = await this._openDb();
              return await ss(Cs)
            } catch (ts) {
              if (Cs++ > 3) throw ts;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Bk() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Vk._getInstance(Bk() ? self : null), this.receiver._subscribe("keyChanged", (async (ss, Cs) => ({
              keyProcessed: (await this._poll()).includes(Cs.key)
            }))), this.receiver._subscribe("ping", (async (ss, Cs) => ["keyChanged"]))
          }
          async initializeSender() {
            var ss, Cs;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ss) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new ak(this.activeServiceWorker);
            const ts = await this.sender._send("ping", {}, 800);
            ts && (null === (ss = ts[0]) || void 0 === ss ? void 0 : ss.fulfilled) && (null === (Cs = ts[0]) || void 0 === Cs ? void 0 : Cs.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ss) {
            if (this.sender && this.activeServiceWorker && function() {
                var ss;
                return (null === (ss = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ss ? void 0 : ss.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ss
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Cs) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ss = await gk();
              return await Uk(ss, Ak, "1"), await yk(ss, Ak), !0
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
          async _set(ss, Cs) {
            return this._withPendingWrite((async () => (await this._withRetries((ts => Uk(ts, ss, Cs))), this.localCache[ss] = Cs, this.notifyServiceWorker(ss))))
          }
          async _get(ss) {
            const Cs = await this._withRetries((Cs => async function(ss, Cs) {
              const ts = Lk(ss, !1).get(Cs),
                ks = await new Rk(ts).toPromise();
              return void 0 === ks ? null : ks.value
            }(Cs, ss)));
            return this.localCache[ss] = Cs, Cs
          }
          async _remove(ss) {
            return this._withPendingWrite((async () => (await this._withRetries((Cs => yk(Cs, ss))), delete this.localCache[ss], this.notifyServiceWorker(ss))))
          }
          async _poll() {
            const ss = await this._withRetries((ss => {
              const Cs = Lk(ss, !1).getAll();
              return new Rk(Cs).toPromise()
            }));
            if (!ss) return [];
            if (0 !== this.pendingWrites) return [];
            const Cs = [],
              ts = new Set;
            for (const {
                fbase_key: ks,
                value: os
              }
              of ss) ts.add(ks), JSON.stringify(this.localCache[ks]) !== JSON.stringify(os) && (this.notifyListeners(ks, os), Cs.push(ks));
            for (const ks of Object.keys(this.localCache)) this.localCache[ks] && !ts.has(ks) && (this.notifyListeners(ks, null), Cs.push(ks));
            return Cs
          }
          notifyListeners(ss, Cs) {
            this.localCache[ss] = Cs;
            const ts = this.listeners[ss];
            if (ts)
              for (const ks of Array.from(ts)) ks(Cs)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ss, Cs) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ss] || (this.listeners[ss] = new Set, this._get(ss)), this.listeners[ss].add(Cs)
          }
          _removeListener(ss, Cs) {
            this.listeners[ss] && (this.listeners[ss].delete(Cs), 0 === this.listeners[ss].size && delete this.listeners[ss]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Wk.type = "LOCAL";
        const ik = Wk;
        const rk = 1e12;
        class Zk {
          constructor(ss) {
            this.auth = ss, this.counter = rk, this._widgets = new Map
          }
          render(ss, Cs) {
            const ts = this.counter;
            return this._widgets.set(ts, new Qk(ss, this.auth.name, Cs || {})), this.counter++, ts
          }
          reset(ss) {
            var Cs;
            const ts = ss || rk;
            null === (Cs = this._widgets.get(ts)) || void 0 === Cs || Cs.delete(), this._widgets.delete(ts)
          }
          getResponse(ss) {
            var Cs;
            const ts = ss || rk;
            return (null === (Cs = this._widgets.get(ts)) || void 0 === Cs ? void 0 : Cs.getResponse()) || ""
          }
          async execute(ss) {
            var Cs;
            const ts = ss || rk;
            return null === (Cs = this._widgets.get(ts)) || void 0 === Cs || Cs.execute(), ""
          }
        }
        class Qk {
          constructor(ss, Cs, ts) {
            this.params = ts, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const ks = "string" === typeof ss ? document.getElementById(ss) : ss;
            ls(ks, "argument-error", {
              appName: Cs
            }), this.container = ks, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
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
                const Cs = [],
                  ts = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let ks = 0; ks < ss; ks++) Cs.push(ts.charAt(Math.floor(Math.random() * ts.length)));
                return Cs.join("")
              }(50);
              const {
                callback: ss,
                "expired-callback": Cs
              } = this.params;
              if (ss) try {
                ss(this.responseToken)
              } catch (ts) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Cs) try {
                  Cs()
                } catch (ts) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Jk = aC("rcb"),
          Ik = new bs(3e4, 6e4);
        class Yk {
          constructor() {
            var ss;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ss = Fk().grecaptcha) || void 0 === ss ? void 0 : ss.render)
          }
          load(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return ls(function(ss) {
              return ss.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ss)
            }(Cs), ss, "argument-error"), this.shouldResolveImmediately(Cs) && vC(Fk().grecaptcha) ? Promise.resolve(Fk().grecaptcha) : new Promise(((ts, os) => {
              const Es = Fk().setTimeout((() => {
                os(Ss(ss, "network-request-failed"))
              }), Ik.get());
              Fk()[Jk] = () => {
                Fk().clearTimeout(Es), delete Fk()[Jk];
                const ks = Fk().grecaptcha;
                if (!ks || !vC(ks)) return void os(Ss(ss, "internal-error"));
                const Ps = ks.render;
                ks.render = (ss, Cs) => {
                  const ts = Ps(ss, Cs);
                  return this.counter++, ts
                }, this.hostLanguage = Cs, ts(ks)
              };
              GC(`https://www.google.com/recaptcha/api.js??${(0,ks.R)({onload:Jk,render:"explicit",hl:Cs})}`).catch((() => {
                clearTimeout(Es), os(Ss(ss, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ss) {
            var Cs;
            return !!(null === (Cs = Fk().grecaptcha) || void 0 === Cs ? void 0 : Cs.render) && (ss === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class dk {
          async load(ss) {
            return new Zk(ss)
          }
          clearedOneInstance() {}
        }
        const ek = "recaptcha",
          Nk = {
            theme: "light",
            type: "image"
          };
        class mk {
          constructor(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Nk),
              ts = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Cs, this.type = ek, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = KC(ts), this.isInvisible = "invisible" === this.parameters.size, ls("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const ks = "string" === typeof ss ? document.getElementById(ss) : ss;
            ls(ks, this.auth, "argument-error"), this.container = ks, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new dk : new Yk, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ss = await this.render(),
              Cs = this.getAssertedRecaptcha(),
              ts = Cs.getResponse(ss);
            return ts || new Promise((ts => {
              const ks = ss => {
                ss && (this.tokenChangeListeners.delete(ks), ts(ss))
              };
              this.tokenChangeListeners.add(ks), this.isInvisible && Cs.execute(ss)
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
            ls(!this.parameters.sitekey, this.auth, "argument-error"), ls(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), ls("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ss) {
            return Cs => {
              if (this.tokenChangeListeners.forEach((ss => ss(Cs))), "function" === typeof ss) ss(Cs);
              else if ("string" === typeof ss) {
                const ts = Fk()[ss];
                "function" === typeof ts && ts(Cs)
              }
            }
          }
          assertNotDestroyed() {
            ls(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ss = this.container;
              if (!this.isInvisible) {
                const Cs = document.createElement("div");
                ss.appendChild(Cs), ss = Cs
              }
              this.widgetId = this.getAssertedRecaptcha().render(ss, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            ls(Fs() && !Bk(), this.auth, "internal-error"), await
            function() {
              let ss = null;
              return new Promise((Cs => {
                "complete" !== document.readyState ? (ss = () => Cs(), window.addEventListener("load", ss)) : Cs()
              })).catch((Cs => {
                throw ss && window.removeEventListener("load", ss), Cs
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ss = await async function(ss) {
              return (await Us(ss, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            ls(ss, this.auth, "internal-error"), this.parameters.sitekey = ss
          }
          getAssertedRecaptcha() {
            return ls(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class jk {
          constructor(ss, Cs) {
            this.verificationId = ss, this.onConfirmation = Cs
          }
          confirm(ss) {
            const Cs = mC._fromVerification(this.verificationId, ss);
            return this.onConfirmation(Cs)
          }
        }
        async function so(ss, Cs, ts) {
          const os = KC(ss),
            Es = await ko(os, Cs, (0, ks.B)(ts));
          return new jk(Es, (ss => nt(os, ss)))
        }
        async function Co(ss, Cs, ts) {
          const os = (0, ks.B)(ss);
          await At(!1, os, "phone");
          const Es = await ko(os.auth, Cs, (0, ks.B)(ts));
          return new jk(Es, (ss => vt(os, ss)))
        }
        async function to(ss, Cs, ts) {
          const os = (0, ks.B)(ss),
            Es = await ko(os.auth, Cs, (0, ks.B)(ts));
          return new jk(Es, (ss => lt(os, ss)))
        }
        async function ko(ss, Cs, ts) {
          var ks;
          const os = await ts.verify();
          try {
            let Es;
            if (ls("string" === typeof os, ss, "argument-error"), ls(ts.type === ek, ss, "argument-error"), Es = "string" === typeof Cs ? {
                phoneNumber: Cs
              } : Cs, "session" in Es) {
              const Cs = Es.session;
              if ("phoneNumber" in Es) {
                ls("enroll" === Cs.type, ss, "internal-error");
                const ts = await
                function(ss, Cs) {
                  return Us(ss, "POST", "/v2/accounts/mfaEnrollment:start", gs(ss, Cs))
                }(ss, {
                  idToken: Cs.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Es.phoneNumber,
                    recaptchaToken: os
                  }
                });
                return ts.phoneSessionInfo.sessionInfo
              } {
                ls("signin" === Cs.type, ss, "internal-error");
                const ts = (null === (ks = Es.multiFactorHint) || void 0 === ks ? void 0 : ks.uid) || Es.multiFactorUid;
                ls(ts, ss, "missing-multi-factor-info");
                const Ps = await
                function(ss, Cs) {
                  return Us(ss, "POST", "/v2/accounts/mfaSignIn:start", gs(ss, Cs))
                }(ss, {
                  mfaPendingCredential: Cs.credential,
                  mfaEnrollmentId: ts,
                  phoneSignInInfo: {
                    recaptchaToken: os
                  }
                });
                return Ps.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Cs
              } = await async function(ss, Cs) {
                return Us(ss, "POST", "/v1/accounts:sendVerificationCode", gs(ss, Cs))
              }(ss, {
                phoneNumber: Es.phoneNumber,
                recaptchaToken: os
              });
              return Cs
            }
          } finally {
            ts._reset()
          }
        }
        async function oo(ss, Cs) {
          await Xt((0, ks.B)(ss), Cs)
        }
        class Eo {
          constructor(ss) {
            this.providerId = Eo.PROVIDER_ID, this.auth = KC(ss)
          }
          verifyPhoneNumber(ss, Cs) {
            return ko(this.auth, ss, (0, ks.B)(Cs))
          }
          static credential(ss, Cs) {
            return mC._fromVerification(ss, Cs)
          }
          static credentialFromResult(ss) {
            const Cs = ss;
            return Eo.credentialFromTaggedObject(Cs)
          }
          static credentialFromError(ss) {
            return Eo.credentialFromTaggedObject(ss.customData || {})
          }
          static credentialFromTaggedObject(ss) {
            let {
              _tokenResponse: Cs
            } = ss;
            if (!Cs) return null;
            const {
              phoneNumber: ts,
              temporaryProof: ks
            } = Cs;
            return ts && ks ? mC._fromTokenResponse(ts, ks) : null
          }
        }

        function Po(ss, Cs) {
          return Cs ? OC(Cs) : (ls(ss._popupRedirectResolver, ss, "argument-error"), ss._popupRedirectResolver)
        }
        Eo.PROVIDER_ID = "phone", Eo.PHONE_SIGN_IN_METHOD = "phone";
        class Oo extends WC {
          constructor(ss) {
            super("custom", "custom"), this.params = ss
          }
          _getIdTokenResponse(ss) {
            return dC(ss, this._buildIdpRequest())
          }
          _linkToIdToken(ss, Cs) {
            return dC(ss, this._buildIdpRequest(Cs))
          }
          _getReauthenticationResolver(ss) {
            return dC(ss, this._buildIdpRequest())
          }
          _buildIdpRequest(ss) {
            const Cs = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ss && (Cs.idToken = ss), Cs
          }
        }

        function zo(ss) {
          return ut(ss.auth, new Oo(ss), ss.bypassAuthState)
        }

        function ho(ss) {
          const {
            auth: Cs,
            user: ts
          } = ss;
          return ls(ts, Cs, "internal-error"), St(ts, new Oo(ss), ss.bypassAuthState)
        }
        async function po(ss) {
          const {
            auth: Cs,
            user: ts
          } = ss;
          return ls(ts, Cs, "internal-error"), Xt(ts, new Oo(ss), ss.bypassAuthState)
        }
        class xo {
          constructor(ss, Cs, ts, ks) {
            let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ss, this.resolver = ts, this.user = ks, this.bypassAuthState = os, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Cs) ? Cs : [Cs]
          }
          execute() {
            return new Promise((async (ss, Cs) => {
              this.pendingPromise = {
                resolve: ss,
                reject: Cs
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (ts) {
                this.reject(ts)
              }
            }))
          }
          async onAuthEvent(ss) {
            const {
              urlResponse: Cs,
              sessionId: ts,
              postBody: ks,
              tenantId: os,
              error: Es,
              type: Ps
            } = ss;
            if (Es) return void this.reject(Es);
            const Os = {
              auth: this.auth,
              requestUri: Cs,
              sessionId: ts,
              tenantId: os || void 0,
              postBody: ks || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Ps)(Os))
            } catch (zs) {
              this.reject(zs)
            }
          }
          onError(ss) {
            this.reject(ss)
          }
          getIdpTask(ss) {
            switch (ss) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return zo;
              case "linkViaPopup":
              case "linkViaRedirect":
                return po;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return ho;
              default:
                As(this.auth, "internal-error")
            }
          }
          resolve(ss) {
            Gs(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ss), this.unregisterAndCleanUp()
          }
          reject(ss) {
            Gs(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ss), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const Do = new bs(2e3, 1e4);
        async function qo(ss, Cs, ts) {
          const ks = KC(ss);
          ns(ss, Cs, tt);
          const os = Po(ks, ts);
          return new To(ks, "signInViaPopup", Cs, os).executeNotNull()
        }
        async function fo(ss, Cs, ts) {
          const os = (0, ks.B)(ss);
          ns(os.auth, Cs, tt);
          const Es = Po(os.auth, ts);
          return new To(os.auth, "reauthViaPopup", Cs, Es, os).executeNotNull()
        }
        async function Ho(ss, Cs, ts) {
          const os = (0, ks.B)(ss);
          ns(os.auth, Cs, tt);
          const Es = Po(os.auth, ts);
          return new To(os.auth, "linkViaPopup", Cs, Es, os).executeNotNull()
        }
        class To extends xo {
          constructor(ss, Cs, ts, ks, os) {
            super(ss, Cs, ks, os), this.provider = ts, this.authWindow = null, this.pollId = null, To.currentPopupAction && To.currentPopupAction.cancel(), To.currentPopupAction = this
          }
          async executeNotNull() {
            const ss = await this.execute();
            return ls(ss, this.auth, "internal-error"), ss
          }
          async onExecution() {
            Gs(1 === this.filter.length, "Popup operations only handle one event");
            const ss = Gk();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ss), this.authWindow.associatedEvent = ss, this.resolver._originValidation(this.auth).catch((ss => {
              this.reject(ss)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ss => {
              ss || this.reject(Ss(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ss;
            return (null === (ss = this.authWindow) || void 0 === ss ? void 0 : ss.associatedEvent) || null
          }
          cancel() {
            this.reject(Ss(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, To.currentPopupAction = null
          }
          pollUserCancellation() {
            const ss = () => {
              var Cs, ts;
              (null === (ts = null === (Cs = this.authWindow) || void 0 === Cs ? void 0 : Cs.window) || void 0 === ts ? void 0 : ts.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Ss(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ss, Do.get())
            };
            ss()
          }
        }
        To.currentPopupAction = null;
        const Mo = "pendingRedirect",
          wo = new Map;
        class Xo extends xo {
          constructor(ss, Cs) {
            super(ss, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Cs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ss = wo.get(this.auth._key());
            if (!ss) {
              try {
                const Cs = await async function(ss, Cs) {
                  const ts = no(Cs),
                    ks = uo(ss);
                  if (!await ks._isAvailable()) return !1;
                  const os = "true" === await ks._get(ts);
                  return await ks._remove(ts), os
                }(this.resolver, this.auth) ? await super.execute() : null;
                ss = () => Promise.resolve(Cs)
              } catch (Cs) {
                ss = () => Promise.reject(Cs)
              }
              wo.set(this.auth._key(), ss)
            }
            return this.bypassAuthState || wo.set(this.auth._key(), (() => Promise.resolve(null))), ss()
          }
          async onAuthEvent(ss) {
            if ("signInViaRedirect" === ss.type) return super.onAuthEvent(ss);
            if ("unknown" !== ss.type) {
              if (ss.eventId) {
                const Cs = await this.auth._redirectUserForId(ss.eventId);
                if (Cs) return this.user = Cs, super.onAuthEvent(ss);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Ao(ss, Cs) {
          return uo(ss)._set(no(Cs), "true")
        }

        function So(ss, Cs) {
          wo.set(ss._key(), Cs)
        }

        function uo(ss) {
          return OC(ss._redirectPersistence)
        }

        function no(ss) {
          return pC(Mo, ss.config.apiKey, ss.name)
        }

        function vo(ss, Cs, ts) {
          return async function(ss, Cs, ts) {
            const ks = KC(ss);
            ns(ss, Cs, tt), await ks._initializationPromise;
            const os = Po(ks, ts);
            return await Ao(os, ks), os._openRedirect(ks, Cs, "signInViaRedirect")
          }(ss, Cs, ts)
        }

        function Vo(ss, Cs, ts) {
          return async function(ss, Cs, ts) {
            const os = (0, ks.B)(ss);
            ns(os.auth, Cs, tt), await os.auth._initializationPromise;
            const Es = Po(os.auth, ts);
            await Ao(Es, os.auth);
            const Ps = await Bo(os);
            return Es._openRedirect(os.auth, Cs, "reauthViaRedirect", Ps)
          }(ss, Cs, ts)
        }

        function Go(ss, Cs, ts) {
          return async function(ss, Cs, ts) {
            const os = (0, ks.B)(ss);
            ns(os.auth, Cs, tt), await os.auth._initializationPromise;
            const Es = Po(os.auth, ts);
            await At(!1, os, Cs.providerId), await Ao(Es, os.auth);
            const Ps = await Bo(os);
            return Es._openRedirect(os.auth, Cs, "linkViaRedirect", Ps)
          }(ss, Cs, ts)
        }
        async function ao(ss, Cs) {
          return await KC(ss)._initializationPromise, Fo(ss, Cs, !1)
        }
        async function Fo(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const ks = KC(ss),
            os = Po(ks, Cs),
            Es = new Xo(ks, os, ts),
            Ps = await Es.execute();
          return Ps && !ts && (delete Ps.user._redirectEventId, await ks._persistUserIfCurrent(Ps.user), await ks._setRedirectUser(null, Cs)), Ps
        }
        async function Bo(ss) {
          const Cs = Gk(`${ss.uid}:::`);
          return ss._redirectEventId = Cs, await ss.auth._setRedirectUser(ss), await ss.auth._persistUserIfCurrent(ss), Cs
        }
        class bo {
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
            let Cs = !1;
            return this.consumers.forEach((ts => {
              this.isEventForConsumer(ss, ts) && (Cs = !0, this.sendToConsumer(ss, ts), this.saveEventToCache(ss))
            })), this.hasHandledPotentialRedirect || ! function(ss) {
              switch (ss.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Ko(ss);
                default:
                  return !1
              }
            }(ss) || (this.hasHandledPotentialRedirect = !0, Cs || (this.queuedRedirectEvent = ss, Cs = !0)), Cs
          }
          sendToConsumer(ss, Cs) {
            var ts;
            if (ss.error && !Ko(ss)) {
              const ks = (null === (ts = ss.error.code) || void 0 === ts ? void 0 : ts.split("auth/")[1]) || "internal-error";
              Cs.onError(Ss(this.auth, ks))
            } else Cs.onAuthEvent(ss)
          }
          isEventForConsumer(ss, Cs) {
            const ts = null === Cs.eventId || !!ss.eventId && ss.eventId === Cs.eventId;
            return Cs.filter.includes(ss.type) && ts
          }
          hasEventBeenHandled(ss) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(co(ss))
          }
          saveEventToCache(ss) {
            this.cachedEventUids.add(co(ss)), this.lastProcessedEventTime = Date.now()
          }
        }

        function co(ss) {
          return [ss.type, ss.eventId, ss.sessionId, ss.tenantId].filter((ss => ss)).join("-")
        }

        function Ko(ss) {
          let {
            type: Cs,
            error: ts
          } = ss;
          return "unknown" === Cs && "auth/no-auth-event" === (null === ts || void 0 === ts ? void 0 : ts.code)
        }
        const Ro = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Lo = /^https?/;
        async function go(ss) {
          if (ss.config.emulator) return;
          const {
            authorizedDomains: Cs
          } = await async function(ss) {
            return Us(ss, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ss);
          for (const ks of Cs) try {
            if (Uo(ks)) return
          } catch (ts) {}
          As(ss, "unauthorized-domain")
        }

        function Uo(ss) {
          const Cs = as(),
            {
              protocol: ts,
              hostname: ks
            } = new URL(Cs);
          if (ss.startsWith("chrome-extension://")) {
            const os = new URL(ss);
            return "" === os.hostname && "" === ks ? "chrome-extension:" === ts && ss.replace("chrome-extension://", "") === Cs.replace("chrome-extension://", "") : "chrome-extension:" === ts && os.hostname === ks
          }
          if (!Lo.test(ts)) return !1;
          if (Ro.test(ss)) return ks === ss;
          const os = ss.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + os + "|" + os + ")$", "i").test(ks)
        }
        const yo = new bs(3e4, 6e4);

        function Wo() {
          const ss = Fk().___jsl;
          if (null === ss || void 0 === ss ? void 0 : ss.H)
            for (const Cs of Object.keys(ss.H))
              if (ss.H[Cs].r = ss.H[Cs].r || [], ss.H[Cs].L = ss.H[Cs].L || [], ss.H[Cs].r = [...ss.H[Cs].L], ss.CP)
                for (let ts = 0; ts < ss.CP.length; ts++) ss.CP[ts] = null
        }
        let io = null;

        function ro(ss) {
          return io = io || function(ss) {
            return new Promise(((Cs, ts) => {
              var ks, os, Es;

              function Ps() {
                Wo(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Cs(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Wo(), ts(Ss(ss, "network-request-failed"))
                  },
                  timeout: yo.get()
                })
              }
              if (null === (os = null === (ks = Fk().gapi) || void 0 === ks ? void 0 : ks.iframes) || void 0 === os ? void 0 : os.Iframe) Cs(gapi.iframes.getContext());
              else {
                if (!(null === (Es = Fk().gapi) || void 0 === Es ? void 0 : Es.load)) {
                  const Cs = aC("iframefcb");
                  return Fk()[Cs] = () => {
                    gapi.load ? Ps() : ts(Ss(ss, "network-request-failed"))
                  }, GC(`https://apis.google.com/js/api.js?onload=${Cs}`).catch((ss => ts(ss)))
                }
                Ps()
              }
            })).catch((ss => {
              throw io = null, ss
            }))
          }(ss), io
        }
        const Zo = new bs(5e3, 15e3),
          Qo = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Jo = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Io(ss) {
          const Cs = ss.config;
          ls(Cs.authDomain, ss, "auth-domain-config-required");
          const ts = Cs.emulator ? cs(Cs, "emulator/auth/iframe") : `https://${ss.config.authDomain}/__/auth/iframe`,
            Es = {
              apiKey: Cs.apiKey,
              appName: ss.name,
              v: os.h
            },
            Ps = Jo.get(ss.config.apiHost);
          Ps && (Es.eid = Ps);
          const Os = ss._getFrameworks();
          return Os.length && (Es.fw = Os.join(",")), `${ts}?${(0,ks.R)(Es).slice(1)}`
        }
        const Yo = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class eo {
          constructor(ss) {
            this.window = ss, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ss) {}
          }
        }

        function No(ss, Cs, ts) {
          let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Ps = Math.max((window.screen.availHeight - Es) / 2, 0).toString(),
            Os = Math.max((window.screen.availWidth - os) / 2, 0).toString();
          let zs = "";
          const hs = Object.assign(Object.assign({}, Yo), {
              width: os.toString(),
              height: Es.toString(),
              top: Ps,
              left: Os
            }),
            ps = (0, ks.C)().toLowerCase();
          ts && (zs = HC(ps) ? "_blank" : ts), qC(ps) && (Cs = Cs || "http://localhost", hs.scrollbars = "yes");
          const xs = Object.entries(hs).reduce(((ss, Cs) => {
            let [ts, ks] = Cs;
            return `${ss}${ts}=${ks},`
          }), "");
          if (function() {
              var ss;
              return AC(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.C)()) && !!(null === (ss = window.navigator) || void 0 === ss ? void 0 : ss.standalone)
            }(ps) && "_self" !== zs) return function(ss, Cs) {
            const ts = document.createElement("a");
            ts.href = ss, ts.target = Cs;
            const ks = document.createEvent("MouseEvent");
            ks.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), ts.dispatchEvent(ks)
          }(Cs || "", zs), new eo(null);
          const Ds = window.open(Cs || "", zs, xs);
          ls(Ds, ss, "popup-blocked");
          try {
            Ds.focus()
          } catch (qs) {}
          return new eo(Ds)
        }
        const mo = "__/auth/handler",
          jo = "emulator/auth/handler",
          sE = encodeURIComponent("fac");
        async function CE(ss, Cs, ts, Es, Ps, Os) {
            ls(ss.config.authDomain, ss, "auth-domain-config-required"), ls(ss.config.apiKey, ss, "invalid-api-key");
            const zs = {
              apiKey: ss.config.apiKey,
              appName: ss.name,
              authType: ts,
              redirectUrl: Es,
              v: os.h,
              eventId: Ps
            };
            if (Cs instanceof tt) {
              Cs.setDefaultLanguage(ss.languageCode), zs.providerId = Cs.providerId || "", (0, ks.F)(Cs.getCustomParameters()) || (zs.customParameters = JSON.stringify(Cs.getCustomParameters()));
              for (const [ss, Cs] of Object.entries(Os || {})) zs[ss] = Cs
            }
            if (Cs instanceof kt) {
              const ss = Cs.getScopes().filter((ss => "" !== ss));
              ss.length > 0 && (zs.scopes = ss.join(","))
            }
            ss.tenantId && (zs.tid = ss.tenantId);
            const hs = zs;
            for (const ks of Object.keys(hs)) void 0 === hs[ks] && delete hs[ks];
            const ps = await ss._getAppCheckToken(),
              xs = ps ? `#${sE}=${encodeURIComponent(ps)}` : "";
            return `${function(ss){let{config:Cs}=ss;if(!Cs.emulator)return`
            https: //${Cs.authDomain}/${mo}`;return cs(Cs,jo)}(ss)}?${(0,ks.R)(hs).slice(1)}${xs}`}const tE="webStorageSupport";const kE=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=lk,this._completeRedirectFn=Fo,this._overrideRedirectResult=So}async _openPopup(ss,Cs,ts,ks){var os;Gs(null===(os=this.eventManagers[ss._key()])||void 0===os?void 0:os.manager,"_initialize() not called before _openPopup()");return No(ss,await CE(ss,Cs,ts,as(),ks),Gk())}async _openRedirect(ss,Cs,ts,ks){await this._originValidation(ss);return function(ss){Fk().location.href=ss}(await CE(ss,Cs,ts,as(),ks)),new Promise((()=>{}))}_initialize(ss){const Cs=ss._key();if(this.eventManagers[Cs]){const{manager:ss,promise:ts}=this.eventManagers[Cs];return ss?Promise.resolve(ss):(Gs(ts,"If manager is not set, promise should be"),ts)}const ts=this.initAndGetManager(ss);return this.eventManagers[Cs]={promise:ts},ts.catch((()=>{delete this.eventManagers[Cs]})),ts}async initAndGetManager(ss){const Cs=await async function(ss){const Cs=await ro(ss),ts=Fk().gapi;return ls(ts,ss,"internal-error"),Cs.open({where:document.body,url:Io(ss),messageHandlersFilter:ts.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Qo,dontclear:!0},(Cs=>new Promise((async(ts,ks)=>{await Cs.restyle({setHideOnLeave:!1});const os=Ss(ss,"network-request-failed"),Es=Fk().setTimeout((()=>{ks(os)}),Zo.get());function Ps(){Fk().clearTimeout(Es),ts(Cs)}Cs.ping(Ps).then(Ps,(()=>{ks(os)}))}))))}(ss),ts=new bo(ss);return Cs.register("authEvent",(Cs=>{ls(null===Cs||void 0===Cs?void 0:Cs.authEvent,ss,"invalid-auth-event");return{status:ts.onEvent(Cs.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ss._key()]={manager:ts},this.iframes[ss._key()]=Cs,ts}_isIframeWebStorageSupported(ss,Cs){this.iframes[ss._key()].send(tE,{type:tE},(ts=>{var ks;const os=null===(ks=null===ts||void 0===ts?void 0:ts[0])||void 0===ks?void 0:ks[tE];void 0!==os&&Cs(!!os),As(ss,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ss){const Cs=ss._key();return this.originValidationPromises[Cs]||(this.originValidationPromises[Cs]=go(ss)),this.originValidationPromises[Cs]}get _shouldInitProactively(){return SC()||fC()||AC()}};class oE{constructor(ss){this.factorId=ss}_process(ss,Cs,ts){switch(Cs.type){case"enroll":return this._finalizeEnroll(ss,Cs.credential,ts);case"signin":return this._finalizeSignIn(ss,Cs.credential);default:return Vs("unexpected MultiFactorSessionType")}}}class EE extends oE{constructor(ss){super("phone"),this.credential=ss}static _fromCredential(ss){return new EE(ss)}_finalizeEnroll(ss,Cs,ts){return function(ss,Cs){return Us(ss,"POST","/v2/accounts/mfaEnrollment:finalize",gs(ss,Cs))}(ss,{idToken:Cs,displayName:ts,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ss,Cs){return function(ss,Cs){return Us(ss,"POST","/v2/accounts/mfaSignIn:finalize",gs(ss,Cs))}(ss,{mfaPendingCredential:Cs,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class PE{constructor(){}static assertion(ss){return EE._fromCredential(ss)}}PE.FACTOR_ID="phone";class OE{static assertionForEnrollment(ss,Cs){return zE._fromSecret(ss,Cs)}static assertionForSignIn(ss,Cs){return zE._fromEnrollmentId(ss,Cs)}static async generateSecret(ss){const Cs=ss;ls("undefined"!==typeof Cs.auth,"internal-error");const ts=await(ks=Cs.auth,os={idToken:Cs.credential,totpEnrollmentInfo:{}},Us(ks,"POST","/v2/accounts/mfaEnrollment:start",gs(ks,os)));var ks,os;return hE._fromStartTotpMfaEnrollmentResponse(ts,Cs.auth)}}OE.FACTOR_ID="totp";class zE extends oE{constructor(ss,Cs,ts){super("totp"),this.otp=ss,this.enrollmentId=Cs,this.secret=ts}static _fromSecret(ss,Cs){return new zE(Cs,void 0,ss)}static _fromEnrollmentId(ss,Cs){return new zE(Cs,ss)}async _finalizeEnroll(ss,Cs,ts){return ls("undefined"!==typeof this.secret,ss,"argument-error"),function(ss,Cs){return Us(ss,"POST","/v2/accounts/mfaEnrollment:finalize",gs(ss,Cs))}(ss,{idToken:Cs,displayName:ts,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ss,Cs){ls(void 0!==this.enrollmentId&&void 0!==this.otp,ss,"argument-error");const ts={verificationCode:this.otp};return function(ss,Cs){return Us(ss,"POST","/v2/accounts/mfaSignIn:finalize",gs(ss,Cs))}(ss,{mfaPendingCredential:Cs,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:ts})}}class hE{constructor(ss,Cs,ts,ks,os,Es,Ps){this.sessionInfo=Es,this.auth=Ps,this.secretKey=ss,this.hashingAlgorithm=Cs,this.codeLength=ts,this.codeIntervalSeconds=ks,this.enrollmentCompletionDeadline=os}static _fromStartTotpMfaEnrollmentResponse(ss,Cs){return new hE(ss.totpSessionInfo.sharedSecretKey,ss.totpSessionInfo.hashingAlgorithm,ss.totpSessionInfo.verificationCodeLength,ss.totpSessionInfo.periodSec,new Date(ss.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ss.totpSessionInfo.sessionInfo,Cs)}_makeTotpVerificationInfo(ss){return{sessionInfo:this.sessionInfo,verificationCode:ss}}generateQrCodeUrl(ss,Cs){var ts;let ks=!1;return(pE(ss)||pE(Cs))&&(ks=!0),ks&&(pE(ss)&&(ss=(null===(ts=this.auth.currentUser)||void 0===ts?void 0:ts.email)||"unknownuser"),pE(Cs)&&(Cs=this.auth.name)),`otpauth://totp/${Cs}:${ss}?secret=${this.secretKey}&issuer=${Cs}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function pE(ss){return"undefined"===typeof ss||0===(null===ss||void 0===ss?void 0:ss.length)}var xE="@firebase/auth",DE="0.23.2";class qE{constructor(ss){this.auth=ss,this.internalListeners=new Map}getUid(){var ss;return this.assertAuthConfigured(),(null===(ss=this.auth.currentUser)||void 0===ss?void 0:ss.uid)||null}async getToken(ss){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ss)}}addAuthTokenListener(ss){if(this.assertAuthConfigured(),this.internalListeners.has(ss))return;const Cs=this.auth.onIdTokenChanged((Cs=>{ss((null===Cs||void 0===Cs?void 0:Cs.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ss,Cs),this.updateProactiveRefresh()}removeAuthTokenListener(ss){this.assertAuthConfigured();const Cs=this.internalListeners.get(ss);Cs&&(this.internalListeners.delete(ss),Cs(),this.updateProactiveRefresh())}assertAuthConfigured(){ls(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const fE=(0,ks.y)("authIdTokenMaxAge")||300;let HE=null;const TE=ss=>async Cs=>{const ts=Cs&&await Cs.getIdTokenResult(),ks=ts&&((new Date).getTime()-Date.parse(ts.issuedAtTime))/1e3;if(ks&&ks>fE)return;const os=null===ts||void 0===ts?void 0:ts.token;HE!==os&&(HE=os,await fetch(ss,{method:os?"POST":"DELETE",headers:os?{Authorization:`Bearer ${os}`}:{}}))};function ME(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,os.F)();const Cs=(0,os.w)(ss,"auth");if(Cs.isInitialized())return Cs.getImmediate();const ts=LC(ss,{popupRedirectResolver:kE,persistence:[ik,nk,lk]}),Es=(0,ks.y)("authTokenSyncURL");if(Es){const ss=TE(Es);zk(ts,ss,(()=>ss(ts.currentUser))),Ok(ts,(Cs=>ss(Cs)))}const Ps=(0,ks.w)("auth");return Ps&&gC(ts,`http://${Ps}`),ts}var wE;wE="Browser",(0,os.A)(new Os.g("auth",((ss,Cs)=>{let{options:ts}=Cs;const ks=ss.getProvider("app").getImmediate(),os=ss.getProvider("heartbeat"),Es=ss.getProvider("app-check-internal"),{apiKey:Ps,authDomain:Os}=ks.options;ls(Ps&&!Ps.includes(":"),"invalid-api-key",{appName:ks.name});const zs={apiKey:Ps,authDomain:Os,clientPlatform:wE,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:uC(wE)},hs=new cC(ks,os,Es,zs);return function(ss,Cs){const ts=(null===Cs||void 0===Cs?void 0:Cs.persistence)||[],ks=(Array.isArray(ts)?ts:[ts]).map(OC);(null===Cs||void 0===Cs?void 0:Cs.errorMap)&&ss._updateErrorMap(Cs.errorMap),ss._initializeWithPersistence(ks,null===Cs||void 0===Cs?void 0:Cs.popupRedirectResolver)}(hs,ts),hs}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ss,Cs,ts)=>{ss.getProvider("auth-internal").initialize()}))),(0,os.A)(new Os.g("auth-internal",(ss=>(ss=>new qE(ss))(KC(ss.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,os.L)(xE,DE,function(ss){switch(ss){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(wE)),(0,os.L)(xE,DE,"esm2017")}};Object.freeze(modules);for(const ss in modules)Object.freeze(modules[ss]);