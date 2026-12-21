/*! For license information please see dgk76.349.6834d48f.chunk.js.LICENSE.txt */
export const id = 349;
export const ids = [349];
export const modules = {
    43840: (kk, Rk, jk) => {
        jk.r(Rk), jk.d(Rk, {
          ActionCodeOperation: () => Ck,
          ActionCodeURL: () => OR,
          AuthCredential: () => vR,
          AuthErrorCodes: () => bk,
          EmailAuthCredential: () => mR,
          EmailAuthProvider: () => kj,
          FacebookAuthProvider: () => Yj,
          FactorId: () => ck,
          GithubAuthProvider: () => wj,
          GoogleAuthProvider: () => Qj,
          OAuthCredential: () => gR,
          OAuthProvider: () => rj,
          OperationType: () => Ak,
          PhoneAuthCredential: () => WR,
          PhoneAuthProvider: () => jY,
          PhoneMultiFactorGenerator: () => RQ,
          ProviderId: () => yk,
          RecaptchaVerifier: () => gr,
          SAMLAuthProvider: () => cj,
          SignInMethod: () => Uk,
          TotpMultiFactorGenerator: () => jQ,
          TotpSecret: () => YQ,
          TwitterAuthProvider: () => yj,
          applyActionCode: () => oj,
          beforeAuthStateChanged: () => Qr,
          browserLocalPersistence: () => dr,
          browserPopupRedirectResolver: () => OY,
          browserSessionPersistence: () => Sr,
          checkActionCode: () => tj,
          confirmPasswordReset: () => Zj,
          connectAuthEmulator: () => xR,
          createUserWithEmailAndPassword: () => xj,
          debugErrorMap: () => Gk,
          deleteUser: () => Ur,
          fetchSignInMethodsForEmail: () => ij,
          getAdditionalUserInfo: () => Rr,
          getAuth: () => CQ,
          getIdToken: () => mk,
          getIdTokenResult: () => hk,
          getMultiFactorResolver: () => Er,
          getRedirectResult: () => nY,
          inMemoryPersistence: () => cR,
          indexedDBLocalPersistence: () => Nr,
          initializeAuth: () => XR,
          initializeRecaptchaConfig: () => rr,
          isSignInWithEmailLink: () => vj,
          linkWithCredential: () => qj,
          linkWithPhoneNumber: () => Or,
          linkWithPopup: () => CY,
          linkWithRedirect: () => qY,
          multiFactor: () => Dr,
          onAuthStateChanged: () => wr,
          onIdTokenChanged: () => Yr,
          parseActionCodeURL: () => MR,
          prodErrorMap: () => Lk,
          reauthenticateWithCredential: () => nj,
          reauthenticateWithPhoneNumber: () => Mr,
          reauthenticateWithPopup: () => AY,
          reauthenticateWithRedirect: () => SY,
          reload: () => RR,
          sendEmailVerification: () => Vj,
          sendPasswordResetEmail: () => Hj,
          sendSignInLinkToEmail: () => Nj,
          setPersistence: () => jr,
          signInAnonymously: () => Ej,
          signInWithCredential: () => Sj,
          signInWithCustomToken: () => Kj,
          signInWithEmailAndPassword: () => Jj,
          signInWithEmailLink: () => fj,
          signInWithPhoneNumber: () => Wr,
          signInWithPopup: () => UY,
          signInWithRedirect: () => lY,
          signOut: () => yr,
          unlink: () => bj,
          updateCurrentUser: () => cr,
          updateEmail: () => Pj,
          updatePassword: () => mj,
          updatePhoneNumber: () => RY,
          updateProfile: () => uj,
          useDeviceLanguage: () => Tr,
          verifyBeforeUpdateEmail: () => sj,
          verifyPasswordResetCode: () => Xj
        });
        var rk = jk(43824),
          Yk = jk(43810);

        function Qk(kk, Rk) {
          var jk = {};
          for (var rk in kk) Object.prototype.hasOwnProperty.call(kk, rk) && Rk.indexOf(rk) < 0 && (jk[rk] = kk[rk]);
          if (null != kk && "function" === typeof Object.getOwnPropertySymbols) {
            var Yk = 0;
            for (rk = Object.getOwnPropertySymbols(kk); Yk < rk.length; Yk++) Rk.indexOf(rk[Yk]) < 0 && Object.prototype.propertyIsEnumerable.call(kk, rk[Yk]) && (jk[rk[Yk]] = kk[rk[Yk]])
          }
          return jk
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var wk = jk(43828),
          Tk = jk(43818);
        const ck = {
            PHONE: "phone",
            TOTP: "totp"
          },
          yk = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Uk = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Ak = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          Ck = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Ek() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Gk = function() {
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
          Lk = Ek,
          Dk = new rk.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          bk = {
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
          Bk = new wk.e("@firebase/auth");

        function Ik(kk) {
          if (Bk.logLevel <= wk.d.ERROR) {
            for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
            Bk.error(`Auth (${Yk.e}): ${kk}`, ...jk)
          }
        }

        function dk(kk) {
          for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
          throw nk(kk, ...jk)
        }

        function lk(kk) {
          for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
          return nk(kk, ...jk)
        }

        function Sk(kk, Rk, jk) {
          const Yk = Object.assign(Object.assign({}, Lk()), {
            [Rk]: jk
          });
          return new rk.f("auth", "Firebase", Yk).create(Rk, {
            appName: kk.name
          })
        }

        function qk(kk, Rk, jk) {
          if (!(Rk instanceof jk)) throw jk.name !== Rk.constructor.name && dk(kk, "argument-error"), Sk(kk, "argument-error", `Type of ${Rk.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function nk(kk) {
          for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
          if ("string" !== typeof kk) {
            const Rk = jk[0],
              rk = [...jk.slice(1)];
            return rk[0] && (rk[0].appName = kk.name), kk._errorFactory.create(Rk, ...rk)
          }
          return Dk.create(kk, ...jk)
        }

        function Kk(kk, Rk) {
          if (!kk) {
            for (var jk = arguments.length, rk = new Array(jk > 2 ? jk - 2 : 0), Yk = 2; Yk < jk; Yk++) rk[Yk - 2] = arguments[Yk];
            throw nk(Rk, ...rk)
          }
        }

        function ak(kk) {
          const Rk = "INTERNAL ASSERTION FAILED: " + kk;
          throw Ik(Rk), new Error(Rk)
        }

        function pk(kk, Rk) {
          kk || ak(Rk)
        }

        function zk() {
          var kk;
          return "undefined" !== typeof self && (null === (kk = self.location) || void 0 === kk ? void 0 : kk.href) || ""
        }

        function Fk() {
          return "http:" === Hk() || "https:" === Hk()
        }

        function Hk() {
          var kk;
          return "undefined" !== typeof self && (null === (kk = self.location) || void 0 === kk ? void 0 : kk.protocol) || null
        }
        class Zk {
          constructor(kk, Rk) {
            this.shortDelay = kk, this.longDelay = Rk, pk(Rk > kk, "Short delay should be less than long delay!"), this.isMobile = (0, rk.R)() || (0, rk.T)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Fk() || (0, rk.L)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function tk(kk, Rk) {
          pk(kk.emulator, "Emulator should always be set here");
          const {
            url: jk
          } = kk.emulator;
          return Rk ? `${jk}${Rk.startsWith("/")?Rk.slice(1):Rk}` : jk
        }
        class Xk {
          static initialize(kk, Rk, jk) {
            this.fetchImpl = kk, Rk && (this.headersImpl = Rk), jk && (this.responseImpl = jk)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void ak("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void ak("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void ak("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const xk = {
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
          Jk = new Zk(3e4, 6e4);

        function Nk(kk, Rk) {
          return kk.tenantId && !Rk.tenantId ? Object.assign(Object.assign({}, Rk), {
            tenantId: kk.tenantId
          }) : Rk
        }
        async function vk(kk, Rk, jk, Yk) {
          return fk(kk, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Qk = {},
              wk = {};
            Yk && ("GET" === Rk ? wk = Yk : Qk = {
              body: JSON.stringify(Yk)
            });
            const Tk = (0, rk.V)(Object.assign({
                key: kk.config.apiKey
              }, wk)).slice(1),
              ck = await kk._getAdditionalHeaders();
            return ck["Content-Type"] = "application/json", kk.languageCode && (ck["X-Firebase-Locale"] = kk.languageCode), Xk.fetch()(Vk(kk, kk.config.apiHost, jk, Tk), Object.assign({
              method: Rk,
              headers: ck,
              referrerPolicy: "no-referrer"
            }, Qk))
          }))
        }
        async function fk(kk, Rk, jk) {
          kk._canInitEmulator = !1;
          const Yk = Object.assign(Object.assign({}, xk), Rk);
          try {
            const Rk = new sk(kk),
              rk = await Promise.race([jk(), Rk.promise]);
            Rk.clearNetworkTimeout();
            const Qk = await rk.json();
            if ("needConfirmation" in Qk) throw uk(kk, "account-exists-with-different-credential", Qk);
            if (rk.ok && !("errorMessage" in Qk)) return Qk;
            {
              const Rk = rk.ok ? Qk.errorMessage : Qk.error.message,
                [jk, wk] = Rk.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === jk) throw uk(kk, "credential-already-in-use", Qk);
              if ("EMAIL_EXISTS" === jk) throw uk(kk, "email-already-in-use", Qk);
              if ("USER_DISABLED" === jk) throw uk(kk, "user-disabled", Qk);
              const Tk = Yk[jk] || jk.toLowerCase().replace(/[_\s]+/g, "-");
              if (wk) throw Sk(kk, Tk, wk);
              dk(kk, Tk)
            }
          } catch (Qk) {
            if (Qk instanceof rk.j) throw Qk;
            dk(kk, "network-request-failed", {
              message: String(Qk)
            })
          }
        }
        async function ik(kk, Rk, jk, rk) {
          let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Qk = await vk(kk, Rk, jk, rk, Yk);
          return "mfaPendingCredential" in Qk && dk(kk, "multi-factor-auth-required", {
            _serverResponse: Qk
          }), Qk
        }

        function Vk(kk, Rk, jk, rk) {
          const Yk = `${Rk}${jk}?${rk}`;
          return kk.config.emulator ? tk(kk.config, Yk) : `${kk.config.apiScheme}://${Yk}`
        }
        class sk {
          constructor(kk) {
            this.auth = kk, this.timer = null, this.promise = new Promise(((kk, Rk) => {
              this.timer = setTimeout((() => Rk(lk(this.auth, "network-request-failed"))), Jk.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function uk(kk, Rk, jk) {
          const rk = {
            appName: kk.name
          };
          jk.email && (rk.email = jk.email), jk.phoneNumber && (rk.phoneNumber = jk.phoneNumber);
          const Yk = lk(kk, Rk, rk);
          return Yk.customData._tokenResponse = jk, Yk
        }

        function Pk(kk) {
          if (kk) try {
            const Rk = new Date(Number(kk));
            if (!isNaN(Rk.getTime())) return Rk.toUTCString()
          } catch (Rk) {}
        }

        function mk(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, rk.H)(kk).getIdToken(Rk)
        }
        async function hk(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const jk = (0, rk.H)(kk),
            Yk = await jk.getIdToken(Rk),
            Qk = ek(Yk);
          Kk(Qk && Qk.exp && Qk.auth_time && Qk.iat, jk.auth, "internal-error");
          const wk = "object" === typeof Qk.firebase ? Qk.firebase : void 0,
            Tk = null === wk || void 0 === wk ? void 0 : wk.sign_in_provider;
          return {
            claims: Qk,
            token: Yk,
            authTime: Pk(gk(Qk.auth_time)),
            issuedAtTime: Pk(gk(Qk.iat)),
            expirationTime: Pk(gk(Qk.exp)),
            signInProvider: Tk || null,
            signInSecondFactor: (null === wk || void 0 === wk ? void 0 : wk.sign_in_second_factor) || null
          }
        }

        function gk(kk) {
          return 1e3 * Number(kk)
        }

        function ek(kk) {
          const [Rk, jk, Yk] = kk.split(".");
          if (void 0 === Rk || void 0 === jk || void 0 === Yk) return Ik("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const kk = (0, rk.o)(jk);
            return kk ? JSON.parse(kk) : (Ik("Failed to decode base64 JWT payload"), null)
          } catch (Qk) {
            return Ik("Caught error parsing JWT payload as JSON", null === Qk || void 0 === Qk ? void 0 : Qk.toString()), null
          }
        }
        async function Wk(kk, Rk) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Rk;
          try {
            return await Rk
          } catch (jk) {
            throw jk instanceof rk.j && function(kk) {
              let {
                code: Rk
              } = kk;
              return "auth/user-disabled" === Rk || "auth/user-token-expired" === Rk
            }(jk) && kk.auth.currentUser === kk && await kk.auth.signOut(), jk
          }
        }
        class Ok {
          constructor(kk) {
            this.user = kk, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(kk) {
            var Rk;
            if (kk) {
              const kk = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), kk
            } {
              this.errorBackoff = 3e4;
              const kk = (null !== (Rk = this.user.stsTokenManager.expirationTime) && void 0 !== Rk ? Rk : 0) - Date.now() - 3e5;
              return Math.max(0, kk)
            }
          }
          schedule() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Rk = this.getInterval(kk);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Rk)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (kk) {
              return void("auth/network-request-failed" === (null === kk || void 0 === kk ? void 0 : kk.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class Mk {
          constructor(kk, Rk) {
            this.createdAt = kk, this.lastLoginAt = Rk, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Pk(this.lastLoginAt), this.creationTime = Pk(this.createdAt)
          }
          _copy(kk) {
            this.createdAt = kk.createdAt, this.lastLoginAt = kk.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function kR(kk) {
          var Rk;
          const jk = kk.auth,
            rk = await kk.getIdToken(),
            Yk = await Wk(kk, async function(kk, Rk) {
              return vk(kk, "POST", "/v1/accounts:lookup", Rk)
            }(jk, {
              idToken: rk
            }));
          Kk(null === Yk || void 0 === Yk ? void 0 : Yk.users.length, jk, "internal-error");
          const wk = Yk.users[0];
          kk._notifyReloadListener(wk);
          const Tk = (null === (Rk = wk.providerUserInfo) || void 0 === Rk ? void 0 : Rk.length) ? wk.providerUserInfo.map((kk => {
            var {
              providerId: Rk
            } = kk, jk = Qk(kk, ["providerId"]);
            return {
              providerId: Rk,
              uid: jk.rawId || "",
              displayName: jk.displayName || null,
              email: jk.email || null,
              phoneNumber: jk.phoneNumber || null,
              photoURL: jk.photoUrl || null
            }
          })) : [];
          const ck = (yk = kk.providerData, Uk = Tk, [...yk.filter((kk => !Uk.some((Rk => Rk.providerId === kk.providerId)))), ...Uk]);
          var yk, Uk;
          const Ak = kk.isAnonymous,
            Ck = !(kk.email && wk.passwordHash) && !(null === ck || void 0 === ck ? void 0 : ck.length),
            Ek = !!Ak && Ck,
            Gk = {
              uid: wk.localId,
              displayName: wk.displayName || null,
              photoURL: wk.photoUrl || null,
              email: wk.email || null,
              emailVerified: wk.emailVerified || !1,
              phoneNumber: wk.phoneNumber || null,
              tenantId: wk.tenantId || null,
              providerData: ck,
              metadata: new Mk(wk.createdAt, wk.lastLoginAt),
              isAnonymous: Ek
            };
          Object.assign(kk, Gk)
        }
        async function RR(kk) {
          const Rk = (0, rk.H)(kk);
          await kR(Rk), await Rk.auth._persistUserIfCurrent(Rk), Rk.auth._notifyListenersIfCurrent(Rk)
        }
        class jR {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(kk) {
            Kk(kk.idToken, "internal-error"), Kk("undefined" !== typeof kk.idToken, "internal-error"), Kk("undefined" !== typeof kk.refreshToken, "internal-error");
            const Rk = "expiresIn" in kk && "undefined" !== typeof kk.expiresIn ? Number(kk.expiresIn) : function(kk) {
              const Rk = ek(kk);
              return Kk(Rk, "internal-error"), Kk("undefined" !== typeof Rk.exp, "internal-error"), Kk("undefined" !== typeof Rk.iat, "internal-error"), Number(Rk.exp) - Number(Rk.iat)
            }(kk.idToken);
            this.updateTokensAndExpiration(kk.idToken, kk.refreshToken, Rk)
          }
          async getToken(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return Kk(!this.accessToken || this.refreshToken, kk, "user-token-expired"), Rk || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(kk, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(kk, Rk) {
            const {
              accessToken: jk,
              refreshToken: Yk,
              expiresIn: Qk
            } = await async function(kk, Rk) {
              const jk = await fk(kk, {}, (async () => {
                const jk = (0, rk.V)({
                    grant_type: "refresh_token",
                    refresh_token: Rk
                  }).slice(1),
                  {
                    tokenApiHost: Yk,
                    apiKey: Qk
                  } = kk.config,
                  wk = Vk(kk, Yk, "/v1/token", `key=${Qk}`),
                  Tk = await kk._getAdditionalHeaders();
                return Tk["Content-Type"] = "application/x-www-form-urlencoded", Xk.fetch()(wk, {
                  method: "POST",
                  headers: Tk,
                  body: jk
                })
              }));
              return {
                accessToken: jk.access_token,
                expiresIn: jk.expires_in,
                refreshToken: jk.refresh_token
              }
            }(kk, Rk);
            this.updateTokensAndExpiration(jk, Yk, Number(Qk))
          }
          updateTokensAndExpiration(kk, Rk, jk) {
            this.refreshToken = Rk || null, this.accessToken = kk || null, this.expirationTime = Date.now() + 1e3 * jk
          }
          static fromJSON(kk, Rk) {
            const {
              refreshToken: jk,
              accessToken: rk,
              expirationTime: Yk
            } = Rk, Qk = new jR;
            return jk && (Kk("string" === typeof jk, "internal-error", {
              appName: kk
            }), Qk.refreshToken = jk), rk && (Kk("string" === typeof rk, "internal-error", {
              appName: kk
            }), Qk.accessToken = rk), Yk && (Kk("number" === typeof Yk, "internal-error", {
              appName: kk
            }), Qk.expirationTime = Yk), Qk
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(kk) {
            this.accessToken = kk.accessToken, this.refreshToken = kk.refreshToken, this.expirationTime = kk.expirationTime
          }
          _clone() {
            return Object.assign(new jR, this.toJSON())
          }
          _performRefresh() {
            return ak("not implemented")
          }
        }

        function rR(kk, Rk) {
          Kk("string" === typeof kk || "undefined" === typeof kk, "internal-error", {
            appName: Rk
          })
        }
        class YR {
          constructor(kk) {
            var {
              uid: Rk,
              auth: jk,
              stsTokenManager: rk
            } = kk, Yk = Qk(kk, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Ok(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Rk, this.auth = jk, this.stsTokenManager = rk, this.accessToken = rk.accessToken, this.displayName = Yk.displayName || null, this.email = Yk.email || null, this.emailVerified = Yk.emailVerified || !1, this.phoneNumber = Yk.phoneNumber || null, this.photoURL = Yk.photoURL || null, this.isAnonymous = Yk.isAnonymous || !1, this.tenantId = Yk.tenantId || null, this.providerData = Yk.providerData ? [...Yk.providerData] : [], this.metadata = new Mk(Yk.createdAt || void 0, Yk.lastLoginAt || void 0)
          }
          async getIdToken(kk) {
            const Rk = await Wk(this, this.stsTokenManager.getToken(this.auth, kk));
            return Kk(Rk, this.auth, "internal-error"), this.accessToken !== Rk && (this.accessToken = Rk, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Rk
          }
          getIdTokenResult(kk) {
            return hk(this, kk)
          }
          reload() {
            return RR(this)
          }
          _assign(kk) {
            this !== kk && (Kk(this.uid === kk.uid, this.auth, "internal-error"), this.displayName = kk.displayName, this.photoURL = kk.photoURL, this.email = kk.email, this.emailVerified = kk.emailVerified, this.phoneNumber = kk.phoneNumber, this.isAnonymous = kk.isAnonymous, this.tenantId = kk.tenantId, this.providerData = kk.providerData.map((kk => Object.assign({}, kk))), this.metadata._copy(kk.metadata), this.stsTokenManager._assign(kk.stsTokenManager))
          }
          _clone(kk) {
            const Rk = new YR(Object.assign(Object.assign({}, this), {
              auth: kk,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Rk.metadata._copy(this.metadata), Rk
          }
          _onReload(kk) {
            Kk(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = kk, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(kk) {
            this.reloadListener ? this.reloadListener(kk) : this.reloadUserInfo = kk
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              jk = !1;
            kk.idToken && kk.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(kk), jk = !0), Rk && await kR(this), await this.auth._persistUserIfCurrent(this), jk && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const kk = await this.getIdToken();
            return await Wk(this, async function(kk, Rk) {
              return vk(kk, "POST", "/v1/accounts:delete", Rk)
            }(this.auth, {
              idToken: kk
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
              providerData: this.providerData.map((kk => Object.assign({}, kk))),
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
          static _fromJSON(kk, Rk) {
            var jk, rk, Yk, Qk, wk, Tk, ck, yk;
            const Uk = null !== (jk = Rk.displayName) && void 0 !== jk ? jk : void 0,
              Ak = null !== (rk = Rk.email) && void 0 !== rk ? rk : void 0,
              Ck = null !== (Yk = Rk.phoneNumber) && void 0 !== Yk ? Yk : void 0,
              Ek = null !== (Qk = Rk.photoURL) && void 0 !== Qk ? Qk : void 0,
              Gk = null !== (wk = Rk.tenantId) && void 0 !== wk ? wk : void 0,
              Lk = null !== (Tk = Rk._redirectEventId) && void 0 !== Tk ? Tk : void 0,
              Dk = null !== (ck = Rk.createdAt) && void 0 !== ck ? ck : void 0,
              bk = null !== (yk = Rk.lastLoginAt) && void 0 !== yk ? yk : void 0,
              {
                uid: Bk,
                emailVerified: Ik,
                isAnonymous: dk,
                providerData: lk,
                stsTokenManager: Sk
              } = Rk;
            Kk(Bk && Sk, kk, "internal-error");
            const qk = jR.fromJSON(this.name, Sk);
            Kk("string" === typeof Bk, kk, "internal-error"), rR(Uk, kk.name), rR(Ak, kk.name), Kk("boolean" === typeof Ik, kk, "internal-error"), Kk("boolean" === typeof dk, kk, "internal-error"), rR(Ck, kk.name), rR(Ek, kk.name), rR(Gk, kk.name), rR(Lk, kk.name), rR(Dk, kk.name), rR(bk, kk.name);
            const nk = new YR({
              uid: Bk,
              auth: kk,
              email: Ak,
              emailVerified: Ik,
              displayName: Uk,
              isAnonymous: dk,
              photoURL: Ek,
              phoneNumber: Ck,
              tenantId: Gk,
              stsTokenManager: qk,
              createdAt: Dk,
              lastLoginAt: bk
            });
            return lk && Array.isArray(lk) && (nk.providerData = lk.map((kk => Object.assign({}, kk)))), Lk && (nk._redirectEventId = Lk), nk
          }
          static async _fromIdTokenResponse(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const rk = new jR;
            rk.updateFromServerResponse(Rk);
            const Yk = new YR({
              uid: Rk.localId,
              auth: kk,
              stsTokenManager: rk,
              isAnonymous: jk
            });
            return await kR(Yk), Yk
          }
        }
        const QR = new Map;

        function wR(kk) {
          pk(kk instanceof Function, "Expected a class definition");
          let Rk = QR.get(kk);
          return Rk ? (pk(Rk instanceof kk, "Instance stored in cache mismatched with class"), Rk) : (Rk = new kk, QR.set(kk, Rk), Rk)
        }
        class TR {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(kk, Rk) {
            this.storage[kk] = Rk
          }
          async _get(kk) {
            const Rk = this.storage[kk];
            return void 0 === Rk ? null : Rk
          }
          async _remove(kk) {
            delete this.storage[kk]
          }
          _addListener(kk, Rk) {}
          _removeListener(kk, Rk) {}
        }
        TR.type = "NONE";
        const cR = TR;

        function yR(kk, Rk, jk) {
          return `firebase:${kk}:${Rk}:${jk}`
        }
        class UR {
          constructor(kk, Rk, jk) {
            this.persistence = kk, this.auth = Rk, this.userKey = jk;
            const {
              config: rk,
              name: Yk
            } = this.auth;
            this.fullUserKey = yR(this.userKey, rk.apiKey, Yk), this.fullPersistenceKey = yR("persistence", rk.apiKey, Yk), this.boundEventHandler = Rk._onStorageEvent.bind(Rk), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(kk) {
            return this.persistence._set(this.fullUserKey, kk.toJSON())
          }
          async getCurrentUser() {
            const kk = await this.persistence._get(this.fullUserKey);
            return kk ? YR._fromJSON(this.auth, kk) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(kk) {
            if (this.persistence === kk) return;
            const Rk = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = kk, Rk ? this.setCurrentUser(Rk) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Rk.length) return new UR(wR(cR), kk, jk);
            const rk = (await Promise.all(Rk.map((async kk => {
              if (await kk._isAvailable()) return kk
            })))).filter((kk => kk));
            let Yk = rk[0] || wR(cR);
            const Qk = yR(jk, kk.config.apiKey, kk.name);
            let wk = null;
            for (const yk of Rk) try {
              const Rk = await yk._get(Qk);
              if (Rk) {
                const jk = YR._fromJSON(kk, Rk);
                yk !== Yk && (wk = jk), Yk = yk;
                break
              }
            } catch (ck) {}
            const Tk = rk.filter((kk => kk._shouldAllowMigration));
            return Yk._shouldAllowMigration && Tk.length ? (Yk = Tk[0], wk && await Yk._set(Qk, wk.toJSON()), await Promise.all(Rk.map((async kk => {
              if (kk !== Yk) try {
                await kk._remove(Qk)
              } catch (ck) {}
            }))), new UR(Yk, kk, jk)) : new UR(Yk, kk, jk)
          }
        }

        function AR(kk) {
          const Rk = kk.toLowerCase();
          if (Rk.includes("opera/") || Rk.includes("opr/") || Rk.includes("opios/")) return "Opera";
          if (LR(Rk)) return "IEMobile";
          if (Rk.includes("msie") || Rk.includes("trident/")) return "IE";
          if (Rk.includes("edge/")) return "Edge";
          if (CR(Rk)) return "Firefox";
          if (Rk.includes("silk/")) return "Silk";
          if (bR(Rk)) return "Blackberry";
          if (BR(Rk)) return "Webos";
          if (ER(Rk)) return "Safari";
          if ((Rk.includes("chrome/") || GR(Rk)) && !Rk.includes("edge/")) return "Chrome";
          if (DR(Rk)) return "Android";
          {
            const Rk = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              jk = kk.match(Rk);
            if (2 === (null === jk || void 0 === jk ? void 0 : jk.length)) return jk[1]
          }
          return "Other"
        }

        function CR() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.K)();
          return /firefox\//i.test(kk)
        }

        function ER() {
          const kk = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.K)()).toLowerCase();
          return kk.includes("safari/") && !kk.includes("chrome/") && !kk.includes("crios/") && !kk.includes("android")
        }

        function GR() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.K)();
          return /crios\//i.test(kk)
        }

        function LR() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.K)();
          return /iemobile/i.test(kk)
        }

        function DR() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.K)();
          return /android/i.test(kk)
        }

        function bR() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.K)();
          return /blackberry/i.test(kk)
        }

        function BR() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.K)();
          return /webos/i.test(kk)
        }

        function IR() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.K)();
          return /iphone|ipad|ipod/i.test(kk) || /macintosh/i.test(kk) && /mobile/i.test(kk)
        }

        function dR() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.K)();
          return IR(kk) || DR(kk) || BR(kk) || bR(kk) || /windows phone/i.test(kk) || LR(kk)
        }

        function lR(kk) {
          let Rk, jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (kk) {
            case "Browser":
              Rk = AR((0, rk.K)());
              break;
            case "Worker":
              Rk = `${AR((0,rk.K)())}-${kk}`;
              break;
            default:
              Rk = kk
          }
          const Qk = jk.length ? jk.join(",") : "FirebaseCore-web";
          return `${Rk}/JsCore/${Yk.e}/${Qk}`
        }
        async function SR(kk, Rk) {
          return vk(kk, "GET", "/v2/recaptchaConfig", Nk(kk, Rk))
        }

        function qR(kk) {
          return void 0 !== kk && void 0 !== kk.getResponse
        }

        function nR(kk) {
          return void 0 !== kk && void 0 !== kk.enterprise
        }
        class KR {
          constructor(kk) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === kk.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = kk.recaptchaKey.split("/")[3], this.emailPasswordEnabled = kk.recaptchaEnforcementState.some((kk => "EMAIL_PASSWORD_PROVIDER" === kk.provider && "OFF" !== kk.enforcementState))
          }
        }

        function aR(kk) {
          return new Promise(((Rk, jk) => {
            const rk = document.createElement("script");
            rk.setAttribute("src", kk), rk.onload = Rk, rk.onerror = kk => {
                const Rk = lk("internal-error");
                Rk.customData = kk, jk(Rk)
              }, rk.type = "text/javascript", rk.charset = "UTF-8",
              function() {
                var kk, Rk;
                return null !== (Rk = null === (kk = document.getElementsByTagName("head")) || void 0 === kk ? void 0 : kk[0]) && void 0 !== Rk ? Rk : document
              }().appendChild(rk)
          }))
        }

        function pR(kk) {
          return `__${kk}${Math.floor(1e6*Math.random())}`
        }
        class zR {
          constructor(kk) {
            this.type = "recaptcha-enterprise", this.auth = oR(kk)
          }
          async verify() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function jk(Rk, jk, rk) {
              const Yk = window.grecaptcha;
              nR(Yk) ? Yk.enterprise.ready((() => {
                Yk.enterprise.execute(Rk, {
                  action: kk
                }).then((kk => {
                  jk(kk)
                })).catch((() => {
                  jk("NO_RECAPTCHA")
                }))
              })) : rk(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((kk, rk) => {
              (async function(kk) {
                if (!Rk) {
                  if (null == kk.tenantId && null != kk._agentRecaptchaConfig) return kk._agentRecaptchaConfig.siteKey;
                  if (null != kk.tenantId && void 0 !== kk._tenantRecaptchaConfigs[kk.tenantId]) return kk._tenantRecaptchaConfigs[kk.tenantId].siteKey
                }
                return new Promise((async (Rk, jk) => {
                  SR(kk, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((rk => {
                    if (void 0 !== rk.recaptchaKey) {
                      const jk = new KR(rk);
                      return null == kk.tenantId ? kk._agentRecaptchaConfig = jk : kk._tenantRecaptchaConfigs[kk.tenantId] = jk, Rk(jk.siteKey)
                    }
                    jk(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((kk => {
                    jk(kk)
                  }))
                }))
              })(this.auth).then((Yk => {
                if (!Rk && nR(window.grecaptcha)) jk(Yk, kk, rk);
                else {
                  if ("undefined" === typeof window) return void rk(new Error("RecaptchaVerifier is only supported in browser"));
                  aR("https://www.google.com/recaptcha/enterprise.js?render=" + Yk).then((() => {
                    jk(Yk, kk, rk)
                  })).catch((kk => {
                    rk(kk)
                  }))
                }
              })).catch((kk => {
                rk(kk)
              }))
            }))
          }
        }
        async function FR(kk, Rk, jk) {
          let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Yk = new zR(kk);
          let Qk;
          try {
            Qk = await Yk.verify(jk)
          } catch (Tk) {
            Qk = await Yk.verify(jk, !0)
          }
          const wk = Object.assign({}, Rk);
          return rk ? Object.assign(wk, {
            captchaResp: Qk
          }) : Object.assign(wk, {
            captchaResponse: Qk
          }), Object.assign(wk, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(wk, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), wk
        }
        class HR {
          constructor(kk) {
            this.auth = kk, this.queue = []
          }
          pushCallback(kk, Rk) {
            const jk = Rk => new Promise(((jk, rk) => {
              try {
                jk(kk(Rk))
              } catch (Yk) {
                rk(Yk)
              }
            }));
            jk.onAbort = Rk, this.queue.push(jk);
            const rk = this.queue.length - 1;
            return () => {
              this.queue[rk] = () => Promise.resolve()
            }
          }
          async runMiddleware(kk) {
            if (this.auth.currentUser === kk) return;
            const Rk = [];
            try {
              for (const jk of this.queue) await jk(kk), jk.onAbort && Rk.push(jk.onAbort)
            } catch (jk) {
              Rk.reverse();
              for (const kk of Rk) try {
                kk()
              } catch (rk) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === jk || void 0 === jk ? void 0 : jk.message
              })
            }
          }
        }
        class ZR {
          constructor(kk, Rk, jk, rk) {
            this.app = kk, this.heartbeatServiceProvider = Rk, this.appCheckServiceProvider = jk, this.config = rk, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new tR(this), this.idTokenSubscription = new tR(this), this.beforeStateQueue = new HR(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Dk, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = kk.name, this.clientVersion = rk.sdkClientVersion
          }
          _initializeWithPersistence(kk, Rk) {
            return Rk && (this._popupRedirectResolver = wR(Rk)), this._initializationPromise = this.queue((async () => {
              var jk, rk;
              if (!this._deleted && (this.persistenceManager = await UR.create(this, kk), !this._deleted)) {
                if (null === (jk = this._popupRedirectResolver) || void 0 === jk ? void 0 : jk._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Yk) {}
                await this.initializeCurrentUser(Rk), this.lastNotifiedUid = (null === (rk = this.currentUser) || void 0 === rk ? void 0 : rk.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const kk = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || kk ? this.currentUser && kk && this.currentUser.uid === kk.uid ? (this._currentUser._assign(kk), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(kk, !0) : void 0
          }
          async initializeCurrentUser(kk) {
            var Rk;
            const jk = await this.assertedPersistence.getCurrentUser();
            let rk = jk,
              Yk = !1;
            if (kk && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const jk = null === (Rk = this.redirectUser) || void 0 === Rk ? void 0 : Rk._redirectEventId,
                Qk = null === rk || void 0 === rk ? void 0 : rk._redirectEventId,
                wk = await this.tryRedirectSignIn(kk);
              jk && jk !== Qk || !(null === wk || void 0 === wk ? void 0 : wk.user) || (rk = wk.user, Yk = !0)
            }
            if (!rk) return this.directlySetCurrentUser(null);
            if (!rk._redirectEventId) {
              if (Yk) try {
                await this.beforeStateQueue.runMiddleware(rk)
              } catch (Qk) {
                rk = jk, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Qk)))
              }
              return rk ? this.reloadAndSetCurrentUserOrClear(rk) : this.directlySetCurrentUser(null)
            }
            return Kk(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === rk._redirectEventId ? this.directlySetCurrentUser(rk) : this.reloadAndSetCurrentUserOrClear(rk)
          }
          async tryRedirectSignIn(kk) {
            let Rk = null;
            try {
              Rk = await this._popupRedirectResolver._completeRedirectFn(this, kk, !0)
            } catch (jk) {
              await this._setRedirectUser(null)
            }
            return Rk
          }
          async reloadAndSetCurrentUserOrClear(kk) {
            try {
              await kR(kk)
            } catch (Rk) {
              if ("auth/network-request-failed" !== (null === Rk || void 0 === Rk ? void 0 : Rk.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(kk)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const kk = navigator;
              return kk.languages && kk.languages[0] || kk.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(kk) {
            const Rk = kk ? (0, rk.H)(kk) : null;
            return Rk && Kk(Rk.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Rk && Rk._clone(this))
          }
          async _updateCurrentUser(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return kk && Kk(this.tenantId === kk.tenantId, this, "tenant-id-mismatch"), Rk || await this.beforeStateQueue.runMiddleware(kk), this.queue((async () => {
              await this.directlySetCurrentUser(kk), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(kk) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(wR(kk))
            }))
          }
          async initializeRecaptchaConfig() {
            const kk = await SR(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Rk = new KR(kk);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Rk : this._tenantRecaptchaConfigs[this.tenantId] = Rk, Rk.emailPasswordEnabled) {
              new zR(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(kk) {
            this._errorFactory = new rk.f("auth", "Firebase", kk())
          }
          onAuthStateChanged(kk, Rk, jk) {
            return this.registerStateListener(this.authStateSubscription, kk, Rk, jk)
          }
          beforeAuthStateChanged(kk, Rk) {
            return this.beforeStateQueue.pushCallback(kk, Rk)
          }
          onIdTokenChanged(kk, Rk, jk) {
            return this.registerStateListener(this.idTokenSubscription, kk, Rk, jk)
          }
          toJSON() {
            var kk;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (kk = this._currentUser) || void 0 === kk ? void 0 : kk.toJSON()
            }
          }
          async _setRedirectUser(kk, Rk) {
            const jk = await this.getOrInitRedirectPersistenceManager(Rk);
            return null === kk ? jk.removeCurrentUser() : jk.setCurrentUser(kk)
          }
          async getOrInitRedirectPersistenceManager(kk) {
            if (!this.redirectPersistenceManager) {
              const Rk = kk && wR(kk) || this._popupRedirectResolver;
              Kk(Rk, this, "argument-error"), this.redirectPersistenceManager = await UR.create(this, [wR(Rk._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(kk) {
            var Rk, jk;
            return this._isInitialized && await this.queue((async () => {})), (null === (Rk = this._currentUser) || void 0 === Rk ? void 0 : Rk._redirectEventId) === kk ? this._currentUser : (null === (jk = this.redirectUser) || void 0 === jk ? void 0 : jk._redirectEventId) === kk ? this.redirectUser : null
          }
          async _persistUserIfCurrent(kk) {
            if (kk === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(kk)))
          }
          _notifyListenersIfCurrent(kk) {
            kk === this.currentUser && this.notifyAuthListeners()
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
            var kk, Rk;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const jk = null !== (Rk = null === (kk = this.currentUser) || void 0 === kk ? void 0 : kk.uid) && void 0 !== Rk ? Rk : null;
            this.lastNotifiedUid !== jk && (this.lastNotifiedUid = jk, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(kk, Rk, jk, rk) {
            if (this._deleted) return () => {};
            const Yk = "function" === typeof Rk ? Rk : Rk.next.bind(Rk),
              Qk = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return Kk(Qk, this, "internal-error"), Qk.then((() => Yk(this.currentUser))), "function" === typeof Rk ? kk.addObserver(Rk, jk, rk) : kk.addObserver(Rk)
          }
          async directlySetCurrentUser(kk) {
            this.currentUser && this.currentUser !== kk && this._currentUser._stopProactiveRefresh(), kk && this.isProactiveRefreshEnabled && kk._startProactiveRefresh(), this.currentUser = kk, kk ? await this.assertedPersistence.setCurrentUser(kk) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(kk) {
            return this.operations = this.operations.then(kk, kk), this.operations
          }
          get assertedPersistence() {
            return Kk(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(kk) {
            kk && !this.frameworks.includes(kk) && (this.frameworks.push(kk), this.frameworks.sort(), this.clientVersion = lR(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var kk;
            const Rk = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Rk["X-Firebase-gmpid"] = this.app.options.appId);
            const jk = await (null === (kk = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === kk ? void 0 : kk.getHeartbeatsHeader());
            jk && (Rk["X-Firebase-Client"] = jk);
            const rk = await this._getAppCheckToken();
            return rk && (Rk["X-Firebase-AppCheck"] = rk), Rk
          }
          async _getAppCheckToken() {
            var kk;
            const Rk = await (null === (kk = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === kk ? void 0 : kk.getToken());
            return (null === Rk || void 0 === Rk ? void 0 : Rk.error) && function(kk) {
              if (Bk.logLevel <= wk.d.WARN) {
                for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
                Bk.warn(`Auth (${Yk.e}): ${kk}`, ...jk)
              }
            }(`Error while retrieving App Check token: ${Rk.error}`), null === Rk || void 0 === Rk ? void 0 : Rk.token
          }
        }

        function oR(kk) {
          return (0, rk.H)(kk)
        }
        class tR {
          constructor(kk) {
            this.auth = kk, this.observer = null, this.addObserver = (0, rk.r)((kk => this.observer = kk))
          }
          get next() {
            return Kk(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function XR(kk, Rk) {
          const jk = (0, Yk.u)(kk, "auth");
          if (jk.isInitialized()) {
            const kk = jk.getImmediate(),
              Yk = jk.getOptions();
            if ((0, rk.v)(Yk, null !== Rk && void 0 !== Rk ? Rk : {})) return kk;
            dk(kk, "already-initialized")
          }
          return jk.initialize({
            options: Rk
          })
        }

        function xR(kk, Rk, jk) {
          const rk = oR(kk);
          Kk(rk._canInitEmulator, rk, "emulator-config-failed"), Kk(/^https?:\/\//.test(Rk), rk, "invalid-emulator-scheme");
          const Yk = !!(null === jk || void 0 === jk ? void 0 : jk.disableWarnings),
            Qk = JR(Rk),
            {
              host: wk,
              port: Tk
            } = function(kk) {
              const Rk = JR(kk),
                jk = /(\/\/)?([^?#/]+)/.exec(kk.substr(Rk.length));
              if (!jk) return {
                host: "",
                port: null
              };
              const rk = jk[2].split("@").pop() || "",
                Yk = /^(\[[^\]]+\])(:|$)/.exec(rk);
              if (Yk) {
                const kk = Yk[1];
                return {
                  host: kk,
                  port: NR(rk.substr(kk.length + 1))
                }
              } {
                const [kk, Rk] = rk.split(":");
                return {
                  host: kk,
                  port: NR(Rk)
                }
              }
            }(Rk),
            ck = null === Tk ? "" : `:${Tk}`;
          rk.config.emulator = {
            url: `${Qk}//${wk}${ck}/`
          }, rk.settings.appVerificationDisabledForTesting = !0, rk.emulatorConfig = Object.freeze({
            host: wk,
            port: Tk,
            protocol: Qk.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Yk
            })
          }), Yk || function() {
            function kk() {
              const kk = document.createElement("p"),
                Rk = kk.style;
              kk.innerText = "Running in emulator mode. Do not use with production credentials.", Rk.position = "fixed", Rk.width = "100%", Rk.backgroundColor = "#ffffff", Rk.border = ".1em solid #000000", Rk.color = "#b50000", Rk.bottom = "0px", Rk.left = "0px", Rk.margin = "0px", Rk.zIndex = "10000", Rk.textAlign = "center", kk.classList.add("firebase-emulator-warning"), document.body.appendChild(kk)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", kk) : kk())
          }()
        }

        function JR(kk) {
          const Rk = kk.indexOf(":");
          return Rk < 0 ? "" : kk.substr(0, Rk + 1)
        }

        function NR(kk) {
          if (!kk) return null;
          const Rk = Number(kk);
          return isNaN(Rk) ? null : Rk
        }
        class vR {
          constructor(kk, Rk) {
            this.providerId = kk, this.signInMethod = Rk
          }
          toJSON() {
            return ak("not implemented")
          }
          _getIdTokenResponse(kk) {
            return ak("not implemented")
          }
          _linkToIdToken(kk, Rk) {
            return ak("not implemented")
          }
          _getReauthenticationResolver(kk) {
            return ak("not implemented")
          }
        }
        async function fR(kk, Rk) {
          return vk(kk, "POST", "/v1/accounts:resetPassword", Nk(kk, Rk))
        }
        async function iR(kk, Rk) {
          return vk(kk, "POST", "/v1/accounts:update", Rk)
        }
        async function VR(kk, Rk) {
          return ik(kk, "POST", "/v1/accounts:signInWithPassword", Nk(kk, Rk))
        }
        async function sR(kk, Rk) {
          return vk(kk, "POST", "/v1/accounts:sendOobCode", Nk(kk, Rk))
        }
        async function uR(kk, Rk) {
          return sR(kk, Rk)
        }
        async function PR(kk, Rk) {
          return sR(kk, Rk)
        }
        class mR extends vR {
          constructor(kk, Rk, jk) {
            let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", jk), this._email = kk, this._password = Rk, this._tenantId = rk
          }
          static _fromEmailAndPassword(kk, Rk) {
            return new mR(kk, Rk, "password")
          }
          static _fromEmailAndCode(kk, Rk) {
            return new mR(kk, Rk, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(kk) {
            const Rk = "string" === typeof kk ? JSON.parse(kk) : kk;
            if ((null === Rk || void 0 === Rk ? void 0 : Rk.email) && (null === Rk || void 0 === Rk ? void 0 : Rk.password)) {
              if ("password" === Rk.signInMethod) return this._fromEmailAndPassword(Rk.email, Rk.password);
              if ("emailLink" === Rk.signInMethod) return this._fromEmailAndCode(Rk.email, Rk.password, Rk.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(kk) {
            var Rk;
            switch (this.signInMethod) {
              case "password":
                const jk = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Rk = kk._getRecaptchaConfig()) || void 0 === Rk ? void 0 : Rk.emailPasswordEnabled) {
                  const Rk = await FR(kk, jk, "signInWithPassword");
                  return VR(kk, Rk)
                }
                return VR(kk, jk).catch((async Rk => {
                  if ("auth/missing-recaptcha-token" === Rk.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Rk = await FR(kk, jk, "signInWithPassword");
                    return VR(kk, Rk)
                  }
                  return Promise.reject(Rk)
                }));
              case "emailLink":
                return async function(kk, Rk) {
                  return ik(kk, "POST", "/v1/accounts:signInWithEmailLink", Nk(kk, Rk))
                }(kk, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                dk(kk, "internal-error")
            }
          }
          async _linkToIdToken(kk, Rk) {
            switch (this.signInMethod) {
              case "password":
                return iR(kk, {
                  idToken: Rk,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(kk, Rk) {
                  return ik(kk, "POST", "/v1/accounts:signInWithEmailLink", Nk(kk, Rk))
                }(kk, {
                  idToken: Rk,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                dk(kk, "internal-error")
            }
          }
          _getReauthenticationResolver(kk) {
            return this._getIdTokenResponse(kk)
          }
        }
        async function hR(kk, Rk) {
          return ik(kk, "POST", "/v1/accounts:signInWithIdp", Nk(kk, Rk))
        }
        class gR extends vR {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(kk) {
            const Rk = new gR(kk.providerId, kk.signInMethod);
            return kk.idToken || kk.accessToken ? (kk.idToken && (Rk.idToken = kk.idToken), kk.accessToken && (Rk.accessToken = kk.accessToken), kk.nonce && !kk.pendingToken && (Rk.nonce = kk.nonce), kk.pendingToken && (Rk.pendingToken = kk.pendingToken)) : kk.oauthToken && kk.oauthTokenSecret ? (Rk.accessToken = kk.oauthToken, Rk.secret = kk.oauthTokenSecret) : dk("argument-error"), Rk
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
          static fromJSON(kk) {
            const Rk = "string" === typeof kk ? JSON.parse(kk) : kk,
              {
                providerId: jk,
                signInMethod: rk
              } = Rk,
              Yk = Qk(Rk, ["providerId", "signInMethod"]);
            if (!jk || !rk) return null;
            const wk = new gR(jk, rk);
            return wk.idToken = Yk.idToken || void 0, wk.accessToken = Yk.accessToken || void 0, wk.secret = Yk.secret, wk.nonce = Yk.nonce, wk.pendingToken = Yk.pendingToken || null, wk
          }
          _getIdTokenResponse(kk) {
            return hR(kk, this.buildRequest())
          }
          _linkToIdToken(kk, Rk) {
            const jk = this.buildRequest();
            return jk.idToken = Rk, hR(kk, jk)
          }
          _getReauthenticationResolver(kk) {
            const Rk = this.buildRequest();
            return Rk.autoCreate = !1, hR(kk, Rk)
          }
          buildRequest() {
            const kk = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) kk.pendingToken = this.pendingToken;
            else {
              const Rk = {};
              this.idToken && (Rk.id_token = this.idToken), this.accessToken && (Rk.access_token = this.accessToken), this.secret && (Rk.oauth_token_secret = this.secret), Rk.providerId = this.providerId, this.nonce && !this.pendingToken && (Rk.nonce = this.nonce), kk.postBody = (0, rk.V)(Rk)
            }
            return kk
          }
        }
        const eR = {
          USER_NOT_FOUND: "user-not-found"
        };
        class WR extends vR {
          constructor(kk) {
            super("phone", "phone"), this.params = kk
          }
          static _fromVerification(kk, Rk) {
            return new WR({
              verificationId: kk,
              verificationCode: Rk
            })
          }
          static _fromTokenResponse(kk, Rk) {
            return new WR({
              phoneNumber: kk,
              temporaryProof: Rk
            })
          }
          _getIdTokenResponse(kk) {
            return async function(kk, Rk) {
              return ik(kk, "POST", "/v1/accounts:signInWithPhoneNumber", Nk(kk, Rk))
            }(kk, this._makeVerificationRequest())
          }
          _linkToIdToken(kk, Rk) {
            return async function(kk, Rk) {
              const jk = await ik(kk, "POST", "/v1/accounts:signInWithPhoneNumber", Nk(kk, Rk));
              if (jk.temporaryProof) throw uk(kk, "account-exists-with-different-credential", jk);
              return jk
            }(kk, Object.assign({
              idToken: Rk
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(kk) {
            return async function(kk, Rk) {
              return ik(kk, "POST", "/v1/accounts:signInWithPhoneNumber", Nk(kk, Object.assign(Object.assign({}, Rk), {
                operation: "REAUTH"
              })), eR)
            }(kk, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: kk,
              phoneNumber: Rk,
              verificationId: jk,
              verificationCode: rk
            } = this.params;
            return kk && Rk ? {
              temporaryProof: kk,
              phoneNumber: Rk
            } : {
              sessionInfo: jk,
              code: rk
            }
          }
          toJSON() {
            const kk = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (kk.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (kk.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (kk.verificationCode = this.params.verificationCode), this.params.verificationId && (kk.verificationId = this.params.verificationId), kk
          }
          static fromJSON(kk) {
            "string" === typeof kk && (kk = JSON.parse(kk));
            const {
              verificationId: Rk,
              verificationCode: jk,
              phoneNumber: rk,
              temporaryProof: Yk
            } = kk;
            return jk || Rk || rk || Yk ? new WR({
              verificationId: Rk,
              verificationCode: jk,
              phoneNumber: rk,
              temporaryProof: Yk
            }) : null
          }
        }
        class OR {
          constructor(kk) {
            var Rk, jk, Yk, Qk, wk, Tk;
            const ck = (0, rk.U)((0, rk.y)(kk)),
              yk = null !== (Rk = ck.apiKey) && void 0 !== Rk ? Rk : null,
              Uk = null !== (jk = ck.oobCode) && void 0 !== jk ? jk : null,
              Ak = function(kk) {
                switch (kk) {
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
              }(null !== (Yk = ck.mode) && void 0 !== Yk ? Yk : null);
            Kk(yk && Uk && Ak, "argument-error"), this.apiKey = yk, this.operation = Ak, this.code = Uk, this.continueUrl = null !== (Qk = ck.continueUrl) && void 0 !== Qk ? Qk : null, this.languageCode = null !== (wk = ck.languageCode) && void 0 !== wk ? wk : null, this.tenantId = null !== (Tk = ck.tenantId) && void 0 !== Tk ? Tk : null
          }
          static parseLink(kk) {
            const Rk = function(kk) {
              const Rk = (0, rk.U)((0, rk.y)(kk)).link,
                jk = Rk ? (0, rk.U)((0, rk.y)(Rk)).deep_link_id : null,
                Yk = (0, rk.U)((0, rk.y)(kk)).deep_link_id;
              return (Yk ? (0, rk.U)((0, rk.y)(Yk)).link : null) || Yk || jk || Rk || kk
            }(kk);
            try {
              return new OR(Rk)
            } catch (jk) {
              return null
            }
          }
        }

        function MR(kk) {
          return OR.parseLink(kk)
        }
        class kj {
          constructor() {
            this.providerId = kj.PROVIDER_ID
          }
          static credential(kk, Rk) {
            return mR._fromEmailAndPassword(kk, Rk)
          }
          static credentialWithLink(kk, Rk) {
            const jk = OR.parseLink(Rk);
            return Kk(jk, "argument-error"), mR._fromEmailAndCode(kk, jk.code, jk.tenantId)
          }
        }
        kj.PROVIDER_ID = "password", kj.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", kj.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Rj {
          constructor(kk) {
            this.providerId = kk, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(kk) {
            this.defaultLanguageCode = kk
          }
          setCustomParameters(kk) {
            return this.customParameters = kk, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class jj extends Rj {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(kk) {
            return this.scopes.includes(kk) || this.scopes.push(kk), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class rj extends jj {
          static credentialFromJSON(kk) {
            const Rk = "string" === typeof kk ? JSON.parse(kk) : kk;
            return Kk("providerId" in Rk && "signInMethod" in Rk, "argument-error"), gR._fromParams(Rk)
          }
          credential(kk) {
            return this._credential(Object.assign(Object.assign({}, kk), {
              nonce: kk.rawNonce
            }))
          }
          _credential(kk) {
            return Kk(kk.idToken || kk.accessToken, "argument-error"), gR._fromParams(Object.assign(Object.assign({}, kk), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(kk) {
            return rj.oauthCredentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return rj.oauthCredentialFromTaggedObject(kk.customData || {})
          }
          static oauthCredentialFromTaggedObject(kk) {
            let {
              _tokenResponse: Rk
            } = kk;
            if (!Rk) return null;
            const {
              oauthIdToken: jk,
              oauthAccessToken: rk,
              oauthTokenSecret: Yk,
              pendingToken: Qk,
              nonce: wk,
              providerId: Tk
            } = Rk;
            if (!rk && !Yk && !jk && !Qk) return null;
            if (!Tk) return null;
            try {
              return new rj(Tk)._credential({
                idToken: jk,
                accessToken: rk,
                nonce: wk,
                pendingToken: Qk
              })
            } catch (ck) {
              return null
            }
          }
        }
        class Yj extends jj {
          constructor() {
            super("facebook.com")
          }
          static credential(kk) {
            return gR._fromParams({
              providerId: Yj.PROVIDER_ID,
              signInMethod: Yj.FACEBOOK_SIGN_IN_METHOD,
              accessToken: kk
            })
          }
          static credentialFromResult(kk) {
            return Yj.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return Yj.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: Rk
            } = kk;
            if (!Rk || !("oauthAccessToken" in Rk)) return null;
            if (!Rk.oauthAccessToken) return null;
            try {
              return Yj.credential(Rk.oauthAccessToken)
            } catch (jk) {
              return null
            }
          }
        }
        Yj.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Yj.PROVIDER_ID = "facebook.com";
        class Qj extends jj {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(kk, Rk) {
            return gR._fromParams({
              providerId: Qj.PROVIDER_ID,
              signInMethod: Qj.GOOGLE_SIGN_IN_METHOD,
              idToken: kk,
              accessToken: Rk
            })
          }
          static credentialFromResult(kk) {
            return Qj.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return Qj.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: Rk
            } = kk;
            if (!Rk) return null;
            const {
              oauthIdToken: jk,
              oauthAccessToken: rk
            } = Rk;
            if (!jk && !rk) return null;
            try {
              return Qj.credential(jk, rk)
            } catch (Yk) {
              return null
            }
          }
        }
        Qj.GOOGLE_SIGN_IN_METHOD = "google.com", Qj.PROVIDER_ID = "google.com";
        class wj extends jj {
          constructor() {
            super("github.com")
          }
          static credential(kk) {
            return gR._fromParams({
              providerId: wj.PROVIDER_ID,
              signInMethod: wj.GITHUB_SIGN_IN_METHOD,
              accessToken: kk
            })
          }
          static credentialFromResult(kk) {
            return wj.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return wj.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: Rk
            } = kk;
            if (!Rk || !("oauthAccessToken" in Rk)) return null;
            if (!Rk.oauthAccessToken) return null;
            try {
              return wj.credential(Rk.oauthAccessToken)
            } catch (jk) {
              return null
            }
          }
        }
        wj.GITHUB_SIGN_IN_METHOD = "github.com", wj.PROVIDER_ID = "github.com";
        class Tj extends vR {
          constructor(kk, Rk) {
            super(kk, kk), this.pendingToken = Rk
          }
          _getIdTokenResponse(kk) {
            return hR(kk, this.buildRequest())
          }
          _linkToIdToken(kk, Rk) {
            const jk = this.buildRequest();
            return jk.idToken = Rk, hR(kk, jk)
          }
          _getReauthenticationResolver(kk) {
            const Rk = this.buildRequest();
            return Rk.autoCreate = !1, hR(kk, Rk)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(kk) {
            const Rk = "string" === typeof kk ? JSON.parse(kk) : kk,
              {
                providerId: jk,
                signInMethod: rk,
                pendingToken: Yk
              } = Rk;
            return jk && rk && Yk && jk === rk ? new Tj(jk, Yk) : null
          }
          static _create(kk, Rk) {
            return new Tj(kk, Rk)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class cj extends Rj {
          constructor(kk) {
            Kk(kk.startsWith("saml."), "argument-error"), super(kk)
          }
          static credentialFromResult(kk) {
            return cj.samlCredentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return cj.samlCredentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromJSON(kk) {
            const Rk = Tj.fromJSON(kk);
            return Kk(Rk, "argument-error"), Rk
          }
          static samlCredentialFromTaggedObject(kk) {
            let {
              _tokenResponse: Rk
            } = kk;
            if (!Rk) return null;
            const {
              pendingToken: jk,
              providerId: rk
            } = Rk;
            if (!jk || !rk) return null;
            try {
              return Tj._create(rk, jk)
            } catch (Yk) {
              return null
            }
          }
        }
        class yj extends jj {
          constructor() {
            super("twitter.com")
          }
          static credential(kk, Rk) {
            return gR._fromParams({
              providerId: yj.PROVIDER_ID,
              signInMethod: yj.TWITTER_SIGN_IN_METHOD,
              oauthToken: kk,
              oauthTokenSecret: Rk
            })
          }
          static credentialFromResult(kk) {
            return yj.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return yj.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: Rk
            } = kk;
            if (!Rk) return null;
            const {
              oauthAccessToken: jk,
              oauthTokenSecret: rk
            } = Rk;
            if (!jk || !rk) return null;
            try {
              return yj.credential(jk, rk)
            } catch (Yk) {
              return null
            }
          }
        }
        async function Uj(kk, Rk) {
          return ik(kk, "POST", "/v1/accounts:signUp", Nk(kk, Rk))
        }
        yj.TWITTER_SIGN_IN_METHOD = "twitter.com", yj.PROVIDER_ID = "twitter.com";
        class Aj {
          constructor(kk) {
            this.user = kk.user, this.providerId = kk.providerId, this._tokenResponse = kk._tokenResponse, this.operationType = kk.operationType
          }
          static async _fromIdTokenResponse(kk, Rk, jk) {
            let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Yk = await YR._fromIdTokenResponse(kk, jk, rk),
              Qk = Cj(jk);
            return new Aj({
              user: Yk,
              providerId: Qk,
              _tokenResponse: jk,
              operationType: Rk
            })
          }
          static async _forOperation(kk, Rk, jk) {
            await kk._updateTokensIfNecessary(jk, !0);
            const rk = Cj(jk);
            return new Aj({
              user: kk,
              providerId: rk,
              _tokenResponse: jk,
              operationType: Rk
            })
          }
        }

        function Cj(kk) {
          return kk.providerId ? kk.providerId : "phoneNumber" in kk ? "phone" : null
        }
        async function Ej(kk) {
          var Rk;
          const jk = oR(kk);
          if (await jk._initializationPromise, null === (Rk = jk.currentUser) || void 0 === Rk ? void 0 : Rk.isAnonymous) return new Aj({
            user: jk.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const rk = await Uj(jk, {
              returnSecureToken: !0
            }),
            Yk = await Aj._fromIdTokenResponse(jk, "signIn", rk, !0);
          return await jk._updateCurrentUser(Yk.user), Yk
        }
        class Gj extends rk.j {
          constructor(kk, Rk, jk, rk) {
            var Yk;
            super(Rk.code, Rk.message), this.operationType = jk, this.user = rk, Object.setPrototypeOf(this, Gj.prototype), this.customData = {
              appName: kk.name,
              tenantId: null !== (Yk = kk.tenantId) && void 0 !== Yk ? Yk : void 0,
              _serverResponse: Rk.customData._serverResponse,
              operationType: jk
            }
          }
          static _fromErrorAndOperation(kk, Rk, jk, rk) {
            return new Gj(kk, Rk, jk, rk)
          }
        }

        function Lj(kk, Rk, jk, rk) {
          return ("reauthenticate" === Rk ? jk._getReauthenticationResolver(kk) : jk._getIdTokenResponse(kk)).catch((jk => {
            if ("auth/multi-factor-auth-required" === jk.code) throw Gj._fromErrorAndOperation(kk, jk, Rk, rk);
            throw jk
          }))
        }

        function Dj(kk) {
          return new Set(kk.map((kk => {
            let {
              providerId: Rk
            } = kk;
            return Rk
          })).filter((kk => !!kk)))
        }
        async function bj(kk, Rk) {
          const jk = (0, rk.H)(kk);
          await Ij(!0, jk, Rk);
          const {
            providerUserInfo: Yk
          } = await async function(kk, Rk) {
            return vk(kk, "POST", "/v1/accounts:update", Rk)
          }(jk.auth, {
            idToken: await jk.getIdToken(),
            deleteProvider: [Rk]
          }), Qk = Dj(Yk || []);
          return jk.providerData = jk.providerData.filter((kk => Qk.has(kk.providerId))), Qk.has("phone") || (jk.phoneNumber = null), await jk.auth._persistUserIfCurrent(jk), jk
        }
        async function Bj(kk, Rk) {
          let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const rk = await Wk(kk, Rk._linkToIdToken(kk.auth, await kk.getIdToken()), jk);
          return Aj._forOperation(kk, "link", rk)
        }
        async function Ij(kk, Rk, jk) {
          await kR(Rk);
          const rk = !1 === kk ? "provider-already-linked" : "no-such-provider";
          Kk(Dj(Rk.providerData).has(jk) === kk, Rk.auth, rk)
        }
        async function dj(kk, Rk) {
          let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: rk
          } = kk, Yk = "reauthenticate";
          try {
            const Qk = await Wk(kk, Lj(rk, Yk, Rk, kk), jk);
            Kk(Qk.idToken, rk, "internal-error");
            const wk = ek(Qk.idToken);
            Kk(wk, rk, "internal-error");
            const {
              sub: Tk
            } = wk;
            return Kk(kk.uid === Tk, rk, "user-mismatch"), Aj._forOperation(kk, Yk, Qk)
          } catch (Qk) {
            throw "auth/user-not-found" === (null === Qk || void 0 === Qk ? void 0 : Qk.code) && dk(rk, "user-mismatch"), Qk
          }
        }
        async function lj(kk, Rk) {
          let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const rk = "signIn",
            Yk = await Lj(kk, rk, Rk),
            Qk = await Aj._fromIdTokenResponse(kk, rk, Yk);
          return jk || await kk._updateCurrentUser(Qk.user), Qk
        }
        async function Sj(kk, Rk) {
          return lj(oR(kk), Rk)
        }
        async function qj(kk, Rk) {
          const jk = (0, rk.H)(kk);
          return await Ij(!1, jk, Rk.providerId), Bj(jk, Rk)
        }
        async function nj(kk, Rk) {
          return dj((0, rk.H)(kk), Rk)
        }
        async function Kj(kk, Rk) {
          const jk = oR(kk),
            rk = await async function(kk, Rk) {
              return ik(kk, "POST", "/v1/accounts:signInWithCustomToken", Nk(kk, Rk))
            }(jk, {
              token: Rk,
              returnSecureToken: !0
            }), Yk = await Aj._fromIdTokenResponse(jk, "signIn", rk);
          return await jk._updateCurrentUser(Yk.user), Yk
        }
        class aj {
          constructor(kk, Rk) {
            this.factorId = kk, this.uid = Rk.mfaEnrollmentId, this.enrollmentTime = new Date(Rk.enrolledAt).toUTCString(), this.displayName = Rk.displayName
          }
          static _fromServerResponse(kk, Rk) {
            return "phoneInfo" in Rk ? pj._fromServerResponse(kk, Rk) : "totpInfo" in Rk ? zj._fromServerResponse(kk, Rk) : dk(kk, "internal-error")
          }
        }
        class pj extends aj {
          constructor(kk) {
            super("phone", kk), this.phoneNumber = kk.phoneInfo
          }
          static _fromServerResponse(kk, Rk) {
            return new pj(Rk)
          }
        }
        class zj extends aj {
          constructor(kk) {
            super("totp", kk)
          }
          static _fromServerResponse(kk, Rk) {
            return new zj(Rk)
          }
        }

        function Fj(kk, Rk, jk) {
          var rk;
          Kk((null === (rk = jk.url) || void 0 === rk ? void 0 : rk.length) > 0, kk, "invalid-continue-uri"), Kk("undefined" === typeof jk.dynamicLinkDomain || jk.dynamicLinkDomain.length > 0, kk, "invalid-dynamic-link-domain"), Rk.continueUrl = jk.url, Rk.dynamicLinkDomain = jk.dynamicLinkDomain, Rk.canHandleCodeInApp = jk.handleCodeInApp, jk.iOS && (Kk(jk.iOS.bundleId.length > 0, kk, "missing-ios-bundle-id"), Rk.iOSBundleId = jk.iOS.bundleId), jk.android && (Kk(jk.android.packageName.length > 0, kk, "missing-android-pkg-name"), Rk.androidInstallApp = jk.android.installApp, Rk.androidMinimumVersionCode = jk.android.minimumVersion, Rk.androidPackageName = jk.android.packageName)
        }
        async function Hj(kk, Rk, jk) {
          var rk;
          const Yk = oR(kk),
            Qk = {
              requestType: "PASSWORD_RESET",
              email: Rk,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (rk = Yk._getRecaptchaConfig()) || void 0 === rk ? void 0 : rk.emailPasswordEnabled) {
            const kk = await FR(Yk, Qk, "getOobCode", !0);
            jk && Fj(Yk, kk, jk), await uR(Yk, kk)
          } else jk && Fj(Yk, Qk, jk), await uR(Yk, Qk).catch((async kk => {
            if ("auth/missing-recaptcha-token" !== kk.code) return Promise.reject(kk);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const kk = await FR(Yk, Qk, "getOobCode", !0);
              jk && Fj(Yk, kk, jk), await uR(Yk, kk)
            }
          }))
        }
        async function Zj(kk, Rk, jk) {
          await fR((0, rk.H)(kk), {
            oobCode: Rk,
            newPassword: jk
          })
        }
        async function oj(kk, Rk) {
          await async function(kk, Rk) {
            return vk(kk, "POST", "/v1/accounts:update", Nk(kk, Rk))
          }((0, rk.H)(kk), {
            oobCode: Rk
          })
        }
        async function tj(kk, Rk) {
          const jk = (0, rk.H)(kk),
            Yk = await fR(jk, {
              oobCode: Rk
            }),
            Qk = Yk.requestType;
          switch (Kk(Qk, jk, "internal-error"), Qk) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              Kk(Yk.newEmail, jk, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              Kk(Yk.mfaInfo, jk, "internal-error");
            default:
              Kk(Yk.email, jk, "internal-error")
          }
          let wk = null;
          return Yk.mfaInfo && (wk = aj._fromServerResponse(oR(jk), Yk.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Yk.requestType ? Yk.newEmail : Yk.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Yk.requestType ? Yk.email : Yk.newEmail) || null,
              multiFactorInfo: wk
            },
            operation: Qk
          }
        }
        async function Xj(kk, Rk) {
          const {
            data: jk
          } = await tj((0, rk.H)(kk), Rk);
          return jk.email
        }
        async function xj(kk, Rk, jk) {
          var rk;
          const Yk = oR(kk),
            Qk = {
              returnSecureToken: !0,
              email: Rk,
              password: jk,
              clientType: "CLIENT_TYPE_WEB"
            };
          let wk;
          if (null === (rk = Yk._getRecaptchaConfig()) || void 0 === rk ? void 0 : rk.emailPasswordEnabled) {
            const kk = await FR(Yk, Qk, "signUpPassword");
            wk = Uj(Yk, kk)
          } else wk = Uj(Yk, Qk).catch((async kk => {
            if ("auth/missing-recaptcha-token" === kk.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const kk = await FR(Yk, Qk, "signUpPassword");
              return Uj(Yk, kk)
            }
            return Promise.reject(kk)
          }));
          const Tk = await wk.catch((kk => Promise.reject(kk))),
            ck = await Aj._fromIdTokenResponse(Yk, "signIn", Tk);
          return await Yk._updateCurrentUser(ck.user), ck
        }

        function Jj(kk, Rk, jk) {
          return Sj((0, rk.H)(kk), kj.credential(Rk, jk))
        }
        async function Nj(kk, Rk, jk) {
          var rk;
          const Yk = oR(kk),
            Qk = {
              requestType: "EMAIL_SIGNIN",
              email: Rk,
              clientType: "CLIENT_TYPE_WEB"
            };

          function wk(kk, Rk) {
            Kk(Rk.handleCodeInApp, Yk, "argument-error"), Rk && Fj(Yk, kk, Rk)
          }
          if (null === (rk = Yk._getRecaptchaConfig()) || void 0 === rk ? void 0 : rk.emailPasswordEnabled) {
            const kk = await FR(Yk, Qk, "getOobCode", !0);
            wk(kk, jk), await PR(Yk, kk)
          } else wk(Qk, jk), await PR(Yk, Qk).catch((async kk => {
            if ("auth/missing-recaptcha-token" !== kk.code) return Promise.reject(kk);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const kk = await FR(Yk, Qk, "getOobCode", !0);
              wk(kk, jk), await PR(Yk, kk)
            }
          }))
        }

        function vj(kk, Rk) {
          const jk = OR.parseLink(Rk);
          return "EMAIL_SIGNIN" === (null === jk || void 0 === jk ? void 0 : jk.operation)
        }
        async function fj(kk, Rk, jk) {
          const Yk = (0, rk.H)(kk),
            Qk = kj.credentialWithLink(Rk, jk || zk());
          return Kk(Qk._tenantId === (Yk.tenantId || null), Yk, "tenant-id-mismatch"), Sj(Yk, Qk)
        }
        async function ij(kk, Rk) {
          const jk = {
              identifier: Rk,
              continueUri: Fk() ? zk() : "http://localhost"
            },
            {
              signinMethods: Yk
            } = await async function(kk, Rk) {
              return vk(kk, "POST", "/v1/accounts:createAuthUri", Nk(kk, Rk))
            }((0, rk.H)(kk), jk);
          return Yk || []
        }
        async function Vj(kk, Rk) {
          const jk = (0, rk.H)(kk),
            Yk = {
              requestType: "VERIFY_EMAIL",
              idToken: await kk.getIdToken()
            };
          Rk && Fj(jk.auth, Yk, Rk);
          const {
            email: Qk
          } = await async function(kk, Rk) {
            return sR(kk, Rk)
          }(jk.auth, Yk);
          Qk !== kk.email && await kk.reload()
        }
        async function sj(kk, Rk, jk) {
          const Yk = (0, rk.H)(kk),
            Qk = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await kk.getIdToken(),
              newEmail: Rk
            };
          jk && Fj(Yk.auth, Qk, jk);
          const {
            email: wk
          } = await async function(kk, Rk) {
            return sR(kk, Rk)
          }(Yk.auth, Qk);
          wk !== kk.email && await kk.reload()
        }
        async function uj(kk, Rk) {
          let {
            displayName: jk,
            photoURL: Yk
          } = Rk;
          if (void 0 === jk && void 0 === Yk) return;
          const Qk = (0, rk.H)(kk),
            wk = {
              idToken: await Qk.getIdToken(),
              displayName: jk,
              photoUrl: Yk,
              returnSecureToken: !0
            },
            Tk = await Wk(Qk, async function(kk, Rk) {
              return vk(kk, "POST", "/v1/accounts:update", Rk)
            }(Qk.auth, wk));
          Qk.displayName = Tk.displayName || null, Qk.photoURL = Tk.photoUrl || null;
          const ck = Qk.providerData.find((kk => {
            let {
              providerId: Rk
            } = kk;
            return "password" === Rk
          }));
          ck && (ck.displayName = Qk.displayName, ck.photoURL = Qk.photoURL), await Qk._updateTokensIfNecessary(Tk)
        }

        function Pj(kk, Rk) {
          return hj((0, rk.H)(kk), Rk, null)
        }

        function mj(kk, Rk) {
          return hj((0, rk.H)(kk), null, Rk)
        }
        async function hj(kk, Rk, jk) {
          const {
            auth: rk
          } = kk, Yk = {
            idToken: await kk.getIdToken(),
            returnSecureToken: !0
          };
          Rk && (Yk.email = Rk), jk && (Yk.password = jk);
          const Qk = await Wk(kk, iR(rk, Yk));
          await kk._updateTokensIfNecessary(Qk, !0)
        }
        class gj {
          constructor(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = kk, this.providerId = Rk, this.profile = jk
          }
        }
        class ej extends gj {
          constructor(kk, Rk, jk, rk) {
            super(kk, Rk, jk), this.username = rk
          }
        }
        class Wj extends gj {
          constructor(kk, Rk) {
            super(kk, "facebook.com", Rk)
          }
        }
        class Oj extends ej {
          constructor(kk, Rk) {
            super(kk, "github.com", Rk, "string" === typeof(null === Rk || void 0 === Rk ? void 0 : Rk.login) ? null === Rk || void 0 === Rk ? void 0 : Rk.login : null)
          }
        }
        class Mj extends gj {
          constructor(kk, Rk) {
            super(kk, "google.com", Rk)
          }
        }
        class kr extends ej {
          constructor(kk, Rk, jk) {
            super(kk, "twitter.com", Rk, jk)
          }
        }

        function Rr(kk) {
          const {
            user: Rk,
            _tokenResponse: jk
          } = kk;
          return Rk.isAnonymous && !jk ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(kk) {
            var Rk, jk;
            if (!kk) return null;
            const {
              providerId: rk
            } = kk, Yk = kk.rawUserInfo ? JSON.parse(kk.rawUserInfo) : {}, Qk = kk.isNewUser || "identitytoolkit#SignupNewUserResponse" === kk.kind;
            if (!rk && (null === kk || void 0 === kk ? void 0 : kk.idToken)) {
              const rk = null === (jk = null === (Rk = ek(kk.idToken)) || void 0 === Rk ? void 0 : Rk.firebase) || void 0 === jk ? void 0 : jk.sign_in_provider;
              if (rk) return new gj(Qk, "anonymous" !== rk && "custom" !== rk ? rk : null)
            }
            if (!rk) return null;
            switch (rk) {
              case "facebook.com":
                return new Wj(Qk, Yk);
              case "github.com":
                return new Oj(Qk, Yk);
              case "google.com":
                return new Mj(Qk, Yk);
              case "twitter.com":
                return new kr(Qk, Yk, kk.screenName || null);
              case "custom":
              case "anonymous":
                return new gj(Qk, null);
              default:
                return new gj(Qk, rk, Yk)
            }
          }(jk)
        }

        function jr(kk, Rk) {
          return (0, rk.H)(kk).setPersistence(Rk)
        }

        function rr(kk) {
          return oR(kk).initializeRecaptchaConfig()
        }

        function Yr(kk, Rk, jk, Yk) {
          return (0, rk.H)(kk).onIdTokenChanged(Rk, jk, Yk)
        }

        function Qr(kk, Rk, jk) {
          return (0, rk.H)(kk).beforeAuthStateChanged(Rk, jk)
        }

        function wr(kk, Rk, jk, Yk) {
          return (0, rk.H)(kk).onAuthStateChanged(Rk, jk, Yk)
        }

        function Tr(kk) {
          (0, rk.H)(kk).useDeviceLanguage()
        }

        function cr(kk, Rk) {
          return (0, rk.H)(kk).updateCurrentUser(Rk)
        }

        function yr(kk) {
          return (0, rk.H)(kk).signOut()
        }
        async function Ur(kk) {
          return (0, rk.H)(kk).delete()
        }
        class Ar {
          constructor(kk, Rk, jk) {
            this.type = kk, this.credential = Rk, this.auth = jk
          }
          static _fromIdtoken(kk, Rk) {
            return new Ar("enroll", kk, Rk)
          }
          static _fromMfaPendingCredential(kk) {
            return new Ar("signin", kk)
          }
          toJSON() {
            const kk = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [kk]: this.credential
              }
            }
          }
          static fromJSON(kk) {
            var Rk, jk;
            if (null === kk || void 0 === kk ? void 0 : kk.multiFactorSession) {
              if (null === (Rk = kk.multiFactorSession) || void 0 === Rk ? void 0 : Rk.pendingCredential) return Ar._fromMfaPendingCredential(kk.multiFactorSession.pendingCredential);
              if (null === (jk = kk.multiFactorSession) || void 0 === jk ? void 0 : jk.idToken) return Ar._fromIdtoken(kk.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Cr {
          constructor(kk, Rk, jk) {
            this.session = kk, this.hints = Rk, this.signInResolver = jk
          }
          static _fromError(kk, Rk) {
            const jk = oR(kk),
              rk = Rk.customData._serverResponse,
              Yk = (rk.mfaInfo || []).map((kk => aj._fromServerResponse(jk, kk)));
            Kk(rk.mfaPendingCredential, jk, "internal-error");
            const Qk = Ar._fromMfaPendingCredential(rk.mfaPendingCredential);
            return new Cr(Qk, Yk, (async kk => {
              const Yk = await kk._process(jk, Qk);
              delete rk.mfaInfo, delete rk.mfaPendingCredential;
              const wk = Object.assign(Object.assign({}, rk), {
                idToken: Yk.idToken,
                refreshToken: Yk.refreshToken
              });
              switch (Rk.operationType) {
                case "signIn":
                  const kk = await Aj._fromIdTokenResponse(jk, Rk.operationType, wk);
                  return await jk._updateCurrentUser(kk.user), kk;
                case "reauthenticate":
                  return Kk(Rk.user, jk, "internal-error"), Aj._forOperation(Rk.user, Rk.operationType, wk);
                default:
                  dk(jk, "internal-error")
              }
            }))
          }
          async resolveSignIn(kk) {
            const Rk = kk;
            return this.signInResolver(Rk)
          }
        }

        function Er(kk, Rk) {
          var jk;
          const Yk = (0, rk.H)(kk),
            Qk = Rk;
          return Kk(Rk.customData.operationType, Yk, "argument-error"), Kk(null === (jk = Qk.customData._serverResponse) || void 0 === jk ? void 0 : jk.mfaPendingCredential, Yk, "argument-error"), Cr._fromError(Yk, Qk)
        }
        class Gr {
          constructor(kk) {
            this.user = kk, this.enrolledFactors = [], kk._onReload((Rk => {
              Rk.mfaInfo && (this.enrolledFactors = Rk.mfaInfo.map((Rk => aj._fromServerResponse(kk.auth, Rk))))
            }))
          }
          static _fromUser(kk) {
            return new Gr(kk)
          }
          async getSession() {
            return Ar._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(kk, Rk) {
            const jk = kk,
              rk = await this.getSession(),
              Yk = await Wk(this.user, jk._process(this.user.auth, rk, Rk));
            return await this.user._updateTokensIfNecessary(Yk), this.user.reload()
          }
          async unenroll(kk) {
            const Rk = "string" === typeof kk ? kk : kk.uid,
              jk = await this.user.getIdToken();
            try {
              const kk = await Wk(this.user, (rk = this.user.auth, Yk = {
                idToken: jk,
                mfaEnrollmentId: Rk
              }, vk(rk, "POST", "/v2/accounts/mfaEnrollment:withdraw", Nk(rk, Yk))));
              this.enrolledFactors = this.enrolledFactors.filter((kk => {
                let {
                  uid: jk
                } = kk;
                return jk !== Rk
              })), await this.user._updateTokensIfNecessary(kk), await this.user.reload()
            } catch (Qk) {
              throw Qk
            }
            var rk, Yk
          }
        }
        const Lr = new WeakMap;

        function Dr(kk) {
          const Rk = (0, rk.H)(kk);
          return Lr.has(Rk) || Lr.set(Rk, Gr._fromUser(Rk)), Lr.get(Rk)
        }
        const br = "__sak";
        class Br {
          constructor(kk, Rk) {
            this.storageRetriever = kk, this.type = Rk
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(br, "1"), this.storage.removeItem(br), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (kk) {
              return Promise.resolve(!1)
            }
          }
          _set(kk, Rk) {
            return this.storage.setItem(kk, JSON.stringify(Rk)), Promise.resolve()
          }
          _get(kk) {
            const Rk = this.storage.getItem(kk);
            return Promise.resolve(Rk ? JSON.parse(Rk) : null)
          }
          _remove(kk) {
            return this.storage.removeItem(kk), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Ir extends Br {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (kk, Rk) => this.onStorageEvent(kk, Rk), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const kk = (0, rk.K)();
              return ER(kk) || IR(kk)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (kk) {
                return !1
              }
            }(), this.fallbackToPolling = dR(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(kk) {
            for (const Rk of Object.keys(this.listeners)) {
              const jk = this.storage.getItem(Rk),
                rk = this.localCache[Rk];
              jk !== rk && kk(Rk, rk, jk)
            }
          }
          onStorageEvent(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!kk.key) return void this.forAllChangedKeys(((kk, Rk, jk) => {
              this.notifyListeners(kk, jk)
            }));
            const jk = kk.key;
            if (Rk ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const rk = this.storage.getItem(jk);
              if (kk.newValue !== rk) null !== kk.newValue ? this.storage.setItem(jk, kk.newValue) : this.storage.removeItem(jk);
              else if (this.localCache[jk] === kk.newValue && !Rk) return
            }
            const Yk = () => {
                const kk = this.storage.getItem(jk);
                (Rk || this.localCache[jk] !== kk) && this.notifyListeners(jk, kk)
              },
              Qk = this.storage.getItem(jk);
            (0, rk.O)() && 10 === document.documentMode && Qk !== kk.newValue && kk.newValue !== kk.oldValue ? setTimeout(Yk, 10) : Yk()
          }
          notifyListeners(kk, Rk) {
            this.localCache[kk] = Rk;
            const jk = this.listeners[kk];
            if (jk)
              for (const rk of Array.from(jk)) rk(Rk ? JSON.parse(Rk) : Rk)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((kk, Rk, jk) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: kk,
                  oldValue: Rk,
                  newValue: jk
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
          _addListener(kk, Rk) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[kk] || (this.listeners[kk] = new Set, this.localCache[kk] = this.storage.getItem(kk)), this.listeners[kk].add(Rk)
          }
          _removeListener(kk, Rk) {
            this.listeners[kk] && (this.listeners[kk].delete(Rk), 0 === this.listeners[kk].size && delete this.listeners[kk]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(kk, Rk) {
            await super._set(kk, Rk), this.localCache[kk] = JSON.stringify(Rk)
          }
          async _get(kk) {
            const Rk = await super._get(kk);
            return this.localCache[kk] = JSON.stringify(Rk), Rk
          }
          async _remove(kk) {
            await super._remove(kk), delete this.localCache[kk]
          }
        }
        Ir.type = "LOCAL";
        const dr = Ir;
        class lr extends Br {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(kk, Rk) {}
          _removeListener(kk, Rk) {}
        }
        lr.type = "SESSION";
        const Sr = lr;
        class qr {
          constructor(kk) {
            this.eventTarget = kk, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(kk) {
            const Rk = this.receivers.find((Rk => Rk.isListeningto(kk)));
            if (Rk) return Rk;
            const jk = new qr(kk);
            return this.receivers.push(jk), jk
          }
          isListeningto(kk) {
            return this.eventTarget === kk
          }
          async handleEvent(kk) {
            const Rk = kk,
              {
                eventId: jk,
                eventType: rk,
                data: Yk
              } = Rk.data,
              Qk = this.handlersMap[rk];
            if (!(null === Qk || void 0 === Qk ? void 0 : Qk.size)) return;
            Rk.ports[0].postMessage({
              status: "ack",
              eventId: jk,
              eventType: rk
            });
            const wk = Array.from(Qk).map((async kk => kk(Rk.origin, Yk))),
              Tk = await
            function(kk) {
              return Promise.all(kk.map((async kk => {
                try {
                  return {
                    fulfilled: !0,
                    value: await kk
                  }
                } catch (Rk) {
                  return {
                    fulfilled: !1,
                    reason: Rk
                  }
                }
              })))
            }(wk);
            Rk.ports[0].postMessage({
              status: "done",
              eventId: jk,
              eventType: rk,
              response: Tk
            })
          }
          _subscribe(kk, Rk) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[kk] || (this.handlersMap[kk] = new Set), this.handlersMap[kk].add(Rk)
          }
          _unsubscribe(kk, Rk) {
            this.handlersMap[kk] && Rk && this.handlersMap[kk].delete(Rk), Rk && 0 !== this.handlersMap[kk].size || delete this.handlersMap[kk], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function nr() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            jk = "";
          for (let rk = 0; rk < Rk; rk++) jk += Math.floor(10 * Math.random());
          return kk + jk
        }
        qr.receivers = [];
        class Kr {
          constructor(kk) {
            this.target = kk, this.handlers = new Set
          }
          removeMessageHandler(kk) {
            kk.messageChannel && (kk.messageChannel.port1.removeEventListener("message", kk.UC), kk.messageChannel.port1.close()), this.handlers.delete(kk)
          }
          async _send(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const rk = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!rk) throw new Error("connection_unavailable");
            let Yk, Qk;
            return new Promise(((wk, Tk) => {
              const ck = nr("", 20);
              rk.port1.start();
              const yk = setTimeout((() => {
                Tk(new Error("unsupported_event"))
              }), jk);
              Qk = {
                messageChannel: rk,
                UC(kk) {
                  const Rk = kk;
                  if (Rk.data.eventId === ck) switch (Rk.data.status) {
                    case "ack":
                      clearTimeout(yk), Yk = setTimeout((() => {
                        Tk(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Yk), wk(Rk.data.response);
                      break;
                    default:
                      clearTimeout(yk), clearTimeout(Yk), Tk(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Qk), rk.port1.addEventListener("message", Qk.UC), this.target.postMessage({
                eventType: kk,
                eventId: ck,
                data: Rk
              }, [rk.port2])
            })).finally((() => {
              Qk && this.removeMessageHandler(Qk)
            }))
          }
        }

        function ar() {
          return window
        }

        function pr() {
          return "undefined" !== typeof ar().WorkerGlobalScope && "function" === typeof ar().importScripts
        }
        const zr = "firebaseLocalStorageDb",
          Fr = "firebaseLocalStorage",
          Hr = "fbase_key";
        class Zr {
          constructor(kk) {
            this.request = kk
          }
          toPromise() {
            return new Promise(((kk, Rk) => {
              this.request.addEventListener("success", (() => {
                kk(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Rk(this.request.error)
              }))
            }))
          }
        }

        function or(kk, Rk) {
          return kk.transaction([Fr], Rk ? "readwrite" : "readonly").objectStore(Fr)
        }

        function tr() {
          const kk = indexedDB.open(zr, 1);
          return new Promise(((Rk, jk) => {
            kk.addEventListener("error", (() => {
              jk(kk.error)
            })), kk.addEventListener("upgradeneeded", (() => {
              const Rk = kk.result;
              try {
                Rk.createObjectStore(Fr, {
                  keyPath: Hr
                })
              } catch (rk) {
                jk(rk)
              }
            })), kk.addEventListener("success", (async () => {
              const jk = kk.result;
              jk.objectStoreNames.contains(Fr) ? Rk(jk) : (jk.close(), await
                function() {
                  const kk = indexedDB.deleteDatabase(zr);
                  return new Zr(kk).toPromise()
                }(), Rk(await tr()))
            }))
          }))
        }
        async function Xr(kk, Rk, jk) {
          const rk = or(kk, !0).put({
            [Hr]: Rk,
            value: jk
          });
          return new Zr(rk).toPromise()
        }

        function xr(kk, Rk) {
          const jk = or(kk, !0).delete(Rk);
          return new Zr(jk).toPromise()
        }
        class Jr {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await tr()), this.db
          }
          async _withRetries(kk) {
            let Rk = 0;
            for (;;) try {
              const Rk = await this._openDb();
              return await kk(Rk)
            } catch (jk) {
              if (Rk++ > 3) throw jk;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return pr() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = qr._getInstance(pr() ? self : null), this.receiver._subscribe("keyChanged", (async (kk, Rk) => ({
              keyProcessed: (await this._poll()).includes(Rk.key)
            }))), this.receiver._subscribe("ping", (async (kk, Rk) => ["keyChanged"]))
          }
          async initializeSender() {
            var kk, Rk;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (kk) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Kr(this.activeServiceWorker);
            const jk = await this.sender._send("ping", {}, 800);
            jk && (null === (kk = jk[0]) || void 0 === kk ? void 0 : kk.fulfilled) && (null === (Rk = jk[0]) || void 0 === Rk ? void 0 : Rk.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(kk) {
            if (this.sender && this.activeServiceWorker && function() {
                var kk;
                return (null === (kk = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === kk ? void 0 : kk.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: kk
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Rk) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const kk = await tr();
              return await Xr(kk, br, "1"), await xr(kk, br), !0
            } catch (kk) {}
            return !1
          }
          async _withPendingWrite(kk) {
            this.pendingWrites++;
            try {
              await kk()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(kk, Rk) {
            return this._withPendingWrite((async () => (await this._withRetries((jk => Xr(jk, kk, Rk))), this.localCache[kk] = Rk, this.notifyServiceWorker(kk))))
          }
          async _get(kk) {
            const Rk = await this._withRetries((Rk => async function(kk, Rk) {
              const jk = or(kk, !1).get(Rk),
                rk = await new Zr(jk).toPromise();
              return void 0 === rk ? null : rk.value
            }(Rk, kk)));
            return this.localCache[kk] = Rk, Rk
          }
          async _remove(kk) {
            return this._withPendingWrite((async () => (await this._withRetries((Rk => xr(Rk, kk))), delete this.localCache[kk], this.notifyServiceWorker(kk))))
          }
          async _poll() {
            const kk = await this._withRetries((kk => {
              const Rk = or(kk, !1).getAll();
              return new Zr(Rk).toPromise()
            }));
            if (!kk) return [];
            if (0 !== this.pendingWrites) return [];
            const Rk = [],
              jk = new Set;
            for (const {
                fbase_key: rk,
                value: Yk
              }
              of kk) jk.add(rk), JSON.stringify(this.localCache[rk]) !== JSON.stringify(Yk) && (this.notifyListeners(rk, Yk), Rk.push(rk));
            for (const rk of Object.keys(this.localCache)) this.localCache[rk] && !jk.has(rk) && (this.notifyListeners(rk, null), Rk.push(rk));
            return Rk
          }
          notifyListeners(kk, Rk) {
            this.localCache[kk] = Rk;
            const jk = this.listeners[kk];
            if (jk)
              for (const rk of Array.from(jk)) rk(Rk)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(kk, Rk) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[kk] || (this.listeners[kk] = new Set, this._get(kk)), this.listeners[kk].add(Rk)
          }
          _removeListener(kk, Rk) {
            this.listeners[kk] && (this.listeners[kk].delete(Rk), 0 === this.listeners[kk].size && delete this.listeners[kk]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Jr.type = "LOCAL";
        const Nr = Jr;
        const vr = 1e12;
        class fr {
          constructor(kk) {
            this.auth = kk, this.counter = vr, this._widgets = new Map
          }
          render(kk, Rk) {
            const jk = this.counter;
            return this._widgets.set(jk, new ir(kk, this.auth.name, Rk || {})), this.counter++, jk
          }
          reset(kk) {
            var Rk;
            const jk = kk || vr;
            null === (Rk = this._widgets.get(jk)) || void 0 === Rk || Rk.delete(), this._widgets.delete(jk)
          }
          getResponse(kk) {
            var Rk;
            const jk = kk || vr;
            return (null === (Rk = this._widgets.get(jk)) || void 0 === Rk ? void 0 : Rk.getResponse()) || ""
          }
          async execute(kk) {
            var Rk;
            const jk = kk || vr;
            return null === (Rk = this._widgets.get(jk)) || void 0 === Rk || Rk.execute(), ""
          }
        }
        class ir {
          constructor(kk, Rk, jk) {
            this.params = jk, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const rk = "string" === typeof kk ? document.getElementById(kk) : kk;
            Kk(rk, "argument-error", {
              appName: Rk
            }), this.container = rk, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(kk) {
                const Rk = [],
                  jk = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let rk = 0; rk < kk; rk++) Rk.push(jk.charAt(Math.floor(Math.random() * jk.length)));
                return Rk.join("")
              }(50);
              const {
                callback: kk,
                "expired-callback": Rk
              } = this.params;
              if (kk) try {
                kk(this.responseToken)
              } catch (jk) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Rk) try {
                  Rk()
                } catch (jk) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Vr = pR("rcb"),
          sr = new Zk(3e4, 6e4);
        class ur {
          constructor() {
            var kk;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (kk = ar().grecaptcha) || void 0 === kk ? void 0 : kk.render)
          }
          load(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return Kk(function(kk) {
              return kk.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(kk)
            }(Rk), kk, "argument-error"), this.shouldResolveImmediately(Rk) && qR(ar().grecaptcha) ? Promise.resolve(ar().grecaptcha) : new Promise(((jk, Yk) => {
              const Qk = ar().setTimeout((() => {
                Yk(lk(kk, "network-request-failed"))
              }), sr.get());
              ar()[Vr] = () => {
                ar().clearTimeout(Qk), delete ar()[Vr];
                const rk = ar().grecaptcha;
                if (!rk || !qR(rk)) return void Yk(lk(kk, "internal-error"));
                const wk = rk.render;
                rk.render = (kk, Rk) => {
                  const jk = wk(kk, Rk);
                  return this.counter++, jk
                }, this.hostLanguage = Rk, jk(rk)
              };
              aR(`https://www.google.com/recaptcha/api.js??${(0,rk.V)({onload:Vr,render:"explicit",hl:Rk})}`).catch((() => {
                clearTimeout(Qk), Yk(lk(kk, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(kk) {
            var Rk;
            return !!(null === (Rk = ar().grecaptcha) || void 0 === Rk ? void 0 : Rk.render) && (kk === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Pr {
          async load(kk) {
            return new fr(kk)
          }
          clearedOneInstance() {}
        }
        const mr = "recaptcha",
          hr = {
            theme: "light",
            type: "image"
          };
        class gr {
          constructor(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, hr),
              jk = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Rk, this.type = mr, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = oR(jk), this.isInvisible = "invisible" === this.parameters.size, Kk("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const rk = "string" === typeof kk ? document.getElementById(kk) : kk;
            Kk(rk, this.auth, "argument-error"), this.container = rk, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Pr : new ur, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const kk = await this.render(),
              Rk = this.getAssertedRecaptcha(),
              jk = Rk.getResponse(kk);
            return jk || new Promise((jk => {
              const rk = kk => {
                kk && (this.tokenChangeListeners.delete(rk), jk(kk))
              };
              this.tokenChangeListeners.add(rk), this.isInvisible && Rk.execute(kk)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (kk) {
              return Promise.reject(kk)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((kk => {
              throw this.renderPromise = null, kk
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((kk => {
              this.container.removeChild(kk)
            }))
          }
          validateStartingState() {
            Kk(!this.parameters.sitekey, this.auth, "argument-error"), Kk(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Kk("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(kk) {
            return Rk => {
              if (this.tokenChangeListeners.forEach((kk => kk(Rk))), "function" === typeof kk) kk(Rk);
              else if ("string" === typeof kk) {
                const jk = ar()[kk];
                "function" === typeof jk && jk(Rk)
              }
            }
          }
          assertNotDestroyed() {
            Kk(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let kk = this.container;
              if (!this.isInvisible) {
                const Rk = document.createElement("div");
                kk.appendChild(Rk), kk = Rk
              }
              this.widgetId = this.getAssertedRecaptcha().render(kk, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            Kk(Fk() && !pr(), this.auth, "internal-error"), await
            function() {
              let kk = null;
              return new Promise((Rk => {
                "complete" !== document.readyState ? (kk = () => Rk(), window.addEventListener("load", kk)) : Rk()
              })).catch((Rk => {
                throw kk && window.removeEventListener("load", kk), Rk
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const kk = await async function(kk) {
              return (await vk(kk, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            Kk(kk, this.auth, "internal-error"), this.parameters.sitekey = kk
          }
          getAssertedRecaptcha() {
            return Kk(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class er {
          constructor(kk, Rk) {
            this.verificationId = kk, this.onConfirmation = Rk
          }
          confirm(kk) {
            const Rk = WR._fromVerification(this.verificationId, kk);
            return this.onConfirmation(Rk)
          }
        }
        async function Wr(kk, Rk, jk) {
          const Yk = oR(kk),
            Qk = await kY(Yk, Rk, (0, rk.H)(jk));
          return new er(Qk, (kk => Sj(Yk, kk)))
        }
        async function Or(kk, Rk, jk) {
          const Yk = (0, rk.H)(kk);
          await Ij(!1, Yk, "phone");
          const Qk = await kY(Yk.auth, Rk, (0, rk.H)(jk));
          return new er(Qk, (kk => qj(Yk, kk)))
        }
        async function Mr(kk, Rk, jk) {
          const Yk = (0, rk.H)(kk),
            Qk = await kY(Yk.auth, Rk, (0, rk.H)(jk));
          return new er(Qk, (kk => nj(Yk, kk)))
        }
        async function kY(kk, Rk, jk) {
          var rk;
          const Yk = await jk.verify();
          try {
            let Qk;
            if (Kk("string" === typeof Yk, kk, "argument-error"), Kk(jk.type === mr, kk, "argument-error"), Qk = "string" === typeof Rk ? {
                phoneNumber: Rk
              } : Rk, "session" in Qk) {
              const Rk = Qk.session;
              if ("phoneNumber" in Qk) {
                Kk("enroll" === Rk.type, kk, "internal-error");
                const jk = await
                function(kk, Rk) {
                  return vk(kk, "POST", "/v2/accounts/mfaEnrollment:start", Nk(kk, Rk))
                }(kk, {
                  idToken: Rk.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Qk.phoneNumber,
                    recaptchaToken: Yk
                  }
                });
                return jk.phoneSessionInfo.sessionInfo
              } {
                Kk("signin" === Rk.type, kk, "internal-error");
                const jk = (null === (rk = Qk.multiFactorHint) || void 0 === rk ? void 0 : rk.uid) || Qk.multiFactorUid;
                Kk(jk, kk, "missing-multi-factor-info");
                const wk = await
                function(kk, Rk) {
                  return vk(kk, "POST", "/v2/accounts/mfaSignIn:start", Nk(kk, Rk))
                }(kk, {
                  mfaPendingCredential: Rk.credential,
                  mfaEnrollmentId: jk,
                  phoneSignInInfo: {
                    recaptchaToken: Yk
                  }
                });
                return wk.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Rk
              } = await async function(kk, Rk) {
                return vk(kk, "POST", "/v1/accounts:sendVerificationCode", Nk(kk, Rk))
              }(kk, {
                phoneNumber: Qk.phoneNumber,
                recaptchaToken: Yk
              });
              return Rk
            }
          } finally {
            jk._reset()
          }
        }
        async function RY(kk, Rk) {
          await Bj((0, rk.H)(kk), Rk)
        }
        class jY {
          constructor(kk) {
            this.providerId = jY.PROVIDER_ID, this.auth = oR(kk)
          }
          verifyPhoneNumber(kk, Rk) {
            return kY(this.auth, kk, (0, rk.H)(Rk))
          }
          static credential(kk, Rk) {
            return WR._fromVerification(kk, Rk)
          }
          static credentialFromResult(kk) {
            const Rk = kk;
            return jY.credentialFromTaggedObject(Rk)
          }
          static credentialFromError(kk) {
            return jY.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: Rk
            } = kk;
            if (!Rk) return null;
            const {
              phoneNumber: jk,
              temporaryProof: rk
            } = Rk;
            return jk && rk ? WR._fromTokenResponse(jk, rk) : null
          }
        }

        function rY(kk, Rk) {
          return Rk ? wR(Rk) : (Kk(kk._popupRedirectResolver, kk, "argument-error"), kk._popupRedirectResolver)
        }
        jY.PROVIDER_ID = "phone", jY.PHONE_SIGN_IN_METHOD = "phone";
        class YY extends vR {
          constructor(kk) {
            super("custom", "custom"), this.params = kk
          }
          _getIdTokenResponse(kk) {
            return hR(kk, this._buildIdpRequest())
          }
          _linkToIdToken(kk, Rk) {
            return hR(kk, this._buildIdpRequest(Rk))
          }
          _getReauthenticationResolver(kk) {
            return hR(kk, this._buildIdpRequest())
          }
          _buildIdpRequest(kk) {
            const Rk = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return kk && (Rk.idToken = kk), Rk
          }
        }

        function QY(kk) {
          return lj(kk.auth, new YY(kk), kk.bypassAuthState)
        }

        function wY(kk) {
          const {
            auth: Rk,
            user: jk
          } = kk;
          return Kk(jk, Rk, "internal-error"), dj(jk, new YY(kk), kk.bypassAuthState)
        }
        async function TY(kk) {
          const {
            auth: Rk,
            user: jk
          } = kk;
          return Kk(jk, Rk, "internal-error"), Bj(jk, new YY(kk), kk.bypassAuthState)
        }
        class cY {
          constructor(kk, Rk, jk, rk) {
            let Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = kk, this.resolver = jk, this.user = rk, this.bypassAuthState = Yk, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Rk) ? Rk : [Rk]
          }
          execute() {
            return new Promise((async (kk, Rk) => {
              this.pendingPromise = {
                resolve: kk,
                reject: Rk
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (jk) {
                this.reject(jk)
              }
            }))
          }
          async onAuthEvent(kk) {
            const {
              urlResponse: Rk,
              sessionId: jk,
              postBody: rk,
              tenantId: Yk,
              error: Qk,
              type: wk
            } = kk;
            if (Qk) return void this.reject(Qk);
            const Tk = {
              auth: this.auth,
              requestUri: Rk,
              sessionId: jk,
              tenantId: Yk || void 0,
              postBody: rk || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(wk)(Tk))
            } catch (ck) {
              this.reject(ck)
            }
          }
          onError(kk) {
            this.reject(kk)
          }
          getIdpTask(kk) {
            switch (kk) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return QY;
              case "linkViaPopup":
              case "linkViaRedirect":
                return TY;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return wY;
              default:
                dk(this.auth, "internal-error")
            }
          }
          resolve(kk) {
            pk(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(kk), this.unregisterAndCleanUp()
          }
          reject(kk) {
            pk(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(kk), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const yY = new Zk(2e3, 1e4);
        async function UY(kk, Rk, jk) {
          const rk = oR(kk);
          qk(kk, Rk, Rj);
          const Yk = rY(rk, jk);
          return new EY(rk, "signInViaPopup", Rk, Yk).executeNotNull()
        }
        async function AY(kk, Rk, jk) {
          const Yk = (0, rk.H)(kk);
          qk(Yk.auth, Rk, Rj);
          const Qk = rY(Yk.auth, jk);
          return new EY(Yk.auth, "reauthViaPopup", Rk, Qk, Yk).executeNotNull()
        }
        async function CY(kk, Rk, jk) {
          const Yk = (0, rk.H)(kk);
          qk(Yk.auth, Rk, Rj);
          const Qk = rY(Yk.auth, jk);
          return new EY(Yk.auth, "linkViaPopup", Rk, Qk, Yk).executeNotNull()
        }
        class EY extends cY {
          constructor(kk, Rk, jk, rk, Yk) {
            super(kk, Rk, rk, Yk), this.provider = jk, this.authWindow = null, this.pollId = null, EY.currentPopupAction && EY.currentPopupAction.cancel(), EY.currentPopupAction = this
          }
          async executeNotNull() {
            const kk = await this.execute();
            return Kk(kk, this.auth, "internal-error"), kk
          }
          async onExecution() {
            pk(1 === this.filter.length, "Popup operations only handle one event");
            const kk = nr();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], kk), this.authWindow.associatedEvent = kk, this.resolver._originValidation(this.auth).catch((kk => {
              this.reject(kk)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (kk => {
              kk || this.reject(lk(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var kk;
            return (null === (kk = this.authWindow) || void 0 === kk ? void 0 : kk.associatedEvent) || null
          }
          cancel() {
            this.reject(lk(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, EY.currentPopupAction = null
          }
          pollUserCancellation() {
            const kk = () => {
              var Rk, jk;
              (null === (jk = null === (Rk = this.authWindow) || void 0 === Rk ? void 0 : Rk.window) || void 0 === jk ? void 0 : jk.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(lk(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(kk, yY.get())
            };
            kk()
          }
        }
        EY.currentPopupAction = null;
        const GY = "pendingRedirect",
          LY = new Map;
        class DY extends cY {
          constructor(kk, Rk) {
            super(kk, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Rk, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let kk = LY.get(this.auth._key());
            if (!kk) {
              try {
                const Rk = await async function(kk, Rk) {
                  const jk = dY(Rk),
                    rk = IY(kk);
                  if (!await rk._isAvailable()) return !1;
                  const Yk = "true" === await rk._get(jk);
                  return await rk._remove(jk), Yk
                }(this.resolver, this.auth) ? await super.execute() : null;
                kk = () => Promise.resolve(Rk)
              } catch (Rk) {
                kk = () => Promise.reject(Rk)
              }
              LY.set(this.auth._key(), kk)
            }
            return this.bypassAuthState || LY.set(this.auth._key(), (() => Promise.resolve(null))), kk()
          }
          async onAuthEvent(kk) {
            if ("signInViaRedirect" === kk.type) return super.onAuthEvent(kk);
            if ("unknown" !== kk.type) {
              if (kk.eventId) {
                const Rk = await this.auth._redirectUserForId(kk.eventId);
                if (Rk) return this.user = Rk, super.onAuthEvent(kk);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function bY(kk, Rk) {
          return IY(kk)._set(dY(Rk), "true")
        }

        function BY(kk, Rk) {
          LY.set(kk._key(), Rk)
        }

        function IY(kk) {
          return wR(kk._redirectPersistence)
        }

        function dY(kk) {
          return yR(GY, kk.config.apiKey, kk.name)
        }

        function lY(kk, Rk, jk) {
          return async function(kk, Rk, jk) {
            const rk = oR(kk);
            qk(kk, Rk, Rj), await rk._initializationPromise;
            const Yk = rY(rk, jk);
            return await bY(Yk, rk), Yk._openRedirect(rk, Rk, "signInViaRedirect")
          }(kk, Rk, jk)
        }

        function SY(kk, Rk, jk) {
          return async function(kk, Rk, jk) {
            const Yk = (0, rk.H)(kk);
            qk(Yk.auth, Rk, Rj), await Yk.auth._initializationPromise;
            const Qk = rY(Yk.auth, jk);
            await bY(Qk, Yk.auth);
            const wk = await aY(Yk);
            return Qk._openRedirect(Yk.auth, Rk, "reauthViaRedirect", wk)
          }(kk, Rk, jk)
        }

        function qY(kk, Rk, jk) {
          return async function(kk, Rk, jk) {
            const Yk = (0, rk.H)(kk);
            qk(Yk.auth, Rk, Rj), await Yk.auth._initializationPromise;
            const Qk = rY(Yk.auth, jk);
            await Ij(!1, Yk, Rk.providerId), await bY(Qk, Yk.auth);
            const wk = await aY(Yk);
            return Qk._openRedirect(Yk.auth, Rk, "linkViaRedirect", wk)
          }(kk, Rk, jk)
        }
        async function nY(kk, Rk) {
          return await oR(kk)._initializationPromise, KY(kk, Rk, !1)
        }
        async function KY(kk, Rk) {
          let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const rk = oR(kk),
            Yk = rY(rk, Rk),
            Qk = new DY(rk, Yk, jk),
            wk = await Qk.execute();
          return wk && !jk && (delete wk.user._redirectEventId, await rk._persistUserIfCurrent(wk.user), await rk._setRedirectUser(null, Rk)), wk
        }
        async function aY(kk) {
          const Rk = nr(`${kk.uid}:::`);
          return kk._redirectEventId = Rk, await kk.auth._setRedirectUser(kk), await kk.auth._persistUserIfCurrent(kk), Rk
        }
        class pY {
          constructor(kk) {
            this.auth = kk, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(kk) {
            this.consumers.add(kk), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, kk) && (this.sendToConsumer(this.queuedRedirectEvent, kk), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(kk) {
            this.consumers.delete(kk)
          }
          onEvent(kk) {
            if (this.hasEventBeenHandled(kk)) return !1;
            let Rk = !1;
            return this.consumers.forEach((jk => {
              this.isEventForConsumer(kk, jk) && (Rk = !0, this.sendToConsumer(kk, jk), this.saveEventToCache(kk))
            })), this.hasHandledPotentialRedirect || ! function(kk) {
              switch (kk.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return FY(kk);
                default:
                  return !1
              }
            }(kk) || (this.hasHandledPotentialRedirect = !0, Rk || (this.queuedRedirectEvent = kk, Rk = !0)), Rk
          }
          sendToConsumer(kk, Rk) {
            var jk;
            if (kk.error && !FY(kk)) {
              const rk = (null === (jk = kk.error.code) || void 0 === jk ? void 0 : jk.split("auth/")[1]) || "internal-error";
              Rk.onError(lk(this.auth, rk))
            } else Rk.onAuthEvent(kk)
          }
          isEventForConsumer(kk, Rk) {
            const jk = null === Rk.eventId || !!kk.eventId && kk.eventId === Rk.eventId;
            return Rk.filter.includes(kk.type) && jk
          }
          hasEventBeenHandled(kk) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(zY(kk))
          }
          saveEventToCache(kk) {
            this.cachedEventUids.add(zY(kk)), this.lastProcessedEventTime = Date.now()
          }
        }

        function zY(kk) {
          return [kk.type, kk.eventId, kk.sessionId, kk.tenantId].filter((kk => kk)).join("-")
        }

        function FY(kk) {
          let {
            type: Rk,
            error: jk
          } = kk;
          return "unknown" === Rk && "auth/no-auth-event" === (null === jk || void 0 === jk ? void 0 : jk.code)
        }
        const HY = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          ZY = /^https?/;
        async function oY(kk) {
          if (kk.config.emulator) return;
          const {
            authorizedDomains: Rk
          } = await async function(kk) {
            return vk(kk, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(kk);
          for (const rk of Rk) try {
            if (tY(rk)) return
          } catch (jk) {}
          dk(kk, "unauthorized-domain")
        }

        function tY(kk) {
          const Rk = zk(),
            {
              protocol: jk,
              hostname: rk
            } = new URL(Rk);
          if (kk.startsWith("chrome-extension://")) {
            const Yk = new URL(kk);
            return "" === Yk.hostname && "" === rk ? "chrome-extension:" === jk && kk.replace("chrome-extension://", "") === Rk.replace("chrome-extension://", "") : "chrome-extension:" === jk && Yk.hostname === rk
          }
          if (!ZY.test(jk)) return !1;
          if (HY.test(kk)) return rk === kk;
          const Yk = kk.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Yk + "|" + Yk + ")$", "i").test(rk)
        }
        const XY = new Zk(3e4, 6e4);

        function xY() {
          const kk = ar().___jsl;
          if (null === kk || void 0 === kk ? void 0 : kk.H)
            for (const Rk of Object.keys(kk.H))
              if (kk.H[Rk].r = kk.H[Rk].r || [], kk.H[Rk].L = kk.H[Rk].L || [], kk.H[Rk].r = [...kk.H[Rk].L], kk.CP)
                for (let jk = 0; jk < kk.CP.length; jk++) kk.CP[jk] = null
        }
        let JY = null;

        function NY(kk) {
          return JY = JY || function(kk) {
            return new Promise(((Rk, jk) => {
              var rk, Yk, Qk;

              function wk() {
                xY(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Rk(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    xY(), jk(lk(kk, "network-request-failed"))
                  },
                  timeout: XY.get()
                })
              }
              if (null === (Yk = null === (rk = ar().gapi) || void 0 === rk ? void 0 : rk.iframes) || void 0 === Yk ? void 0 : Yk.Iframe) Rk(gapi.iframes.getContext());
              else {
                if (!(null === (Qk = ar().gapi) || void 0 === Qk ? void 0 : Qk.load)) {
                  const Rk = pR("iframefcb");
                  return ar()[Rk] = () => {
                    gapi.load ? wk() : jk(lk(kk, "network-request-failed"))
                  }, aR(`https://apis.google.com/js/api.js?onload=${Rk}`).catch((kk => jk(kk)))
                }
                wk()
              }
            })).catch((kk => {
              throw JY = null, kk
            }))
          }(kk), JY
        }
        const vY = new Zk(5e3, 15e3),
          fY = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          iY = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function VY(kk) {
          const Rk = kk.config;
          Kk(Rk.authDomain, kk, "auth-domain-config-required");
          const jk = Rk.emulator ? tk(Rk, "emulator/auth/iframe") : `https://${kk.config.authDomain}/__/auth/iframe`,
            Qk = {
              apiKey: Rk.apiKey,
              appName: kk.name,
              v: Yk.e
            },
            wk = iY.get(kk.config.apiHost);
          wk && (Qk.eid = wk);
          const Tk = kk._getFrameworks();
          return Tk.length && (Qk.fw = Tk.join(",")), `${jk}?${(0,rk.V)(Qk).slice(1)}`
        }
        const sY = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class uY {
          constructor(kk) {
            this.window = kk, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (kk) {}
          }
        }

        function PY(kk, Rk, jk) {
          let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const wk = Math.max((window.screen.availHeight - Qk) / 2, 0).toString(),
            Tk = Math.max((window.screen.availWidth - Yk) / 2, 0).toString();
          let ck = "";
          const yk = Object.assign(Object.assign({}, sY), {
              width: Yk.toString(),
              height: Qk.toString(),
              top: wk,
              left: Tk
            }),
            Uk = (0, rk.K)().toLowerCase();
          jk && (ck = GR(Uk) ? "_blank" : jk), CR(Uk) && (Rk = Rk || "http://localhost", yk.scrollbars = "yes");
          const Ak = Object.entries(yk).reduce(((kk, Rk) => {
            let [jk, rk] = Rk;
            return `${kk}${jk}=${rk},`
          }), "");
          if (function() {
              var kk;
              return IR(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.K)()) && !!(null === (kk = window.navigator) || void 0 === kk ? void 0 : kk.standalone)
            }(Uk) && "_self" !== ck) return function(kk, Rk) {
            const jk = document.createElement("a");
            jk.href = kk, jk.target = Rk;
            const rk = document.createEvent("MouseEvent");
            rk.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), jk.dispatchEvent(rk)
          }(Rk || "", ck), new uY(null);
          const Ck = window.open(Rk || "", ck, Ak);
          Kk(Ck, kk, "popup-blocked");
          try {
            Ck.focus()
          } catch (Ek) {}
          return new uY(Ck)
        }
        const mY = "__/auth/handler",
          hY = "emulator/auth/handler",
          gY = encodeURIComponent("fac");
        async function eY(kk, Rk, jk, Qk, wk, Tk) {
            Kk(kk.config.authDomain, kk, "auth-domain-config-required"), Kk(kk.config.apiKey, kk, "invalid-api-key");
            const ck = {
              apiKey: kk.config.apiKey,
              appName: kk.name,
              authType: jk,
              redirectUrl: Qk,
              v: Yk.e,
              eventId: wk
            };
            if (Rk instanceof Rj) {
              Rk.setDefaultLanguage(kk.languageCode), ck.providerId = Rk.providerId || "", (0, rk.M)(Rk.getCustomParameters()) || (ck.customParameters = JSON.stringify(Rk.getCustomParameters()));
              for (const [kk, Rk] of Object.entries(Tk || {})) ck[kk] = Rk
            }
            if (Rk instanceof jj) {
              const kk = Rk.getScopes().filter((kk => "" !== kk));
              kk.length > 0 && (ck.scopes = kk.join(","))
            }
            kk.tenantId && (ck.tid = kk.tenantId);
            const yk = ck;
            for (const rk of Object.keys(yk)) void 0 === yk[rk] && delete yk[rk];
            const Uk = await kk._getAppCheckToken(),
              Ak = Uk ? `#${gY}=${encodeURIComponent(Uk)}` : "";
            return `${function(kk){let{config:Rk}=kk;if(!Rk.emulator)return`
            https: //${Rk.authDomain}/${mY}`;return tk(Rk,hY)}(kk)}?${(0,rk.V)(yk).slice(1)}${Ak}`}const WY="webStorageSupport";const OY=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Sr,this._completeRedirectFn=KY,this._overrideRedirectResult=BY}async _openPopup(kk,Rk,jk,rk){var Yk;pk(null===(Yk=this.eventManagers[kk._key()])||void 0===Yk?void 0:Yk.manager,"_initialize() not called before _openPopup()");return PY(kk,await eY(kk,Rk,jk,zk(),rk),nr())}async _openRedirect(kk,Rk,jk,rk){await this._originValidation(kk);return function(kk){ar().location.href=kk}(await eY(kk,Rk,jk,zk(),rk)),new Promise((()=>{}))}_initialize(kk){const Rk=kk._key();if(this.eventManagers[Rk]){const{manager:kk,promise:jk}=this.eventManagers[Rk];return kk?Promise.resolve(kk):(pk(jk,"If manager is not set, promise should be"),jk)}const jk=this.initAndGetManager(kk);return this.eventManagers[Rk]={promise:jk},jk.catch((()=>{delete this.eventManagers[Rk]})),jk}async initAndGetManager(kk){const Rk=await async function(kk){const Rk=await NY(kk),jk=ar().gapi;return Kk(jk,kk,"internal-error"),Rk.open({where:document.body,url:VY(kk),messageHandlersFilter:jk.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:fY,dontclear:!0},(Rk=>new Promise((async(jk,rk)=>{await Rk.restyle({setHideOnLeave:!1});const Yk=lk(kk,"network-request-failed"),Qk=ar().setTimeout((()=>{rk(Yk)}),vY.get());function wk(){ar().clearTimeout(Qk),jk(Rk)}Rk.ping(wk).then(wk,(()=>{rk(Yk)}))}))))}(kk),jk=new pY(kk);return Rk.register("authEvent",(Rk=>{Kk(null===Rk||void 0===Rk?void 0:Rk.authEvent,kk,"invalid-auth-event");return{status:jk.onEvent(Rk.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[kk._key()]={manager:jk},this.iframes[kk._key()]=Rk,jk}_isIframeWebStorageSupported(kk,Rk){this.iframes[kk._key()].send(WY,{type:WY},(jk=>{var rk;const Yk=null===(rk=null===jk||void 0===jk?void 0:jk[0])||void 0===rk?void 0:rk[WY];void 0!==Yk&&Rk(!!Yk),dk(kk,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(kk){const Rk=kk._key();return this.originValidationPromises[Rk]||(this.originValidationPromises[Rk]=oY(kk)),this.originValidationPromises[Rk]}get _shouldInitProactively(){return dR()||ER()||IR()}};class MY{constructor(kk){this.factorId=kk}_process(kk,Rk,jk){switch(Rk.type){case"enroll":return this._finalizeEnroll(kk,Rk.credential,jk);case"signin":return this._finalizeSignIn(kk,Rk.credential);default:return ak("unexpected MultiFactorSessionType")}}}class kQ extends MY{constructor(kk){super("phone"),this.credential=kk}static _fromCredential(kk){return new kQ(kk)}_finalizeEnroll(kk,Rk,jk){return function(kk,Rk){return vk(kk,"POST","/v2/accounts/mfaEnrollment:finalize",Nk(kk,Rk))}(kk,{idToken:Rk,displayName:jk,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(kk,Rk){return function(kk,Rk){return vk(kk,"POST","/v2/accounts/mfaSignIn:finalize",Nk(kk,Rk))}(kk,{mfaPendingCredential:Rk,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class RQ{constructor(){}static assertion(kk){return kQ._fromCredential(kk)}}RQ.FACTOR_ID="phone";class jQ{static assertionForEnrollment(kk,Rk){return rQ._fromSecret(kk,Rk)}static assertionForSignIn(kk,Rk){return rQ._fromEnrollmentId(kk,Rk)}static async generateSecret(kk){const Rk=kk;Kk("undefined"!==typeof Rk.auth,"internal-error");const jk=await(rk=Rk.auth,Yk={idToken:Rk.credential,totpEnrollmentInfo:{}},vk(rk,"POST","/v2/accounts/mfaEnrollment:start",Nk(rk,Yk)));var rk,Yk;return YQ._fromStartTotpMfaEnrollmentResponse(jk,Rk.auth)}}jQ.FACTOR_ID="totp";class rQ extends MY{constructor(kk,Rk,jk){super("totp"),this.otp=kk,this.enrollmentId=Rk,this.secret=jk}static _fromSecret(kk,Rk){return new rQ(Rk,void 0,kk)}static _fromEnrollmentId(kk,Rk){return new rQ(Rk,kk)}async _finalizeEnroll(kk,Rk,jk){return Kk("undefined"!==typeof this.secret,kk,"argument-error"),function(kk,Rk){return vk(kk,"POST","/v2/accounts/mfaEnrollment:finalize",Nk(kk,Rk))}(kk,{idToken:Rk,displayName:jk,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(kk,Rk){Kk(void 0!==this.enrollmentId&&void 0!==this.otp,kk,"argument-error");const jk={verificationCode:this.otp};return function(kk,Rk){return vk(kk,"POST","/v2/accounts/mfaSignIn:finalize",Nk(kk,Rk))}(kk,{mfaPendingCredential:Rk,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:jk})}}class YQ{constructor(kk,Rk,jk,rk,Yk,Qk,wk){this.sessionInfo=Qk,this.auth=wk,this.secretKey=kk,this.hashingAlgorithm=Rk,this.codeLength=jk,this.codeIntervalSeconds=rk,this.enrollmentCompletionDeadline=Yk}static _fromStartTotpMfaEnrollmentResponse(kk,Rk){return new YQ(kk.totpSessionInfo.sharedSecretKey,kk.totpSessionInfo.hashingAlgorithm,kk.totpSessionInfo.verificationCodeLength,kk.totpSessionInfo.periodSec,new Date(kk.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),kk.totpSessionInfo.sessionInfo,Rk)}_makeTotpVerificationInfo(kk){return{sessionInfo:this.sessionInfo,verificationCode:kk}}generateQrCodeUrl(kk,Rk){var jk;let rk=!1;return(QQ(kk)||QQ(Rk))&&(rk=!0),rk&&(QQ(kk)&&(kk=(null===(jk=this.auth.currentUser)||void 0===jk?void 0:jk.email)||"unknownuser"),QQ(Rk)&&(Rk=this.auth.name)),`otpauth://totp/${Rk}:${kk}?secret=${this.secretKey}&issuer=${Rk}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function QQ(kk){return"undefined"===typeof kk||0===(null===kk||void 0===kk?void 0:kk.length)}var wQ="@firebase/auth",TQ="0.23.2";class cQ{constructor(kk){this.auth=kk,this.internalListeners=new Map}getUid(){var kk;return this.assertAuthConfigured(),(null===(kk=this.auth.currentUser)||void 0===kk?void 0:kk.uid)||null}async getToken(kk){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(kk)}}addAuthTokenListener(kk){if(this.assertAuthConfigured(),this.internalListeners.has(kk))return;const Rk=this.auth.onIdTokenChanged((Rk=>{kk((null===Rk||void 0===Rk?void 0:Rk.stsTokenManager.accessToken)||null)}));this.internalListeners.set(kk,Rk),this.updateProactiveRefresh()}removeAuthTokenListener(kk){this.assertAuthConfigured();const Rk=this.internalListeners.get(kk);Rk&&(this.internalListeners.delete(kk),Rk(),this.updateProactiveRefresh())}assertAuthConfigured(){Kk(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const yQ=(0,rk.G)("authIdTokenMaxAge")||300;let UQ=null;const AQ=kk=>async Rk=>{const jk=Rk&&await Rk.getIdTokenResult(),rk=jk&&((new Date).getTime()-Date.parse(jk.issuedAtTime))/1e3;if(rk&&rk>yQ)return;const Yk=null===jk||void 0===jk?void 0:jk.token;UQ!==Yk&&(UQ=Yk,await fetch(kk,{method:Yk?"POST":"DELETE",headers:Yk?{Authorization:`Bearer ${Yk}`}:{}}))};function CQ(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Yk.L)();const Rk=(0,Yk.u)(kk,"auth");if(Rk.isInitialized())return Rk.getImmediate();const jk=XR(kk,{popupRedirectResolver:OY,persistence:[Nr,dr,Sr]}),Qk=(0,rk.G)("authTokenSyncURL");if(Qk){const kk=AQ(Qk);Qr(jk,kk,(()=>kk(jk.currentUser))),Yr(jk,(Rk=>kk(Rk)))}const wk=(0,rk.E)("auth");return wk&&xR(jk,`http://${wk}`),jk}var EQ;EQ="Browser",(0,Yk.w)(new Tk.f("auth",((kk,Rk)=>{let{options:jk}=Rk;const rk=kk.getProvider("app").getImmediate(),Yk=kk.getProvider("heartbeat"),Qk=kk.getProvider("app-check-internal"),{apiKey:wk,authDomain:Tk}=rk.options;Kk(wk&&!wk.includes(":"),"invalid-api-key",{appName:rk.name});const ck={apiKey:wk,authDomain:Tk,clientPlatform:EQ,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:lR(EQ)},yk=new ZR(rk,Yk,Qk,ck);return function(kk,Rk){const jk=(null===Rk||void 0===Rk?void 0:Rk.persistence)||[],rk=(Array.isArray(jk)?jk:[jk]).map(wR);(null===Rk||void 0===Rk?void 0:Rk.errorMap)&&kk._updateErrorMap(Rk.errorMap),kk._initializeWithPersistence(rk,null===Rk||void 0===Rk?void 0:Rk.popupRedirectResolver)}(yk,jk),yk}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((kk,Rk,jk)=>{kk.getProvider("auth-internal").initialize()}))),(0,Yk.w)(new Tk.f("auth-internal",(kk=>(kk=>new cQ(kk))(oR(kk.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Yk.T)(wQ,TQ,function(kk){switch(kk){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(EQ)),(0,Yk.T)(wQ,TQ,"esm2017")}};Object.freeze(modules);for(const kk in modules)Object.freeze(modules[kk]);