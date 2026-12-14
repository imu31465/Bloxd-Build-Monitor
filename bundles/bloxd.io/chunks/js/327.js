/*! For license information please see wzxp2c.327.daee88be.chunk.js.LICENSE.txt */
export const id = 327;
export const ids = [327];
export const modules = {
    42859: (pp, op, gp) => {
        gp.r(op), gp.d(op, {
          ActionCodeOperation: () => bp,
          ActionCodeURL: () => pg,
          AuthCredential: () => Ho,
          AuthErrorCodes: () => Up,
          EmailAuthCredential: () => to,
          EmailAuthProvider: () => gg,
          FacebookAuthProvider: () => Og,
          FactorId: () => ap,
          GithubAuthProvider: () => ag,
          GoogleAuthProvider: () => Dg,
          OAuthCredential: () => fo,
          OAuthProvider: () => zg,
          OperationType: () => lp,
          PhoneAuthCredential: () => No,
          PhoneAuthProvider: () => TT,
          PhoneMultiFactorGenerator: () => Zz,
          ProviderId: () => Bp,
          RecaptchaVerifier: () => fZ,
          SAMLAuthProvider: () => Ig,
          SignInMethod: () => Ip,
          TotpMultiFactorGenerator: () => Tz,
          TotpSecret: () => Oz,
          TwitterAuthProvider: () => lg,
          applyActionCode: () => mg,
          beforeAuthStateChanged: () => DZ,
          browserLocalPersistence: () => SZ,
          browserPopupRedirectResolver: () => pz,
          browserSessionPersistence: () => FZ,
          checkActionCode: () => Wg,
          confirmPasswordReset: () => Xg,
          connectAuthEmulator: () => Go,
          createUserWithEmailAndPassword: () => Gg,
          debugErrorMap: () => qp,
          deleteUser: () => bZ,
          fetchSignInMethodsForEmail: () => Yg,
          getAdditionalUserInfo: () => ZZ,
          getAuth: () => qz,
          getIdToken: () => Ep,
          getIdTokenResult: () => hp,
          getMultiFactorResolver: () => CZ,
          getRedirectResult: () => yT,
          inMemoryPersistence: () => ao,
          indexedDBLocalPersistence: () => PZ,
          initializeAuth: () => co,
          initializeRecaptchaConfig: () => zZ,
          isSignInWithEmailLink: () => Hg,
          linkWithCredential: () => Ag,
          linkWithPhoneNumber: () => pT,
          linkWithPopup: () => qT,
          linkWithRedirect: () => AT,
          multiFactor: () => rZ,
          onAuthStateChanged: () => aZ,
          onIdTokenChanged: () => OZ,
          parseActionCodeURL: () => og,
          prodErrorMap: () => Cp,
          reauthenticateWithCredential: () => yg,
          reauthenticateWithPhoneNumber: () => oT,
          reauthenticateWithPopup: () => jT,
          reauthenticateWithRedirect: () => FT,
          reload: () => oo,
          sendEmailVerification: () => xg,
          sendPasswordResetEmail: () => ng,
          sendSignInLinkToEmail: () => Pg,
          setPersistence: () => TZ,
          signInAnonymously: () => Cg,
          signInWithCredential: () => Fg,
          signInWithCustomToken: () => sg,
          signInWithEmailAndPassword: () => wg,
          signInWithEmailLink: () => ug,
          signInWithPhoneNumber: () => NZ,
          signInWithPopup: () => bT,
          signInWithRedirect: () => RT,
          signOut: () => lZ,
          unlink: () => dg,
          updateCurrentUser: () => IZ,
          updateEmail: () => hg,
          updatePassword: () => tg,
          updatePhoneNumber: () => ZT,
          updateProfile: () => Eg,
          useDeviceLanguage: () => BZ,
          verifyBeforeUpdateEmail: () => Qg,
          verifyPasswordResetCode: () => cg
        });
        var Zp = gp(42847),
          Tp = gp(42838);

        function zp(pp, op) {
          var gp = {};
          for (var Zp in pp) Object.prototype.hasOwnProperty.call(pp, Zp) && op.indexOf(Zp) < 0 && (gp[Zp] = pp[Zp]);
          if (null != pp && "function" === typeof Object.getOwnPropertySymbols) {
            var Tp = 0;
            for (Zp = Object.getOwnPropertySymbols(pp); Tp < Zp.length; Tp++) op.indexOf(Zp[Tp]) < 0 && Object.prototype.propertyIsEnumerable.call(pp, Zp[Tp]) && (gp[Zp[Tp]] = pp[Zp[Tp]])
          }
          return gp
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Op = gp(42851),
          Dp = gp(42845);
        const ap = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Bp = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Ip = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          lp = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          bp = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function jp() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const qp = function() {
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
          Cp = jp,
          ip = new Zp.e("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          Up = {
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
          rp = new Op.e("@firebase/auth");

        function dp(pp) {
          if (rp.logLevel <= Op.c.ERROR) {
            for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
            rp.error(`Auth (${Tp.h}): ${pp}`, ...gp)
          }
        }

        function Vp(pp) {
          for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
          throw Fp(pp, ...gp)
        }

        function vp(pp) {
          for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
          return Fp(pp, ...gp)
        }

        function Sp(pp, op, gp) {
          const Tp = Object.assign(Object.assign({}, Cp()), {
            [op]: gp
          });
          return new Zp.e("auth", "Firebase", Tp).create(op, {
            appName: pp.name
          })
        }

        function Rp(pp, op, gp) {
          if (!(op instanceof gp)) throw gp.name !== op.constructor.name && Vp(pp, "argument-error"), Sp(pp, "argument-error", `Type of ${op.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Fp(pp) {
          for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
          if ("string" !== typeof pp) {
            const op = gp[0],
              Zp = [...gp.slice(1)];
            return Zp[0] && (Zp[0].appName = pp.name), pp._errorFactory.create(op, ...Zp)
          }
          return ip.create(pp, ...gp)
        }

        function Ap(pp, op) {
          if (!pp) {
            for (var gp = arguments.length, Zp = new Array(gp > 2 ? gp - 2 : 0), Tp = 2; Tp < gp; Tp++) Zp[Tp - 2] = arguments[Tp];
            throw Fp(op, ...Zp)
          }
        }

        function yp(pp) {
          const op = "INTERNAL ASSERTION FAILED: " + pp;
          throw dp(op), new Error(op)
        }

        function sp(pp, op) {
          pp || yp(op)
        }

        function Jp() {
          var pp;
          return "undefined" !== typeof self && (null === (pp = self.location) || void 0 === pp ? void 0 : pp.href) || ""
        }

        function Lp() {
          return "http:" === kp() || "https:" === kp()
        }

        function kp() {
          var pp;
          return "undefined" !== typeof self && (null === (pp = self.location) || void 0 === pp ? void 0 : pp.protocol) || null
        }
        class Mp {
          constructor(pp, op) {
            this.shortDelay = pp, this.longDelay = op, sp(op > pp, "Short delay should be less than long delay!"), this.isMobile = (0, Zp.Z)() || (0, Zp.ab)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Lp() || (0, Zp.M)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function np(pp, op) {
          sp(pp.emulator, "Emulator should always be set here");
          const {
            url: gp
          } = pp.emulator;
          return op ? `${gp}${op.startsWith("/")?op.slice(1):op}` : gp
        }
        class Xp {
          static initialize(pp, op, gp) {
            this.fetchImpl = pp, op && (this.headersImpl = op), gp && (this.responseImpl = gp)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void yp("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void yp("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void yp("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const mp = {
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
          Wp = new Mp(3e4, 6e4);

        function cp(pp, op) {
          return pp.tenantId && !op.tenantId ? Object.assign(Object.assign({}, op), {
            tenantId: pp.tenantId
          }) : op
        }
        async function Gp(pp, op, gp, Tp) {
          return wp(pp, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let zp = {},
              Op = {};
            Tp && ("GET" === op ? Op = Tp : zp = {
              body: JSON.stringify(Tp)
            });
            const Dp = (0, Zp.eb)(Object.assign({
                key: pp.config.apiKey
              }, Op)).slice(1),
              ap = await pp._getAdditionalHeaders();
            return ap["Content-Type"] = "application/json", pp.languageCode && (ap["X-Firebase-Locale"] = pp.languageCode), Xp.fetch()(Hp(pp, pp.config.apiHost, gp, Dp), Object.assign({
              method: op,
              headers: ap,
              referrerPolicy: "no-referrer"
            }, zp))
          }))
        }
        async function wp(pp, op, gp) {
          pp._canInitEmulator = !1;
          const Tp = Object.assign(Object.assign({}, mp), op);
          try {
            const op = new Yp(pp),
              Zp = await Promise.race([gp(), op.promise]);
            op.clearNetworkTimeout();
            const zp = await Zp.json();
            if ("needConfirmation" in zp) throw xp(pp, "account-exists-with-different-credential", zp);
            if (Zp.ok && !("errorMessage" in zp)) return zp;
            {
              const op = Zp.ok ? zp.errorMessage : zp.error.message,
                [gp, Op] = op.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === gp) throw xp(pp, "credential-already-in-use", zp);
              if ("EMAIL_EXISTS" === gp) throw xp(pp, "email-already-in-use", zp);
              if ("USER_DISABLED" === gp) throw xp(pp, "user-disabled", zp);
              const Dp = Tp[gp] || gp.toLowerCase().replace(/[_\s]+/g, "-");
              if (Op) throw Sp(pp, Dp, Op);
              Vp(pp, Dp)
            }
          } catch (zp) {
            if (zp instanceof Zp.h) throw zp;
            Vp(pp, "network-request-failed", {
              message: String(zp)
            })
          }
        }
        async function Pp(pp, op, gp, Zp) {
          let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const zp = await Gp(pp, op, gp, Zp, Tp);
          return "mfaPendingCredential" in zp && Vp(pp, "multi-factor-auth-required", {
            _serverResponse: zp
          }), zp
        }

        function Hp(pp, op, gp, Zp) {
          const Tp = `${op}${gp}?${Zp}`;
          return pp.config.emulator ? np(pp.config, Tp) : `${pp.config.apiScheme}://${Tp}`
        }
        class Yp {
          constructor(pp) {
            this.auth = pp, this.timer = null, this.promise = new Promise(((pp, op) => {
              this.timer = setTimeout((() => op(vp(this.auth, "network-request-failed"))), Wp.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function xp(pp, op, gp) {
          const Zp = {
            appName: pp.name
          };
          gp.email && (Zp.email = gp.email), gp.phoneNumber && (Zp.phoneNumber = gp.phoneNumber);
          const Tp = vp(pp, op, Zp);
          return Tp.customData._tokenResponse = gp, Tp
        }

        function Qp(pp) {
          if (pp) try {
            const op = new Date(Number(pp));
            if (!isNaN(op.getTime())) return op.toUTCString()
          } catch (op) {}
        }

        function Ep(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Zp.G)(pp).getIdToken(op)
        }
        async function hp(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const gp = (0, Zp.G)(pp),
            Tp = await gp.getIdToken(op),
            zp = ep(Tp);
          Ap(zp && zp.exp && zp.auth_time && zp.iat, gp.auth, "internal-error");
          const Op = "object" === typeof zp.firebase ? zp.firebase : void 0,
            Dp = null === Op || void 0 === Op ? void 0 : Op.sign_in_provider;
          return {
            claims: zp,
            token: Tp,
            authTime: Qp(tp(zp.auth_time)),
            issuedAtTime: Qp(tp(zp.iat)),
            expirationTime: Qp(tp(zp.exp)),
            signInProvider: Dp || null,
            signInSecondFactor: (null === Op || void 0 === Op ? void 0 : Op.sign_in_second_factor) || null
          }
        }

        function tp(pp) {
          return 1e3 * Number(pp)
        }

        function ep(pp) {
          const [op, gp, Tp] = pp.split(".");
          if (void 0 === op || void 0 === gp || void 0 === Tp) return dp("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const pp = (0, Zp.n)(gp);
            return pp ? JSON.parse(pp) : (dp("Failed to decode base64 JWT payload"), null)
          } catch (zp) {
            return dp("Caught error parsing JWT payload as JSON", null === zp || void 0 === zp ? void 0 : zp.toString()), null
          }
        }
        async function fp(pp, op) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return op;
          try {
            return await op
          } catch (gp) {
            throw gp instanceof Zp.h && function(pp) {
              let {
                code: op
              } = pp;
              return "auth/user-disabled" === op || "auth/user-token-expired" === op
            }(gp) && pp.auth.currentUser === pp && await pp.auth.signOut(), gp
          }
        }
        class Kp {
          constructor(pp) {
            this.user = pp, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(pp) {
            var op;
            if (pp) {
              const pp = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), pp
            } {
              this.errorBackoff = 3e4;
              const pp = (null !== (op = this.user.stsTokenManager.expirationTime) && void 0 !== op ? op : 0) - Date.now() - 3e5;
              return Math.max(0, pp)
            }
          }
          schedule() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const op = this.getInterval(pp);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), op)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (pp) {
              return void("auth/network-request-failed" === (null === pp || void 0 === pp ? void 0 : pp.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class Np {
          constructor(pp, op) {
            this.createdAt = pp, this.lastLoginAt = op, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Qp(this.lastLoginAt), this.creationTime = Qp(this.createdAt)
          }
          _copy(pp) {
            this.createdAt = pp.createdAt, this.lastLoginAt = pp.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function po(pp) {
          var op;
          const gp = pp.auth,
            Zp = await pp.getIdToken(),
            Tp = await fp(pp, async function(pp, op) {
              return Gp(pp, "POST", "/v1/accounts:lookup", op)
            }(gp, {
              idToken: Zp
            }));
          Ap(null === Tp || void 0 === Tp ? void 0 : Tp.users.length, gp, "internal-error");
          const Op = Tp.users[0];
          pp._notifyReloadListener(Op);
          const Dp = (null === (op = Op.providerUserInfo) || void 0 === op ? void 0 : op.length) ? Op.providerUserInfo.map((pp => {
            var {
              providerId: op
            } = pp, gp = zp(pp, ["providerId"]);
            return {
              providerId: op,
              uid: gp.rawId || "",
              displayName: gp.displayName || null,
              email: gp.email || null,
              phoneNumber: gp.phoneNumber || null,
              photoURL: gp.photoUrl || null
            }
          })) : [];
          const ap = (Bp = pp.providerData, Ip = Dp, [...Bp.filter((pp => !Ip.some((op => op.providerId === pp.providerId)))), ...Ip]);
          var Bp, Ip;
          const lp = pp.isAnonymous,
            bp = !(pp.email && Op.passwordHash) && !(null === ap || void 0 === ap ? void 0 : ap.length),
            jp = !!lp && bp,
            qp = {
              uid: Op.localId,
              displayName: Op.displayName || null,
              photoURL: Op.photoUrl || null,
              email: Op.email || null,
              emailVerified: Op.emailVerified || !1,
              phoneNumber: Op.phoneNumber || null,
              tenantId: Op.tenantId || null,
              providerData: ap,
              metadata: new Np(Op.createdAt, Op.lastLoginAt),
              isAnonymous: jp
            };
          Object.assign(pp, qp)
        }
        async function oo(pp) {
          const op = (0, Zp.G)(pp);
          await po(op), await op.auth._persistUserIfCurrent(op), op.auth._notifyListenersIfCurrent(op)
        }
        class go {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(pp) {
            Ap(pp.idToken, "internal-error"), Ap("undefined" !== typeof pp.idToken, "internal-error"), Ap("undefined" !== typeof pp.refreshToken, "internal-error");
            const op = "expiresIn" in pp && "undefined" !== typeof pp.expiresIn ? Number(pp.expiresIn) : function(pp) {
              const op = ep(pp);
              return Ap(op, "internal-error"), Ap("undefined" !== typeof op.exp, "internal-error"), Ap("undefined" !== typeof op.iat, "internal-error"), Number(op.exp) - Number(op.iat)
            }(pp.idToken);
            this.updateTokensAndExpiration(pp.idToken, pp.refreshToken, op)
          }
          async getToken(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return Ap(!this.accessToken || this.refreshToken, pp, "user-token-expired"), op || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(pp, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(pp, op) {
            const {
              accessToken: gp,
              refreshToken: Tp,
              expiresIn: zp
            } = await async function(pp, op) {
              const gp = await wp(pp, {}, (async () => {
                const gp = (0, Zp.eb)({
                    grant_type: "refresh_token",
                    refresh_token: op
                  }).slice(1),
                  {
                    tokenApiHost: Tp,
                    apiKey: zp
                  } = pp.config,
                  Op = Hp(pp, Tp, "/v1/token", `key=${zp}`),
                  Dp = await pp._getAdditionalHeaders();
                return Dp["Content-Type"] = "application/x-www-form-urlencoded", Xp.fetch()(Op, {
                  method: "POST",
                  headers: Dp,
                  body: gp
                })
              }));
              return {
                accessToken: gp.access_token,
                expiresIn: gp.expires_in,
                refreshToken: gp.refresh_token
              }
            }(pp, op);
            this.updateTokensAndExpiration(gp, Tp, Number(zp))
          }
          updateTokensAndExpiration(pp, op, gp) {
            this.refreshToken = op || null, this.accessToken = pp || null, this.expirationTime = Date.now() + 1e3 * gp
          }
          static fromJSON(pp, op) {
            const {
              refreshToken: gp,
              accessToken: Zp,
              expirationTime: Tp
            } = op, zp = new go;
            return gp && (Ap("string" === typeof gp, "internal-error", {
              appName: pp
            }), zp.refreshToken = gp), Zp && (Ap("string" === typeof Zp, "internal-error", {
              appName: pp
            }), zp.accessToken = Zp), Tp && (Ap("number" === typeof Tp, "internal-error", {
              appName: pp
            }), zp.expirationTime = Tp), zp
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(pp) {
            this.accessToken = pp.accessToken, this.refreshToken = pp.refreshToken, this.expirationTime = pp.expirationTime
          }
          _clone() {
            return Object.assign(new go, this.toJSON())
          }
          _performRefresh() {
            return yp("not implemented")
          }
        }

        function Zo(pp, op) {
          Ap("string" === typeof pp || "undefined" === typeof pp, "internal-error", {
            appName: op
          })
        }
        class To {
          constructor(pp) {
            var {
              uid: op,
              auth: gp,
              stsTokenManager: Zp
            } = pp, Tp = zp(pp, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Kp(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = op, this.auth = gp, this.stsTokenManager = Zp, this.accessToken = Zp.accessToken, this.displayName = Tp.displayName || null, this.email = Tp.email || null, this.emailVerified = Tp.emailVerified || !1, this.phoneNumber = Tp.phoneNumber || null, this.photoURL = Tp.photoURL || null, this.isAnonymous = Tp.isAnonymous || !1, this.tenantId = Tp.tenantId || null, this.providerData = Tp.providerData ? [...Tp.providerData] : [], this.metadata = new Np(Tp.createdAt || void 0, Tp.lastLoginAt || void 0)
          }
          async getIdToken(pp) {
            const op = await fp(this, this.stsTokenManager.getToken(this.auth, pp));
            return Ap(op, this.auth, "internal-error"), this.accessToken !== op && (this.accessToken = op, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), op
          }
          getIdTokenResult(pp) {
            return hp(this, pp)
          }
          reload() {
            return oo(this)
          }
          _assign(pp) {
            this !== pp && (Ap(this.uid === pp.uid, this.auth, "internal-error"), this.displayName = pp.displayName, this.photoURL = pp.photoURL, this.email = pp.email, this.emailVerified = pp.emailVerified, this.phoneNumber = pp.phoneNumber, this.isAnonymous = pp.isAnonymous, this.tenantId = pp.tenantId, this.providerData = pp.providerData.map((pp => Object.assign({}, pp))), this.metadata._copy(pp.metadata), this.stsTokenManager._assign(pp.stsTokenManager))
          }
          _clone(pp) {
            const op = new To(Object.assign(Object.assign({}, this), {
              auth: pp,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return op.metadata._copy(this.metadata), op
          }
          _onReload(pp) {
            Ap(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = pp, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(pp) {
            this.reloadListener ? this.reloadListener(pp) : this.reloadUserInfo = pp
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              gp = !1;
            pp.idToken && pp.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(pp), gp = !0), op && await po(this), await this.auth._persistUserIfCurrent(this), gp && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const pp = await this.getIdToken();
            return await fp(this, async function(pp, op) {
              return Gp(pp, "POST", "/v1/accounts:delete", op)
            }(this.auth, {
              idToken: pp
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
              providerData: this.providerData.map((pp => Object.assign({}, pp))),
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
          static _fromJSON(pp, op) {
            var gp, Zp, Tp, zp, Op, Dp, ap, Bp;
            const Ip = null !== (gp = op.displayName) && void 0 !== gp ? gp : void 0,
              lp = null !== (Zp = op.email) && void 0 !== Zp ? Zp : void 0,
              bp = null !== (Tp = op.phoneNumber) && void 0 !== Tp ? Tp : void 0,
              jp = null !== (zp = op.photoURL) && void 0 !== zp ? zp : void 0,
              qp = null !== (Op = op.tenantId) && void 0 !== Op ? Op : void 0,
              Cp = null !== (Dp = op._redirectEventId) && void 0 !== Dp ? Dp : void 0,
              ip = null !== (ap = op.createdAt) && void 0 !== ap ? ap : void 0,
              Up = null !== (Bp = op.lastLoginAt) && void 0 !== Bp ? Bp : void 0,
              {
                uid: rp,
                emailVerified: dp,
                isAnonymous: Vp,
                providerData: vp,
                stsTokenManager: Sp
              } = op;
            Ap(rp && Sp, pp, "internal-error");
            const Rp = go.fromJSON(this.name, Sp);
            Ap("string" === typeof rp, pp, "internal-error"), Zo(Ip, pp.name), Zo(lp, pp.name), Ap("boolean" === typeof dp, pp, "internal-error"), Ap("boolean" === typeof Vp, pp, "internal-error"), Zo(bp, pp.name), Zo(jp, pp.name), Zo(qp, pp.name), Zo(Cp, pp.name), Zo(ip, pp.name), Zo(Up, pp.name);
            const Fp = new To({
              uid: rp,
              auth: pp,
              email: lp,
              emailVerified: dp,
              displayName: Ip,
              isAnonymous: Vp,
              photoURL: jp,
              phoneNumber: bp,
              tenantId: qp,
              stsTokenManager: Rp,
              createdAt: ip,
              lastLoginAt: Up
            });
            return vp && Array.isArray(vp) && (Fp.providerData = vp.map((pp => Object.assign({}, pp)))), Cp && (Fp._redirectEventId = Cp), Fp
          }
          static async _fromIdTokenResponse(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Zp = new go;
            Zp.updateFromServerResponse(op);
            const Tp = new To({
              uid: op.localId,
              auth: pp,
              stsTokenManager: Zp,
              isAnonymous: gp
            });
            return await po(Tp), Tp
          }
        }
        const zo = new Map;

        function Oo(pp) {
          sp(pp instanceof Function, "Expected a class definition");
          let op = zo.get(pp);
          return op ? (sp(op instanceof pp, "Instance stored in cache mismatched with class"), op) : (op = new pp, zo.set(pp, op), op)
        }
        class Do {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(pp, op) {
            this.storage[pp] = op
          }
          async _get(pp) {
            const op = this.storage[pp];
            return void 0 === op ? null : op
          }
          async _remove(pp) {
            delete this.storage[pp]
          }
          _addListener(pp, op) {}
          _removeListener(pp, op) {}
        }
        Do.type = "NONE";
        const ao = Do;

        function Bo(pp, op, gp) {
          return `firebase:${pp}:${op}:${gp}`
        }
        class Io {
          constructor(pp, op, gp) {
            this.persistence = pp, this.auth = op, this.userKey = gp;
            const {
              config: Zp,
              name: Tp
            } = this.auth;
            this.fullUserKey = Bo(this.userKey, Zp.apiKey, Tp), this.fullPersistenceKey = Bo("persistence", Zp.apiKey, Tp), this.boundEventHandler = op._onStorageEvent.bind(op), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(pp) {
            return this.persistence._set(this.fullUserKey, pp.toJSON())
          }
          async getCurrentUser() {
            const pp = await this.persistence._get(this.fullUserKey);
            return pp ? To._fromJSON(this.auth, pp) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(pp) {
            if (this.persistence === pp) return;
            const op = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = pp, op ? this.setCurrentUser(op) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!op.length) return new Io(Oo(ao), pp, gp);
            const Zp = (await Promise.all(op.map((async pp => {
              if (await pp._isAvailable()) return pp
            })))).filter((pp => pp));
            let Tp = Zp[0] || Oo(ao);
            const zp = Bo(gp, pp.config.apiKey, pp.name);
            let Op = null;
            for (const Bp of op) try {
              const op = await Bp._get(zp);
              if (op) {
                const gp = To._fromJSON(pp, op);
                Bp !== Tp && (Op = gp), Tp = Bp;
                break
              }
            } catch (ap) {}
            const Dp = Zp.filter((pp => pp._shouldAllowMigration));
            return Tp._shouldAllowMigration && Dp.length ? (Tp = Dp[0], Op && await Tp._set(zp, Op.toJSON()), await Promise.all(op.map((async pp => {
              if (pp !== Tp) try {
                await pp._remove(zp)
              } catch (ap) {}
            }))), new Io(Tp, pp, gp)) : new Io(Tp, pp, gp)
          }
        }

        function bo(pp) {
          const op = pp.toLowerCase();
          if (op.includes("opera/") || op.includes("opr/") || op.includes("opios/")) return "Opera";
          if (io(op)) return "IEMobile";
          if (op.includes("msie") || op.includes("trident/")) return "IE";
          if (op.includes("edge/")) return "Edge";
          if (jo(op)) return "Firefox";
          if (op.includes("silk/")) return "Silk";
          if (ro(op)) return "Blackberry";
          if (Vo(op)) return "Webos";
          if (qo(op)) return "Safari";
          if ((op.includes("chrome/") || Co(op)) && !op.includes("edge/")) return "Chrome";
          if (Uo(op)) return "Android";
          {
            const op = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              gp = pp.match(op);
            if (2 === (null === gp || void 0 === gp ? void 0 : gp.length)) return gp[1]
          }
          return "Other"
        }

        function jo() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
          return /firefox\//i.test(pp)
        }

        function qo() {
          const pp = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)()).toLowerCase();
          return pp.includes("safari/") && !pp.includes("chrome/") && !pp.includes("crios/") && !pp.includes("android")
        }

        function Co() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
          return /crios\//i.test(pp)
        }

        function io() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
          return /iemobile/i.test(pp)
        }

        function Uo() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
          return /android/i.test(pp)
        }

        function ro() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
          return /blackberry/i.test(pp)
        }

        function Vo() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
          return /webos/i.test(pp)
        }

        function vo() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
          return /iphone|ipad|ipod/i.test(pp) || /macintosh/i.test(pp) && /mobile/i.test(pp)
        }

        function So() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
          return vo(pp) || Uo(pp) || Vo(pp) || ro(pp) || /windows phone/i.test(pp) || io(pp)
        }

        function Ro(pp) {
          let op, gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (pp) {
            case "Browser":
              op = bo((0, Zp.K)());
              break;
            case "Worker":
              op = `${bo((0,Zp.K)())}-${pp}`;
              break;
            default:
              op = pp
          }
          const zp = gp.length ? gp.join(",") : "FirebaseCore-web";
          return `${op}/JsCore/${Tp.h}/${zp}`
        }
        async function Fo(pp, op) {
          return Gp(pp, "GET", "/v2/recaptchaConfig", cp(pp, op))
        }

        function Ao(pp) {
          return void 0 !== pp && void 0 !== pp.getResponse
        }

        function yo(pp) {
          return void 0 !== pp && void 0 !== pp.enterprise
        }
        class so {
          constructor(pp) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === pp.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = pp.recaptchaKey.split("/")[3], this.emailPasswordEnabled = pp.recaptchaEnforcementState.some((pp => "EMAIL_PASSWORD_PROVIDER" === pp.provider && "OFF" !== pp.enforcementState))
          }
        }

        function Jo(pp) {
          return new Promise(((op, gp) => {
            const Zp = document.createElement("script");
            Zp.setAttribute("src", pp), Zp.onload = op, Zp.onerror = pp => {
                const op = vp("internal-error");
                op.customData = pp, gp(op)
              }, Zp.type = "text/javascript", Zp.charset = "UTF-8",
              function() {
                var pp, op;
                return null !== (op = null === (pp = document.getElementsByTagName("head")) || void 0 === pp ? void 0 : pp[0]) && void 0 !== op ? op : document
              }().appendChild(Zp)
          }))
        }

        function Lo(pp) {
          return `__${pp}${Math.floor(1e6*Math.random())}`
        }
        class ko {
          constructor(pp) {
            this.type = "recaptcha-enterprise", this.auth = mo(pp)
          }
          async verify() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function gp(op, gp, Zp) {
              const Tp = window.grecaptcha;
              yo(Tp) ? Tp.enterprise.ready((() => {
                Tp.enterprise.execute(op, {
                  action: pp
                }).then((pp => {
                  gp(pp)
                })).catch((() => {
                  gp("NO_RECAPTCHA")
                }))
              })) : Zp(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((pp, Zp) => {
              (async function(pp) {
                if (!op) {
                  if (null == pp.tenantId && null != pp._agentRecaptchaConfig) return pp._agentRecaptchaConfig.siteKey;
                  if (null != pp.tenantId && void 0 !== pp._tenantRecaptchaConfigs[pp.tenantId]) return pp._tenantRecaptchaConfigs[pp.tenantId].siteKey
                }
                return new Promise((async (op, gp) => {
                  Fo(pp, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Zp => {
                    if (void 0 !== Zp.recaptchaKey) {
                      const gp = new so(Zp);
                      return null == pp.tenantId ? pp._agentRecaptchaConfig = gp : pp._tenantRecaptchaConfigs[pp.tenantId] = gp, op(gp.siteKey)
                    }
                    gp(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((pp => {
                    gp(pp)
                  }))
                }))
              })(this.auth).then((Tp => {
                if (!op && yo(window.grecaptcha)) gp(Tp, pp, Zp);
                else {
                  if ("undefined" === typeof window) return void Zp(new Error("RecaptchaVerifier is only supported in browser"));
                  Jo("https://www.google.com/recaptcha/enterprise.js?render=" + Tp).then((() => {
                    gp(Tp, pp, Zp)
                  })).catch((pp => {
                    Zp(pp)
                  }))
                }
              })).catch((pp => {
                Zp(pp)
              }))
            }))
          }
        }
        async function Mo(pp, op, gp) {
          let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Tp = new ko(pp);
          let zp;
          try {
            zp = await Tp.verify(gp)
          } catch (Dp) {
            zp = await Tp.verify(gp, !0)
          }
          const Op = Object.assign({}, op);
          return Zp ? Object.assign(Op, {
            captchaResp: zp
          }) : Object.assign(Op, {
            captchaResponse: zp
          }), Object.assign(Op, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Op, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Op
        }
        class no {
          constructor(pp) {
            this.auth = pp, this.queue = []
          }
          pushCallback(pp, op) {
            const gp = op => new Promise(((gp, Zp) => {
              try {
                gp(pp(op))
              } catch (Tp) {
                Zp(Tp)
              }
            }));
            gp.onAbort = op, this.queue.push(gp);
            const Zp = this.queue.length - 1;
            return () => {
              this.queue[Zp] = () => Promise.resolve()
            }
          }
          async runMiddleware(pp) {
            if (this.auth.currentUser === pp) return;
            const op = [];
            try {
              for (const gp of this.queue) await gp(pp), gp.onAbort && op.push(gp.onAbort)
            } catch (gp) {
              op.reverse();
              for (const pp of op) try {
                pp()
              } catch (Zp) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === gp || void 0 === gp ? void 0 : gp.message
              })
            }
          }
        }
        class Xo {
          constructor(pp, op, gp, Zp) {
            this.app = pp, this.heartbeatServiceProvider = op, this.appCheckServiceProvider = gp, this.config = Zp, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Wo(this), this.idTokenSubscription = new Wo(this), this.beforeStateQueue = new no(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = ip, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = pp.name, this.clientVersion = Zp.sdkClientVersion
          }
          _initializeWithPersistence(pp, op) {
            return op && (this._popupRedirectResolver = Oo(op)), this._initializationPromise = this.queue((async () => {
              var gp, Zp;
              if (!this._deleted && (this.persistenceManager = await Io.create(this, pp), !this._deleted)) {
                if (null === (gp = this._popupRedirectResolver) || void 0 === gp ? void 0 : gp._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Tp) {}
                await this.initializeCurrentUser(op), this.lastNotifiedUid = (null === (Zp = this.currentUser) || void 0 === Zp ? void 0 : Zp.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const pp = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || pp ? this.currentUser && pp && this.currentUser.uid === pp.uid ? (this._currentUser._assign(pp), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(pp, !0) : void 0
          }
          async initializeCurrentUser(pp) {
            var op;
            const gp = await this.assertedPersistence.getCurrentUser();
            let Zp = gp,
              Tp = !1;
            if (pp && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const gp = null === (op = this.redirectUser) || void 0 === op ? void 0 : op._redirectEventId,
                zp = null === Zp || void 0 === Zp ? void 0 : Zp._redirectEventId,
                Op = await this.tryRedirectSignIn(pp);
              gp && gp !== zp || !(null === Op || void 0 === Op ? void 0 : Op.user) || (Zp = Op.user, Tp = !0)
            }
            if (!Zp) return this.directlySetCurrentUser(null);
            if (!Zp._redirectEventId) {
              if (Tp) try {
                await this.beforeStateQueue.runMiddleware(Zp)
              } catch (zp) {
                Zp = gp, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(zp)))
              }
              return Zp ? this.reloadAndSetCurrentUserOrClear(Zp) : this.directlySetCurrentUser(null)
            }
            return Ap(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Zp._redirectEventId ? this.directlySetCurrentUser(Zp) : this.reloadAndSetCurrentUserOrClear(Zp)
          }
          async tryRedirectSignIn(pp) {
            let op = null;
            try {
              op = await this._popupRedirectResolver._completeRedirectFn(this, pp, !0)
            } catch (gp) {
              await this._setRedirectUser(null)
            }
            return op
          }
          async reloadAndSetCurrentUserOrClear(pp) {
            try {
              await po(pp)
            } catch (op) {
              if ("auth/network-request-failed" !== (null === op || void 0 === op ? void 0 : op.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(pp)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const pp = navigator;
              return pp.languages && pp.languages[0] || pp.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(pp) {
            const op = pp ? (0, Zp.G)(pp) : null;
            return op && Ap(op.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(op && op._clone(this))
          }
          async _updateCurrentUser(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return pp && Ap(this.tenantId === pp.tenantId, this, "tenant-id-mismatch"), op || await this.beforeStateQueue.runMiddleware(pp), this.queue((async () => {
              await this.directlySetCurrentUser(pp), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(pp) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Oo(pp))
            }))
          }
          async initializeRecaptchaConfig() {
            const pp = await Fo(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              op = new so(pp);
            if (null == this.tenantId ? this._agentRecaptchaConfig = op : this._tenantRecaptchaConfigs[this.tenantId] = op, op.emailPasswordEnabled) {
              new ko(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(pp) {
            this._errorFactory = new Zp.e("auth", "Firebase", pp())
          }
          onAuthStateChanged(pp, op, gp) {
            return this.registerStateListener(this.authStateSubscription, pp, op, gp)
          }
          beforeAuthStateChanged(pp, op) {
            return this.beforeStateQueue.pushCallback(pp, op)
          }
          onIdTokenChanged(pp, op, gp) {
            return this.registerStateListener(this.idTokenSubscription, pp, op, gp)
          }
          toJSON() {
            var pp;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (pp = this._currentUser) || void 0 === pp ? void 0 : pp.toJSON()
            }
          }
          async _setRedirectUser(pp, op) {
            const gp = await this.getOrInitRedirectPersistenceManager(op);
            return null === pp ? gp.removeCurrentUser() : gp.setCurrentUser(pp)
          }
          async getOrInitRedirectPersistenceManager(pp) {
            if (!this.redirectPersistenceManager) {
              const op = pp && Oo(pp) || this._popupRedirectResolver;
              Ap(op, this, "argument-error"), this.redirectPersistenceManager = await Io.create(this, [Oo(op._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(pp) {
            var op, gp;
            return this._isInitialized && await this.queue((async () => {})), (null === (op = this._currentUser) || void 0 === op ? void 0 : op._redirectEventId) === pp ? this._currentUser : (null === (gp = this.redirectUser) || void 0 === gp ? void 0 : gp._redirectEventId) === pp ? this.redirectUser : null
          }
          async _persistUserIfCurrent(pp) {
            if (pp === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(pp)))
          }
          _notifyListenersIfCurrent(pp) {
            pp === this.currentUser && this.notifyAuthListeners()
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
            var pp, op;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const gp = null !== (op = null === (pp = this.currentUser) || void 0 === pp ? void 0 : pp.uid) && void 0 !== op ? op : null;
            this.lastNotifiedUid !== gp && (this.lastNotifiedUid = gp, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(pp, op, gp, Zp) {
            if (this._deleted) return () => {};
            const Tp = "function" === typeof op ? op : op.next.bind(op),
              zp = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return Ap(zp, this, "internal-error"), zp.then((() => Tp(this.currentUser))), "function" === typeof op ? pp.addObserver(op, gp, Zp) : pp.addObserver(op)
          }
          async directlySetCurrentUser(pp) {
            this.currentUser && this.currentUser !== pp && this._currentUser._stopProactiveRefresh(), pp && this.isProactiveRefreshEnabled && pp._startProactiveRefresh(), this.currentUser = pp, pp ? await this.assertedPersistence.setCurrentUser(pp) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(pp) {
            return this.operations = this.operations.then(pp, pp), this.operations
          }
          get assertedPersistence() {
            return Ap(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(pp) {
            pp && !this.frameworks.includes(pp) && (this.frameworks.push(pp), this.frameworks.sort(), this.clientVersion = Ro(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var pp;
            const op = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (op["X-Firebase-gmpid"] = this.app.options.appId);
            const gp = await (null === (pp = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === pp ? void 0 : pp.getHeartbeatsHeader());
            gp && (op["X-Firebase-Client"] = gp);
            const Zp = await this._getAppCheckToken();
            return Zp && (op["X-Firebase-AppCheck"] = Zp), op
          }
          async _getAppCheckToken() {
            var pp;
            const op = await (null === (pp = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === pp ? void 0 : pp.getToken());
            return (null === op || void 0 === op ? void 0 : op.error) && function(pp) {
              if (rp.logLevel <= Op.c.WARN) {
                for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
                rp.warn(`Auth (${Tp.h}): ${pp}`, ...gp)
              }
            }(`Error while retrieving App Check token: ${op.error}`), null === op || void 0 === op ? void 0 : op.token
          }
        }

        function mo(pp) {
          return (0, Zp.G)(pp)
        }
        class Wo {
          constructor(pp) {
            this.auth = pp, this.observer = null, this.addObserver = (0, Zp.t)((pp => this.observer = pp))
          }
          get next() {
            return Ap(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function co(pp, op) {
          const gp = (0, Tp.y)(pp, "auth");
          if (gp.isInitialized()) {
            const pp = gp.getImmediate(),
              Tp = gp.getOptions();
            if ((0, Zp.v)(Tp, null !== op && void 0 !== op ? op : {})) return pp;
            Vp(pp, "already-initialized")
          }
          return gp.initialize({
            options: op
          })
        }

        function Go(pp, op, gp) {
          const Zp = mo(pp);
          Ap(Zp._canInitEmulator, Zp, "emulator-config-failed"), Ap(/^https?:\/\//.test(op), Zp, "invalid-emulator-scheme");
          const Tp = !!(null === gp || void 0 === gp ? void 0 : gp.disableWarnings),
            zp = wo(op),
            {
              host: Op,
              port: Dp
            } = function(pp) {
              const op = wo(pp),
                gp = /(\/\/)?([^?#/]+)/.exec(pp.substr(op.length));
              if (!gp) return {
                host: "",
                port: null
              };
              const Zp = gp[2].split("@").pop() || "",
                Tp = /^(\[[^\]]+\])(:|$)/.exec(Zp);
              if (Tp) {
                const pp = Tp[1];
                return {
                  host: pp,
                  port: Po(Zp.substr(pp.length + 1))
                }
              } {
                const [pp, op] = Zp.split(":");
                return {
                  host: pp,
                  port: Po(op)
                }
              }
            }(op),
            ap = null === Dp ? "" : `:${Dp}`;
          Zp.config.emulator = {
            url: `${zp}//${Op}${ap}/`
          }, Zp.settings.appVerificationDisabledForTesting = !0, Zp.emulatorConfig = Object.freeze({
            host: Op,
            port: Dp,
            protocol: zp.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Tp
            })
          }), Tp || function() {
            function pp() {
              const pp = document.createElement("p"),
                op = pp.style;
              pp.innerText = "Running in emulator mode. Do not use with production credentials.", op.position = "fixed", op.width = "100%", op.backgroundColor = "#ffffff", op.border = ".1em solid #000000", op.color = "#b50000", op.bottom = "0px", op.left = "0px", op.margin = "0px", op.zIndex = "10000", op.textAlign = "center", pp.classList.add("firebase-emulator-warning"), document.body.appendChild(pp)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", pp) : pp())
          }()
        }

        function wo(pp) {
          const op = pp.indexOf(":");
          return op < 0 ? "" : pp.substr(0, op + 1)
        }

        function Po(pp) {
          if (!pp) return null;
          const op = Number(pp);
          return isNaN(op) ? null : op
        }
        class Ho {
          constructor(pp, op) {
            this.providerId = pp, this.signInMethod = op
          }
          toJSON() {
            return yp("not implemented")
          }
          _getIdTokenResponse(pp) {
            return yp("not implemented")
          }
          _linkToIdToken(pp, op) {
            return yp("not implemented")
          }
          _getReauthenticationResolver(pp) {
            return yp("not implemented")
          }
        }
        async function uo(pp, op) {
          return Gp(pp, "POST", "/v1/accounts:resetPassword", cp(pp, op))
        }
        async function Yo(pp, op) {
          return Gp(pp, "POST", "/v1/accounts:update", op)
        }
        async function xo(pp, op) {
          return Pp(pp, "POST", "/v1/accounts:signInWithPassword", cp(pp, op))
        }
        async function Qo(pp, op) {
          return Gp(pp, "POST", "/v1/accounts:sendOobCode", cp(pp, op))
        }
        async function Eo(pp, op) {
          return Qo(pp, op)
        }
        async function ho(pp, op) {
          return Qo(pp, op)
        }
        class to extends Ho {
          constructor(pp, op, gp) {
            let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", gp), this._email = pp, this._password = op, this._tenantId = Zp
          }
          static _fromEmailAndPassword(pp, op) {
            return new to(pp, op, "password")
          }
          static _fromEmailAndCode(pp, op) {
            return new to(pp, op, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(pp) {
            const op = "string" === typeof pp ? JSON.parse(pp) : pp;
            if ((null === op || void 0 === op ? void 0 : op.email) && (null === op || void 0 === op ? void 0 : op.password)) {
              if ("password" === op.signInMethod) return this._fromEmailAndPassword(op.email, op.password);
              if ("emailLink" === op.signInMethod) return this._fromEmailAndCode(op.email, op.password, op.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(pp) {
            var op;
            switch (this.signInMethod) {
              case "password":
                const gp = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (op = pp._getRecaptchaConfig()) || void 0 === op ? void 0 : op.emailPasswordEnabled) {
                  const op = await Mo(pp, gp, "signInWithPassword");
                  return xo(pp, op)
                }
                return xo(pp, gp).catch((async op => {
                  if ("auth/missing-recaptcha-token" === op.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const op = await Mo(pp, gp, "signInWithPassword");
                    return xo(pp, op)
                  }
                  return Promise.reject(op)
                }));
              case "emailLink":
                return async function(pp, op) {
                  return Pp(pp, "POST", "/v1/accounts:signInWithEmailLink", cp(pp, op))
                }(pp, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Vp(pp, "internal-error")
            }
          }
          async _linkToIdToken(pp, op) {
            switch (this.signInMethod) {
              case "password":
                return Yo(pp, {
                  idToken: op,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(pp, op) {
                  return Pp(pp, "POST", "/v1/accounts:signInWithEmailLink", cp(pp, op))
                }(pp, {
                  idToken: op,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Vp(pp, "internal-error")
            }
          }
          _getReauthenticationResolver(pp) {
            return this._getIdTokenResponse(pp)
          }
        }
        async function eo(pp, op) {
          return Pp(pp, "POST", "/v1/accounts:signInWithIdp", cp(pp, op))
        }
        class fo extends Ho {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(pp) {
            const op = new fo(pp.providerId, pp.signInMethod);
            return pp.idToken || pp.accessToken ? (pp.idToken && (op.idToken = pp.idToken), pp.accessToken && (op.accessToken = pp.accessToken), pp.nonce && !pp.pendingToken && (op.nonce = pp.nonce), pp.pendingToken && (op.pendingToken = pp.pendingToken)) : pp.oauthToken && pp.oauthTokenSecret ? (op.accessToken = pp.oauthToken, op.secret = pp.oauthTokenSecret) : Vp("argument-error"), op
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
          static fromJSON(pp) {
            const op = "string" === typeof pp ? JSON.parse(pp) : pp,
              {
                providerId: gp,
                signInMethod: Zp
              } = op,
              Tp = zp(op, ["providerId", "signInMethod"]);
            if (!gp || !Zp) return null;
            const Op = new fo(gp, Zp);
            return Op.idToken = Tp.idToken || void 0, Op.accessToken = Tp.accessToken || void 0, Op.secret = Tp.secret, Op.nonce = Tp.nonce, Op.pendingToken = Tp.pendingToken || null, Op
          }
          _getIdTokenResponse(pp) {
            return eo(pp, this.buildRequest())
          }
          _linkToIdToken(pp, op) {
            const gp = this.buildRequest();
            return gp.idToken = op, eo(pp, gp)
          }
          _getReauthenticationResolver(pp) {
            const op = this.buildRequest();
            return op.autoCreate = !1, eo(pp, op)
          }
          buildRequest() {
            const pp = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) pp.pendingToken = this.pendingToken;
            else {
              const op = {};
              this.idToken && (op.id_token = this.idToken), this.accessToken && (op.access_token = this.accessToken), this.secret && (op.oauth_token_secret = this.secret), op.providerId = this.providerId, this.nonce && !this.pendingToken && (op.nonce = this.nonce), pp.postBody = (0, Zp.eb)(op)
            }
            return pp
          }
        }
        const Ko = {
          USER_NOT_FOUND: "user-not-found"
        };
        class No extends Ho {
          constructor(pp) {
            super("phone", "phone"), this.params = pp
          }
          static _fromVerification(pp, op) {
            return new No({
              verificationId: pp,
              verificationCode: op
            })
          }
          static _fromTokenResponse(pp, op) {
            return new No({
              phoneNumber: pp,
              temporaryProof: op
            })
          }
          _getIdTokenResponse(pp) {
            return async function(pp, op) {
              return Pp(pp, "POST", "/v1/accounts:signInWithPhoneNumber", cp(pp, op))
            }(pp, this._makeVerificationRequest())
          }
          _linkToIdToken(pp, op) {
            return async function(pp, op) {
              const gp = await Pp(pp, "POST", "/v1/accounts:signInWithPhoneNumber", cp(pp, op));
              if (gp.temporaryProof) throw xp(pp, "account-exists-with-different-credential", gp);
              return gp
            }(pp, Object.assign({
              idToken: op
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(pp) {
            return async function(pp, op) {
              return Pp(pp, "POST", "/v1/accounts:signInWithPhoneNumber", cp(pp, Object.assign(Object.assign({}, op), {
                operation: "REAUTH"
              })), Ko)
            }(pp, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: pp,
              phoneNumber: op,
              verificationId: gp,
              verificationCode: Zp
            } = this.params;
            return pp && op ? {
              temporaryProof: pp,
              phoneNumber: op
            } : {
              sessionInfo: gp,
              code: Zp
            }
          }
          toJSON() {
            const pp = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (pp.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (pp.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (pp.verificationCode = this.params.verificationCode), this.params.verificationId && (pp.verificationId = this.params.verificationId), pp
          }
          static fromJSON(pp) {
            "string" === typeof pp && (pp = JSON.parse(pp));
            const {
              verificationId: op,
              verificationCode: gp,
              phoneNumber: Zp,
              temporaryProof: Tp
            } = pp;
            return gp || op || Zp || Tp ? new No({
              verificationId: op,
              verificationCode: gp,
              phoneNumber: Zp,
              temporaryProof: Tp
            }) : null
          }
        }
        class pg {
          constructor(pp) {
            var op, gp, Tp, zp, Op, Dp;
            const ap = (0, Zp.cb)((0, Zp.w)(pp)),
              Bp = null !== (op = ap.apiKey) && void 0 !== op ? op : null,
              Ip = null !== (gp = ap.oobCode) && void 0 !== gp ? gp : null,
              lp = function(pp) {
                switch (pp) {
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
              }(null !== (Tp = ap.mode) && void 0 !== Tp ? Tp : null);
            Ap(Bp && Ip && lp, "argument-error"), this.apiKey = Bp, this.operation = lp, this.code = Ip, this.continueUrl = null !== (zp = ap.continueUrl) && void 0 !== zp ? zp : null, this.languageCode = null !== (Op = ap.languageCode) && void 0 !== Op ? Op : null, this.tenantId = null !== (Dp = ap.tenantId) && void 0 !== Dp ? Dp : null
          }
          static parseLink(pp) {
            const op = function(pp) {
              const op = (0, Zp.cb)((0, Zp.w)(pp)).link,
                gp = op ? (0, Zp.cb)((0, Zp.w)(op)).deep_link_id : null,
                Tp = (0, Zp.cb)((0, Zp.w)(pp)).deep_link_id;
              return (Tp ? (0, Zp.cb)((0, Zp.w)(Tp)).link : null) || Tp || gp || op || pp
            }(pp);
            try {
              return new pg(op)
            } catch (gp) {
              return null
            }
          }
        }

        function og(pp) {
          return pg.parseLink(pp)
        }
        class gg {
          constructor() {
            this.providerId = gg.PROVIDER_ID
          }
          static credential(pp, op) {
            return to._fromEmailAndPassword(pp, op)
          }
          static credentialWithLink(pp, op) {
            const gp = pg.parseLink(op);
            return Ap(gp, "argument-error"), to._fromEmailAndCode(pp, gp.code, gp.tenantId)
          }
        }
        gg.PROVIDER_ID = "password", gg.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", gg.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Zg {
          constructor(pp) {
            this.providerId = pp, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(pp) {
            this.defaultLanguageCode = pp
          }
          setCustomParameters(pp) {
            return this.customParameters = pp, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Tg extends Zg {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(pp) {
            return this.scopes.includes(pp) || this.scopes.push(pp), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class zg extends Tg {
          static credentialFromJSON(pp) {
            const op = "string" === typeof pp ? JSON.parse(pp) : pp;
            return Ap("providerId" in op && "signInMethod" in op, "argument-error"), fo._fromParams(op)
          }
          credential(pp) {
            return this._credential(Object.assign(Object.assign({}, pp), {
              nonce: pp.rawNonce
            }))
          }
          _credential(pp) {
            return Ap(pp.idToken || pp.accessToken, "argument-error"), fo._fromParams(Object.assign(Object.assign({}, pp), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(pp) {
            return zg.oauthCredentialFromTaggedObject(pp)
          }
          static credentialFromError(pp) {
            return zg.oauthCredentialFromTaggedObject(pp.customData || {})
          }
          static oauthCredentialFromTaggedObject(pp) {
            let {
              _tokenResponse: op
            } = pp;
            if (!op) return null;
            const {
              oauthIdToken: gp,
              oauthAccessToken: Zp,
              oauthTokenSecret: Tp,
              pendingToken: zp,
              nonce: Op,
              providerId: Dp
            } = op;
            if (!Zp && !Tp && !gp && !zp) return null;
            if (!Dp) return null;
            try {
              return new zg(Dp)._credential({
                idToken: gp,
                accessToken: Zp,
                nonce: Op,
                pendingToken: zp
              })
            } catch (ap) {
              return null
            }
          }
        }
        class Og extends Tg {
          constructor() {
            super("facebook.com")
          }
          static credential(pp) {
            return fo._fromParams({
              providerId: Og.PROVIDER_ID,
              signInMethod: Og.FACEBOOK_SIGN_IN_METHOD,
              accessToken: pp
            })
          }
          static credentialFromResult(pp) {
            return Og.credentialFromTaggedObject(pp)
          }
          static credentialFromError(pp) {
            return Og.credentialFromTaggedObject(pp.customData || {})
          }
          static credentialFromTaggedObject(pp) {
            let {
              _tokenResponse: op
            } = pp;
            if (!op || !("oauthAccessToken" in op)) return null;
            if (!op.oauthAccessToken) return null;
            try {
              return Og.credential(op.oauthAccessToken)
            } catch (gp) {
              return null
            }
          }
        }
        Og.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Og.PROVIDER_ID = "facebook.com";
        class Dg extends Tg {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(pp, op) {
            return fo._fromParams({
              providerId: Dg.PROVIDER_ID,
              signInMethod: Dg.GOOGLE_SIGN_IN_METHOD,
              idToken: pp,
              accessToken: op
            })
          }
          static credentialFromResult(pp) {
            return Dg.credentialFromTaggedObject(pp)
          }
          static credentialFromError(pp) {
            return Dg.credentialFromTaggedObject(pp.customData || {})
          }
          static credentialFromTaggedObject(pp) {
            let {
              _tokenResponse: op
            } = pp;
            if (!op) return null;
            const {
              oauthIdToken: gp,
              oauthAccessToken: Zp
            } = op;
            if (!gp && !Zp) return null;
            try {
              return Dg.credential(gp, Zp)
            } catch (Tp) {
              return null
            }
          }
        }
        Dg.GOOGLE_SIGN_IN_METHOD = "google.com", Dg.PROVIDER_ID = "google.com";
        class ag extends Tg {
          constructor() {
            super("github.com")
          }
          static credential(pp) {
            return fo._fromParams({
              providerId: ag.PROVIDER_ID,
              signInMethod: ag.GITHUB_SIGN_IN_METHOD,
              accessToken: pp
            })
          }
          static credentialFromResult(pp) {
            return ag.credentialFromTaggedObject(pp)
          }
          static credentialFromError(pp) {
            return ag.credentialFromTaggedObject(pp.customData || {})
          }
          static credentialFromTaggedObject(pp) {
            let {
              _tokenResponse: op
            } = pp;
            if (!op || !("oauthAccessToken" in op)) return null;
            if (!op.oauthAccessToken) return null;
            try {
              return ag.credential(op.oauthAccessToken)
            } catch (gp) {
              return null
            }
          }
        }
        ag.GITHUB_SIGN_IN_METHOD = "github.com", ag.PROVIDER_ID = "github.com";
        class Bg extends Ho {
          constructor(pp, op) {
            super(pp, pp), this.pendingToken = op
          }
          _getIdTokenResponse(pp) {
            return eo(pp, this.buildRequest())
          }
          _linkToIdToken(pp, op) {
            const gp = this.buildRequest();
            return gp.idToken = op, eo(pp, gp)
          }
          _getReauthenticationResolver(pp) {
            const op = this.buildRequest();
            return op.autoCreate = !1, eo(pp, op)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(pp) {
            const op = "string" === typeof pp ? JSON.parse(pp) : pp,
              {
                providerId: gp,
                signInMethod: Zp,
                pendingToken: Tp
              } = op;
            return gp && Zp && Tp && gp === Zp ? new Bg(gp, Tp) : null
          }
          static _create(pp, op) {
            return new Bg(pp, op)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class Ig extends Zg {
          constructor(pp) {
            Ap(pp.startsWith("saml."), "argument-error"), super(pp)
          }
          static credentialFromResult(pp) {
            return Ig.samlCredentialFromTaggedObject(pp)
          }
          static credentialFromError(pp) {
            return Ig.samlCredentialFromTaggedObject(pp.customData || {})
          }
          static credentialFromJSON(pp) {
            const op = Bg.fromJSON(pp);
            return Ap(op, "argument-error"), op
          }
          static samlCredentialFromTaggedObject(pp) {
            let {
              _tokenResponse: op
            } = pp;
            if (!op) return null;
            const {
              pendingToken: gp,
              providerId: Zp
            } = op;
            if (!gp || !Zp) return null;
            try {
              return Bg._create(Zp, gp)
            } catch (Tp) {
              return null
            }
          }
        }
        class lg extends Tg {
          constructor() {
            super("twitter.com")
          }
          static credential(pp, op) {
            return fo._fromParams({
              providerId: lg.PROVIDER_ID,
              signInMethod: lg.TWITTER_SIGN_IN_METHOD,
              oauthToken: pp,
              oauthTokenSecret: op
            })
          }
          static credentialFromResult(pp) {
            return lg.credentialFromTaggedObject(pp)
          }
          static credentialFromError(pp) {
            return lg.credentialFromTaggedObject(pp.customData || {})
          }
          static credentialFromTaggedObject(pp) {
            let {
              _tokenResponse: op
            } = pp;
            if (!op) return null;
            const {
              oauthAccessToken: gp,
              oauthTokenSecret: Zp
            } = op;
            if (!gp || !Zp) return null;
            try {
              return lg.credential(gp, Zp)
            } catch (Tp) {
              return null
            }
          }
        }
        async function bg(pp, op) {
          return Pp(pp, "POST", "/v1/accounts:signUp", cp(pp, op))
        }
        lg.TWITTER_SIGN_IN_METHOD = "twitter.com", lg.PROVIDER_ID = "twitter.com";
        class jg {
          constructor(pp) {
            this.user = pp.user, this.providerId = pp.providerId, this._tokenResponse = pp._tokenResponse, this.operationType = pp.operationType
          }
          static async _fromIdTokenResponse(pp, op, gp) {
            let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Tp = await To._fromIdTokenResponse(pp, gp, Zp),
              zp = qg(gp);
            return new jg({
              user: Tp,
              providerId: zp,
              _tokenResponse: gp,
              operationType: op
            })
          }
          static async _forOperation(pp, op, gp) {
            await pp._updateTokensIfNecessary(gp, !0);
            const Zp = qg(gp);
            return new jg({
              user: pp,
              providerId: Zp,
              _tokenResponse: gp,
              operationType: op
            })
          }
        }

        function qg(pp) {
          return pp.providerId ? pp.providerId : "phoneNumber" in pp ? "phone" : null
        }
        async function Cg(pp) {
          var op;
          const gp = mo(pp);
          if (await gp._initializationPromise, null === (op = gp.currentUser) || void 0 === op ? void 0 : op.isAnonymous) return new jg({
            user: gp.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Zp = await bg(gp, {
              returnSecureToken: !0
            }),
            Tp = await jg._fromIdTokenResponse(gp, "signIn", Zp, !0);
          return await gp._updateCurrentUser(Tp.user), Tp
        }
        class ig extends Zp.h {
          constructor(pp, op, gp, Zp) {
            var Tp;
            super(op.code, op.message), this.operationType = gp, this.user = Zp, Object.setPrototypeOf(this, ig.prototype), this.customData = {
              appName: pp.name,
              tenantId: null !== (Tp = pp.tenantId) && void 0 !== Tp ? Tp : void 0,
              _serverResponse: op.customData._serverResponse,
              operationType: gp
            }
          }
          static _fromErrorAndOperation(pp, op, gp, Zp) {
            return new ig(pp, op, gp, Zp)
          }
        }

        function Ug(pp, op, gp, Zp) {
          return ("reauthenticate" === op ? gp._getReauthenticationResolver(pp) : gp._getIdTokenResponse(pp)).catch((gp => {
            if ("auth/multi-factor-auth-required" === gp.code) throw ig._fromErrorAndOperation(pp, gp, op, Zp);
            throw gp
          }))
        }

        function rg(pp) {
          return new Set(pp.map((pp => {
            let {
              providerId: op
            } = pp;
            return op
          })).filter((pp => !!pp)))
        }
        async function dg(pp, op) {
          const gp = (0, Zp.G)(pp);
          await vg(!0, gp, op);
          const {
            providerUserInfo: Tp
          } = await async function(pp, op) {
            return Gp(pp, "POST", "/v1/accounts:update", op)
          }(gp.auth, {
            idToken: await gp.getIdToken(),
            deleteProvider: [op]
          }), zp = rg(Tp || []);
          return gp.providerData = gp.providerData.filter((pp => zp.has(pp.providerId))), zp.has("phone") || (gp.phoneNumber = null), await gp.auth._persistUserIfCurrent(gp), gp
        }
        async function Vg(pp, op) {
          let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Zp = await fp(pp, op._linkToIdToken(pp.auth, await pp.getIdToken()), gp);
          return jg._forOperation(pp, "link", Zp)
        }
        async function vg(pp, op, gp) {
          await po(op);
          const Zp = !1 === pp ? "provider-already-linked" : "no-such-provider";
          Ap(rg(op.providerData).has(gp) === pp, op.auth, Zp)
        }
        async function Sg(pp, op) {
          let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Zp
          } = pp, Tp = "reauthenticate";
          try {
            const zp = await fp(pp, Ug(Zp, Tp, op, pp), gp);
            Ap(zp.idToken, Zp, "internal-error");
            const Op = ep(zp.idToken);
            Ap(Op, Zp, "internal-error");
            const {
              sub: Dp
            } = Op;
            return Ap(pp.uid === Dp, Zp, "user-mismatch"), jg._forOperation(pp, Tp, zp)
          } catch (zp) {
            throw "auth/user-not-found" === (null === zp || void 0 === zp ? void 0 : zp.code) && Vp(Zp, "user-mismatch"), zp
          }
        }
        async function Rg(pp, op) {
          let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Zp = "signIn",
            Tp = await Ug(pp, Zp, op),
            zp = await jg._fromIdTokenResponse(pp, Zp, Tp);
          return gp || await pp._updateCurrentUser(zp.user), zp
        }
        async function Fg(pp, op) {
          return Rg(mo(pp), op)
        }
        async function Ag(pp, op) {
          const gp = (0, Zp.G)(pp);
          return await vg(!1, gp, op.providerId), Vg(gp, op)
        }
        async function yg(pp, op) {
          return Sg((0, Zp.G)(pp), op)
        }
        async function sg(pp, op) {
          const gp = mo(pp),
            Zp = await async function(pp, op) {
              return Pp(pp, "POST", "/v1/accounts:signInWithCustomToken", cp(pp, op))
            }(gp, {
              token: op,
              returnSecureToken: !0
            }), Tp = await jg._fromIdTokenResponse(gp, "signIn", Zp);
          return await gp._updateCurrentUser(Tp.user), Tp
        }
        class Jg {
          constructor(pp, op) {
            this.factorId = pp, this.uid = op.mfaEnrollmentId, this.enrollmentTime = new Date(op.enrolledAt).toUTCString(), this.displayName = op.displayName
          }
          static _fromServerResponse(pp, op) {
            return "phoneInfo" in op ? Lg._fromServerResponse(pp, op) : "totpInfo" in op ? kg._fromServerResponse(pp, op) : Vp(pp, "internal-error")
          }
        }
        class Lg extends Jg {
          constructor(pp) {
            super("phone", pp), this.phoneNumber = pp.phoneInfo
          }
          static _fromServerResponse(pp, op) {
            return new Lg(op)
          }
        }
        class kg extends Jg {
          constructor(pp) {
            super("totp", pp)
          }
          static _fromServerResponse(pp, op) {
            return new kg(op)
          }
        }

        function Mg(pp, op, gp) {
          var Zp;
          Ap((null === (Zp = gp.url) || void 0 === Zp ? void 0 : Zp.length) > 0, pp, "invalid-continue-uri"), Ap("undefined" === typeof gp.dynamicLinkDomain || gp.dynamicLinkDomain.length > 0, pp, "invalid-dynamic-link-domain"), op.continueUrl = gp.url, op.dynamicLinkDomain = gp.dynamicLinkDomain, op.canHandleCodeInApp = gp.handleCodeInApp, gp.iOS && (Ap(gp.iOS.bundleId.length > 0, pp, "missing-ios-bundle-id"), op.iOSBundleId = gp.iOS.bundleId), gp.android && (Ap(gp.android.packageName.length > 0, pp, "missing-android-pkg-name"), op.androidInstallApp = gp.android.installApp, op.androidMinimumVersionCode = gp.android.minimumVersion, op.androidPackageName = gp.android.packageName)
        }
        async function ng(pp, op, gp) {
          var Zp;
          const Tp = mo(pp),
            zp = {
              requestType: "PASSWORD_RESET",
              email: op,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Zp = Tp._getRecaptchaConfig()) || void 0 === Zp ? void 0 : Zp.emailPasswordEnabled) {
            const pp = await Mo(Tp, zp, "getOobCode", !0);
            gp && Mg(Tp, pp, gp), await Eo(Tp, pp)
          } else gp && Mg(Tp, zp, gp), await Eo(Tp, zp).catch((async pp => {
            if ("auth/missing-recaptcha-token" !== pp.code) return Promise.reject(pp);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const pp = await Mo(Tp, zp, "getOobCode", !0);
              gp && Mg(Tp, pp, gp), await Eo(Tp, pp)
            }
          }))
        }
        async function Xg(pp, op, gp) {
          await uo((0, Zp.G)(pp), {
            oobCode: op,
            newPassword: gp
          })
        }
        async function mg(pp, op) {
          await async function(pp, op) {
            return Gp(pp, "POST", "/v1/accounts:update", cp(pp, op))
          }((0, Zp.G)(pp), {
            oobCode: op
          })
        }
        async function Wg(pp, op) {
          const gp = (0, Zp.G)(pp),
            Tp = await uo(gp, {
              oobCode: op
            }),
            zp = Tp.requestType;
          switch (Ap(zp, gp, "internal-error"), zp) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              Ap(Tp.newEmail, gp, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              Ap(Tp.mfaInfo, gp, "internal-error");
            default:
              Ap(Tp.email, gp, "internal-error")
          }
          let Op = null;
          return Tp.mfaInfo && (Op = Jg._fromServerResponse(mo(gp), Tp.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Tp.requestType ? Tp.newEmail : Tp.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Tp.requestType ? Tp.email : Tp.newEmail) || null,
              multiFactorInfo: Op
            },
            operation: zp
          }
        }
        async function cg(pp, op) {
          const {
            data: gp
          } = await Wg((0, Zp.G)(pp), op);
          return gp.email
        }
        async function Gg(pp, op, gp) {
          var Zp;
          const Tp = mo(pp),
            zp = {
              returnSecureToken: !0,
              email: op,
              password: gp,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Op;
          if (null === (Zp = Tp._getRecaptchaConfig()) || void 0 === Zp ? void 0 : Zp.emailPasswordEnabled) {
            const pp = await Mo(Tp, zp, "signUpPassword");
            Op = bg(Tp, pp)
          } else Op = bg(Tp, zp).catch((async pp => {
            if ("auth/missing-recaptcha-token" === pp.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const pp = await Mo(Tp, zp, "signUpPassword");
              return bg(Tp, pp)
            }
            return Promise.reject(pp)
          }));
          const Dp = await Op.catch((pp => Promise.reject(pp))),
            ap = await jg._fromIdTokenResponse(Tp, "signIn", Dp);
          return await Tp._updateCurrentUser(ap.user), ap
        }

        function wg(pp, op, gp) {
          return Fg((0, Zp.G)(pp), gg.credential(op, gp))
        }
        async function Pg(pp, op, gp) {
          var Zp;
          const Tp = mo(pp),
            zp = {
              requestType: "EMAIL_SIGNIN",
              email: op,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Op(pp, op) {
            Ap(op.handleCodeInApp, Tp, "argument-error"), op && Mg(Tp, pp, op)
          }
          if (null === (Zp = Tp._getRecaptchaConfig()) || void 0 === Zp ? void 0 : Zp.emailPasswordEnabled) {
            const pp = await Mo(Tp, zp, "getOobCode", !0);
            Op(pp, gp), await ho(Tp, pp)
          } else Op(zp, gp), await ho(Tp, zp).catch((async pp => {
            if ("auth/missing-recaptcha-token" !== pp.code) return Promise.reject(pp);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const pp = await Mo(Tp, zp, "getOobCode", !0);
              Op(pp, gp), await ho(Tp, pp)
            }
          }))
        }

        function Hg(pp, op) {
          const gp = pg.parseLink(op);
          return "EMAIL_SIGNIN" === (null === gp || void 0 === gp ? void 0 : gp.operation)
        }
        async function ug(pp, op, gp) {
          const Tp = (0, Zp.G)(pp),
            zp = gg.credentialWithLink(op, gp || Jp());
          return Ap(zp._tenantId === (Tp.tenantId || null), Tp, "tenant-id-mismatch"), Fg(Tp, zp)
        }
        async function Yg(pp, op) {
          const gp = {
              identifier: op,
              continueUri: Lp() ? Jp() : "http://localhost"
            },
            {
              signinMethods: Tp
            } = await async function(pp, op) {
              return Gp(pp, "POST", "/v1/accounts:createAuthUri", cp(pp, op))
            }((0, Zp.G)(pp), gp);
          return Tp || []
        }
        async function xg(pp, op) {
          const gp = (0, Zp.G)(pp),
            Tp = {
              requestType: "VERIFY_EMAIL",
              idToken: await pp.getIdToken()
            };
          op && Mg(gp.auth, Tp, op);
          const {
            email: zp
          } = await async function(pp, op) {
            return Qo(pp, op)
          }(gp.auth, Tp);
          zp !== pp.email && await pp.reload()
        }
        async function Qg(pp, op, gp) {
          const Tp = (0, Zp.G)(pp),
            zp = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await pp.getIdToken(),
              newEmail: op
            };
          gp && Mg(Tp.auth, zp, gp);
          const {
            email: Op
          } = await async function(pp, op) {
            return Qo(pp, op)
          }(Tp.auth, zp);
          Op !== pp.email && await pp.reload()
        }
        async function Eg(pp, op) {
          let {
            displayName: gp,
            photoURL: Tp
          } = op;
          if (void 0 === gp && void 0 === Tp) return;
          const zp = (0, Zp.G)(pp),
            Op = {
              idToken: await zp.getIdToken(),
              displayName: gp,
              photoUrl: Tp,
              returnSecureToken: !0
            },
            Dp = await fp(zp, async function(pp, op) {
              return Gp(pp, "POST", "/v1/accounts:update", op)
            }(zp.auth, Op));
          zp.displayName = Dp.displayName || null, zp.photoURL = Dp.photoUrl || null;
          const ap = zp.providerData.find((pp => {
            let {
              providerId: op
            } = pp;
            return "password" === op
          }));
          ap && (ap.displayName = zp.displayName, ap.photoURL = zp.photoURL), await zp._updateTokensIfNecessary(Dp)
        }

        function hg(pp, op) {
          return eg((0, Zp.G)(pp), op, null)
        }

        function tg(pp, op) {
          return eg((0, Zp.G)(pp), null, op)
        }
        async function eg(pp, op, gp) {
          const {
            auth: Zp
          } = pp, Tp = {
            idToken: await pp.getIdToken(),
            returnSecureToken: !0
          };
          op && (Tp.email = op), gp && (Tp.password = gp);
          const zp = await fp(pp, Yo(Zp, Tp));
          await pp._updateTokensIfNecessary(zp, !0)
        }
        class fg {
          constructor(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = pp, this.providerId = op, this.profile = gp
          }
        }
        class Kg extends fg {
          constructor(pp, op, gp, Zp) {
            super(pp, op, gp), this.username = Zp
          }
        }
        class Ng extends fg {
          constructor(pp, op) {
            super(pp, "facebook.com", op)
          }
        }
        class pZ extends Kg {
          constructor(pp, op) {
            super(pp, "github.com", op, "string" === typeof(null === op || void 0 === op ? void 0 : op.login) ? null === op || void 0 === op ? void 0 : op.login : null)
          }
        }
        class oZ extends fg {
          constructor(pp, op) {
            super(pp, "google.com", op)
          }
        }
        class gZ extends Kg {
          constructor(pp, op, gp) {
            super(pp, "twitter.com", op, gp)
          }
        }

        function ZZ(pp) {
          const {
            user: op,
            _tokenResponse: gp
          } = pp;
          return op.isAnonymous && !gp ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(pp) {
            var op, gp;
            if (!pp) return null;
            const {
              providerId: Zp
            } = pp, Tp = pp.rawUserInfo ? JSON.parse(pp.rawUserInfo) : {}, zp = pp.isNewUser || "identitytoolkit#SignupNewUserResponse" === pp.kind;
            if (!Zp && (null === pp || void 0 === pp ? void 0 : pp.idToken)) {
              const Zp = null === (gp = null === (op = ep(pp.idToken)) || void 0 === op ? void 0 : op.firebase) || void 0 === gp ? void 0 : gp.sign_in_provider;
              if (Zp) return new fg(zp, "anonymous" !== Zp && "custom" !== Zp ? Zp : null)
            }
            if (!Zp) return null;
            switch (Zp) {
              case "facebook.com":
                return new Ng(zp, Tp);
              case "github.com":
                return new pZ(zp, Tp);
              case "google.com":
                return new oZ(zp, Tp);
              case "twitter.com":
                return new gZ(zp, Tp, pp.screenName || null);
              case "custom":
              case "anonymous":
                return new fg(zp, null);
              default:
                return new fg(zp, Zp, Tp)
            }
          }(gp)
        }

        function TZ(pp, op) {
          return (0, Zp.G)(pp).setPersistence(op)
        }

        function zZ(pp) {
          return mo(pp).initializeRecaptchaConfig()
        }

        function OZ(pp, op, gp, Tp) {
          return (0, Zp.G)(pp).onIdTokenChanged(op, gp, Tp)
        }

        function DZ(pp, op, gp) {
          return (0, Zp.G)(pp).beforeAuthStateChanged(op, gp)
        }

        function aZ(pp, op, gp, Tp) {
          return (0, Zp.G)(pp).onAuthStateChanged(op, gp, Tp)
        }

        function BZ(pp) {
          (0, Zp.G)(pp).useDeviceLanguage()
        }

        function IZ(pp, op) {
          return (0, Zp.G)(pp).updateCurrentUser(op)
        }

        function lZ(pp) {
          return (0, Zp.G)(pp).signOut()
        }
        async function bZ(pp) {
          return (0, Zp.G)(pp).delete()
        }
        class jZ {
          constructor(pp, op, gp) {
            this.type = pp, this.credential = op, this.auth = gp
          }
          static _fromIdtoken(pp, op) {
            return new jZ("enroll", pp, op)
          }
          static _fromMfaPendingCredential(pp) {
            return new jZ("signin", pp)
          }
          toJSON() {
            const pp = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [pp]: this.credential
              }
            }
          }
          static fromJSON(pp) {
            var op, gp;
            if (null === pp || void 0 === pp ? void 0 : pp.multiFactorSession) {
              if (null === (op = pp.multiFactorSession) || void 0 === op ? void 0 : op.pendingCredential) return jZ._fromMfaPendingCredential(pp.multiFactorSession.pendingCredential);
              if (null === (gp = pp.multiFactorSession) || void 0 === gp ? void 0 : gp.idToken) return jZ._fromIdtoken(pp.multiFactorSession.idToken)
            }
            return null
          }
        }
        class qZ {
          constructor(pp, op, gp) {
            this.session = pp, this.hints = op, this.signInResolver = gp
          }
          static _fromError(pp, op) {
            const gp = mo(pp),
              Zp = op.customData._serverResponse,
              Tp = (Zp.mfaInfo || []).map((pp => Jg._fromServerResponse(gp, pp)));
            Ap(Zp.mfaPendingCredential, gp, "internal-error");
            const zp = jZ._fromMfaPendingCredential(Zp.mfaPendingCredential);
            return new qZ(zp, Tp, (async pp => {
              const Tp = await pp._process(gp, zp);
              delete Zp.mfaInfo, delete Zp.mfaPendingCredential;
              const Op = Object.assign(Object.assign({}, Zp), {
                idToken: Tp.idToken,
                refreshToken: Tp.refreshToken
              });
              switch (op.operationType) {
                case "signIn":
                  const pp = await jg._fromIdTokenResponse(gp, op.operationType, Op);
                  return await gp._updateCurrentUser(pp.user), pp;
                case "reauthenticate":
                  return Ap(op.user, gp, "internal-error"), jg._forOperation(op.user, op.operationType, Op);
                default:
                  Vp(gp, "internal-error")
              }
            }))
          }
          async resolveSignIn(pp) {
            const op = pp;
            return this.signInResolver(op)
          }
        }

        function CZ(pp, op) {
          var gp;
          const Tp = (0, Zp.G)(pp),
            zp = op;
          return Ap(op.customData.operationType, Tp, "argument-error"), Ap(null === (gp = zp.customData._serverResponse) || void 0 === gp ? void 0 : gp.mfaPendingCredential, Tp, "argument-error"), qZ._fromError(Tp, zp)
        }
        class iZ {
          constructor(pp) {
            this.user = pp, this.enrolledFactors = [], pp._onReload((op => {
              op.mfaInfo && (this.enrolledFactors = op.mfaInfo.map((op => Jg._fromServerResponse(pp.auth, op))))
            }))
          }
          static _fromUser(pp) {
            return new iZ(pp)
          }
          async getSession() {
            return jZ._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(pp, op) {
            const gp = pp,
              Zp = await this.getSession(),
              Tp = await fp(this.user, gp._process(this.user.auth, Zp, op));
            return await this.user._updateTokensIfNecessary(Tp), this.user.reload()
          }
          async unenroll(pp) {
            const op = "string" === typeof pp ? pp : pp.uid,
              gp = await this.user.getIdToken();
            try {
              const pp = await fp(this.user, (Zp = this.user.auth, Tp = {
                idToken: gp,
                mfaEnrollmentId: op
              }, Gp(Zp, "POST", "/v2/accounts/mfaEnrollment:withdraw", cp(Zp, Tp))));
              this.enrolledFactors = this.enrolledFactors.filter((pp => {
                let {
                  uid: gp
                } = pp;
                return gp !== op
              })), await this.user._updateTokensIfNecessary(pp), await this.user.reload()
            } catch (zp) {
              throw zp
            }
            var Zp, Tp
          }
        }
        const UZ = new WeakMap;

        function rZ(pp) {
          const op = (0, Zp.G)(pp);
          return UZ.has(op) || UZ.set(op, iZ._fromUser(op)), UZ.get(op)
        }
        const dZ = "__sak";
        class VZ {
          constructor(pp, op) {
            this.storageRetriever = pp, this.type = op
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(dZ, "1"), this.storage.removeItem(dZ), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (pp) {
              return Promise.resolve(!1)
            }
          }
          _set(pp, op) {
            return this.storage.setItem(pp, JSON.stringify(op)), Promise.resolve()
          }
          _get(pp) {
            const op = this.storage.getItem(pp);
            return Promise.resolve(op ? JSON.parse(op) : null)
          }
          _remove(pp) {
            return this.storage.removeItem(pp), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class vZ extends VZ {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (pp, op) => this.onStorageEvent(pp, op), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const pp = (0, Zp.K)();
              return qo(pp) || vo(pp)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (pp) {
                return !1
              }
            }(), this.fallbackToPolling = So(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(pp) {
            for (const op of Object.keys(this.listeners)) {
              const gp = this.storage.getItem(op),
                Zp = this.localCache[op];
              gp !== Zp && pp(op, Zp, gp)
            }
          }
          onStorageEvent(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!pp.key) return void this.forAllChangedKeys(((pp, op, gp) => {
              this.notifyListeners(pp, gp)
            }));
            const gp = pp.key;
            if (op ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Zp = this.storage.getItem(gp);
              if (pp.newValue !== Zp) null !== pp.newValue ? this.storage.setItem(gp, pp.newValue) : this.storage.removeItem(gp);
              else if (this.localCache[gp] === pp.newValue && !op) return
            }
            const Tp = () => {
                const pp = this.storage.getItem(gp);
                (op || this.localCache[gp] !== pp) && this.notifyListeners(gp, pp)
              },
              zp = this.storage.getItem(gp);
            (0, Zp.S)() && 10 === document.documentMode && zp !== pp.newValue && pp.newValue !== pp.oldValue ? setTimeout(Tp, 10) : Tp()
          }
          notifyListeners(pp, op) {
            this.localCache[pp] = op;
            const gp = this.listeners[pp];
            if (gp)
              for (const Zp of Array.from(gp)) Zp(op ? JSON.parse(op) : op)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((pp, op, gp) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: pp,
                  oldValue: op,
                  newValue: gp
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
          _addListener(pp, op) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[pp] || (this.listeners[pp] = new Set, this.localCache[pp] = this.storage.getItem(pp)), this.listeners[pp].add(op)
          }
          _removeListener(pp, op) {
            this.listeners[pp] && (this.listeners[pp].delete(op), 0 === this.listeners[pp].size && delete this.listeners[pp]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(pp, op) {
            await super._set(pp, op), this.localCache[pp] = JSON.stringify(op)
          }
          async _get(pp) {
            const op = await super._get(pp);
            return this.localCache[pp] = JSON.stringify(op), op
          }
          async _remove(pp) {
            await super._remove(pp), delete this.localCache[pp]
          }
        }
        vZ.type = "LOCAL";
        const SZ = vZ;
        class RZ extends VZ {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(pp, op) {}
          _removeListener(pp, op) {}
        }
        RZ.type = "SESSION";
        const FZ = RZ;
        class AZ {
          constructor(pp) {
            this.eventTarget = pp, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(pp) {
            const op = this.receivers.find((op => op.isListeningto(pp)));
            if (op) return op;
            const gp = new AZ(pp);
            return this.receivers.push(gp), gp
          }
          isListeningto(pp) {
            return this.eventTarget === pp
          }
          async handleEvent(pp) {
            const op = pp,
              {
                eventId: gp,
                eventType: Zp,
                data: Tp
              } = op.data,
              zp = this.handlersMap[Zp];
            if (!(null === zp || void 0 === zp ? void 0 : zp.size)) return;
            op.ports[0].postMessage({
              status: "ack",
              eventId: gp,
              eventType: Zp
            });
            const Op = Array.from(zp).map((async pp => pp(op.origin, Tp))),
              Dp = await
            function(pp) {
              return Promise.all(pp.map((async pp => {
                try {
                  return {
                    fulfilled: !0,
                    value: await pp
                  }
                } catch (op) {
                  return {
                    fulfilled: !1,
                    reason: op
                  }
                }
              })))
            }(Op);
            op.ports[0].postMessage({
              status: "done",
              eventId: gp,
              eventType: Zp,
              response: Dp
            })
          }
          _subscribe(pp, op) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[pp] || (this.handlersMap[pp] = new Set), this.handlersMap[pp].add(op)
          }
          _unsubscribe(pp, op) {
            this.handlersMap[pp] && op && this.handlersMap[pp].delete(op), op && 0 !== this.handlersMap[pp].size || delete this.handlersMap[pp], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function yZ() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            gp = "";
          for (let Zp = 0; Zp < op; Zp++) gp += Math.floor(10 * Math.random());
          return pp + gp
        }
        AZ.receivers = [];
        class sZ {
          constructor(pp) {
            this.target = pp, this.handlers = new Set
          }
          removeMessageHandler(pp) {
            pp.messageChannel && (pp.messageChannel.port1.removeEventListener("message", pp.hl), pp.messageChannel.port1.close()), this.handlers.delete(pp)
          }
          async _send(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Zp = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Zp) throw new Error("connection_unavailable");
            let Tp, zp;
            return new Promise(((Op, Dp) => {
              const ap = yZ("", 20);
              Zp.port1.start();
              const Bp = setTimeout((() => {
                Dp(new Error("unsupported_event"))
              }), gp);
              zp = {
                messageChannel: Zp,
                hl(pp) {
                  const op = pp;
                  if (op.data.eventId === ap) switch (op.data.status) {
                    case "ack":
                      clearTimeout(Bp), Tp = setTimeout((() => {
                        Dp(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Tp), Op(op.data.response);
                      break;
                    default:
                      clearTimeout(Bp), clearTimeout(Tp), Dp(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(zp), Zp.port1.addEventListener("message", zp.hl), this.target.postMessage({
                eventType: pp,
                eventId: ap,
                data: op
              }, [Zp.port2])
            })).finally((() => {
              zp && this.removeMessageHandler(zp)
            }))
          }
        }

        function JZ() {
          return window
        }

        function LZ() {
          return "undefined" !== typeof JZ().WorkerGlobalScope && "function" === typeof JZ().importScripts
        }
        const kZ = "firebaseLocalStorageDb",
          MZ = "firebaseLocalStorage",
          nZ = "fbase_key";
        class XZ {
          constructor(pp) {
            this.request = pp
          }
          toPromise() {
            return new Promise(((pp, op) => {
              this.request.addEventListener("success", (() => {
                pp(this.request.result)
              })), this.request.addEventListener("error", (() => {
                op(this.request.error)
              }))
            }))
          }
        }

        function mZ(pp, op) {
          return pp.transaction([MZ], op ? "readwrite" : "readonly").objectStore(MZ)
        }

        function WZ() {
          const pp = indexedDB.open(kZ, 1);
          return new Promise(((op, gp) => {
            pp.addEventListener("error", (() => {
              gp(pp.error)
            })), pp.addEventListener("upgradeneeded", (() => {
              const op = pp.result;
              try {
                op.createObjectStore(MZ, {
                  keyPath: nZ
                })
              } catch (Zp) {
                gp(Zp)
              }
            })), pp.addEventListener("success", (async () => {
              const gp = pp.result;
              gp.objectStoreNames.contains(MZ) ? op(gp) : (gp.close(), await
                function() {
                  const pp = indexedDB.deleteDatabase(kZ);
                  return new XZ(pp).toPromise()
                }(), op(await WZ()))
            }))
          }))
        }
        async function cZ(pp, op, gp) {
          const Zp = mZ(pp, !0).put({
            [nZ]: op,
            value: gp
          });
          return new XZ(Zp).toPromise()
        }

        function GZ(pp, op) {
          const gp = mZ(pp, !0).delete(op);
          return new XZ(gp).toPromise()
        }
        class wZ {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await WZ()), this.db
          }
          async _withRetries(pp) {
            let op = 0;
            for (;;) try {
              const op = await this._openDb();
              return await pp(op)
            } catch (gp) {
              if (op++ > 3) throw gp;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return LZ() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = AZ._getInstance(LZ() ? self : null), this.receiver._subscribe("keyChanged", (async (pp, op) => ({
              keyProcessed: (await this._poll()).includes(op.key)
            }))), this.receiver._subscribe("ping", (async (pp, op) => ["keyChanged"]))
          }
          async initializeSender() {
            var pp, op;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (pp) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new sZ(this.activeServiceWorker);
            const gp = await this.sender._send("ping", {}, 800);
            gp && (null === (pp = gp[0]) || void 0 === pp ? void 0 : pp.fulfilled) && (null === (op = gp[0]) || void 0 === op ? void 0 : op.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(pp) {
            if (this.sender && this.activeServiceWorker && function() {
                var pp;
                return (null === (pp = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === pp ? void 0 : pp.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: pp
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (op) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const pp = await WZ();
              return await cZ(pp, dZ, "1"), await GZ(pp, dZ), !0
            } catch (pp) {}
            return !1
          }
          async _withPendingWrite(pp) {
            this.pendingWrites++;
            try {
              await pp()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(pp, op) {
            return this._withPendingWrite((async () => (await this._withRetries((gp => cZ(gp, pp, op))), this.localCache[pp] = op, this.notifyServiceWorker(pp))))
          }
          async _get(pp) {
            const op = await this._withRetries((op => async function(pp, op) {
              const gp = mZ(pp, !1).get(op),
                Zp = await new XZ(gp).toPromise();
              return void 0 === Zp ? null : Zp.value
            }(op, pp)));
            return this.localCache[pp] = op, op
          }
          async _remove(pp) {
            return this._withPendingWrite((async () => (await this._withRetries((op => GZ(op, pp))), delete this.localCache[pp], this.notifyServiceWorker(pp))))
          }
          async _poll() {
            const pp = await this._withRetries((pp => {
              const op = mZ(pp, !1).getAll();
              return new XZ(op).toPromise()
            }));
            if (!pp) return [];
            if (0 !== this.pendingWrites) return [];
            const op = [],
              gp = new Set;
            for (const {
                fbase_key: Zp,
                value: Tp
              }
              of pp) gp.add(Zp), JSON.stringify(this.localCache[Zp]) !== JSON.stringify(Tp) && (this.notifyListeners(Zp, Tp), op.push(Zp));
            for (const Zp of Object.keys(this.localCache)) this.localCache[Zp] && !gp.has(Zp) && (this.notifyListeners(Zp, null), op.push(Zp));
            return op
          }
          notifyListeners(pp, op) {
            this.localCache[pp] = op;
            const gp = this.listeners[pp];
            if (gp)
              for (const Zp of Array.from(gp)) Zp(op)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(pp, op) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[pp] || (this.listeners[pp] = new Set, this._get(pp)), this.listeners[pp].add(op)
          }
          _removeListener(pp, op) {
            this.listeners[pp] && (this.listeners[pp].delete(op), 0 === this.listeners[pp].size && delete this.listeners[pp]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        wZ.type = "LOCAL";
        const PZ = wZ;
        const HZ = 1e12;
        class uZ {
          constructor(pp) {
            this.auth = pp, this.counter = HZ, this._widgets = new Map
          }
          render(pp, op) {
            const gp = this.counter;
            return this._widgets.set(gp, new YZ(pp, this.auth.name, op || {})), this.counter++, gp
          }
          reset(pp) {
            var op;
            const gp = pp || HZ;
            null === (op = this._widgets.get(gp)) || void 0 === op || op.delete(), this._widgets.delete(gp)
          }
          getResponse(pp) {
            var op;
            const gp = pp || HZ;
            return (null === (op = this._widgets.get(gp)) || void 0 === op ? void 0 : op.getResponse()) || ""
          }
          async execute(pp) {
            var op;
            const gp = pp || HZ;
            return null === (op = this._widgets.get(gp)) || void 0 === op || op.execute(), ""
          }
        }
        class YZ {
          constructor(pp, op, gp) {
            this.params = gp, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Zp = "string" === typeof pp ? document.getElementById(pp) : pp;
            Ap(Zp, "argument-error", {
              appName: op
            }), this.container = Zp, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(pp) {
                const op = [],
                  gp = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Zp = 0; Zp < pp; Zp++) op.push(gp.charAt(Math.floor(Math.random() * gp.length)));
                return op.join("")
              }(50);
              const {
                callback: pp,
                "expired-callback": op
              } = this.params;
              if (pp) try {
                pp(this.responseToken)
              } catch (gp) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, op) try {
                  op()
                } catch (gp) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const xZ = Lo("rcb"),
          QZ = new Mp(3e4, 6e4);
        class EZ {
          constructor() {
            var pp;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (pp = JZ().grecaptcha) || void 0 === pp ? void 0 : pp.render)
          }
          load(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return Ap(function(pp) {
              return pp.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(pp)
            }(op), pp, "argument-error"), this.shouldResolveImmediately(op) && Ao(JZ().grecaptcha) ? Promise.resolve(JZ().grecaptcha) : new Promise(((gp, Tp) => {
              const zp = JZ().setTimeout((() => {
                Tp(vp(pp, "network-request-failed"))
              }), QZ.get());
              JZ()[xZ] = () => {
                JZ().clearTimeout(zp), delete JZ()[xZ];
                const Zp = JZ().grecaptcha;
                if (!Zp || !Ao(Zp)) return void Tp(vp(pp, "internal-error"));
                const Op = Zp.render;
                Zp.render = (pp, op) => {
                  const gp = Op(pp, op);
                  return this.counter++, gp
                }, this.hostLanguage = op, gp(Zp)
              };
              Jo(`https://www.google.com/recaptcha/api.js??${(0,Zp.eb)({onload:xZ,render:"explicit",hl:op})}`).catch((() => {
                clearTimeout(zp), Tp(vp(pp, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(pp) {
            var op;
            return !!(null === (op = JZ().grecaptcha) || void 0 === op ? void 0 : op.render) && (pp === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class hZ {
          async load(pp) {
            return new uZ(pp)
          }
          clearedOneInstance() {}
        }
        const tZ = "recaptcha",
          eZ = {
            theme: "light",
            type: "image"
          };
        class fZ {
          constructor(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, eZ),
              gp = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = op, this.type = tZ, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = mo(gp), this.isInvisible = "invisible" === this.parameters.size, Ap("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Zp = "string" === typeof pp ? document.getElementById(pp) : pp;
            Ap(Zp, this.auth, "argument-error"), this.container = Zp, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new hZ : new EZ, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const pp = await this.render(),
              op = this.getAssertedRecaptcha(),
              gp = op.getResponse(pp);
            return gp || new Promise((gp => {
              const Zp = pp => {
                pp && (this.tokenChangeListeners.delete(Zp), gp(pp))
              };
              this.tokenChangeListeners.add(Zp), this.isInvisible && op.execute(pp)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (pp) {
              return Promise.reject(pp)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((pp => {
              throw this.renderPromise = null, pp
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((pp => {
              this.container.removeChild(pp)
            }))
          }
          validateStartingState() {
            Ap(!this.parameters.sitekey, this.auth, "argument-error"), Ap(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Ap("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(pp) {
            return op => {
              if (this.tokenChangeListeners.forEach((pp => pp(op))), "function" === typeof pp) pp(op);
              else if ("string" === typeof pp) {
                const gp = JZ()[pp];
                "function" === typeof gp && gp(op)
              }
            }
          }
          assertNotDestroyed() {
            Ap(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let pp = this.container;
              if (!this.isInvisible) {
                const op = document.createElement("div");
                pp.appendChild(op), pp = op
              }
              this.widgetId = this.getAssertedRecaptcha().render(pp, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            Ap(Lp() && !LZ(), this.auth, "internal-error"), await
            function() {
              let pp = null;
              return new Promise((op => {
                "complete" !== document.readyState ? (pp = () => op(), window.addEventListener("load", pp)) : op()
              })).catch((op => {
                throw pp && window.removeEventListener("load", pp), op
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const pp = await async function(pp) {
              return (await Gp(pp, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            Ap(pp, this.auth, "internal-error"), this.parameters.sitekey = pp
          }
          getAssertedRecaptcha() {
            return Ap(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class KZ {
          constructor(pp, op) {
            this.verificationId = pp, this.onConfirmation = op
          }
          confirm(pp) {
            const op = No._fromVerification(this.verificationId, pp);
            return this.onConfirmation(op)
          }
        }
        async function NZ(pp, op, gp) {
          const Tp = mo(pp),
            zp = await gT(Tp, op, (0, Zp.G)(gp));
          return new KZ(zp, (pp => Fg(Tp, pp)))
        }
        async function pT(pp, op, gp) {
          const Tp = (0, Zp.G)(pp);
          await vg(!1, Tp, "phone");
          const zp = await gT(Tp.auth, op, (0, Zp.G)(gp));
          return new KZ(zp, (pp => Ag(Tp, pp)))
        }
        async function oT(pp, op, gp) {
          const Tp = (0, Zp.G)(pp),
            zp = await gT(Tp.auth, op, (0, Zp.G)(gp));
          return new KZ(zp, (pp => yg(Tp, pp)))
        }
        async function gT(pp, op, gp) {
          var Zp;
          const Tp = await gp.verify();
          try {
            let zp;
            if (Ap("string" === typeof Tp, pp, "argument-error"), Ap(gp.type === tZ, pp, "argument-error"), zp = "string" === typeof op ? {
                phoneNumber: op
              } : op, "session" in zp) {
              const op = zp.session;
              if ("phoneNumber" in zp) {
                Ap("enroll" === op.type, pp, "internal-error");
                const gp = await
                function(pp, op) {
                  return Gp(pp, "POST", "/v2/accounts/mfaEnrollment:start", cp(pp, op))
                }(pp, {
                  idToken: op.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: zp.phoneNumber,
                    recaptchaToken: Tp
                  }
                });
                return gp.phoneSessionInfo.sessionInfo
              } {
                Ap("signin" === op.type, pp, "internal-error");
                const gp = (null === (Zp = zp.multiFactorHint) || void 0 === Zp ? void 0 : Zp.uid) || zp.multiFactorUid;
                Ap(gp, pp, "missing-multi-factor-info");
                const Op = await
                function(pp, op) {
                  return Gp(pp, "POST", "/v2/accounts/mfaSignIn:start", cp(pp, op))
                }(pp, {
                  mfaPendingCredential: op.credential,
                  mfaEnrollmentId: gp,
                  phoneSignInInfo: {
                    recaptchaToken: Tp
                  }
                });
                return Op.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: op
              } = await async function(pp, op) {
                return Gp(pp, "POST", "/v1/accounts:sendVerificationCode", cp(pp, op))
              }(pp, {
                phoneNumber: zp.phoneNumber,
                recaptchaToken: Tp
              });
              return op
            }
          } finally {
            gp._reset()
          }
        }
        async function ZT(pp, op) {
          await Vg((0, Zp.G)(pp), op)
        }
        class TT {
          constructor(pp) {
            this.providerId = TT.PROVIDER_ID, this.auth = mo(pp)
          }
          verifyPhoneNumber(pp, op) {
            return gT(this.auth, pp, (0, Zp.G)(op))
          }
          static credential(pp, op) {
            return No._fromVerification(pp, op)
          }
          static credentialFromResult(pp) {
            const op = pp;
            return TT.credentialFromTaggedObject(op)
          }
          static credentialFromError(pp) {
            return TT.credentialFromTaggedObject(pp.customData || {})
          }
          static credentialFromTaggedObject(pp) {
            let {
              _tokenResponse: op
            } = pp;
            if (!op) return null;
            const {
              phoneNumber: gp,
              temporaryProof: Zp
            } = op;
            return gp && Zp ? No._fromTokenResponse(gp, Zp) : null
          }
        }

        function zT(pp, op) {
          return op ? Oo(op) : (Ap(pp._popupRedirectResolver, pp, "argument-error"), pp._popupRedirectResolver)
        }
        TT.PROVIDER_ID = "phone", TT.PHONE_SIGN_IN_METHOD = "phone";
        class OT extends Ho {
          constructor(pp) {
            super("custom", "custom"), this.params = pp
          }
          _getIdTokenResponse(pp) {
            return eo(pp, this._buildIdpRequest())
          }
          _linkToIdToken(pp, op) {
            return eo(pp, this._buildIdpRequest(op))
          }
          _getReauthenticationResolver(pp) {
            return eo(pp, this._buildIdpRequest())
          }
          _buildIdpRequest(pp) {
            const op = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return pp && (op.idToken = pp), op
          }
        }

        function DT(pp) {
          return Rg(pp.auth, new OT(pp), pp.bypassAuthState)
        }

        function aT(pp) {
          const {
            auth: op,
            user: gp
          } = pp;
          return Ap(gp, op, "internal-error"), Sg(gp, new OT(pp), pp.bypassAuthState)
        }
        async function BT(pp) {
          const {
            auth: op,
            user: gp
          } = pp;
          return Ap(gp, op, "internal-error"), Vg(gp, new OT(pp), pp.bypassAuthState)
        }
        class IT {
          constructor(pp, op, gp, Zp) {
            let Tp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = pp, this.resolver = gp, this.user = Zp, this.bypassAuthState = Tp, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(op) ? op : [op]
          }
          execute() {
            return new Promise((async (pp, op) => {
              this.pendingPromise = {
                resolve: pp,
                reject: op
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (gp) {
                this.reject(gp)
              }
            }))
          }
          async onAuthEvent(pp) {
            const {
              urlResponse: op,
              sessionId: gp,
              postBody: Zp,
              tenantId: Tp,
              error: zp,
              type: Op
            } = pp;
            if (zp) return void this.reject(zp);
            const Dp = {
              auth: this.auth,
              requestUri: op,
              sessionId: gp,
              tenantId: Tp || void 0,
              postBody: Zp || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Op)(Dp))
            } catch (ap) {
              this.reject(ap)
            }
          }
          onError(pp) {
            this.reject(pp)
          }
          getIdpTask(pp) {
            switch (pp) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return DT;
              case "linkViaPopup":
              case "linkViaRedirect":
                return BT;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return aT;
              default:
                Vp(this.auth, "internal-error")
            }
          }
          resolve(pp) {
            sp(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(pp), this.unregisterAndCleanUp()
          }
          reject(pp) {
            sp(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(pp), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const lT = new Mp(2e3, 1e4);
        async function bT(pp, op, gp) {
          const Zp = mo(pp);
          Rp(pp, op, Zg);
          const Tp = zT(Zp, gp);
          return new CT(Zp, "signInViaPopup", op, Tp).executeNotNull()
        }
        async function jT(pp, op, gp) {
          const Tp = (0, Zp.G)(pp);
          Rp(Tp.auth, op, Zg);
          const zp = zT(Tp.auth, gp);
          return new CT(Tp.auth, "reauthViaPopup", op, zp, Tp).executeNotNull()
        }
        async function qT(pp, op, gp) {
          const Tp = (0, Zp.G)(pp);
          Rp(Tp.auth, op, Zg);
          const zp = zT(Tp.auth, gp);
          return new CT(Tp.auth, "linkViaPopup", op, zp, Tp).executeNotNull()
        }
        class CT extends IT {
          constructor(pp, op, gp, Zp, Tp) {
            super(pp, op, Zp, Tp), this.provider = gp, this.authWindow = null, this.pollId = null, CT.currentPopupAction && CT.currentPopupAction.cancel(), CT.currentPopupAction = this
          }
          async executeNotNull() {
            const pp = await this.execute();
            return Ap(pp, this.auth, "internal-error"), pp
          }
          async onExecution() {
            sp(1 === this.filter.length, "Popup operations only handle one event");
            const pp = yZ();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], pp), this.authWindow.associatedEvent = pp, this.resolver._originValidation(this.auth).catch((pp => {
              this.reject(pp)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (pp => {
              pp || this.reject(vp(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var pp;
            return (null === (pp = this.authWindow) || void 0 === pp ? void 0 : pp.associatedEvent) || null
          }
          cancel() {
            this.reject(vp(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, CT.currentPopupAction = null
          }
          pollUserCancellation() {
            const pp = () => {
              var op, gp;
              (null === (gp = null === (op = this.authWindow) || void 0 === op ? void 0 : op.window) || void 0 === gp ? void 0 : gp.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(vp(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(pp, lT.get())
            };
            pp()
          }
        }
        CT.currentPopupAction = null;
        const iT = "pendingRedirect",
          UT = new Map;
        class rT extends IT {
          constructor(pp, op) {
            super(pp, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], op, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let pp = UT.get(this.auth._key());
            if (!pp) {
              try {
                const op = await async function(pp, op) {
                  const gp = ST(op),
                    Zp = vT(pp);
                  if (!await Zp._isAvailable()) return !1;
                  const Tp = "true" === await Zp._get(gp);
                  return await Zp._remove(gp), Tp
                }(this.resolver, this.auth) ? await super.execute() : null;
                pp = () => Promise.resolve(op)
              } catch (op) {
                pp = () => Promise.reject(op)
              }
              UT.set(this.auth._key(), pp)
            }
            return this.bypassAuthState || UT.set(this.auth._key(), (() => Promise.resolve(null))), pp()
          }
          async onAuthEvent(pp) {
            if ("signInViaRedirect" === pp.type) return super.onAuthEvent(pp);
            if ("unknown" !== pp.type) {
              if (pp.eventId) {
                const op = await this.auth._redirectUserForId(pp.eventId);
                if (op) return this.user = op, super.onAuthEvent(pp);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function dT(pp, op) {
          return vT(pp)._set(ST(op), "true")
        }

        function VT(pp, op) {
          UT.set(pp._key(), op)
        }

        function vT(pp) {
          return Oo(pp._redirectPersistence)
        }

        function ST(pp) {
          return Bo(iT, pp.config.apiKey, pp.name)
        }

        function RT(pp, op, gp) {
          return async function(pp, op, gp) {
            const Zp = mo(pp);
            Rp(pp, op, Zg), await Zp._initializationPromise;
            const Tp = zT(Zp, gp);
            return await dT(Tp, Zp), Tp._openRedirect(Zp, op, "signInViaRedirect")
          }(pp, op, gp)
        }

        function FT(pp, op, gp) {
          return async function(pp, op, gp) {
            const Tp = (0, Zp.G)(pp);
            Rp(Tp.auth, op, Zg), await Tp.auth._initializationPromise;
            const zp = zT(Tp.auth, gp);
            await dT(zp, Tp.auth);
            const Op = await JT(Tp);
            return zp._openRedirect(Tp.auth, op, "reauthViaRedirect", Op)
          }(pp, op, gp)
        }

        function AT(pp, op, gp) {
          return async function(pp, op, gp) {
            const Tp = (0, Zp.G)(pp);
            Rp(Tp.auth, op, Zg), await Tp.auth._initializationPromise;
            const zp = zT(Tp.auth, gp);
            await vg(!1, Tp, op.providerId), await dT(zp, Tp.auth);
            const Op = await JT(Tp);
            return zp._openRedirect(Tp.auth, op, "linkViaRedirect", Op)
          }(pp, op, gp)
        }
        async function yT(pp, op) {
          return await mo(pp)._initializationPromise, sT(pp, op, !1)
        }
        async function sT(pp, op) {
          let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Zp = mo(pp),
            Tp = zT(Zp, op),
            zp = new rT(Zp, Tp, gp),
            Op = await zp.execute();
          return Op && !gp && (delete Op.user._redirectEventId, await Zp._persistUserIfCurrent(Op.user), await Zp._setRedirectUser(null, op)), Op
        }
        async function JT(pp) {
          const op = yZ(`${pp.uid}:::`);
          return pp._redirectEventId = op, await pp.auth._setRedirectUser(pp), await pp.auth._persistUserIfCurrent(pp), op
        }
        class LT {
          constructor(pp) {
            this.auth = pp, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(pp) {
            this.consumers.add(pp), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, pp) && (this.sendToConsumer(this.queuedRedirectEvent, pp), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(pp) {
            this.consumers.delete(pp)
          }
          onEvent(pp) {
            if (this.hasEventBeenHandled(pp)) return !1;
            let op = !1;
            return this.consumers.forEach((gp => {
              this.isEventForConsumer(pp, gp) && (op = !0, this.sendToConsumer(pp, gp), this.saveEventToCache(pp))
            })), this.hasHandledPotentialRedirect || ! function(pp) {
              switch (pp.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return MT(pp);
                default:
                  return !1
              }
            }(pp) || (this.hasHandledPotentialRedirect = !0, op || (this.queuedRedirectEvent = pp, op = !0)), op
          }
          sendToConsumer(pp, op) {
            var gp;
            if (pp.error && !MT(pp)) {
              const Zp = (null === (gp = pp.error.code) || void 0 === gp ? void 0 : gp.split("auth/")[1]) || "internal-error";
              op.onError(vp(this.auth, Zp))
            } else op.onAuthEvent(pp)
          }
          isEventForConsumer(pp, op) {
            const gp = null === op.eventId || !!pp.eventId && pp.eventId === op.eventId;
            return op.filter.includes(pp.type) && gp
          }
          hasEventBeenHandled(pp) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(kT(pp))
          }
          saveEventToCache(pp) {
            this.cachedEventUids.add(kT(pp)), this.lastProcessedEventTime = Date.now()
          }
        }

        function kT(pp) {
          return [pp.type, pp.eventId, pp.sessionId, pp.tenantId].filter((pp => pp)).join("-")
        }

        function MT(pp) {
          let {
            type: op,
            error: gp
          } = pp;
          return "unknown" === op && "auth/no-auth-event" === (null === gp || void 0 === gp ? void 0 : gp.code)
        }
        const nT = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          XT = /^https?/;
        async function mT(pp) {
          if (pp.config.emulator) return;
          const {
            authorizedDomains: op
          } = await async function(pp) {
            return Gp(pp, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(pp);
          for (const Zp of op) try {
            if (WT(Zp)) return
          } catch (gp) {}
          Vp(pp, "unauthorized-domain")
        }

        function WT(pp) {
          const op = Jp(),
            {
              protocol: gp,
              hostname: Zp
            } = new URL(op);
          if (pp.startsWith("chrome-extension://")) {
            const Tp = new URL(pp);
            return "" === Tp.hostname && "" === Zp ? "chrome-extension:" === gp && pp.replace("chrome-extension://", "") === op.replace("chrome-extension://", "") : "chrome-extension:" === gp && Tp.hostname === Zp
          }
          if (!XT.test(gp)) return !1;
          if (nT.test(pp)) return Zp === pp;
          const Tp = pp.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Tp + "|" + Tp + ")$", "i").test(Zp)
        }
        const cT = new Mp(3e4, 6e4);

        function GT() {
          const pp = JZ().___jsl;
          if (null === pp || void 0 === pp ? void 0 : pp.H)
            for (const op of Object.keys(pp.H))
              if (pp.H[op].r = pp.H[op].r || [], pp.H[op].L = pp.H[op].L || [], pp.H[op].r = [...pp.H[op].L], pp.CP)
                for (let gp = 0; gp < pp.CP.length; gp++) pp.CP[gp] = null
        }
        let wT = null;

        function PT(pp) {
          return wT = wT || function(pp) {
            return new Promise(((op, gp) => {
              var Zp, Tp, zp;

              function Op() {
                GT(), gapi.load("gapi.iframes", {
                  callback: () => {
                    op(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    GT(), gp(vp(pp, "network-request-failed"))
                  },
                  timeout: cT.get()
                })
              }
              if (null === (Tp = null === (Zp = JZ().gapi) || void 0 === Zp ? void 0 : Zp.iframes) || void 0 === Tp ? void 0 : Tp.Iframe) op(gapi.iframes.getContext());
              else {
                if (!(null === (zp = JZ().gapi) || void 0 === zp ? void 0 : zp.load)) {
                  const op = Lo("iframefcb");
                  return JZ()[op] = () => {
                    gapi.load ? Op() : gp(vp(pp, "network-request-failed"))
                  }, Jo(`https://apis.google.com/js/api.js?onload=${op}`).catch((pp => gp(pp)))
                }
                Op()
              }
            })).catch((pp => {
              throw wT = null, pp
            }))
          }(pp), wT
        }
        const HT = new Mp(5e3, 15e3),
          uT = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          YT = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function xT(pp) {
          const op = pp.config;
          Ap(op.authDomain, pp, "auth-domain-config-required");
          const gp = op.emulator ? np(op, "emulator/auth/iframe") : `https://${pp.config.authDomain}/__/auth/iframe`,
            zp = {
              apiKey: op.apiKey,
              appName: pp.name,
              v: Tp.h
            },
            Op = YT.get(pp.config.apiHost);
          Op && (zp.eid = Op);
          const Dp = pp._getFrameworks();
          return Dp.length && (zp.fw = Dp.join(",")), `${gp}?${(0,Zp.eb)(zp).slice(1)}`
        }
        const QT = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class ET {
          constructor(pp) {
            this.window = pp, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (pp) {}
          }
        }

        function hT(pp, op, gp) {
          let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            zp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Op = Math.max((window.screen.availHeight - zp) / 2, 0).toString(),
            Dp = Math.max((window.screen.availWidth - Tp) / 2, 0).toString();
          let ap = "";
          const Bp = Object.assign(Object.assign({}, QT), {
              width: Tp.toString(),
              height: zp.toString(),
              top: Op,
              left: Dp
            }),
            Ip = (0, Zp.K)().toLowerCase();
          gp && (ap = Co(Ip) ? "_blank" : gp), jo(Ip) && (op = op || "http://localhost", Bp.scrollbars = "yes");
          const lp = Object.entries(Bp).reduce(((pp, op) => {
            let [gp, Zp] = op;
            return `${pp}${gp}=${Zp},`
          }), "");
          if (function() {
              var pp;
              return vo(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)()) && !!(null === (pp = window.navigator) || void 0 === pp ? void 0 : pp.standalone)
            }(Ip) && "_self" !== ap) return function(pp, op) {
            const gp = document.createElement("a");
            gp.href = pp, gp.target = op;
            const Zp = document.createEvent("MouseEvent");
            Zp.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), gp.dispatchEvent(Zp)
          }(op || "", ap), new ET(null);
          const bp = window.open(op || "", ap, lp);
          Ap(bp, pp, "popup-blocked");
          try {
            bp.focus()
          } catch (jp) {}
          return new ET(bp)
        }
        const tT = "__/auth/handler",
          eT = "emulator/auth/handler",
          fT = encodeURIComponent("fac");
        async function KT(pp, op, gp, zp, Op, Dp) {
            Ap(pp.config.authDomain, pp, "auth-domain-config-required"), Ap(pp.config.apiKey, pp, "invalid-api-key");
            const ap = {
              apiKey: pp.config.apiKey,
              appName: pp.name,
              authType: gp,
              redirectUrl: zp,
              v: Tp.h,
              eventId: Op
            };
            if (op instanceof Zg) {
              op.setDefaultLanguage(pp.languageCode), ap.providerId = op.providerId || "", (0, Zp.O)(op.getCustomParameters()) || (ap.customParameters = JSON.stringify(op.getCustomParameters()));
              for (const [pp, op] of Object.entries(Dp || {})) ap[pp] = op
            }
            if (op instanceof Tg) {
              const pp = op.getScopes().filter((pp => "" !== pp));
              pp.length > 0 && (ap.scopes = pp.join(","))
            }
            pp.tenantId && (ap.tid = pp.tenantId);
            const Bp = ap;
            for (const Zp of Object.keys(Bp)) void 0 === Bp[Zp] && delete Bp[Zp];
            const Ip = await pp._getAppCheckToken(),
              lp = Ip ? `#${fT}=${encodeURIComponent(Ip)}` : "";
            return `${function(pp){let{config:op}=pp;if(!op.emulator)return`
            https: //${op.authDomain}/${tT}`;return np(op,eT)}(pp)}?${(0,Zp.eb)(Bp).slice(1)}${lp}`}const NT="webStorageSupport";const pz=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=FZ,this._completeRedirectFn=sT,this._overrideRedirectResult=VT}async _openPopup(pp,op,gp,Zp){var Tp;sp(null===(Tp=this.eventManagers[pp._key()])||void 0===Tp?void 0:Tp.manager,"_initialize() not called before _openPopup()");return hT(pp,await KT(pp,op,gp,Jp(),Zp),yZ())}async _openRedirect(pp,op,gp,Zp){await this._originValidation(pp);return function(pp){JZ().location.href=pp}(await KT(pp,op,gp,Jp(),Zp)),new Promise((()=>{}))}_initialize(pp){const op=pp._key();if(this.eventManagers[op]){const{manager:pp,promise:gp}=this.eventManagers[op];return pp?Promise.resolve(pp):(sp(gp,"If manager is not set, promise should be"),gp)}const gp=this.initAndGetManager(pp);return this.eventManagers[op]={promise:gp},gp.catch((()=>{delete this.eventManagers[op]})),gp}async initAndGetManager(pp){const op=await async function(pp){const op=await PT(pp),gp=JZ().gapi;return Ap(gp,pp,"internal-error"),op.open({where:document.body,url:xT(pp),messageHandlersFilter:gp.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:uT,dontclear:!0},(op=>new Promise((async(gp,Zp)=>{await op.restyle({setHideOnLeave:!1});const Tp=vp(pp,"network-request-failed"),zp=JZ().setTimeout((()=>{Zp(Tp)}),HT.get());function Op(){JZ().clearTimeout(zp),gp(op)}op.ping(Op).then(Op,(()=>{Zp(Tp)}))}))))}(pp),gp=new LT(pp);return op.register("authEvent",(op=>{Ap(null===op||void 0===op?void 0:op.authEvent,pp,"invalid-auth-event");return{status:gp.onEvent(op.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[pp._key()]={manager:gp},this.iframes[pp._key()]=op,gp}_isIframeWebStorageSupported(pp,op){this.iframes[pp._key()].send(NT,{type:NT},(gp=>{var Zp;const Tp=null===(Zp=null===gp||void 0===gp?void 0:gp[0])||void 0===Zp?void 0:Zp[NT];void 0!==Tp&&op(!!Tp),Vp(pp,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(pp){const op=pp._key();return this.originValidationPromises[op]||(this.originValidationPromises[op]=mT(pp)),this.originValidationPromises[op]}get _shouldInitProactively(){return So()||qo()||vo()}};class oz{constructor(pp){this.factorId=pp}_process(pp,op,gp){switch(op.type){case"enroll":return this._finalizeEnroll(pp,op.credential,gp);case"signin":return this._finalizeSignIn(pp,op.credential);default:return yp("unexpected MultiFactorSessionType")}}}class gz extends oz{constructor(pp){super("phone"),this.credential=pp}static _fromCredential(pp){return new gz(pp)}_finalizeEnroll(pp,op,gp){return function(pp,op){return Gp(pp,"POST","/v2/accounts/mfaEnrollment:finalize",cp(pp,op))}(pp,{idToken:op,displayName:gp,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(pp,op){return function(pp,op){return Gp(pp,"POST","/v2/accounts/mfaSignIn:finalize",cp(pp,op))}(pp,{mfaPendingCredential:op,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Zz{constructor(){}static assertion(pp){return gz._fromCredential(pp)}}Zz.FACTOR_ID="phone";class Tz{static assertionForEnrollment(pp,op){return zz._fromSecret(pp,op)}static assertionForSignIn(pp,op){return zz._fromEnrollmentId(pp,op)}static async generateSecret(pp){const op=pp;Ap("undefined"!==typeof op.auth,"internal-error");const gp=await(Zp=op.auth,Tp={idToken:op.credential,totpEnrollmentInfo:{}},Gp(Zp,"POST","/v2/accounts/mfaEnrollment:start",cp(Zp,Tp)));var Zp,Tp;return Oz._fromStartTotpMfaEnrollmentResponse(gp,op.auth)}}Tz.FACTOR_ID="totp";class zz extends oz{constructor(pp,op,gp){super("totp"),this.otp=pp,this.enrollmentId=op,this.secret=gp}static _fromSecret(pp,op){return new zz(op,void 0,pp)}static _fromEnrollmentId(pp,op){return new zz(op,pp)}async _finalizeEnroll(pp,op,gp){return Ap("undefined"!==typeof this.secret,pp,"argument-error"),function(pp,op){return Gp(pp,"POST","/v2/accounts/mfaEnrollment:finalize",cp(pp,op))}(pp,{idToken:op,displayName:gp,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(pp,op){Ap(void 0!==this.enrollmentId&&void 0!==this.otp,pp,"argument-error");const gp={verificationCode:this.otp};return function(pp,op){return Gp(pp,"POST","/v2/accounts/mfaSignIn:finalize",cp(pp,op))}(pp,{mfaPendingCredential:op,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:gp})}}class Oz{constructor(pp,op,gp,Zp,Tp,zp,Op){this.sessionInfo=zp,this.auth=Op,this.secretKey=pp,this.hashingAlgorithm=op,this.codeLength=gp,this.codeIntervalSeconds=Zp,this.enrollmentCompletionDeadline=Tp}static _fromStartTotpMfaEnrollmentResponse(pp,op){return new Oz(pp.totpSessionInfo.sharedSecretKey,pp.totpSessionInfo.hashingAlgorithm,pp.totpSessionInfo.verificationCodeLength,pp.totpSessionInfo.periodSec,new Date(pp.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),pp.totpSessionInfo.sessionInfo,op)}_makeTotpVerificationInfo(pp){return{sessionInfo:this.sessionInfo,verificationCode:pp}}generateQrCodeUrl(pp,op){var gp;let Zp=!1;return(Dz(pp)||Dz(op))&&(Zp=!0),Zp&&(Dz(pp)&&(pp=(null===(gp=this.auth.currentUser)||void 0===gp?void 0:gp.email)||"unknownuser"),Dz(op)&&(op=this.auth.name)),`otpauth://totp/${op}:${pp}?secret=${this.secretKey}&issuer=${op}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Dz(pp){return"undefined"===typeof pp||0===(null===pp||void 0===pp?void 0:pp.length)}var az="@firebase/auth",Bz="0.23.2";class Iz{constructor(pp){this.auth=pp,this.internalListeners=new Map}getUid(){var pp;return this.assertAuthConfigured(),(null===(pp=this.auth.currentUser)||void 0===pp?void 0:pp.uid)||null}async getToken(pp){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(pp)}}addAuthTokenListener(pp){if(this.assertAuthConfigured(),this.internalListeners.has(pp))return;const op=this.auth.onIdTokenChanged((op=>{pp((null===op||void 0===op?void 0:op.stsTokenManager.accessToken)||null)}));this.internalListeners.set(pp,op),this.updateProactiveRefresh()}removeAuthTokenListener(pp){this.assertAuthConfigured();const op=this.internalListeners.get(pp);op&&(this.internalListeners.delete(pp),op(),this.updateProactiveRefresh())}assertAuthConfigured(){Ap(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const lz=(0,Zp.E)("authIdTokenMaxAge")||300;let bz=null;const jz=pp=>async op=>{const gp=op&&await op.getIdTokenResult(),Zp=gp&&((new Date).getTime()-Date.parse(gp.issuedAtTime))/1e3;if(Zp&&Zp>lz)return;const Tp=null===gp||void 0===gp?void 0:gp.token;bz!==Tp&&(bz=Tp,await fetch(pp,{method:Tp?"POST":"DELETE",headers:Tp?{Authorization:`Bearer ${Tp}`}:{}}))};function qz(){let pp=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Tp.K)();const op=(0,Tp.y)(pp,"auth");if(op.isInitialized())return op.getImmediate();const gp=co(pp,{popupRedirectResolver:pz,persistence:[PZ,SZ,FZ]}),zp=(0,Zp.E)("authTokenSyncURL");if(zp){const pp=jz(zp);DZ(gp,pp,(()=>pp(gp.currentUser))),OZ(gp,(op=>pp(op)))}const Op=(0,Zp.B)("auth");return Op&&Go(gp,`http://${Op}`),gp}var Cz;Cz="Browser",(0,Tp.B)(new Dp.g("auth",((pp,op)=>{let{options:gp}=op;const Zp=pp.getProvider("app").getImmediate(),Tp=pp.getProvider("heartbeat"),zp=pp.getProvider("app-check-internal"),{apiKey:Op,authDomain:Dp}=Zp.options;Ap(Op&&!Op.includes(":"),"invalid-api-key",{appName:Zp.name});const ap={apiKey:Op,authDomain:Dp,clientPlatform:Cz,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Ro(Cz)},Bp=new Xo(Zp,Tp,zp,ap);return function(pp,op){const gp=(null===op||void 0===op?void 0:op.persistence)||[],Zp=(Array.isArray(gp)?gp:[gp]).map(Oo);(null===op||void 0===op?void 0:op.errorMap)&&pp._updateErrorMap(op.errorMap),pp._initializeWithPersistence(Zp,null===op||void 0===op?void 0:op.popupRedirectResolver)}(Bp,gp),Bp}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((pp,op,gp)=>{pp.getProvider("auth-internal").initialize()}))),(0,Tp.B)(new Dp.g("auth-internal",(pp=>(pp=>new Iz(pp))(mo(pp.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Tp.R)(az,Bz,function(pp){switch(pp){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Cz)),(0,Tp.R)(az,Bz,"esm2017")}};Object.freeze(modules);for(const pp in modules)Object.freeze(modules[pp]);