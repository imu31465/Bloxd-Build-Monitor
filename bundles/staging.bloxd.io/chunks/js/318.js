/*! For license information please see 1zrnn8.318.e63dc783.chunk.js.LICENSE.txt */
export const id = 318;
export const ids = [318];
export const modules = {
    43545: (ee, Me, Pe) => {
        Pe.r(Me), Pe.d(Me, {
          ActionCodeOperation: () => ke,
          ActionCodeURL: () => sM,
          AuthCredential: () => LM,
          AuthErrorCodes: () => Re,
          EmailAuthCredential: () => qM,
          EmailAuthProvider: () => tM,
          FacebookAuthProvider: () => BP,
          FactorId: () => Fe,
          GithubAuthProvider: () => EP,
          GoogleAuthProvider: () => fP,
          OAuthCredential: () => pM,
          OAuthProvider: () => PP,
          OperationType: () => Ke,
          PhoneAuthCredential: () => jM,
          PhoneAuthProvider: () => Mf,
          PhoneMultiFactorGenerator: () => PE,
          ProviderId: () => ge,
          RecaptchaVerifier: () => pB,
          SAMLAuthProvider: () => QP,
          SignInMethod: () => Ue,
          TotpMultiFactorGenerator: () => BE,
          TotpSecret: () => EE,
          TwitterAuthProvider: () => FP,
          applyActionCode: () => JP,
          beforeAuthStateChanged: () => fB,
          browserLocalPersistence: () => ZB,
          browserPopupRedirectResolver: () => tf,
          browserSessionPersistence: () => rB,
          checkActionCode: () => XP,
          confirmPasswordReset: () => wP,
          connectAuthEmulator: () => GM,
          createUserWithEmailAndPassword: () => GP,
          debugErrorMap: () => de,
          deleteUser: () => gB,
          fetchSignInMethodsForEmail: () => WP,
          getAdditionalUserInfo: () => eB,
          getAuth: () => iE,
          getIdToken: () => qe,
          getIdTokenResult: () => ze,
          getMultiFactorResolver: () => kB,
          getRedirectResult: () => bf,
          inMemoryPersistence: () => QM,
          indexedDBLocalPersistence: () => yB,
          initializeAuth: () => lM,
          initializeRecaptchaConfig: () => PB,
          isSignInWithEmailLink: () => LP,
          linkWithCredential: () => IP,
          linkWithPhoneNumber: () => sB,
          linkWithPopup: () => Kf,
          linkWithRedirect: () => Df,
          multiFactor: () => mB,
          onAuthStateChanged: () => EB,
          onIdTokenChanged: () => BB,
          parseActionCodeURL: () => hM,
          prodErrorMap: () => me,
          reauthenticateWithCredential: () => DP,
          reauthenticateWithPhoneNumber: () => hB,
          reauthenticateWithPopup: () => Uf,
          reauthenticateWithRedirect: () => If,
          reload: () => eM,
          sendEmailVerification: () => YP,
          sendPasswordResetEmail: () => oP,
          sendSignInLinkToEmail: () => yP,
          setPersistence: () => MB,
          signInAnonymously: () => kP,
          signInWithCredential: () => rP,
          signInWithCustomToken: () => bP,
          signInWithEmailAndPassword: () => VP,
          signInWithEmailLink: () => CP,
          signInWithPhoneNumber: () => jB,
          signInWithPopup: () => gf,
          signInWithRedirect: () => rf,
          signOut: () => FB,
          unlink: () => OP,
          updateCurrentUser: () => QB,
          updateEmail: () => HP,
          updatePassword: () => qP,
          updatePhoneNumber: () => ef,
          updateProfile: () => xP,
          useDeviceLanguage: () => NB,
          verifyBeforeUpdateEmail: () => TP,
          verifyPasswordResetCode: () => lP
        });
        var Be = Pe(43528),
          fe = Pe(43515);

        function Ee(ee, Me) {
          var Pe = {};
          for (var Be in ee) Object.prototype.hasOwnProperty.call(ee, Be) && Me.indexOf(Be) < 0 && (Pe[Be] = ee[Be]);
          if (null != ee && "function" === typeof Object.getOwnPropertySymbols) {
            var fe = 0;
            for (Be = Object.getOwnPropertySymbols(ee); fe < Be.length; fe++) Me.indexOf(Be[fe]) < 0 && Object.prototype.propertyIsEnumerable.call(ee, Be[fe]) && (Pe[Be[fe]] = ee[Be[fe]])
          }
          return Pe
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Ne = Pe(43533),
          Qe = Pe(43523);
        const Fe = {
            PHONE: "phone",
            TOTP: "totp"
          },
          ge = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Ue = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Ke = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          ke = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function ie() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const de = function() {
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
          me = ie,
          Oe = new Be.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          Re = {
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
          ue = new Ne.f("@firebase/auth");

        function Ze(ee) {
          if (ue.logLevel <= Ne.b.ERROR) {
            for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
            ue.error(`Auth (${fe.i}): ${ee}`, ...Pe)
          }
        }

        function Se(ee) {
          for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
          throw be(ee, ...Pe)
        }

        function re(ee) {
          for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
          return be(ee, ...Pe)
        }

        function Ie(ee, Me, Pe) {
          const fe = Object.assign(Object.assign({}, me()), {
            [Me]: Pe
          });
          return new Be.f("auth", "Firebase", fe).create(Me, {
            appName: ee.name
          })
        }

        function De(ee, Me, Pe) {
          if (!(Me instanceof Pe)) throw Pe.name !== Me.constructor.name && Se(ee, "argument-error"), Ie(ee, "argument-error", `Type of ${Me.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function be(ee) {
          for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
          if ("string" !== typeof ee) {
            const Me = Pe[0],
              Be = [...Pe.slice(1)];
            return Be[0] && (Be[0].appName = ee.name), ee._errorFactory.create(Me, ...Be)
          }
          return Oe.create(ee, ...Pe)
        }

        function ve(ee, Me) {
          if (!ee) {
            for (var Pe = arguments.length, Be = new Array(Pe > 2 ? Pe - 2 : 0), fe = 2; fe < Pe; fe++) Be[fe - 2] = arguments[fe];
            throw be(Me, ...Be)
          }
        }

        function ne(ee) {
          const Me = "INTERNAL ASSERTION FAILED: " + ee;
          throw Ze(Me), new Error(Me)
        }

        function Ae(ee, Me) {
          ee || ne(Me)
        }

        function ae() {
          var ee;
          return "undefined" !== typeof self && (null === (ee = self.location) || void 0 === ee ? void 0 : ee.href) || ""
        }

        function oe() {
          return "http:" === we() || "https:" === we()
        }

        function we() {
          var ee;
          return "undefined" !== typeof self && (null === (ee = self.location) || void 0 === ee ? void 0 : ee.protocol) || null
        }
        class Je {
          constructor(ee, Me) {
            this.shortDelay = ee, this.longDelay = Me, Ae(Me > ee, "Short delay should be less than long delay!"), this.isMobile = (0, Be.U)() || (0, Be.W)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (oe() || (0, Be.L)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function Xe(ee, Me) {
          Ae(ee.emulator, "Emulator should always be set here");
          const {
            url: Pe
          } = ee.emulator;
          return Me ? `${Pe}${Me.startsWith("/")?Me.slice(1):Me}` : Pe
        }
        class le {
          static initialize(ee, Me, Pe) {
            this.fetchImpl = ee, Me && (this.headersImpl = Me), Pe && (this.responseImpl = Pe)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void ne("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void ne("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void ne("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Ge = {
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
          Ve = new Je(3e4, 6e4);

        function ye(ee, Me) {
          return ee.tenantId && !Me.tenantId ? Object.assign(Object.assign({}, Me), {
            tenantId: ee.tenantId
          }) : Me
        }
        async function Le(ee, Me, Pe, fe) {
          return Ce(ee, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Ee = {},
              Ne = {};
            fe && ("GET" === Me ? Ne = fe : Ee = {
              body: JSON.stringify(fe)
            });
            const Qe = (0, Be.Z)(Object.assign({
                key: ee.config.apiKey
              }, Ne)).slice(1),
              Fe = await ee._getAdditionalHeaders();
            return Fe["Content-Type"] = "application/json", ee.languageCode && (Fe["X-Firebase-Locale"] = ee.languageCode), le.fetch()(Ye(ee, ee.config.apiHost, Pe, Qe), Object.assign({
              method: Me,
              headers: Fe,
              referrerPolicy: "no-referrer"
            }, Ee))
          }))
        }
        async function Ce(ee, Me, Pe) {
          ee._canInitEmulator = !1;
          const fe = Object.assign(Object.assign({}, Ge), Me);
          try {
            const Me = new Te(ee),
              Be = await Promise.race([Pe(), Me.promise]);
            Me.clearNetworkTimeout();
            const Ee = await Be.json();
            if ("needConfirmation" in Ee) throw xe(ee, "account-exists-with-different-credential", Ee);
            if (Be.ok && !("errorMessage" in Ee)) return Ee;
            {
              const Me = Be.ok ? Ee.errorMessage : Ee.error.message,
                [Pe, Ne] = Me.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Pe) throw xe(ee, "credential-already-in-use", Ee);
              if ("EMAIL_EXISTS" === Pe) throw xe(ee, "email-already-in-use", Ee);
              if ("USER_DISABLED" === Pe) throw xe(ee, "user-disabled", Ee);
              const Qe = fe[Pe] || Pe.toLowerCase().replace(/[_\s]+/g, "-");
              if (Ne) throw Ie(ee, Qe, Ne);
              Se(ee, Qe)
            }
          } catch (Ee) {
            if (Ee instanceof Be.g) throw Ee;
            Se(ee, "network-request-failed", {
              message: String(Ee)
            })
          }
        }
        async function We(ee, Me, Pe, Be) {
          let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Ee = await Le(ee, Me, Pe, Be, fe);
          return "mfaPendingCredential" in Ee && Se(ee, "multi-factor-auth-required", {
            _serverResponse: Ee
          }), Ee
        }

        function Ye(ee, Me, Pe, Be) {
          const fe = `${Me}${Pe}?${Be}`;
          return ee.config.emulator ? Xe(ee.config, fe) : `${ee.config.apiScheme}://${fe}`
        }
        class Te {
          constructor(ee) {
            this.auth = ee, this.timer = null, this.promise = new Promise(((ee, Me) => {
              this.timer = setTimeout((() => Me(re(this.auth, "network-request-failed"))), Ve.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function xe(ee, Me, Pe) {
          const Be = {
            appName: ee.name
          };
          Pe.email && (Be.email = Pe.email), Pe.phoneNumber && (Be.phoneNumber = Pe.phoneNumber);
          const fe = re(ee, Me, Be);
          return fe.customData._tokenResponse = Pe, fe
        }

        function He(ee) {
          if (ee) try {
            const Me = new Date(Number(ee));
            if (!isNaN(Me.getTime())) return Me.toUTCString()
          } catch (Me) {}
        }

        function qe(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Be.I)(ee).getIdToken(Me)
        }
        async function ze(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Pe = (0, Be.I)(ee),
            fe = await Pe.getIdToken(Me),
            Ee = ce(fe);
          ve(Ee && Ee.exp && Ee.auth_time && Ee.iat, Pe.auth, "internal-error");
          const Ne = "object" === typeof Ee.firebase ? Ee.firebase : void 0,
            Qe = null === Ne || void 0 === Ne ? void 0 : Ne.sign_in_provider;
          return {
            claims: Ee,
            token: fe,
            authTime: He(pe(Ee.auth_time)),
            issuedAtTime: He(pe(Ee.iat)),
            expirationTime: He(pe(Ee.exp)),
            signInProvider: Qe || null,
            signInSecondFactor: (null === Ne || void 0 === Ne ? void 0 : Ne.sign_in_second_factor) || null
          }
        }

        function pe(ee) {
          return 1e3 * Number(ee)
        }

        function ce(ee) {
          const [Me, Pe, fe] = ee.split(".");
          if (void 0 === Me || void 0 === Pe || void 0 === fe) return Ze("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ee = (0, Be.m)(Pe);
            return ee ? JSON.parse(ee) : (Ze("Failed to decode base64 JWT payload"), null)
          } catch (Ee) {
            return Ze("Caught error parsing JWT payload as JSON", null === Ee || void 0 === Ee ? void 0 : Ee.toString()), null
          }
        }
        async function je(ee, Me) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Me;
          try {
            return await Me
          } catch (Pe) {
            throw Pe instanceof Be.g && function(ee) {
              let {
                code: Me
              } = ee;
              return "auth/user-disabled" === Me || "auth/user-token-expired" === Me
            }(Pe) && ee.auth.currentUser === ee && await ee.auth.signOut(), Pe
          }
        }
        class se {
          constructor(ee) {
            this.user = ee, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(ee) {
            var Me;
            if (ee) {
              const ee = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ee
            } {
              this.errorBackoff = 3e4;
              const ee = (null !== (Me = this.user.stsTokenManager.expirationTime) && void 0 !== Me ? Me : 0) - Date.now() - 3e5;
              return Math.max(0, ee)
            }
          }
          schedule() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Me = this.getInterval(ee);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Me)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (ee) {
              return void("auth/network-request-failed" === (null === ee || void 0 === ee ? void 0 : ee.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class he {
          constructor(ee, Me) {
            this.createdAt = ee, this.lastLoginAt = Me, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = He(this.lastLoginAt), this.creationTime = He(this.createdAt)
          }
          _copy(ee) {
            this.createdAt = ee.createdAt, this.lastLoginAt = ee.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function te(ee) {
          var Me;
          const Pe = ee.auth,
            Be = await ee.getIdToken(),
            fe = await je(ee, async function(ee, Me) {
              return Le(ee, "POST", "/v1/accounts:lookup", Me)
            }(Pe, {
              idToken: Be
            }));
          ve(null === fe || void 0 === fe ? void 0 : fe.users.length, Pe, "internal-error");
          const Ne = fe.users[0];
          ee._notifyReloadListener(Ne);
          const Qe = (null === (Me = Ne.providerUserInfo) || void 0 === Me ? void 0 : Me.length) ? Ne.providerUserInfo.map((ee => {
            var {
              providerId: Me
            } = ee, Pe = Ee(ee, ["providerId"]);
            return {
              providerId: Me,
              uid: Pe.rawId || "",
              displayName: Pe.displayName || null,
              email: Pe.email || null,
              phoneNumber: Pe.phoneNumber || null,
              photoURL: Pe.photoUrl || null
            }
          })) : [];
          const Fe = (ge = ee.providerData, Ue = Qe, [...ge.filter((ee => !Ue.some((Me => Me.providerId === ee.providerId)))), ...Ue]);
          var ge, Ue;
          const Ke = ee.isAnonymous,
            ke = !(ee.email && Ne.passwordHash) && !(null === Fe || void 0 === Fe ? void 0 : Fe.length),
            ie = !!Ke && ke,
            de = {
              uid: Ne.localId,
              displayName: Ne.displayName || null,
              photoURL: Ne.photoUrl || null,
              email: Ne.email || null,
              emailVerified: Ne.emailVerified || !1,
              phoneNumber: Ne.phoneNumber || null,
              tenantId: Ne.tenantId || null,
              providerData: Fe,
              metadata: new he(Ne.createdAt, Ne.lastLoginAt),
              isAnonymous: ie
            };
          Object.assign(ee, de)
        }
        async function eM(ee) {
          const Me = (0, Be.I)(ee);
          await te(Me), await Me.auth._persistUserIfCurrent(Me), Me.auth._notifyListenersIfCurrent(Me)
        }
        class MM {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ee) {
            ve(ee.idToken, "internal-error"), ve("undefined" !== typeof ee.idToken, "internal-error"), ve("undefined" !== typeof ee.refreshToken, "internal-error");
            const Me = "expiresIn" in ee && "undefined" !== typeof ee.expiresIn ? Number(ee.expiresIn) : function(ee) {
              const Me = ce(ee);
              return ve(Me, "internal-error"), ve("undefined" !== typeof Me.exp, "internal-error"), ve("undefined" !== typeof Me.iat, "internal-error"), Number(Me.exp) - Number(Me.iat)
            }(ee.idToken);
            this.updateTokensAndExpiration(ee.idToken, ee.refreshToken, Me)
          }
          async getToken(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return ve(!this.accessToken || this.refreshToken, ee, "user-token-expired"), Me || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ee, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ee, Me) {
            const {
              accessToken: Pe,
              refreshToken: fe,
              expiresIn: Ee
            } = await async function(ee, Me) {
              const Pe = await Ce(ee, {}, (async () => {
                const Pe = (0, Be.Z)({
                    grant_type: "refresh_token",
                    refresh_token: Me
                  }).slice(1),
                  {
                    tokenApiHost: fe,
                    apiKey: Ee
                  } = ee.config,
                  Ne = Ye(ee, fe, "/v1/token", `key=${Ee}`),
                  Qe = await ee._getAdditionalHeaders();
                return Qe["Content-Type"] = "application/x-www-form-urlencoded", le.fetch()(Ne, {
                  method: "POST",
                  headers: Qe,
                  body: Pe
                })
              }));
              return {
                accessToken: Pe.access_token,
                expiresIn: Pe.expires_in,
                refreshToken: Pe.refresh_token
              }
            }(ee, Me);
            this.updateTokensAndExpiration(Pe, fe, Number(Ee))
          }
          updateTokensAndExpiration(ee, Me, Pe) {
            this.refreshToken = Me || null, this.accessToken = ee || null, this.expirationTime = Date.now() + 1e3 * Pe
          }
          static fromJSON(ee, Me) {
            const {
              refreshToken: Pe,
              accessToken: Be,
              expirationTime: fe
            } = Me, Ee = new MM;
            return Pe && (ve("string" === typeof Pe, "internal-error", {
              appName: ee
            }), Ee.refreshToken = Pe), Be && (ve("string" === typeof Be, "internal-error", {
              appName: ee
            }), Ee.accessToken = Be), fe && (ve("number" === typeof fe, "internal-error", {
              appName: ee
            }), Ee.expirationTime = fe), Ee
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(ee) {
            this.accessToken = ee.accessToken, this.refreshToken = ee.refreshToken, this.expirationTime = ee.expirationTime
          }
          _clone() {
            return Object.assign(new MM, this.toJSON())
          }
          _performRefresh() {
            return ne("not implemented")
          }
        }

        function PM(ee, Me) {
          ve("string" === typeof ee || "undefined" === typeof ee, "internal-error", {
            appName: Me
          })
        }
        class BM {
          constructor(ee) {
            var {
              uid: Me,
              auth: Pe,
              stsTokenManager: Be
            } = ee, fe = Ee(ee, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new se(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Me, this.auth = Pe, this.stsTokenManager = Be, this.accessToken = Be.accessToken, this.displayName = fe.displayName || null, this.email = fe.email || null, this.emailVerified = fe.emailVerified || !1, this.phoneNumber = fe.phoneNumber || null, this.photoURL = fe.photoURL || null, this.isAnonymous = fe.isAnonymous || !1, this.tenantId = fe.tenantId || null, this.providerData = fe.providerData ? [...fe.providerData] : [], this.metadata = new he(fe.createdAt || void 0, fe.lastLoginAt || void 0)
          }
          async getIdToken(ee) {
            const Me = await je(this, this.stsTokenManager.getToken(this.auth, ee));
            return ve(Me, this.auth, "internal-error"), this.accessToken !== Me && (this.accessToken = Me, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Me
          }
          getIdTokenResult(ee) {
            return ze(this, ee)
          }
          reload() {
            return eM(this)
          }
          _assign(ee) {
            this !== ee && (ve(this.uid === ee.uid, this.auth, "internal-error"), this.displayName = ee.displayName, this.photoURL = ee.photoURL, this.email = ee.email, this.emailVerified = ee.emailVerified, this.phoneNumber = ee.phoneNumber, this.isAnonymous = ee.isAnonymous, this.tenantId = ee.tenantId, this.providerData = ee.providerData.map((ee => Object.assign({}, ee))), this.metadata._copy(ee.metadata), this.stsTokenManager._assign(ee.stsTokenManager))
          }
          _clone(ee) {
            const Me = new BM(Object.assign(Object.assign({}, this), {
              auth: ee,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Me.metadata._copy(this.metadata), Me
          }
          _onReload(ee) {
            ve(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ee, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(ee) {
            this.reloadListener ? this.reloadListener(ee) : this.reloadUserInfo = ee
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Pe = !1;
            ee.idToken && ee.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ee), Pe = !0), Me && await te(this), await this.auth._persistUserIfCurrent(this), Pe && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ee = await this.getIdToken();
            return await je(this, async function(ee, Me) {
              return Le(ee, "POST", "/v1/accounts:delete", Me)
            }(this.auth, {
              idToken: ee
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
              providerData: this.providerData.map((ee => Object.assign({}, ee))),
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
          static _fromJSON(ee, Me) {
            var Pe, Be, fe, Ee, Ne, Qe, Fe, ge;
            const Ue = null !== (Pe = Me.displayName) && void 0 !== Pe ? Pe : void 0,
              Ke = null !== (Be = Me.email) && void 0 !== Be ? Be : void 0,
              ke = null !== (fe = Me.phoneNumber) && void 0 !== fe ? fe : void 0,
              ie = null !== (Ee = Me.photoURL) && void 0 !== Ee ? Ee : void 0,
              de = null !== (Ne = Me.tenantId) && void 0 !== Ne ? Ne : void 0,
              me = null !== (Qe = Me._redirectEventId) && void 0 !== Qe ? Qe : void 0,
              Oe = null !== (Fe = Me.createdAt) && void 0 !== Fe ? Fe : void 0,
              Re = null !== (ge = Me.lastLoginAt) && void 0 !== ge ? ge : void 0,
              {
                uid: ue,
                emailVerified: Ze,
                isAnonymous: Se,
                providerData: re,
                stsTokenManager: Ie
              } = Me;
            ve(ue && Ie, ee, "internal-error");
            const De = MM.fromJSON(this.name, Ie);
            ve("string" === typeof ue, ee, "internal-error"), PM(Ue, ee.name), PM(Ke, ee.name), ve("boolean" === typeof Ze, ee, "internal-error"), ve("boolean" === typeof Se, ee, "internal-error"), PM(ke, ee.name), PM(ie, ee.name), PM(de, ee.name), PM(me, ee.name), PM(Oe, ee.name), PM(Re, ee.name);
            const be = new BM({
              uid: ue,
              auth: ee,
              email: Ke,
              emailVerified: Ze,
              displayName: Ue,
              isAnonymous: Se,
              photoURL: ie,
              phoneNumber: ke,
              tenantId: de,
              stsTokenManager: De,
              createdAt: Oe,
              lastLoginAt: Re
            });
            return re && Array.isArray(re) && (be.providerData = re.map((ee => Object.assign({}, ee)))), me && (be._redirectEventId = me), be
          }
          static async _fromIdTokenResponse(ee, Me) {
            let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Be = new MM;
            Be.updateFromServerResponse(Me);
            const fe = new BM({
              uid: Me.localId,
              auth: ee,
              stsTokenManager: Be,
              isAnonymous: Pe
            });
            return await te(fe), fe
          }
        }
        const fM = new Map;

        function EM(ee) {
          Ae(ee instanceof Function, "Expected a class definition");
          let Me = fM.get(ee);
          return Me ? (Ae(Me instanceof ee, "Instance stored in cache mismatched with class"), Me) : (Me = new ee, fM.set(ee, Me), Me)
        }
        class NM {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ee, Me) {
            this.storage[ee] = Me
          }
          async _get(ee) {
            const Me = this.storage[ee];
            return void 0 === Me ? null : Me
          }
          async _remove(ee) {
            delete this.storage[ee]
          }
          _addListener(ee, Me) {}
          _removeListener(ee, Me) {}
        }
        NM.type = "NONE";
        const QM = NM;

        function FM(ee, Me, Pe) {
          return `firebase:${ee}:${Me}:${Pe}`
        }
        class gM {
          constructor(ee, Me, Pe) {
            this.persistence = ee, this.auth = Me, this.userKey = Pe;
            const {
              config: Be,
              name: fe
            } = this.auth;
            this.fullUserKey = FM(this.userKey, Be.apiKey, fe), this.fullPersistenceKey = FM("persistence", Be.apiKey, fe), this.boundEventHandler = Me._onStorageEvent.bind(Me), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ee) {
            return this.persistence._set(this.fullUserKey, ee.toJSON())
          }
          async getCurrentUser() {
            const ee = await this.persistence._get(this.fullUserKey);
            return ee ? BM._fromJSON(this.auth, ee) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ee) {
            if (this.persistence === ee) return;
            const Me = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ee, Me ? this.setCurrentUser(Me) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ee, Me) {
            let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Me.length) return new gM(EM(QM), ee, Pe);
            const Be = (await Promise.all(Me.map((async ee => {
              if (await ee._isAvailable()) return ee
            })))).filter((ee => ee));
            let fe = Be[0] || EM(QM);
            const Ee = FM(Pe, ee.config.apiKey, ee.name);
            let Ne = null;
            for (const ge of Me) try {
              const Me = await ge._get(Ee);
              if (Me) {
                const Pe = BM._fromJSON(ee, Me);
                ge !== fe && (Ne = Pe), fe = ge;
                break
              }
            } catch (Fe) {}
            const Qe = Be.filter((ee => ee._shouldAllowMigration));
            return fe._shouldAllowMigration && Qe.length ? (fe = Qe[0], Ne && await fe._set(Ee, Ne.toJSON()), await Promise.all(Me.map((async ee => {
              if (ee !== fe) try {
                await ee._remove(Ee)
              } catch (Fe) {}
            }))), new gM(fe, ee, Pe)) : new gM(fe, ee, Pe)
          }
        }

        function UM(ee) {
          const Me = ee.toLowerCase();
          if (Me.includes("opera/") || Me.includes("opr/") || Me.includes("opios/")) return "Opera";
          if (dM(Me)) return "IEMobile";
          if (Me.includes("msie") || Me.includes("trident/")) return "IE";
          if (Me.includes("edge/")) return "Edge";
          if (KM(Me)) return "Firefox";
          if (Me.includes("silk/")) return "Silk";
          if (OM(Me)) return "Blackberry";
          if (RM(Me)) return "Webos";
          if (kM(Me)) return "Safari";
          if ((Me.includes("chrome/") || iM(Me)) && !Me.includes("edge/")) return "Chrome";
          if (mM(Me)) return "Android";
          {
            const Me = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Pe = ee.match(Me);
            if (2 === (null === Pe || void 0 === Pe ? void 0 : Pe.length)) return Pe[1]
          }
          return "Other"
        }

        function KM() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Be.J)();
          return /firefox\//i.test(ee)
        }

        function kM() {
          const ee = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Be.J)()).toLowerCase();
          return ee.includes("safari/") && !ee.includes("chrome/") && !ee.includes("crios/") && !ee.includes("android")
        }

        function iM() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Be.J)();
          return /crios\//i.test(ee)
        }

        function dM() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Be.J)();
          return /iemobile/i.test(ee)
        }

        function mM() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Be.J)();
          return /android/i.test(ee)
        }

        function OM() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Be.J)();
          return /blackberry/i.test(ee)
        }

        function RM() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Be.J)();
          return /webos/i.test(ee)
        }

        function uM() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Be.J)();
          return /iphone|ipad|ipod/i.test(ee) || /macintosh/i.test(ee) && /mobile/i.test(ee)
        }

        function ZM() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Be.J)();
          return uM(ee) || mM(ee) || RM(ee) || OM(ee) || /windows phone/i.test(ee) || dM(ee)
        }

        function SM(ee) {
          let Me, Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ee) {
            case "Browser":
              Me = UM((0, Be.J)());
              break;
            case "Worker":
              Me = `${UM((0,Be.J)())}-${ee}`;
              break;
            default:
              Me = ee
          }
          const Ee = Pe.length ? Pe.join(",") : "FirebaseCore-web";
          return `${Me}/JsCore/${fe.i}/${Ee}`
        }
        async function rM(ee, Me) {
          return Le(ee, "GET", "/v2/recaptchaConfig", ye(ee, Me))
        }

        function IM(ee) {
          return void 0 !== ee && void 0 !== ee.getResponse
        }

        function DM(ee) {
          return void 0 !== ee && void 0 !== ee.enterprise
        }
        class bM {
          constructor(ee) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ee.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ee.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ee.recaptchaEnforcementState.some((ee => "EMAIL_PASSWORD_PROVIDER" === ee.provider && "OFF" !== ee.enforcementState))
          }
        }

        function vM(ee) {
          return new Promise(((Me, Pe) => {
            const Be = document.createElement("script");
            Be.setAttribute("src", ee), Be.onload = Me, Be.onerror = ee => {
                const Me = re("internal-error");
                Me.customData = ee, Pe(Me)
              }, Be.type = "text/javascript", Be.charset = "UTF-8",
              function() {
                var ee, Me;
                return null !== (Me = null === (ee = document.getElementsByTagName("head")) || void 0 === ee ? void 0 : ee[0]) && void 0 !== Me ? Me : document
              }().appendChild(Be)
          }))
        }

        function nM(ee) {
          return `__${ee}${Math.floor(1e6*Math.random())}`
        }
        class AM {
          constructor(ee) {
            this.type = "recaptcha-enterprise", this.auth = JM(ee)
          }
          async verify() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Pe(Me, Pe, Be) {
              const fe = window.grecaptcha;
              DM(fe) ? fe.enterprise.ready((() => {
                fe.enterprise.execute(Me, {
                  action: ee
                }).then((ee => {
                  Pe(ee)
                })).catch((() => {
                  Pe("NO_RECAPTCHA")
                }))
              })) : Be(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ee, Be) => {
              (async function(ee) {
                if (!Me) {
                  if (null == ee.tenantId && null != ee._agentRecaptchaConfig) return ee._agentRecaptchaConfig.siteKey;
                  if (null != ee.tenantId && void 0 !== ee._tenantRecaptchaConfigs[ee.tenantId]) return ee._tenantRecaptchaConfigs[ee.tenantId].siteKey
                }
                return new Promise((async (Me, Pe) => {
                  rM(ee, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Be => {
                    if (void 0 !== Be.recaptchaKey) {
                      const Pe = new bM(Be);
                      return null == ee.tenantId ? ee._agentRecaptchaConfig = Pe : ee._tenantRecaptchaConfigs[ee.tenantId] = Pe, Me(Pe.siteKey)
                    }
                    Pe(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ee => {
                    Pe(ee)
                  }))
                }))
              })(this.auth).then((fe => {
                if (!Me && DM(window.grecaptcha)) Pe(fe, ee, Be);
                else {
                  if ("undefined" === typeof window) return void Be(new Error("RecaptchaVerifier is only supported in browser"));
                  vM("https://www.google.com/recaptcha/enterprise.js?render=" + fe).then((() => {
                    Pe(fe, ee, Be)
                  })).catch((ee => {
                    Be(ee)
                  }))
                }
              })).catch((ee => {
                Be(ee)
              }))
            }))
          }
        }
        async function aM(ee, Me, Pe) {
          let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const fe = new AM(ee);
          let Ee;
          try {
            Ee = await fe.verify(Pe)
          } catch (Qe) {
            Ee = await fe.verify(Pe, !0)
          }
          const Ne = Object.assign({}, Me);
          return Be ? Object.assign(Ne, {
            captchaResp: Ee
          }) : Object.assign(Ne, {
            captchaResponse: Ee
          }), Object.assign(Ne, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Ne, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Ne
        }
        class oM {
          constructor(ee) {
            this.auth = ee, this.queue = []
          }
          pushCallback(ee, Me) {
            const Pe = Me => new Promise(((Pe, Be) => {
              try {
                Pe(ee(Me))
              } catch (fe) {
                Be(fe)
              }
            }));
            Pe.onAbort = Me, this.queue.push(Pe);
            const Be = this.queue.length - 1;
            return () => {
              this.queue[Be] = () => Promise.resolve()
            }
          }
          async runMiddleware(ee) {
            if (this.auth.currentUser === ee) return;
            const Me = [];
            try {
              for (const Pe of this.queue) await Pe(ee), Pe.onAbort && Me.push(Pe.onAbort)
            } catch (Pe) {
              Me.reverse();
              for (const ee of Me) try {
                ee()
              } catch (Be) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Pe || void 0 === Pe ? void 0 : Pe.message
              })
            }
          }
        }
        class wM {
          constructor(ee, Me, Pe, Be) {
            this.app = ee, this.heartbeatServiceProvider = Me, this.appCheckServiceProvider = Pe, this.config = Be, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new XM(this), this.idTokenSubscription = new XM(this), this.beforeStateQueue = new oM(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Oe, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ee.name, this.clientVersion = Be.sdkClientVersion
          }
          _initializeWithPersistence(ee, Me) {
            return Me && (this._popupRedirectResolver = EM(Me)), this._initializationPromise = this.queue((async () => {
              var Pe, Be;
              if (!this._deleted && (this.persistenceManager = await gM.create(this, ee), !this._deleted)) {
                if (null === (Pe = this._popupRedirectResolver) || void 0 === Pe ? void 0 : Pe._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (fe) {}
                await this.initializeCurrentUser(Me), this.lastNotifiedUid = (null === (Be = this.currentUser) || void 0 === Be ? void 0 : Be.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ee = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ee ? this.currentUser && ee && this.currentUser.uid === ee.uid ? (this._currentUser._assign(ee), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ee, !0) : void 0
          }
          async initializeCurrentUser(ee) {
            var Me;
            const Pe = await this.assertedPersistence.getCurrentUser();
            let Be = Pe,
              fe = !1;
            if (ee && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Pe = null === (Me = this.redirectUser) || void 0 === Me ? void 0 : Me._redirectEventId,
                Ee = null === Be || void 0 === Be ? void 0 : Be._redirectEventId,
                Ne = await this.tryRedirectSignIn(ee);
              Pe && Pe !== Ee || !(null === Ne || void 0 === Ne ? void 0 : Ne.user) || (Be = Ne.user, fe = !0)
            }
            if (!Be) return this.directlySetCurrentUser(null);
            if (!Be._redirectEventId) {
              if (fe) try {
                await this.beforeStateQueue.runMiddleware(Be)
              } catch (Ee) {
                Be = Pe, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Ee)))
              }
              return Be ? this.reloadAndSetCurrentUserOrClear(Be) : this.directlySetCurrentUser(null)
            }
            return ve(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Be._redirectEventId ? this.directlySetCurrentUser(Be) : this.reloadAndSetCurrentUserOrClear(Be)
          }
          async tryRedirectSignIn(ee) {
            let Me = null;
            try {
              Me = await this._popupRedirectResolver._completeRedirectFn(this, ee, !0)
            } catch (Pe) {
              await this._setRedirectUser(null)
            }
            return Me
          }
          async reloadAndSetCurrentUserOrClear(ee) {
            try {
              await te(ee)
            } catch (Me) {
              if ("auth/network-request-failed" !== (null === Me || void 0 === Me ? void 0 : Me.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(ee)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const ee = navigator;
              return ee.languages && ee.languages[0] || ee.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(ee) {
            const Me = ee ? (0, Be.I)(ee) : null;
            return Me && ve(Me.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Me && Me._clone(this))
          }
          async _updateCurrentUser(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ee && ve(this.tenantId === ee.tenantId, this, "tenant-id-mismatch"), Me || await this.beforeStateQueue.runMiddleware(ee), this.queue((async () => {
              await this.directlySetCurrentUser(ee), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ee) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(EM(ee))
            }))
          }
          async initializeRecaptchaConfig() {
            const ee = await rM(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Me = new bM(ee);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Me : this._tenantRecaptchaConfigs[this.tenantId] = Me, Me.emailPasswordEnabled) {
              new AM(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ee) {
            this._errorFactory = new Be.f("auth", "Firebase", ee())
          }
          onAuthStateChanged(ee, Me, Pe) {
            return this.registerStateListener(this.authStateSubscription, ee, Me, Pe)
          }
          beforeAuthStateChanged(ee, Me) {
            return this.beforeStateQueue.pushCallback(ee, Me)
          }
          onIdTokenChanged(ee, Me, Pe) {
            return this.registerStateListener(this.idTokenSubscription, ee, Me, Pe)
          }
          toJSON() {
            var ee;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (ee = this._currentUser) || void 0 === ee ? void 0 : ee.toJSON()
            }
          }
          async _setRedirectUser(ee, Me) {
            const Pe = await this.getOrInitRedirectPersistenceManager(Me);
            return null === ee ? Pe.removeCurrentUser() : Pe.setCurrentUser(ee)
          }
          async getOrInitRedirectPersistenceManager(ee) {
            if (!this.redirectPersistenceManager) {
              const Me = ee && EM(ee) || this._popupRedirectResolver;
              ve(Me, this, "argument-error"), this.redirectPersistenceManager = await gM.create(this, [EM(Me._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ee) {
            var Me, Pe;
            return this._isInitialized && await this.queue((async () => {})), (null === (Me = this._currentUser) || void 0 === Me ? void 0 : Me._redirectEventId) === ee ? this._currentUser : (null === (Pe = this.redirectUser) || void 0 === Pe ? void 0 : Pe._redirectEventId) === ee ? this.redirectUser : null
          }
          async _persistUserIfCurrent(ee) {
            if (ee === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(ee)))
          }
          _notifyListenersIfCurrent(ee) {
            ee === this.currentUser && this.notifyAuthListeners()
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
            var ee, Me;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Pe = null !== (Me = null === (ee = this.currentUser) || void 0 === ee ? void 0 : ee.uid) && void 0 !== Me ? Me : null;
            this.lastNotifiedUid !== Pe && (this.lastNotifiedUid = Pe, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ee, Me, Pe, Be) {
            if (this._deleted) return () => {};
            const fe = "function" === typeof Me ? Me : Me.next.bind(Me),
              Ee = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return ve(Ee, this, "internal-error"), Ee.then((() => fe(this.currentUser))), "function" === typeof Me ? ee.addObserver(Me, Pe, Be) : ee.addObserver(Me)
          }
          async directlySetCurrentUser(ee) {
            this.currentUser && this.currentUser !== ee && this._currentUser._stopProactiveRefresh(), ee && this.isProactiveRefreshEnabled && ee._startProactiveRefresh(), this.currentUser = ee, ee ? await this.assertedPersistence.setCurrentUser(ee) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ee) {
            return this.operations = this.operations.then(ee, ee), this.operations
          }
          get assertedPersistence() {
            return ve(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ee) {
            ee && !this.frameworks.includes(ee) && (this.frameworks.push(ee), this.frameworks.sort(), this.clientVersion = SM(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ee;
            const Me = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Me["X-Firebase-gmpid"] = this.app.options.appId);
            const Pe = await (null === (ee = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ee ? void 0 : ee.getHeartbeatsHeader());
            Pe && (Me["X-Firebase-Client"] = Pe);
            const Be = await this._getAppCheckToken();
            return Be && (Me["X-Firebase-AppCheck"] = Be), Me
          }
          async _getAppCheckToken() {
            var ee;
            const Me = await (null === (ee = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ee ? void 0 : ee.getToken());
            return (null === Me || void 0 === Me ? void 0 : Me.error) && function(ee) {
              if (ue.logLevel <= Ne.b.WARN) {
                for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
                ue.warn(`Auth (${fe.i}): ${ee}`, ...Pe)
              }
            }(`Error while retrieving App Check token: ${Me.error}`), null === Me || void 0 === Me ? void 0 : Me.token
          }
        }

        function JM(ee) {
          return (0, Be.I)(ee)
        }
        class XM {
          constructor(ee) {
            this.auth = ee, this.observer = null, this.addObserver = (0, Be.v)((ee => this.observer = ee))
          }
          get next() {
            return ve(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function lM(ee, Me) {
          const Pe = (0, fe.y)(ee, "auth");
          if (Pe.isInitialized()) {
            const ee = Pe.getImmediate(),
              fe = Pe.getOptions();
            if ((0, Be.x)(fe, null !== Me && void 0 !== Me ? Me : {})) return ee;
            Se(ee, "already-initialized")
          }
          return Pe.initialize({
            options: Me
          })
        }

        function GM(ee, Me, Pe) {
          const Be = JM(ee);
          ve(Be._canInitEmulator, Be, "emulator-config-failed"), ve(/^https?:\/\//.test(Me), Be, "invalid-emulator-scheme");
          const fe = !!(null === Pe || void 0 === Pe ? void 0 : Pe.disableWarnings),
            Ee = VM(Me),
            {
              host: Ne,
              port: Qe
            } = function(ee) {
              const Me = VM(ee),
                Pe = /(\/\/)?([^?#/]+)/.exec(ee.substr(Me.length));
              if (!Pe) return {
                host: "",
                port: null
              };
              const Be = Pe[2].split("@").pop() || "",
                fe = /^(\[[^\]]+\])(:|$)/.exec(Be);
              if (fe) {
                const ee = fe[1];
                return {
                  host: ee,
                  port: yM(Be.substr(ee.length + 1))
                }
              } {
                const [ee, Me] = Be.split(":");
                return {
                  host: ee,
                  port: yM(Me)
                }
              }
            }(Me),
            Fe = null === Qe ? "" : `:${Qe}`;
          Be.config.emulator = {
            url: `${Ee}//${Ne}${Fe}/`
          }, Be.settings.appVerificationDisabledForTesting = !0, Be.emulatorConfig = Object.freeze({
            host: Ne,
            port: Qe,
            protocol: Ee.replace(":", ""),
            options: Object.freeze({
              disableWarnings: fe
            })
          }), fe || function() {
            function ee() {
              const ee = document.createElement("p"),
                Me = ee.style;
              ee.innerText = "Running in emulator mode. Do not use with production credentials.", Me.position = "fixed", Me.width = "100%", Me.backgroundColor = "#ffffff", Me.border = ".1em solid #000000", Me.color = "#b50000", Me.bottom = "0px", Me.left = "0px", Me.margin = "0px", Me.zIndex = "10000", Me.textAlign = "center", ee.classList.add("firebase-emulator-warning"), document.body.appendChild(ee)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ee) : ee())
          }()
        }

        function VM(ee) {
          const Me = ee.indexOf(":");
          return Me < 0 ? "" : ee.substr(0, Me + 1)
        }

        function yM(ee) {
          if (!ee) return null;
          const Me = Number(ee);
          return isNaN(Me) ? null : Me
        }
        class LM {
          constructor(ee, Me) {
            this.providerId = ee, this.signInMethod = Me
          }
          toJSON() {
            return ne("not implemented")
          }
          _getIdTokenResponse(ee) {
            return ne("not implemented")
          }
          _linkToIdToken(ee, Me) {
            return ne("not implemented")
          }
          _getReauthenticationResolver(ee) {
            return ne("not implemented")
          }
        }
        async function CM(ee, Me) {
          return Le(ee, "POST", "/v1/accounts:resetPassword", ye(ee, Me))
        }
        async function WM(ee, Me) {
          return Le(ee, "POST", "/v1/accounts:update", Me)
        }
        async function YM(ee, Me) {
          return We(ee, "POST", "/v1/accounts:signInWithPassword", ye(ee, Me))
        }
        async function TM(ee, Me) {
          return Le(ee, "POST", "/v1/accounts:sendOobCode", ye(ee, Me))
        }
        async function xM(ee, Me) {
          return TM(ee, Me)
        }
        async function HM(ee, Me) {
          return TM(ee, Me)
        }
        class qM extends LM {
          constructor(ee, Me, Pe) {
            let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Pe), this._email = ee, this._password = Me, this._tenantId = Be
          }
          static _fromEmailAndPassword(ee, Me) {
            return new qM(ee, Me, "password")
          }
          static _fromEmailAndCode(ee, Me) {
            return new qM(ee, Me, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(ee) {
            const Me = "string" === typeof ee ? JSON.parse(ee) : ee;
            if ((null === Me || void 0 === Me ? void 0 : Me.email) && (null === Me || void 0 === Me ? void 0 : Me.password)) {
              if ("password" === Me.signInMethod) return this._fromEmailAndPassword(Me.email, Me.password);
              if ("emailLink" === Me.signInMethod) return this._fromEmailAndCode(Me.email, Me.password, Me.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ee) {
            var Me;
            switch (this.signInMethod) {
              case "password":
                const Pe = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Me = ee._getRecaptchaConfig()) || void 0 === Me ? void 0 : Me.emailPasswordEnabled) {
                  const Me = await aM(ee, Pe, "signInWithPassword");
                  return YM(ee, Me)
                }
                return YM(ee, Pe).catch((async Me => {
                  if ("auth/missing-recaptcha-token" === Me.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Me = await aM(ee, Pe, "signInWithPassword");
                    return YM(ee, Me)
                  }
                  return Promise.reject(Me)
                }));
              case "emailLink":
                return async function(ee, Me) {
                  return We(ee, "POST", "/v1/accounts:signInWithEmailLink", ye(ee, Me))
                }(ee, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Se(ee, "internal-error")
            }
          }
          async _linkToIdToken(ee, Me) {
            switch (this.signInMethod) {
              case "password":
                return WM(ee, {
                  idToken: Me,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ee, Me) {
                  return We(ee, "POST", "/v1/accounts:signInWithEmailLink", ye(ee, Me))
                }(ee, {
                  idToken: Me,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Se(ee, "internal-error")
            }
          }
          _getReauthenticationResolver(ee) {
            return this._getIdTokenResponse(ee)
          }
        }
        async function zM(ee, Me) {
          return We(ee, "POST", "/v1/accounts:signInWithIdp", ye(ee, Me))
        }
        class pM extends LM {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ee) {
            const Me = new pM(ee.providerId, ee.signInMethod);
            return ee.idToken || ee.accessToken ? (ee.idToken && (Me.idToken = ee.idToken), ee.accessToken && (Me.accessToken = ee.accessToken), ee.nonce && !ee.pendingToken && (Me.nonce = ee.nonce), ee.pendingToken && (Me.pendingToken = ee.pendingToken)) : ee.oauthToken && ee.oauthTokenSecret ? (Me.accessToken = ee.oauthToken, Me.secret = ee.oauthTokenSecret) : Se("argument-error"), Me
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
          static fromJSON(ee) {
            const Me = "string" === typeof ee ? JSON.parse(ee) : ee,
              {
                providerId: Pe,
                signInMethod: Be
              } = Me,
              fe = Ee(Me, ["providerId", "signInMethod"]);
            if (!Pe || !Be) return null;
            const Ne = new pM(Pe, Be);
            return Ne.idToken = fe.idToken || void 0, Ne.accessToken = fe.accessToken || void 0, Ne.secret = fe.secret, Ne.nonce = fe.nonce, Ne.pendingToken = fe.pendingToken || null, Ne
          }
          _getIdTokenResponse(ee) {
            return zM(ee, this.buildRequest())
          }
          _linkToIdToken(ee, Me) {
            const Pe = this.buildRequest();
            return Pe.idToken = Me, zM(ee, Pe)
          }
          _getReauthenticationResolver(ee) {
            const Me = this.buildRequest();
            return Me.autoCreate = !1, zM(ee, Me)
          }
          buildRequest() {
            const ee = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ee.pendingToken = this.pendingToken;
            else {
              const Me = {};
              this.idToken && (Me.id_token = this.idToken), this.accessToken && (Me.access_token = this.accessToken), this.secret && (Me.oauth_token_secret = this.secret), Me.providerId = this.providerId, this.nonce && !this.pendingToken && (Me.nonce = this.nonce), ee.postBody = (0, Be.Z)(Me)
            }
            return ee
          }
        }
        const cM = {
          USER_NOT_FOUND: "user-not-found"
        };
        class jM extends LM {
          constructor(ee) {
            super("phone", "phone"), this.params = ee
          }
          static _fromVerification(ee, Me) {
            return new jM({
              verificationId: ee,
              verificationCode: Me
            })
          }
          static _fromTokenResponse(ee, Me) {
            return new jM({
              phoneNumber: ee,
              temporaryProof: Me
            })
          }
          _getIdTokenResponse(ee) {
            return async function(ee, Me) {
              return We(ee, "POST", "/v1/accounts:signInWithPhoneNumber", ye(ee, Me))
            }(ee, this._makeVerificationRequest())
          }
          _linkToIdToken(ee, Me) {
            return async function(ee, Me) {
              const Pe = await We(ee, "POST", "/v1/accounts:signInWithPhoneNumber", ye(ee, Me));
              if (Pe.temporaryProof) throw xe(ee, "account-exists-with-different-credential", Pe);
              return Pe
            }(ee, Object.assign({
              idToken: Me
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ee) {
            return async function(ee, Me) {
              return We(ee, "POST", "/v1/accounts:signInWithPhoneNumber", ye(ee, Object.assign(Object.assign({}, Me), {
                operation: "REAUTH"
              })), cM)
            }(ee, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ee,
              phoneNumber: Me,
              verificationId: Pe,
              verificationCode: Be
            } = this.params;
            return ee && Me ? {
              temporaryProof: ee,
              phoneNumber: Me
            } : {
              sessionInfo: Pe,
              code: Be
            }
          }
          toJSON() {
            const ee = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (ee.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (ee.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (ee.verificationCode = this.params.verificationCode), this.params.verificationId && (ee.verificationId = this.params.verificationId), ee
          }
          static fromJSON(ee) {
            "string" === typeof ee && (ee = JSON.parse(ee));
            const {
              verificationId: Me,
              verificationCode: Pe,
              phoneNumber: Be,
              temporaryProof: fe
            } = ee;
            return Pe || Me || Be || fe ? new jM({
              verificationId: Me,
              verificationCode: Pe,
              phoneNumber: Be,
              temporaryProof: fe
            }) : null
          }
        }
        class sM {
          constructor(ee) {
            var Me, Pe, fe, Ee, Ne, Qe;
            const Fe = (0, Be.X)((0, Be.z)(ee)),
              ge = null !== (Me = Fe.apiKey) && void 0 !== Me ? Me : null,
              Ue = null !== (Pe = Fe.oobCode) && void 0 !== Pe ? Pe : null,
              Ke = function(ee) {
                switch (ee) {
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
              }(null !== (fe = Fe.mode) && void 0 !== fe ? fe : null);
            ve(ge && Ue && Ke, "argument-error"), this.apiKey = ge, this.operation = Ke, this.code = Ue, this.continueUrl = null !== (Ee = Fe.continueUrl) && void 0 !== Ee ? Ee : null, this.languageCode = null !== (Ne = Fe.languageCode) && void 0 !== Ne ? Ne : null, this.tenantId = null !== (Qe = Fe.tenantId) && void 0 !== Qe ? Qe : null
          }
          static parseLink(ee) {
            const Me = function(ee) {
              const Me = (0, Be.X)((0, Be.z)(ee)).link,
                Pe = Me ? (0, Be.X)((0, Be.z)(Me)).deep_link_id : null,
                fe = (0, Be.X)((0, Be.z)(ee)).deep_link_id;
              return (fe ? (0, Be.X)((0, Be.z)(fe)).link : null) || fe || Pe || Me || ee
            }(ee);
            try {
              return new sM(Me)
            } catch (Pe) {
              return null
            }
          }
        }

        function hM(ee) {
          return sM.parseLink(ee)
        }
        class tM {
          constructor() {
            this.providerId = tM.PROVIDER_ID
          }
          static credential(ee, Me) {
            return qM._fromEmailAndPassword(ee, Me)
          }
          static credentialWithLink(ee, Me) {
            const Pe = sM.parseLink(Me);
            return ve(Pe, "argument-error"), qM._fromEmailAndCode(ee, Pe.code, Pe.tenantId)
          }
        }
        tM.PROVIDER_ID = "password", tM.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", tM.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class eP {
          constructor(ee) {
            this.providerId = ee, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(ee) {
            this.defaultLanguageCode = ee
          }
          setCustomParameters(ee) {
            return this.customParameters = ee, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class MP extends eP {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(ee) {
            return this.scopes.includes(ee) || this.scopes.push(ee), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class PP extends MP {
          static credentialFromJSON(ee) {
            const Me = "string" === typeof ee ? JSON.parse(ee) : ee;
            return ve("providerId" in Me && "signInMethod" in Me, "argument-error"), pM._fromParams(Me)
          }
          credential(ee) {
            return this._credential(Object.assign(Object.assign({}, ee), {
              nonce: ee.rawNonce
            }))
          }
          _credential(ee) {
            return ve(ee.idToken || ee.accessToken, "argument-error"), pM._fromParams(Object.assign(Object.assign({}, ee), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ee) {
            return PP.oauthCredentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return PP.oauthCredentialFromTaggedObject(ee.customData || {})
          }
          static oauthCredentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Me
            } = ee;
            if (!Me) return null;
            const {
              oauthIdToken: Pe,
              oauthAccessToken: Be,
              oauthTokenSecret: fe,
              pendingToken: Ee,
              nonce: Ne,
              providerId: Qe
            } = Me;
            if (!Be && !fe && !Pe && !Ee) return null;
            if (!Qe) return null;
            try {
              return new PP(Qe)._credential({
                idToken: Pe,
                accessToken: Be,
                nonce: Ne,
                pendingToken: Ee
              })
            } catch (Fe) {
              return null
            }
          }
        }
        class BP extends MP {
          constructor() {
            super("facebook.com")
          }
          static credential(ee) {
            return pM._fromParams({
              providerId: BP.PROVIDER_ID,
              signInMethod: BP.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ee
            })
          }
          static credentialFromResult(ee) {
            return BP.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return BP.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Me
            } = ee;
            if (!Me || !("oauthAccessToken" in Me)) return null;
            if (!Me.oauthAccessToken) return null;
            try {
              return BP.credential(Me.oauthAccessToken)
            } catch (Pe) {
              return null
            }
          }
        }
        BP.FACEBOOK_SIGN_IN_METHOD = "facebook.com", BP.PROVIDER_ID = "facebook.com";
        class fP extends MP {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ee, Me) {
            return pM._fromParams({
              providerId: fP.PROVIDER_ID,
              signInMethod: fP.GOOGLE_SIGN_IN_METHOD,
              idToken: ee,
              accessToken: Me
            })
          }
          static credentialFromResult(ee) {
            return fP.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return fP.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Me
            } = ee;
            if (!Me) return null;
            const {
              oauthIdToken: Pe,
              oauthAccessToken: Be
            } = Me;
            if (!Pe && !Be) return null;
            try {
              return fP.credential(Pe, Be)
            } catch (fe) {
              return null
            }
          }
        }
        fP.GOOGLE_SIGN_IN_METHOD = "google.com", fP.PROVIDER_ID = "google.com";
        class EP extends MP {
          constructor() {
            super("github.com")
          }
          static credential(ee) {
            return pM._fromParams({
              providerId: EP.PROVIDER_ID,
              signInMethod: EP.GITHUB_SIGN_IN_METHOD,
              accessToken: ee
            })
          }
          static credentialFromResult(ee) {
            return EP.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return EP.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Me
            } = ee;
            if (!Me || !("oauthAccessToken" in Me)) return null;
            if (!Me.oauthAccessToken) return null;
            try {
              return EP.credential(Me.oauthAccessToken)
            } catch (Pe) {
              return null
            }
          }
        }
        EP.GITHUB_SIGN_IN_METHOD = "github.com", EP.PROVIDER_ID = "github.com";
        class NP extends LM {
          constructor(ee, Me) {
            super(ee, ee), this.pendingToken = Me
          }
          _getIdTokenResponse(ee) {
            return zM(ee, this.buildRequest())
          }
          _linkToIdToken(ee, Me) {
            const Pe = this.buildRequest();
            return Pe.idToken = Me, zM(ee, Pe)
          }
          _getReauthenticationResolver(ee) {
            const Me = this.buildRequest();
            return Me.autoCreate = !1, zM(ee, Me)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ee) {
            const Me = "string" === typeof ee ? JSON.parse(ee) : ee,
              {
                providerId: Pe,
                signInMethod: Be,
                pendingToken: fe
              } = Me;
            return Pe && Be && fe && Pe === Be ? new NP(Pe, fe) : null
          }
          static _create(ee, Me) {
            return new NP(ee, Me)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class QP extends eP {
          constructor(ee) {
            ve(ee.startsWith("saml."), "argument-error"), super(ee)
          }
          static credentialFromResult(ee) {
            return QP.samlCredentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return QP.samlCredentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromJSON(ee) {
            const Me = NP.fromJSON(ee);
            return ve(Me, "argument-error"), Me
          }
          static samlCredentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Me
            } = ee;
            if (!Me) return null;
            const {
              pendingToken: Pe,
              providerId: Be
            } = Me;
            if (!Pe || !Be) return null;
            try {
              return NP._create(Be, Pe)
            } catch (fe) {
              return null
            }
          }
        }
        class FP extends MP {
          constructor() {
            super("twitter.com")
          }
          static credential(ee, Me) {
            return pM._fromParams({
              providerId: FP.PROVIDER_ID,
              signInMethod: FP.TWITTER_SIGN_IN_METHOD,
              oauthToken: ee,
              oauthTokenSecret: Me
            })
          }
          static credentialFromResult(ee) {
            return FP.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return FP.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Me
            } = ee;
            if (!Me) return null;
            const {
              oauthAccessToken: Pe,
              oauthTokenSecret: Be
            } = Me;
            if (!Pe || !Be) return null;
            try {
              return FP.credential(Pe, Be)
            } catch (fe) {
              return null
            }
          }
        }
        async function gP(ee, Me) {
          return We(ee, "POST", "/v1/accounts:signUp", ye(ee, Me))
        }
        FP.TWITTER_SIGN_IN_METHOD = "twitter.com", FP.PROVIDER_ID = "twitter.com";
        class UP {
          constructor(ee) {
            this.user = ee.user, this.providerId = ee.providerId, this._tokenResponse = ee._tokenResponse, this.operationType = ee.operationType
          }
          static async _fromIdTokenResponse(ee, Me, Pe) {
            let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const fe = await BM._fromIdTokenResponse(ee, Pe, Be),
              Ee = KP(Pe);
            return new UP({
              user: fe,
              providerId: Ee,
              _tokenResponse: Pe,
              operationType: Me
            })
          }
          static async _forOperation(ee, Me, Pe) {
            await ee._updateTokensIfNecessary(Pe, !0);
            const Be = KP(Pe);
            return new UP({
              user: ee,
              providerId: Be,
              _tokenResponse: Pe,
              operationType: Me
            })
          }
        }

        function KP(ee) {
          return ee.providerId ? ee.providerId : "phoneNumber" in ee ? "phone" : null
        }
        async function kP(ee) {
          var Me;
          const Pe = JM(ee);
          if (await Pe._initializationPromise, null === (Me = Pe.currentUser) || void 0 === Me ? void 0 : Me.isAnonymous) return new UP({
            user: Pe.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Be = await gP(Pe, {
              returnSecureToken: !0
            }),
            fe = await UP._fromIdTokenResponse(Pe, "signIn", Be, !0);
          return await Pe._updateCurrentUser(fe.user), fe
        }
        class iP extends Be.g {
          constructor(ee, Me, Pe, Be) {
            var fe;
            super(Me.code, Me.message), this.operationType = Pe, this.user = Be, Object.setPrototypeOf(this, iP.prototype), this.customData = {
              appName: ee.name,
              tenantId: null !== (fe = ee.tenantId) && void 0 !== fe ? fe : void 0,
              _serverResponse: Me.customData._serverResponse,
              operationType: Pe
            }
          }
          static _fromErrorAndOperation(ee, Me, Pe, Be) {
            return new iP(ee, Me, Pe, Be)
          }
        }

        function dP(ee, Me, Pe, Be) {
          return ("reauthenticate" === Me ? Pe._getReauthenticationResolver(ee) : Pe._getIdTokenResponse(ee)).catch((Pe => {
            if ("auth/multi-factor-auth-required" === Pe.code) throw iP._fromErrorAndOperation(ee, Pe, Me, Be);
            throw Pe
          }))
        }

        function mP(ee) {
          return new Set(ee.map((ee => {
            let {
              providerId: Me
            } = ee;
            return Me
          })).filter((ee => !!ee)))
        }
        async function OP(ee, Me) {
          const Pe = (0, Be.I)(ee);
          await uP(!0, Pe, Me);
          const {
            providerUserInfo: fe
          } = await async function(ee, Me) {
            return Le(ee, "POST", "/v1/accounts:update", Me)
          }(Pe.auth, {
            idToken: await Pe.getIdToken(),
            deleteProvider: [Me]
          }), Ee = mP(fe || []);
          return Pe.providerData = Pe.providerData.filter((ee => Ee.has(ee.providerId))), Ee.has("phone") || (Pe.phoneNumber = null), await Pe.auth._persistUserIfCurrent(Pe), Pe
        }
        async function RP(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Be = await je(ee, Me._linkToIdToken(ee.auth, await ee.getIdToken()), Pe);
          return UP._forOperation(ee, "link", Be)
        }
        async function uP(ee, Me, Pe) {
          await te(Me);
          const Be = !1 === ee ? "provider-already-linked" : "no-such-provider";
          ve(mP(Me.providerData).has(Pe) === ee, Me.auth, Be)
        }
        async function ZP(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Be
          } = ee, fe = "reauthenticate";
          try {
            const Ee = await je(ee, dP(Be, fe, Me, ee), Pe);
            ve(Ee.idToken, Be, "internal-error");
            const Ne = ce(Ee.idToken);
            ve(Ne, Be, "internal-error");
            const {
              sub: Qe
            } = Ne;
            return ve(ee.uid === Qe, Be, "user-mismatch"), UP._forOperation(ee, fe, Ee)
          } catch (Ee) {
            throw "auth/user-not-found" === (null === Ee || void 0 === Ee ? void 0 : Ee.code) && Se(Be, "user-mismatch"), Ee
          }
        }
        async function SP(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Be = "signIn",
            fe = await dP(ee, Be, Me),
            Ee = await UP._fromIdTokenResponse(ee, Be, fe);
          return Pe || await ee._updateCurrentUser(Ee.user), Ee
        }
        async function rP(ee, Me) {
          return SP(JM(ee), Me)
        }
        async function IP(ee, Me) {
          const Pe = (0, Be.I)(ee);
          return await uP(!1, Pe, Me.providerId), RP(Pe, Me)
        }
        async function DP(ee, Me) {
          return ZP((0, Be.I)(ee), Me)
        }
        async function bP(ee, Me) {
          const Pe = JM(ee),
            Be = await async function(ee, Me) {
              return We(ee, "POST", "/v1/accounts:signInWithCustomToken", ye(ee, Me))
            }(Pe, {
              token: Me,
              returnSecureToken: !0
            }), fe = await UP._fromIdTokenResponse(Pe, "signIn", Be);
          return await Pe._updateCurrentUser(fe.user), fe
        }
        class vP {
          constructor(ee, Me) {
            this.factorId = ee, this.uid = Me.mfaEnrollmentId, this.enrollmentTime = new Date(Me.enrolledAt).toUTCString(), this.displayName = Me.displayName
          }
          static _fromServerResponse(ee, Me) {
            return "phoneInfo" in Me ? nP._fromServerResponse(ee, Me) : "totpInfo" in Me ? AP._fromServerResponse(ee, Me) : Se(ee, "internal-error")
          }
        }
        class nP extends vP {
          constructor(ee) {
            super("phone", ee), this.phoneNumber = ee.phoneInfo
          }
          static _fromServerResponse(ee, Me) {
            return new nP(Me)
          }
        }
        class AP extends vP {
          constructor(ee) {
            super("totp", ee)
          }
          static _fromServerResponse(ee, Me) {
            return new AP(Me)
          }
        }

        function aP(ee, Me, Pe) {
          var Be;
          ve((null === (Be = Pe.url) || void 0 === Be ? void 0 : Be.length) > 0, ee, "invalid-continue-uri"), ve("undefined" === typeof Pe.dynamicLinkDomain || Pe.dynamicLinkDomain.length > 0, ee, "invalid-dynamic-link-domain"), Me.continueUrl = Pe.url, Me.dynamicLinkDomain = Pe.dynamicLinkDomain, Me.canHandleCodeInApp = Pe.handleCodeInApp, Pe.iOS && (ve(Pe.iOS.bundleId.length > 0, ee, "missing-ios-bundle-id"), Me.iOSBundleId = Pe.iOS.bundleId), Pe.android && (ve(Pe.android.packageName.length > 0, ee, "missing-android-pkg-name"), Me.androidInstallApp = Pe.android.installApp, Me.androidMinimumVersionCode = Pe.android.minimumVersion, Me.androidPackageName = Pe.android.packageName)
        }
        async function oP(ee, Me, Pe) {
          var Be;
          const fe = JM(ee),
            Ee = {
              requestType: "PASSWORD_RESET",
              email: Me,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Be = fe._getRecaptchaConfig()) || void 0 === Be ? void 0 : Be.emailPasswordEnabled) {
            const ee = await aM(fe, Ee, "getOobCode", !0);
            Pe && aP(fe, ee, Pe), await xM(fe, ee)
          } else Pe && aP(fe, Ee, Pe), await xM(fe, Ee).catch((async ee => {
            if ("auth/missing-recaptcha-token" !== ee.code) return Promise.reject(ee);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ee = await aM(fe, Ee, "getOobCode", !0);
              Pe && aP(fe, ee, Pe), await xM(fe, ee)
            }
          }))
        }
        async function wP(ee, Me, Pe) {
          await CM((0, Be.I)(ee), {
            oobCode: Me,
            newPassword: Pe
          })
        }
        async function JP(ee, Me) {
          await async function(ee, Me) {
            return Le(ee, "POST", "/v1/accounts:update", ye(ee, Me))
          }((0, Be.I)(ee), {
            oobCode: Me
          })
        }
        async function XP(ee, Me) {
          const Pe = (0, Be.I)(ee),
            fe = await CM(Pe, {
              oobCode: Me
            }),
            Ee = fe.requestType;
          switch (ve(Ee, Pe, "internal-error"), Ee) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              ve(fe.newEmail, Pe, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              ve(fe.mfaInfo, Pe, "internal-error");
            default:
              ve(fe.email, Pe, "internal-error")
          }
          let Ne = null;
          return fe.mfaInfo && (Ne = vP._fromServerResponse(JM(Pe), fe.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === fe.requestType ? fe.newEmail : fe.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === fe.requestType ? fe.email : fe.newEmail) || null,
              multiFactorInfo: Ne
            },
            operation: Ee
          }
        }
        async function lP(ee, Me) {
          const {
            data: Pe
          } = await XP((0, Be.I)(ee), Me);
          return Pe.email
        }
        async function GP(ee, Me, Pe) {
          var Be;
          const fe = JM(ee),
            Ee = {
              returnSecureToken: !0,
              email: Me,
              password: Pe,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Ne;
          if (null === (Be = fe._getRecaptchaConfig()) || void 0 === Be ? void 0 : Be.emailPasswordEnabled) {
            const ee = await aM(fe, Ee, "signUpPassword");
            Ne = gP(fe, ee)
          } else Ne = gP(fe, Ee).catch((async ee => {
            if ("auth/missing-recaptcha-token" === ee.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ee = await aM(fe, Ee, "signUpPassword");
              return gP(fe, ee)
            }
            return Promise.reject(ee)
          }));
          const Qe = await Ne.catch((ee => Promise.reject(ee))),
            Fe = await UP._fromIdTokenResponse(fe, "signIn", Qe);
          return await fe._updateCurrentUser(Fe.user), Fe
        }

        function VP(ee, Me, Pe) {
          return rP((0, Be.I)(ee), tM.credential(Me, Pe))
        }
        async function yP(ee, Me, Pe) {
          var Be;
          const fe = JM(ee),
            Ee = {
              requestType: "EMAIL_SIGNIN",
              email: Me,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Ne(ee, Me) {
            ve(Me.handleCodeInApp, fe, "argument-error"), Me && aP(fe, ee, Me)
          }
          if (null === (Be = fe._getRecaptchaConfig()) || void 0 === Be ? void 0 : Be.emailPasswordEnabled) {
            const ee = await aM(fe, Ee, "getOobCode", !0);
            Ne(ee, Pe), await HM(fe, ee)
          } else Ne(Ee, Pe), await HM(fe, Ee).catch((async ee => {
            if ("auth/missing-recaptcha-token" !== ee.code) return Promise.reject(ee);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ee = await aM(fe, Ee, "getOobCode", !0);
              Ne(ee, Pe), await HM(fe, ee)
            }
          }))
        }

        function LP(ee, Me) {
          const Pe = sM.parseLink(Me);
          return "EMAIL_SIGNIN" === (null === Pe || void 0 === Pe ? void 0 : Pe.operation)
        }
        async function CP(ee, Me, Pe) {
          const fe = (0, Be.I)(ee),
            Ee = tM.credentialWithLink(Me, Pe || ae());
          return ve(Ee._tenantId === (fe.tenantId || null), fe, "tenant-id-mismatch"), rP(fe, Ee)
        }
        async function WP(ee, Me) {
          const Pe = {
              identifier: Me,
              continueUri: oe() ? ae() : "http://localhost"
            },
            {
              signinMethods: fe
            } = await async function(ee, Me) {
              return Le(ee, "POST", "/v1/accounts:createAuthUri", ye(ee, Me))
            }((0, Be.I)(ee), Pe);
          return fe || []
        }
        async function YP(ee, Me) {
          const Pe = (0, Be.I)(ee),
            fe = {
              requestType: "VERIFY_EMAIL",
              idToken: await ee.getIdToken()
            };
          Me && aP(Pe.auth, fe, Me);
          const {
            email: Ee
          } = await async function(ee, Me) {
            return TM(ee, Me)
          }(Pe.auth, fe);
          Ee !== ee.email && await ee.reload()
        }
        async function TP(ee, Me, Pe) {
          const fe = (0, Be.I)(ee),
            Ee = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ee.getIdToken(),
              newEmail: Me
            };
          Pe && aP(fe.auth, Ee, Pe);
          const {
            email: Ne
          } = await async function(ee, Me) {
            return TM(ee, Me)
          }(fe.auth, Ee);
          Ne !== ee.email && await ee.reload()
        }
        async function xP(ee, Me) {
          let {
            displayName: Pe,
            photoURL: fe
          } = Me;
          if (void 0 === Pe && void 0 === fe) return;
          const Ee = (0, Be.I)(ee),
            Ne = {
              idToken: await Ee.getIdToken(),
              displayName: Pe,
              photoUrl: fe,
              returnSecureToken: !0
            },
            Qe = await je(Ee, async function(ee, Me) {
              return Le(ee, "POST", "/v1/accounts:update", Me)
            }(Ee.auth, Ne));
          Ee.displayName = Qe.displayName || null, Ee.photoURL = Qe.photoUrl || null;
          const Fe = Ee.providerData.find((ee => {
            let {
              providerId: Me
            } = ee;
            return "password" === Me
          }));
          Fe && (Fe.displayName = Ee.displayName, Fe.photoURL = Ee.photoURL), await Ee._updateTokensIfNecessary(Qe)
        }

        function HP(ee, Me) {
          return zP((0, Be.I)(ee), Me, null)
        }

        function qP(ee, Me) {
          return zP((0, Be.I)(ee), null, Me)
        }
        async function zP(ee, Me, Pe) {
          const {
            auth: Be
          } = ee, fe = {
            idToken: await ee.getIdToken(),
            returnSecureToken: !0
          };
          Me && (fe.email = Me), Pe && (fe.password = Pe);
          const Ee = await je(ee, WM(Be, fe));
          await ee._updateTokensIfNecessary(Ee, !0)
        }
        class pP {
          constructor(ee, Me) {
            let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ee, this.providerId = Me, this.profile = Pe
          }
        }
        class cP extends pP {
          constructor(ee, Me, Pe, Be) {
            super(ee, Me, Pe), this.username = Be
          }
        }
        class jP extends pP {
          constructor(ee, Me) {
            super(ee, "facebook.com", Me)
          }
        }
        class sP extends cP {
          constructor(ee, Me) {
            super(ee, "github.com", Me, "string" === typeof(null === Me || void 0 === Me ? void 0 : Me.login) ? null === Me || void 0 === Me ? void 0 : Me.login : null)
          }
        }
        class hP extends pP {
          constructor(ee, Me) {
            super(ee, "google.com", Me)
          }
        }
        class tP extends cP {
          constructor(ee, Me, Pe) {
            super(ee, "twitter.com", Me, Pe)
          }
        }

        function eB(ee) {
          const {
            user: Me,
            _tokenResponse: Pe
          } = ee;
          return Me.isAnonymous && !Pe ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ee) {
            var Me, Pe;
            if (!ee) return null;
            const {
              providerId: Be
            } = ee, fe = ee.rawUserInfo ? JSON.parse(ee.rawUserInfo) : {}, Ee = ee.isNewUser || "identitytoolkit#SignupNewUserResponse" === ee.kind;
            if (!Be && (null === ee || void 0 === ee ? void 0 : ee.idToken)) {
              const Be = null === (Pe = null === (Me = ce(ee.idToken)) || void 0 === Me ? void 0 : Me.firebase) || void 0 === Pe ? void 0 : Pe.sign_in_provider;
              if (Be) return new pP(Ee, "anonymous" !== Be && "custom" !== Be ? Be : null)
            }
            if (!Be) return null;
            switch (Be) {
              case "facebook.com":
                return new jP(Ee, fe);
              case "github.com":
                return new sP(Ee, fe);
              case "google.com":
                return new hP(Ee, fe);
              case "twitter.com":
                return new tP(Ee, fe, ee.screenName || null);
              case "custom":
              case "anonymous":
                return new pP(Ee, null);
              default:
                return new pP(Ee, Be, fe)
            }
          }(Pe)
        }

        function MB(ee, Me) {
          return (0, Be.I)(ee).setPersistence(Me)
        }

        function PB(ee) {
          return JM(ee).initializeRecaptchaConfig()
        }

        function BB(ee, Me, Pe, fe) {
          return (0, Be.I)(ee).onIdTokenChanged(Me, Pe, fe)
        }

        function fB(ee, Me, Pe) {
          return (0, Be.I)(ee).beforeAuthStateChanged(Me, Pe)
        }

        function EB(ee, Me, Pe, fe) {
          return (0, Be.I)(ee).onAuthStateChanged(Me, Pe, fe)
        }

        function NB(ee) {
          (0, Be.I)(ee).useDeviceLanguage()
        }

        function QB(ee, Me) {
          return (0, Be.I)(ee).updateCurrentUser(Me)
        }

        function FB(ee) {
          return (0, Be.I)(ee).signOut()
        }
        async function gB(ee) {
          return (0, Be.I)(ee).delete()
        }
        class UB {
          constructor(ee, Me, Pe) {
            this.type = ee, this.credential = Me, this.auth = Pe
          }
          static _fromIdtoken(ee, Me) {
            return new UB("enroll", ee, Me)
          }
          static _fromMfaPendingCredential(ee) {
            return new UB("signin", ee)
          }
          toJSON() {
            const ee = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [ee]: this.credential
              }
            }
          }
          static fromJSON(ee) {
            var Me, Pe;
            if (null === ee || void 0 === ee ? void 0 : ee.multiFactorSession) {
              if (null === (Me = ee.multiFactorSession) || void 0 === Me ? void 0 : Me.pendingCredential) return UB._fromMfaPendingCredential(ee.multiFactorSession.pendingCredential);
              if (null === (Pe = ee.multiFactorSession) || void 0 === Pe ? void 0 : Pe.idToken) return UB._fromIdtoken(ee.multiFactorSession.idToken)
            }
            return null
          }
        }
        class KB {
          constructor(ee, Me, Pe) {
            this.session = ee, this.hints = Me, this.signInResolver = Pe
          }
          static _fromError(ee, Me) {
            const Pe = JM(ee),
              Be = Me.customData._serverResponse,
              fe = (Be.mfaInfo || []).map((ee => vP._fromServerResponse(Pe, ee)));
            ve(Be.mfaPendingCredential, Pe, "internal-error");
            const Ee = UB._fromMfaPendingCredential(Be.mfaPendingCredential);
            return new KB(Ee, fe, (async ee => {
              const fe = await ee._process(Pe, Ee);
              delete Be.mfaInfo, delete Be.mfaPendingCredential;
              const Ne = Object.assign(Object.assign({}, Be), {
                idToken: fe.idToken,
                refreshToken: fe.refreshToken
              });
              switch (Me.operationType) {
                case "signIn":
                  const ee = await UP._fromIdTokenResponse(Pe, Me.operationType, Ne);
                  return await Pe._updateCurrentUser(ee.user), ee;
                case "reauthenticate":
                  return ve(Me.user, Pe, "internal-error"), UP._forOperation(Me.user, Me.operationType, Ne);
                default:
                  Se(Pe, "internal-error")
              }
            }))
          }
          async resolveSignIn(ee) {
            const Me = ee;
            return this.signInResolver(Me)
          }
        }

        function kB(ee, Me) {
          var Pe;
          const fe = (0, Be.I)(ee),
            Ee = Me;
          return ve(Me.customData.operationType, fe, "argument-error"), ve(null === (Pe = Ee.customData._serverResponse) || void 0 === Pe ? void 0 : Pe.mfaPendingCredential, fe, "argument-error"), KB._fromError(fe, Ee)
        }
        class iB {
          constructor(ee) {
            this.user = ee, this.enrolledFactors = [], ee._onReload((Me => {
              Me.mfaInfo && (this.enrolledFactors = Me.mfaInfo.map((Me => vP._fromServerResponse(ee.auth, Me))))
            }))
          }
          static _fromUser(ee) {
            return new iB(ee)
          }
          async getSession() {
            return UB._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ee, Me) {
            const Pe = ee,
              Be = await this.getSession(),
              fe = await je(this.user, Pe._process(this.user.auth, Be, Me));
            return await this.user._updateTokensIfNecessary(fe), this.user.reload()
          }
          async unenroll(ee) {
            const Me = "string" === typeof ee ? ee : ee.uid,
              Pe = await this.user.getIdToken();
            try {
              const ee = await je(this.user, (Be = this.user.auth, fe = {
                idToken: Pe,
                mfaEnrollmentId: Me
              }, Le(Be, "POST", "/v2/accounts/mfaEnrollment:withdraw", ye(Be, fe))));
              this.enrolledFactors = this.enrolledFactors.filter((ee => {
                let {
                  uid: Pe
                } = ee;
                return Pe !== Me
              })), await this.user._updateTokensIfNecessary(ee), await this.user.reload()
            } catch (Ee) {
              throw Ee
            }
            var Be, fe
          }
        }
        const dB = new WeakMap;

        function mB(ee) {
          const Me = (0, Be.I)(ee);
          return dB.has(Me) || dB.set(Me, iB._fromUser(Me)), dB.get(Me)
        }
        const OB = "__sak";
        class RB {
          constructor(ee, Me) {
            this.storageRetriever = ee, this.type = Me
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(OB, "1"), this.storage.removeItem(OB), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ee) {
              return Promise.resolve(!1)
            }
          }
          _set(ee, Me) {
            return this.storage.setItem(ee, JSON.stringify(Me)), Promise.resolve()
          }
          _get(ee) {
            const Me = this.storage.getItem(ee);
            return Promise.resolve(Me ? JSON.parse(Me) : null)
          }
          _remove(ee) {
            return this.storage.removeItem(ee), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class uB extends RB {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ee, Me) => this.onStorageEvent(ee, Me), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ee = (0, Be.J)();
              return kM(ee) || uM(ee)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ee) {
                return !1
              }
            }(), this.fallbackToPolling = ZM(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ee) {
            for (const Me of Object.keys(this.listeners)) {
              const Pe = this.storage.getItem(Me),
                Be = this.localCache[Me];
              Pe !== Be && ee(Me, Be, Pe)
            }
          }
          onStorageEvent(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ee.key) return void this.forAllChangedKeys(((ee, Me, Pe) => {
              this.notifyListeners(ee, Pe)
            }));
            const Pe = ee.key;
            if (Me ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Be = this.storage.getItem(Pe);
              if (ee.newValue !== Be) null !== ee.newValue ? this.storage.setItem(Pe, ee.newValue) : this.storage.removeItem(Pe);
              else if (this.localCache[Pe] === ee.newValue && !Me) return
            }
            const fe = () => {
                const ee = this.storage.getItem(Pe);
                (Me || this.localCache[Pe] !== ee) && this.notifyListeners(Pe, ee)
              },
              Ee = this.storage.getItem(Pe);
            (0, Be.O)() && 10 === document.documentMode && Ee !== ee.newValue && ee.newValue !== ee.oldValue ? setTimeout(fe, 10) : fe()
          }
          notifyListeners(ee, Me) {
            this.localCache[ee] = Me;
            const Pe = this.listeners[ee];
            if (Pe)
              for (const Be of Array.from(Pe)) Be(Me ? JSON.parse(Me) : Me)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ee, Me, Pe) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ee,
                  oldValue: Me,
                  newValue: Pe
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
          _addListener(ee, Me) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ee] || (this.listeners[ee] = new Set, this.localCache[ee] = this.storage.getItem(ee)), this.listeners[ee].add(Me)
          }
          _removeListener(ee, Me) {
            this.listeners[ee] && (this.listeners[ee].delete(Me), 0 === this.listeners[ee].size && delete this.listeners[ee]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ee, Me) {
            await super._set(ee, Me), this.localCache[ee] = JSON.stringify(Me)
          }
          async _get(ee) {
            const Me = await super._get(ee);
            return this.localCache[ee] = JSON.stringify(Me), Me
          }
          async _remove(ee) {
            await super._remove(ee), delete this.localCache[ee]
          }
        }
        uB.type = "LOCAL";
        const ZB = uB;
        class SB extends RB {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ee, Me) {}
          _removeListener(ee, Me) {}
        }
        SB.type = "SESSION";
        const rB = SB;
        class IB {
          constructor(ee) {
            this.eventTarget = ee, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ee) {
            const Me = this.receivers.find((Me => Me.isListeningto(ee)));
            if (Me) return Me;
            const Pe = new IB(ee);
            return this.receivers.push(Pe), Pe
          }
          isListeningto(ee) {
            return this.eventTarget === ee
          }
          async handleEvent(ee) {
            const Me = ee,
              {
                eventId: Pe,
                eventType: Be,
                data: fe
              } = Me.data,
              Ee = this.handlersMap[Be];
            if (!(null === Ee || void 0 === Ee ? void 0 : Ee.size)) return;
            Me.ports[0].postMessage({
              status: "ack",
              eventId: Pe,
              eventType: Be
            });
            const Ne = Array.from(Ee).map((async ee => ee(Me.origin, fe))),
              Qe = await
            function(ee) {
              return Promise.all(ee.map((async ee => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ee
                  }
                } catch (Me) {
                  return {
                    fulfilled: !1,
                    reason: Me
                  }
                }
              })))
            }(Ne);
            Me.ports[0].postMessage({
              status: "done",
              eventId: Pe,
              eventType: Be,
              response: Qe
            })
          }
          _subscribe(ee, Me) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ee] || (this.handlersMap[ee] = new Set), this.handlersMap[ee].add(Me)
          }
          _unsubscribe(ee, Me) {
            this.handlersMap[ee] && Me && this.handlersMap[ee].delete(Me), Me && 0 !== this.handlersMap[ee].size || delete this.handlersMap[ee], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function DB() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Pe = "";
          for (let Be = 0; Be < Me; Be++) Pe += Math.floor(10 * Math.random());
          return ee + Pe
        }
        IB.receivers = [];
        class bB {
          constructor(ee) {
            this.target = ee, this.handlers = new Set
          }
          removeMessageHandler(ee) {
            ee.messageChannel && (ee.messageChannel.port1.removeEventListener("message", ee.WO), ee.messageChannel.port1.close()), this.handlers.delete(ee)
          }
          async _send(ee, Me) {
            let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Be = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Be) throw new Error("connection_unavailable");
            let fe, Ee;
            return new Promise(((Ne, Qe) => {
              const Fe = DB("", 20);
              Be.port1.start();
              const ge = setTimeout((() => {
                Qe(new Error("unsupported_event"))
              }), Pe);
              Ee = {
                messageChannel: Be,
                WO(ee) {
                  const Me = ee;
                  if (Me.data.eventId === Fe) switch (Me.data.status) {
                    case "ack":
                      clearTimeout(ge), fe = setTimeout((() => {
                        Qe(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(fe), Ne(Me.data.response);
                      break;
                    default:
                      clearTimeout(ge), clearTimeout(fe), Qe(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Ee), Be.port1.addEventListener("message", Ee.WO), this.target.postMessage({
                eventType: ee,
                eventId: Fe,
                data: Me
              }, [Be.port2])
            })).finally((() => {
              Ee && this.removeMessageHandler(Ee)
            }))
          }
        }

        function vB() {
          return window
        }

        function nB() {
          return "undefined" !== typeof vB().WorkerGlobalScope && "function" === typeof vB().importScripts
        }
        const AB = "firebaseLocalStorageDb",
          aB = "firebaseLocalStorage",
          oB = "fbase_key";
        class wB {
          constructor(ee) {
            this.request = ee
          }
          toPromise() {
            return new Promise(((ee, Me) => {
              this.request.addEventListener("success", (() => {
                ee(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Me(this.request.error)
              }))
            }))
          }
        }

        function JB(ee, Me) {
          return ee.transaction([aB], Me ? "readwrite" : "readonly").objectStore(aB)
        }

        function XB() {
          const ee = indexedDB.open(AB, 1);
          return new Promise(((Me, Pe) => {
            ee.addEventListener("error", (() => {
              Pe(ee.error)
            })), ee.addEventListener("upgradeneeded", (() => {
              const Me = ee.result;
              try {
                Me.createObjectStore(aB, {
                  keyPath: oB
                })
              } catch (Be) {
                Pe(Be)
              }
            })), ee.addEventListener("success", (async () => {
              const Pe = ee.result;
              Pe.objectStoreNames.contains(aB) ? Me(Pe) : (Pe.close(), await
                function() {
                  const ee = indexedDB.deleteDatabase(AB);
                  return new wB(ee).toPromise()
                }(), Me(await XB()))
            }))
          }))
        }
        async function lB(ee, Me, Pe) {
          const Be = JB(ee, !0).put({
            [oB]: Me,
            value: Pe
          });
          return new wB(Be).toPromise()
        }

        function GB(ee, Me) {
          const Pe = JB(ee, !0).delete(Me);
          return new wB(Pe).toPromise()
        }
        class VB {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await XB()), this.db
          }
          async _withRetries(ee) {
            let Me = 0;
            for (;;) try {
              const Me = await this._openDb();
              return await ee(Me)
            } catch (Pe) {
              if (Me++ > 3) throw Pe;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return nB() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = IB._getInstance(nB() ? self : null), this.receiver._subscribe("keyChanged", (async (ee, Me) => ({
              keyProcessed: (await this._poll()).includes(Me.key)
            }))), this.receiver._subscribe("ping", (async (ee, Me) => ["keyChanged"]))
          }
          async initializeSender() {
            var ee, Me;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ee) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new bB(this.activeServiceWorker);
            const Pe = await this.sender._send("ping", {}, 800);
            Pe && (null === (ee = Pe[0]) || void 0 === ee ? void 0 : ee.fulfilled) && (null === (Me = Pe[0]) || void 0 === Me ? void 0 : Me.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ee) {
            if (this.sender && this.activeServiceWorker && function() {
                var ee;
                return (null === (ee = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ee ? void 0 : ee.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ee
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Me) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ee = await XB();
              return await lB(ee, OB, "1"), await GB(ee, OB), !0
            } catch (ee) {}
            return !1
          }
          async _withPendingWrite(ee) {
            this.pendingWrites++;
            try {
              await ee()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(ee, Me) {
            return this._withPendingWrite((async () => (await this._withRetries((Pe => lB(Pe, ee, Me))), this.localCache[ee] = Me, this.notifyServiceWorker(ee))))
          }
          async _get(ee) {
            const Me = await this._withRetries((Me => async function(ee, Me) {
              const Pe = JB(ee, !1).get(Me),
                Be = await new wB(Pe).toPromise();
              return void 0 === Be ? null : Be.value
            }(Me, ee)));
            return this.localCache[ee] = Me, Me
          }
          async _remove(ee) {
            return this._withPendingWrite((async () => (await this._withRetries((Me => GB(Me, ee))), delete this.localCache[ee], this.notifyServiceWorker(ee))))
          }
          async _poll() {
            const ee = await this._withRetries((ee => {
              const Me = JB(ee, !1).getAll();
              return new wB(Me).toPromise()
            }));
            if (!ee) return [];
            if (0 !== this.pendingWrites) return [];
            const Me = [],
              Pe = new Set;
            for (const {
                fbase_key: Be,
                value: fe
              }
              of ee) Pe.add(Be), JSON.stringify(this.localCache[Be]) !== JSON.stringify(fe) && (this.notifyListeners(Be, fe), Me.push(Be));
            for (const Be of Object.keys(this.localCache)) this.localCache[Be] && !Pe.has(Be) && (this.notifyListeners(Be, null), Me.push(Be));
            return Me
          }
          notifyListeners(ee, Me) {
            this.localCache[ee] = Me;
            const Pe = this.listeners[ee];
            if (Pe)
              for (const Be of Array.from(Pe)) Be(Me)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ee, Me) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ee] || (this.listeners[ee] = new Set, this._get(ee)), this.listeners[ee].add(Me)
          }
          _removeListener(ee, Me) {
            this.listeners[ee] && (this.listeners[ee].delete(Me), 0 === this.listeners[ee].size && delete this.listeners[ee]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        VB.type = "LOCAL";
        const yB = VB;
        const LB = 1e12;
        class CB {
          constructor(ee) {
            this.auth = ee, this.counter = LB, this._widgets = new Map
          }
          render(ee, Me) {
            const Pe = this.counter;
            return this._widgets.set(Pe, new WB(ee, this.auth.name, Me || {})), this.counter++, Pe
          }
          reset(ee) {
            var Me;
            const Pe = ee || LB;
            null === (Me = this._widgets.get(Pe)) || void 0 === Me || Me.delete(), this._widgets.delete(Pe)
          }
          getResponse(ee) {
            var Me;
            const Pe = ee || LB;
            return (null === (Me = this._widgets.get(Pe)) || void 0 === Me ? void 0 : Me.getResponse()) || ""
          }
          async execute(ee) {
            var Me;
            const Pe = ee || LB;
            return null === (Me = this._widgets.get(Pe)) || void 0 === Me || Me.execute(), ""
          }
        }
        class WB {
          constructor(ee, Me, Pe) {
            this.params = Pe, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Be = "string" === typeof ee ? document.getElementById(ee) : ee;
            ve(Be, "argument-error", {
              appName: Me
            }), this.container = Be, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(ee) {
                const Me = [],
                  Pe = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Be = 0; Be < ee; Be++) Me.push(Pe.charAt(Math.floor(Math.random() * Pe.length)));
                return Me.join("")
              }(50);
              const {
                callback: ee,
                "expired-callback": Me
              } = this.params;
              if (ee) try {
                ee(this.responseToken)
              } catch (Pe) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Me) try {
                  Me()
                } catch (Pe) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const YB = nM("rcb"),
          TB = new Je(3e4, 6e4);
        class xB {
          constructor() {
            var ee;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ee = vB().grecaptcha) || void 0 === ee ? void 0 : ee.render)
          }
          load(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return ve(function(ee) {
              return ee.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ee)
            }(Me), ee, "argument-error"), this.shouldResolveImmediately(Me) && IM(vB().grecaptcha) ? Promise.resolve(vB().grecaptcha) : new Promise(((Pe, fe) => {
              const Ee = vB().setTimeout((() => {
                fe(re(ee, "network-request-failed"))
              }), TB.get());
              vB()[YB] = () => {
                vB().clearTimeout(Ee), delete vB()[YB];
                const Be = vB().grecaptcha;
                if (!Be || !IM(Be)) return void fe(re(ee, "internal-error"));
                const Ne = Be.render;
                Be.render = (ee, Me) => {
                  const Pe = Ne(ee, Me);
                  return this.counter++, Pe
                }, this.hostLanguage = Me, Pe(Be)
              };
              vM(`https://www.google.com/recaptcha/api.js??${(0,Be.Z)({onload:YB,render:"explicit",hl:Me})}`).catch((() => {
                clearTimeout(Ee), fe(re(ee, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ee) {
            var Me;
            return !!(null === (Me = vB().grecaptcha) || void 0 === Me ? void 0 : Me.render) && (ee === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class HB {
          async load(ee) {
            return new CB(ee)
          }
          clearedOneInstance() {}
        }
        const qB = "recaptcha",
          zB = {
            theme: "light",
            type: "image"
          };
        class pB {
          constructor(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, zB),
              Pe = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Me, this.type = qB, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = JM(Pe), this.isInvisible = "invisible" === this.parameters.size, ve("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Be = "string" === typeof ee ? document.getElementById(ee) : ee;
            ve(Be, this.auth, "argument-error"), this.container = Be, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new HB : new xB, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ee = await this.render(),
              Me = this.getAssertedRecaptcha(),
              Pe = Me.getResponse(ee);
            return Pe || new Promise((Pe => {
              const Be = ee => {
                ee && (this.tokenChangeListeners.delete(Be), Pe(ee))
              };
              this.tokenChangeListeners.add(Be), this.isInvisible && Me.execute(ee)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (ee) {
              return Promise.reject(ee)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((ee => {
              throw this.renderPromise = null, ee
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((ee => {
              this.container.removeChild(ee)
            }))
          }
          validateStartingState() {
            ve(!this.parameters.sitekey, this.auth, "argument-error"), ve(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), ve("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ee) {
            return Me => {
              if (this.tokenChangeListeners.forEach((ee => ee(Me))), "function" === typeof ee) ee(Me);
              else if ("string" === typeof ee) {
                const Pe = vB()[ee];
                "function" === typeof Pe && Pe(Me)
              }
            }
          }
          assertNotDestroyed() {
            ve(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ee = this.container;
              if (!this.isInvisible) {
                const Me = document.createElement("div");
                ee.appendChild(Me), ee = Me
              }
              this.widgetId = this.getAssertedRecaptcha().render(ee, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            ve(oe() && !nB(), this.auth, "internal-error"), await
            function() {
              let ee = null;
              return new Promise((Me => {
                "complete" !== document.readyState ? (ee = () => Me(), window.addEventListener("load", ee)) : Me()
              })).catch((Me => {
                throw ee && window.removeEventListener("load", ee), Me
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ee = await async function(ee) {
              return (await Le(ee, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            ve(ee, this.auth, "internal-error"), this.parameters.sitekey = ee
          }
          getAssertedRecaptcha() {
            return ve(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class cB {
          constructor(ee, Me) {
            this.verificationId = ee, this.onConfirmation = Me
          }
          confirm(ee) {
            const Me = jM._fromVerification(this.verificationId, ee);
            return this.onConfirmation(Me)
          }
        }
        async function jB(ee, Me, Pe) {
          const fe = JM(ee),
            Ee = await tB(fe, Me, (0, Be.I)(Pe));
          return new cB(Ee, (ee => rP(fe, ee)))
        }
        async function sB(ee, Me, Pe) {
          const fe = (0, Be.I)(ee);
          await uP(!1, fe, "phone");
          const Ee = await tB(fe.auth, Me, (0, Be.I)(Pe));
          return new cB(Ee, (ee => IP(fe, ee)))
        }
        async function hB(ee, Me, Pe) {
          const fe = (0, Be.I)(ee),
            Ee = await tB(fe.auth, Me, (0, Be.I)(Pe));
          return new cB(Ee, (ee => DP(fe, ee)))
        }
        async function tB(ee, Me, Pe) {
          var Be;
          const fe = await Pe.verify();
          try {
            let Ee;
            if (ve("string" === typeof fe, ee, "argument-error"), ve(Pe.type === qB, ee, "argument-error"), Ee = "string" === typeof Me ? {
                phoneNumber: Me
              } : Me, "session" in Ee) {
              const Me = Ee.session;
              if ("phoneNumber" in Ee) {
                ve("enroll" === Me.type, ee, "internal-error");
                const Pe = await
                function(ee, Me) {
                  return Le(ee, "POST", "/v2/accounts/mfaEnrollment:start", ye(ee, Me))
                }(ee, {
                  idToken: Me.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Ee.phoneNumber,
                    recaptchaToken: fe
                  }
                });
                return Pe.phoneSessionInfo.sessionInfo
              } {
                ve("signin" === Me.type, ee, "internal-error");
                const Pe = (null === (Be = Ee.multiFactorHint) || void 0 === Be ? void 0 : Be.uid) || Ee.multiFactorUid;
                ve(Pe, ee, "missing-multi-factor-info");
                const Ne = await
                function(ee, Me) {
                  return Le(ee, "POST", "/v2/accounts/mfaSignIn:start", ye(ee, Me))
                }(ee, {
                  mfaPendingCredential: Me.credential,
                  mfaEnrollmentId: Pe,
                  phoneSignInInfo: {
                    recaptchaToken: fe
                  }
                });
                return Ne.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Me
              } = await async function(ee, Me) {
                return Le(ee, "POST", "/v1/accounts:sendVerificationCode", ye(ee, Me))
              }(ee, {
                phoneNumber: Ee.phoneNumber,
                recaptchaToken: fe
              });
              return Me
            }
          } finally {
            Pe._reset()
          }
        }
        async function ef(ee, Me) {
          await RP((0, Be.I)(ee), Me)
        }
        class Mf {
          constructor(ee) {
            this.providerId = Mf.PROVIDER_ID, this.auth = JM(ee)
          }
          verifyPhoneNumber(ee, Me) {
            return tB(this.auth, ee, (0, Be.I)(Me))
          }
          static credential(ee, Me) {
            return jM._fromVerification(ee, Me)
          }
          static credentialFromResult(ee) {
            const Me = ee;
            return Mf.credentialFromTaggedObject(Me)
          }
          static credentialFromError(ee) {
            return Mf.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Me
            } = ee;
            if (!Me) return null;
            const {
              phoneNumber: Pe,
              temporaryProof: Be
            } = Me;
            return Pe && Be ? jM._fromTokenResponse(Pe, Be) : null
          }
        }

        function Pf(ee, Me) {
          return Me ? EM(Me) : (ve(ee._popupRedirectResolver, ee, "argument-error"), ee._popupRedirectResolver)
        }
        Mf.PROVIDER_ID = "phone", Mf.PHONE_SIGN_IN_METHOD = "phone";
        class Bf extends LM {
          constructor(ee) {
            super("custom", "custom"), this.params = ee
          }
          _getIdTokenResponse(ee) {
            return zM(ee, this._buildIdpRequest())
          }
          _linkToIdToken(ee, Me) {
            return zM(ee, this._buildIdpRequest(Me))
          }
          _getReauthenticationResolver(ee) {
            return zM(ee, this._buildIdpRequest())
          }
          _buildIdpRequest(ee) {
            const Me = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ee && (Me.idToken = ee), Me
          }
        }

        function ff(ee) {
          return SP(ee.auth, new Bf(ee), ee.bypassAuthState)
        }

        function Ef(ee) {
          const {
            auth: Me,
            user: Pe
          } = ee;
          return ve(Pe, Me, "internal-error"), ZP(Pe, new Bf(ee), ee.bypassAuthState)
        }
        async function Nf(ee) {
          const {
            auth: Me,
            user: Pe
          } = ee;
          return ve(Pe, Me, "internal-error"), RP(Pe, new Bf(ee), ee.bypassAuthState)
        }
        class Qf {
          constructor(ee, Me, Pe, Be) {
            let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ee, this.resolver = Pe, this.user = Be, this.bypassAuthState = fe, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Me) ? Me : [Me]
          }
          execute() {
            return new Promise((async (ee, Me) => {
              this.pendingPromise = {
                resolve: ee,
                reject: Me
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Pe) {
                this.reject(Pe)
              }
            }))
          }
          async onAuthEvent(ee) {
            const {
              urlResponse: Me,
              sessionId: Pe,
              postBody: Be,
              tenantId: fe,
              error: Ee,
              type: Ne
            } = ee;
            if (Ee) return void this.reject(Ee);
            const Qe = {
              auth: this.auth,
              requestUri: Me,
              sessionId: Pe,
              tenantId: fe || void 0,
              postBody: Be || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Ne)(Qe))
            } catch (Fe) {
              this.reject(Fe)
            }
          }
          onError(ee) {
            this.reject(ee)
          }
          getIdpTask(ee) {
            switch (ee) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return ff;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Nf;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Ef;
              default:
                Se(this.auth, "internal-error")
            }
          }
          resolve(ee) {
            Ae(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ee), this.unregisterAndCleanUp()
          }
          reject(ee) {
            Ae(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ee), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const Ff = new Je(2e3, 1e4);
        async function gf(ee, Me, Pe) {
          const Be = JM(ee);
          De(ee, Me, eP);
          const fe = Pf(Be, Pe);
          return new kf(Be, "signInViaPopup", Me, fe).executeNotNull()
        }
        async function Uf(ee, Me, Pe) {
          const fe = (0, Be.I)(ee);
          De(fe.auth, Me, eP);
          const Ee = Pf(fe.auth, Pe);
          return new kf(fe.auth, "reauthViaPopup", Me, Ee, fe).executeNotNull()
        }
        async function Kf(ee, Me, Pe) {
          const fe = (0, Be.I)(ee);
          De(fe.auth, Me, eP);
          const Ee = Pf(fe.auth, Pe);
          return new kf(fe.auth, "linkViaPopup", Me, Ee, fe).executeNotNull()
        }
        class kf extends Qf {
          constructor(ee, Me, Pe, Be, fe) {
            super(ee, Me, Be, fe), this.provider = Pe, this.authWindow = null, this.pollId = null, kf.currentPopupAction && kf.currentPopupAction.cancel(), kf.currentPopupAction = this
          }
          async executeNotNull() {
            const ee = await this.execute();
            return ve(ee, this.auth, "internal-error"), ee
          }
          async onExecution() {
            Ae(1 === this.filter.length, "Popup operations only handle one event");
            const ee = DB();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ee), this.authWindow.associatedEvent = ee, this.resolver._originValidation(this.auth).catch((ee => {
              this.reject(ee)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ee => {
              ee || this.reject(re(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ee;
            return (null === (ee = this.authWindow) || void 0 === ee ? void 0 : ee.associatedEvent) || null
          }
          cancel() {
            this.reject(re(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, kf.currentPopupAction = null
          }
          pollUserCancellation() {
            const ee = () => {
              var Me, Pe;
              (null === (Pe = null === (Me = this.authWindow) || void 0 === Me ? void 0 : Me.window) || void 0 === Pe ? void 0 : Pe.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(re(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ee, Ff.get())
            };
            ee()
          }
        }
        kf.currentPopupAction = null;
        const df = "pendingRedirect",
          mf = new Map;
        class Of extends Qf {
          constructor(ee, Me) {
            super(ee, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Me, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ee = mf.get(this.auth._key());
            if (!ee) {
              try {
                const Me = await async function(ee, Me) {
                  const Pe = Sf(Me),
                    Be = Zf(ee);
                  if (!await Be._isAvailable()) return !1;
                  const fe = "true" === await Be._get(Pe);
                  return await Be._remove(Pe), fe
                }(this.resolver, this.auth) ? await super.execute() : null;
                ee = () => Promise.resolve(Me)
              } catch (Me) {
                ee = () => Promise.reject(Me)
              }
              mf.set(this.auth._key(), ee)
            }
            return this.bypassAuthState || mf.set(this.auth._key(), (() => Promise.resolve(null))), ee()
          }
          async onAuthEvent(ee) {
            if ("signInViaRedirect" === ee.type) return super.onAuthEvent(ee);
            if ("unknown" !== ee.type) {
              if (ee.eventId) {
                const Me = await this.auth._redirectUserForId(ee.eventId);
                if (Me) return this.user = Me, super.onAuthEvent(ee);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Rf(ee, Me) {
          return Zf(ee)._set(Sf(Me), "true")
        }

        function uf(ee, Me) {
          mf.set(ee._key(), Me)
        }

        function Zf(ee) {
          return EM(ee._redirectPersistence)
        }

        function Sf(ee) {
          return FM(df, ee.config.apiKey, ee.name)
        }

        function rf(ee, Me, Pe) {
          return async function(ee, Me, Pe) {
            const Be = JM(ee);
            De(ee, Me, eP), await Be._initializationPromise;
            const fe = Pf(Be, Pe);
            return await Rf(fe, Be), fe._openRedirect(Be, Me, "signInViaRedirect")
          }(ee, Me, Pe)
        }

        function If(ee, Me, Pe) {
          return async function(ee, Me, Pe) {
            const fe = (0, Be.I)(ee);
            De(fe.auth, Me, eP), await fe.auth._initializationPromise;
            const Ee = Pf(fe.auth, Pe);
            await Rf(Ee, fe.auth);
            const Ne = await nf(fe);
            return Ee._openRedirect(fe.auth, Me, "reauthViaRedirect", Ne)
          }(ee, Me, Pe)
        }

        function Df(ee, Me, Pe) {
          return async function(ee, Me, Pe) {
            const fe = (0, Be.I)(ee);
            De(fe.auth, Me, eP), await fe.auth._initializationPromise;
            const Ee = Pf(fe.auth, Pe);
            await uP(!1, fe, Me.providerId), await Rf(Ee, fe.auth);
            const Ne = await nf(fe);
            return Ee._openRedirect(fe.auth, Me, "linkViaRedirect", Ne)
          }(ee, Me, Pe)
        }
        async function bf(ee, Me) {
          return await JM(ee)._initializationPromise, vf(ee, Me, !1)
        }
        async function vf(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Be = JM(ee),
            fe = Pf(Be, Me),
            Ee = new Of(Be, fe, Pe),
            Ne = await Ee.execute();
          return Ne && !Pe && (delete Ne.user._redirectEventId, await Be._persistUserIfCurrent(Ne.user), await Be._setRedirectUser(null, Me)), Ne
        }
        async function nf(ee) {
          const Me = DB(`${ee.uid}:::`);
          return ee._redirectEventId = Me, await ee.auth._setRedirectUser(ee), await ee.auth._persistUserIfCurrent(ee), Me
        }
        class Af {
          constructor(ee) {
            this.auth = ee, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(ee) {
            this.consumers.add(ee), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, ee) && (this.sendToConsumer(this.queuedRedirectEvent, ee), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(ee) {
            this.consumers.delete(ee)
          }
          onEvent(ee) {
            if (this.hasEventBeenHandled(ee)) return !1;
            let Me = !1;
            return this.consumers.forEach((Pe => {
              this.isEventForConsumer(ee, Pe) && (Me = !0, this.sendToConsumer(ee, Pe), this.saveEventToCache(ee))
            })), this.hasHandledPotentialRedirect || ! function(ee) {
              switch (ee.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return of(ee);
                default:
                  return !1
              }
            }(ee) || (this.hasHandledPotentialRedirect = !0, Me || (this.queuedRedirectEvent = ee, Me = !0)), Me
          }
          sendToConsumer(ee, Me) {
            var Pe;
            if (ee.error && !of(ee)) {
              const Be = (null === (Pe = ee.error.code) || void 0 === Pe ? void 0 : Pe.split("auth/")[1]) || "internal-error";
              Me.onError(re(this.auth, Be))
            } else Me.onAuthEvent(ee)
          }
          isEventForConsumer(ee, Me) {
            const Pe = null === Me.eventId || !!ee.eventId && ee.eventId === Me.eventId;
            return Me.filter.includes(ee.type) && Pe
          }
          hasEventBeenHandled(ee) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(af(ee))
          }
          saveEventToCache(ee) {
            this.cachedEventUids.add(af(ee)), this.lastProcessedEventTime = Date.now()
          }
        }

        function af(ee) {
          return [ee.type, ee.eventId, ee.sessionId, ee.tenantId].filter((ee => ee)).join("-")
        }

        function of(ee) {
          let {
            type: Me,
            error: Pe
          } = ee;
          return "unknown" === Me && "auth/no-auth-event" === (null === Pe || void 0 === Pe ? void 0 : Pe.code)
        }
        const wf = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Jf = /^https?/;
        async function Xf(ee) {
          if (ee.config.emulator) return;
          const {
            authorizedDomains: Me
          } = await async function(ee) {
            return Le(ee, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ee);
          for (const Be of Me) try {
            if (lf(Be)) return
          } catch (Pe) {}
          Se(ee, "unauthorized-domain")
        }

        function lf(ee) {
          const Me = ae(),
            {
              protocol: Pe,
              hostname: Be
            } = new URL(Me);
          if (ee.startsWith("chrome-extension://")) {
            const fe = new URL(ee);
            return "" === fe.hostname && "" === Be ? "chrome-extension:" === Pe && ee.replace("chrome-extension://", "") === Me.replace("chrome-extension://", "") : "chrome-extension:" === Pe && fe.hostname === Be
          }
          if (!Jf.test(Pe)) return !1;
          if (wf.test(ee)) return Be === ee;
          const fe = ee.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + fe + "|" + fe + ")$", "i").test(Be)
        }
        const Gf = new Je(3e4, 6e4);

        function Vf() {
          const ee = vB().___jsl;
          if (null === ee || void 0 === ee ? void 0 : ee.H)
            for (const Me of Object.keys(ee.H))
              if (ee.H[Me].r = ee.H[Me].r || [], ee.H[Me].L = ee.H[Me].L || [], ee.H[Me].r = [...ee.H[Me].L], ee.CP)
                for (let Pe = 0; Pe < ee.CP.length; Pe++) ee.CP[Pe] = null
        }
        let yf = null;

        function Lf(ee) {
          return yf = yf || function(ee) {
            return new Promise(((Me, Pe) => {
              var Be, fe, Ee;

              function Ne() {
                Vf(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Me(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Vf(), Pe(re(ee, "network-request-failed"))
                  },
                  timeout: Gf.get()
                })
              }
              if (null === (fe = null === (Be = vB().gapi) || void 0 === Be ? void 0 : Be.iframes) || void 0 === fe ? void 0 : fe.Iframe) Me(gapi.iframes.getContext());
              else {
                if (!(null === (Ee = vB().gapi) || void 0 === Ee ? void 0 : Ee.load)) {
                  const Me = nM("iframefcb");
                  return vB()[Me] = () => {
                    gapi.load ? Ne() : Pe(re(ee, "network-request-failed"))
                  }, vM(`https://apis.google.com/js/api.js?onload=${Me}`).catch((ee => Pe(ee)))
                }
                Ne()
              }
            })).catch((ee => {
              throw yf = null, ee
            }))
          }(ee), yf
        }
        const Cf = new Je(5e3, 15e3),
          Wf = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Yf = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Tf(ee) {
          const Me = ee.config;
          ve(Me.authDomain, ee, "auth-domain-config-required");
          const Pe = Me.emulator ? Xe(Me, "emulator/auth/iframe") : `https://${ee.config.authDomain}/__/auth/iframe`,
            Ee = {
              apiKey: Me.apiKey,
              appName: ee.name,
              v: fe.i
            },
            Ne = Yf.get(ee.config.apiHost);
          Ne && (Ee.eid = Ne);
          const Qe = ee._getFrameworks();
          return Qe.length && (Ee.fw = Qe.join(",")), `${Pe}?${(0,Be.Z)(Ee).slice(1)}`
        }
        const xf = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Hf {
          constructor(ee) {
            this.window = ee, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ee) {}
          }
        }

        function qf(ee, Me, Pe) {
          let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Ne = Math.max((window.screen.availHeight - Ee) / 2, 0).toString(),
            Qe = Math.max((window.screen.availWidth - fe) / 2, 0).toString();
          let Fe = "";
          const ge = Object.assign(Object.assign({}, xf), {
              width: fe.toString(),
              height: Ee.toString(),
              top: Ne,
              left: Qe
            }),
            Ue = (0, Be.J)().toLowerCase();
          Pe && (Fe = iM(Ue) ? "_blank" : Pe), KM(Ue) && (Me = Me || "http://localhost", ge.scrollbars = "yes");
          const Ke = Object.entries(ge).reduce(((ee, Me) => {
            let [Pe, Be] = Me;
            return `${ee}${Pe}=${Be},`
          }), "");
          if (function() {
              var ee;
              return uM(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Be.J)()) && !!(null === (ee = window.navigator) || void 0 === ee ? void 0 : ee.standalone)
            }(Ue) && "_self" !== Fe) return function(ee, Me) {
            const Pe = document.createElement("a");
            Pe.href = ee, Pe.target = Me;
            const Be = document.createEvent("MouseEvent");
            Be.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Pe.dispatchEvent(Be)
          }(Me || "", Fe), new Hf(null);
          const ke = window.open(Me || "", Fe, Ke);
          ve(ke, ee, "popup-blocked");
          try {
            ke.focus()
          } catch (ie) {}
          return new Hf(ke)
        }
        const zf = "__/auth/handler",
          pf = "emulator/auth/handler",
          jf = encodeURIComponent("fac");
        async function sf(ee, Me, Pe, Ee, Ne, Qe) {
            ve(ee.config.authDomain, ee, "auth-domain-config-required"), ve(ee.config.apiKey, ee, "invalid-api-key");
            const Fe = {
              apiKey: ee.config.apiKey,
              appName: ee.name,
              authType: Pe,
              redirectUrl: Ee,
              v: fe.i,
              eventId: Ne
            };
            if (Me instanceof eP) {
              Me.setDefaultLanguage(ee.languageCode), Fe.providerId = Me.providerId || "", (0, Be.N)(Me.getCustomParameters()) || (Fe.customParameters = JSON.stringify(Me.getCustomParameters()));
              for (const [ee, Me] of Object.entries(Qe || {})) Fe[ee] = Me
            }
            if (Me instanceof MP) {
              const ee = Me.getScopes().filter((ee => "" !== ee));
              ee.length > 0 && (Fe.scopes = ee.join(","))
            }
            ee.tenantId && (Fe.tid = ee.tenantId);
            const ge = Fe;
            for (const Be of Object.keys(ge)) void 0 === ge[Be] && delete ge[Be];
            const Ue = await ee._getAppCheckToken(),
              Ke = Ue ? `#${jf}=${encodeURIComponent(Ue)}` : "";
            return `${function(ee){let{config:Me}=ee;if(!Me.emulator)return`
            https: //${Me.authDomain}/${zf}`;return Xe(Me,pf)}(ee)}?${(0,Be.Z)(ge).slice(1)}${Ke}`}const hf="webStorageSupport";const tf=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=rB,this._completeRedirectFn=vf,this._overrideRedirectResult=uf}async _openPopup(ee,Me,Pe,Be){var fe;Ae(null===(fe=this.eventManagers[ee._key()])||void 0===fe?void 0:fe.manager,"_initialize() not called before _openPopup()");return qf(ee,await sf(ee,Me,Pe,ae(),Be),DB())}async _openRedirect(ee,Me,Pe,Be){await this._originValidation(ee);return function(ee){vB().location.href=ee}(await sf(ee,Me,Pe,ae(),Be)),new Promise((()=>{}))}_initialize(ee){const Me=ee._key();if(this.eventManagers[Me]){const{manager:ee,promise:Pe}=this.eventManagers[Me];return ee?Promise.resolve(ee):(Ae(Pe,"If manager is not set, promise should be"),Pe)}const Pe=this.initAndGetManager(ee);return this.eventManagers[Me]={promise:Pe},Pe.catch((()=>{delete this.eventManagers[Me]})),Pe}async initAndGetManager(ee){const Me=await async function(ee){const Me=await Lf(ee),Pe=vB().gapi;return ve(Pe,ee,"internal-error"),Me.open({where:document.body,url:Tf(ee),messageHandlersFilter:Pe.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Wf,dontclear:!0},(Me=>new Promise((async(Pe,Be)=>{await Me.restyle({setHideOnLeave:!1});const fe=re(ee,"network-request-failed"),Ee=vB().setTimeout((()=>{Be(fe)}),Cf.get());function Ne(){vB().clearTimeout(Ee),Pe(Me)}Me.ping(Ne).then(Ne,(()=>{Be(fe)}))}))))}(ee),Pe=new Af(ee);return Me.register("authEvent",(Me=>{ve(null===Me||void 0===Me?void 0:Me.authEvent,ee,"invalid-auth-event");return{status:Pe.onEvent(Me.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ee._key()]={manager:Pe},this.iframes[ee._key()]=Me,Pe}_isIframeWebStorageSupported(ee,Me){this.iframes[ee._key()].send(hf,{type:hf},(Pe=>{var Be;const fe=null===(Be=null===Pe||void 0===Pe?void 0:Pe[0])||void 0===Be?void 0:Be[hf];void 0!==fe&&Me(!!fe),Se(ee,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ee){const Me=ee._key();return this.originValidationPromises[Me]||(this.originValidationPromises[Me]=Xf(ee)),this.originValidationPromises[Me]}get _shouldInitProactively(){return ZM()||kM()||uM()}};class eE{constructor(ee){this.factorId=ee}_process(ee,Me,Pe){switch(Me.type){case"enroll":return this._finalizeEnroll(ee,Me.credential,Pe);case"signin":return this._finalizeSignIn(ee,Me.credential);default:return ne("unexpected MultiFactorSessionType")}}}class ME extends eE{constructor(ee){super("phone"),this.credential=ee}static _fromCredential(ee){return new ME(ee)}_finalizeEnroll(ee,Me,Pe){return function(ee,Me){return Le(ee,"POST","/v2/accounts/mfaEnrollment:finalize",ye(ee,Me))}(ee,{idToken:Me,displayName:Pe,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ee,Me){return function(ee,Me){return Le(ee,"POST","/v2/accounts/mfaSignIn:finalize",ye(ee,Me))}(ee,{mfaPendingCredential:Me,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class PE{constructor(){}static assertion(ee){return ME._fromCredential(ee)}}PE.FACTOR_ID="phone";class BE{static assertionForEnrollment(ee,Me){return fE._fromSecret(ee,Me)}static assertionForSignIn(ee,Me){return fE._fromEnrollmentId(ee,Me)}static async generateSecret(ee){const Me=ee;ve("undefined"!==typeof Me.auth,"internal-error");const Pe=await(Be=Me.auth,fe={idToken:Me.credential,totpEnrollmentInfo:{}},Le(Be,"POST","/v2/accounts/mfaEnrollment:start",ye(Be,fe)));var Be,fe;return EE._fromStartTotpMfaEnrollmentResponse(Pe,Me.auth)}}BE.FACTOR_ID="totp";class fE extends eE{constructor(ee,Me,Pe){super("totp"),this.otp=ee,this.enrollmentId=Me,this.secret=Pe}static _fromSecret(ee,Me){return new fE(Me,void 0,ee)}static _fromEnrollmentId(ee,Me){return new fE(Me,ee)}async _finalizeEnroll(ee,Me,Pe){return ve("undefined"!==typeof this.secret,ee,"argument-error"),function(ee,Me){return Le(ee,"POST","/v2/accounts/mfaEnrollment:finalize",ye(ee,Me))}(ee,{idToken:Me,displayName:Pe,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ee,Me){ve(void 0!==this.enrollmentId&&void 0!==this.otp,ee,"argument-error");const Pe={verificationCode:this.otp};return function(ee,Me){return Le(ee,"POST","/v2/accounts/mfaSignIn:finalize",ye(ee,Me))}(ee,{mfaPendingCredential:Me,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Pe})}}class EE{constructor(ee,Me,Pe,Be,fe,Ee,Ne){this.sessionInfo=Ee,this.auth=Ne,this.secretKey=ee,this.hashingAlgorithm=Me,this.codeLength=Pe,this.codeIntervalSeconds=Be,this.enrollmentCompletionDeadline=fe}static _fromStartTotpMfaEnrollmentResponse(ee,Me){return new EE(ee.totpSessionInfo.sharedSecretKey,ee.totpSessionInfo.hashingAlgorithm,ee.totpSessionInfo.verificationCodeLength,ee.totpSessionInfo.periodSec,new Date(ee.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ee.totpSessionInfo.sessionInfo,Me)}_makeTotpVerificationInfo(ee){return{sessionInfo:this.sessionInfo,verificationCode:ee}}generateQrCodeUrl(ee,Me){var Pe;let Be=!1;return(NE(ee)||NE(Me))&&(Be=!0),Be&&(NE(ee)&&(ee=(null===(Pe=this.auth.currentUser)||void 0===Pe?void 0:Pe.email)||"unknownuser"),NE(Me)&&(Me=this.auth.name)),`otpauth://totp/${Me}:${ee}?secret=${this.secretKey}&issuer=${Me}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function NE(ee){return"undefined"===typeof ee||0===(null===ee||void 0===ee?void 0:ee.length)}var QE="@firebase/auth",FE="0.23.2";class gE{constructor(ee){this.auth=ee,this.internalListeners=new Map}getUid(){var ee;return this.assertAuthConfigured(),(null===(ee=this.auth.currentUser)||void 0===ee?void 0:ee.uid)||null}async getToken(ee){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ee)}}addAuthTokenListener(ee){if(this.assertAuthConfigured(),this.internalListeners.has(ee))return;const Me=this.auth.onIdTokenChanged((Me=>{ee((null===Me||void 0===Me?void 0:Me.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ee,Me),this.updateProactiveRefresh()}removeAuthTokenListener(ee){this.assertAuthConfigured();const Me=this.internalListeners.get(ee);Me&&(this.internalListeners.delete(ee),Me(),this.updateProactiveRefresh())}assertAuthConfigured(){ve(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const UE=(0,Be.E)("authIdTokenMaxAge")||300;let KE=null;const kE=ee=>async Me=>{const Pe=Me&&await Me.getIdTokenResult(),Be=Pe&&((new Date).getTime()-Date.parse(Pe.issuedAtTime))/1e3;if(Be&&Be>UE)return;const fe=null===Pe||void 0===Pe?void 0:Pe.token;KE!==fe&&(KE=fe,await fetch(ee,{method:fe?"POST":"DELETE",headers:fe?{Authorization:`Bearer ${fe}`}:{}}))};function iE(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,fe.H)();const Me=(0,fe.y)(ee,"auth");if(Me.isInitialized())return Me.getImmediate();const Pe=lM(ee,{popupRedirectResolver:tf,persistence:[yB,ZB,rB]}),Ee=(0,Be.E)("authTokenSyncURL");if(Ee){const ee=kE(Ee);fB(Pe,ee,(()=>ee(Pe.currentUser))),BB(Pe,(Me=>ee(Me)))}const Ne=(0,Be.B)("auth");return Ne&&GM(Pe,`http://${Ne}`),Pe}var dE;dE="Browser",(0,fe.C)(new Qe.g("auth",((ee,Me)=>{let{options:Pe}=Me;const Be=ee.getProvider("app").getImmediate(),fe=ee.getProvider("heartbeat"),Ee=ee.getProvider("app-check-internal"),{apiKey:Ne,authDomain:Qe}=Be.options;ve(Ne&&!Ne.includes(":"),"invalid-api-key",{appName:Be.name});const Fe={apiKey:Ne,authDomain:Qe,clientPlatform:dE,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:SM(dE)},ge=new wM(Be,fe,Ee,Fe);return function(ee,Me){const Pe=(null===Me||void 0===Me?void 0:Me.persistence)||[],Be=(Array.isArray(Pe)?Pe:[Pe]).map(EM);(null===Me||void 0===Me?void 0:Me.errorMap)&&ee._updateErrorMap(Me.errorMap),ee._initializeWithPersistence(Be,null===Me||void 0===Me?void 0:Me.popupRedirectResolver)}(ge,Pe),ge}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ee,Me,Pe)=>{ee.getProvider("auth-internal").initialize()}))),(0,fe.C)(new Qe.g("auth-internal",(ee=>(ee=>new gE(ee))(JM(ee.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,fe.P)(QE,FE,function(ee){switch(ee){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(dE)),(0,fe.P)(QE,FE,"esm2017")}};Object.freeze(modules);for(const ee in modules)Object.freeze(modules[ee]);