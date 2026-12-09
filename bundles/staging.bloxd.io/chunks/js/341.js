/*! For license information please see pj3onf.341.d4c8f7fa.chunk.js.LICENSE.txt */
export const id = 341;
export const ids = [341];
export const modules = {
    44973: (ee, Qe, je) => {
        je.r(Qe), je.d(Qe, {
          ActionCodeOperation: () => ie,
          ActionCodeURL: () => uQ,
          AuthCredential: () => yQ,
          AuthErrorCodes: () => Pe,
          EmailAuthCredential: () => OQ,
          EmailAuthProvider: () => DQ,
          FacebookAuthProvider: () => lj,
          FactorId: () => Ye,
          GithubAuthProvider: () => aj,
          GoogleAuthProvider: () => Mj,
          OAuthCredential: () => xQ,
          OAuthProvider: () => jj,
          OperationType: () => Ke,
          PhoneAuthCredential: () => VQ,
          PhoneAuthProvider: () => QM,
          PhoneMultiFactorGenerator: () => ea,
          ProviderId: () => re,
          RecaptchaVerifier: () => xl,
          SAMLAuthProvider: () => nj,
          SignInMethod: () => oe,
          TotpMultiFactorGenerator: () => Qa,
          TotpSecret: () => la,
          TwitterAuthProvider: () => Yj,
          applyActionCode: () => Tj,
          beforeAuthStateChanged: () => Ml,
          browserLocalPersistence: () => pl,
          browserPopupRedirectResolver: () => uM,
          browserSessionPersistence: () => vl,
          checkActionCode: () => Uj,
          confirmPasswordReset: () => Lj,
          connectAuthEmulator: () => JQ,
          createUserWithEmailAndPassword: () => Jj,
          debugErrorMap: () => we,
          deleteUser: () => rl,
          fetchSignInMethodsForEmail: () => Hj,
          getAdditionalUserInfo: () => el,
          getAuth: () => Ka,
          getIdToken: () => Oe,
          getIdTokenResult: () => Xe,
          getMultiFactorResolver: () => il,
          getRedirectResult: () => hM,
          inMemoryPersistence: () => nQ,
          indexedDBLocalPersistence: () => Cl,
          initializeAuth: () => qQ,
          initializeRecaptchaConfig: () => jl,
          isSignInWithEmailLink: () => yj,
          linkWithCredential: () => Sj,
          linkWithPhoneNumber: () => ul,
          linkWithPopup: () => KM,
          linkWithRedirect: () => SM,
          multiFactor: () => fl,
          onAuthStateChanged: () => al,
          onIdTokenChanged: () => ll,
          parseActionCodeURL: () => ZQ,
          prodErrorMap: () => fe,
          reauthenticateWithCredential: () => hj,
          reauthenticateWithPhoneNumber: () => Zl,
          reauthenticateWithPopup: () => oM,
          reauthenticateWithRedirect: () => vM,
          reload: () => eQ,
          sendEmailVerification: () => sj,
          sendPasswordResetEmail: () => zj,
          sendSignInLinkToEmail: () => Cj,
          setPersistence: () => Ql,
          signInAnonymously: () => ij,
          signInWithCredential: () => vj,
          signInWithCustomToken: () => Gj,
          signInWithEmailAndPassword: () => Wj,
          signInWithEmailLink: () => Ij,
          signInWithPhoneNumber: () => Vl,
          signInWithPopup: () => rM,
          signInWithRedirect: () => cM,
          signOut: () => Yl,
          unlink: () => Nj,
          updateCurrentUser: () => nl,
          updateEmail: () => kj,
          updatePassword: () => Oj,
          updatePhoneNumber: () => eM,
          updateProfile: () => dj,
          useDeviceLanguage: () => Rl,
          verifyBeforeUpdateEmail: () => bj,
          verifyPasswordResetCode: () => qj
        });
        var le = je(44961),
          Me = je(44953);

        function ae(ee, Qe) {
          var je = {};
          for (var le in ee) Object.prototype.hasOwnProperty.call(ee, le) && Qe.indexOf(le) < 0 && (je[le] = ee[le]);
          if (null != ee && "function" === typeof Object.getOwnPropertySymbols) {
            var Me = 0;
            for (le = Object.getOwnPropertySymbols(ee); Me < le.length; Me++) Qe.indexOf(le[Me]) < 0 && Object.prototype.propertyIsEnumerable.call(ee, le[Me]) && (je[le[Me]] = ee[le[Me]])
          }
          return je
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Re = je(44967),
          ne = je(44955);
        const Ye = {
            PHONE: "phone",
            TOTP: "totp"
          },
          re = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          oe = {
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
          ie = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Ae() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const we = function() {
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
          fe = Ae,
          Ne = new le.d("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          Pe = {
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
          me = new Re.f("@firebase/auth");

        function pe(ee) {
          if (me.logLevel <= Re.e.ERROR) {
            for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
            me.error(`Auth (${Me.f}): ${ee}`, ...je)
          }
        }

        function ce(ee) {
          for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
          throw Ge(ee, ...je)
        }

        function ve(ee) {
          for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
          return Ge(ee, ...je)
        }

        function Se(ee, Qe, je) {
          const Me = Object.assign(Object.assign({}, fe()), {
            [Qe]: je
          });
          return new le.d("auth", "Firebase", Me).create(Qe, {
            appName: ee.name
          })
        }

        function he(ee, Qe, je) {
          if (!(Qe instanceof je)) throw je.name !== Qe.constructor.name && ce(ee, "argument-error"), Se(ee, "argument-error", `Type of ${Qe.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Ge(ee) {
          for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
          if ("string" !== typeof ee) {
            const Qe = je[0],
              le = [...je.slice(1)];
            return le[0] && (le[0].appName = ee.name), ee._errorFactory.create(Qe, ...le)
          }
          return Ne.create(ee, ...je)
        }

        function Fe(ee, Qe) {
          if (!ee) {
            for (var je = arguments.length, le = new Array(je > 2 ? je - 2 : 0), Me = 2; Me < je; Me++) le[Me - 2] = arguments[Me];
            throw Ge(Qe, ...le)
          }
        }

        function ge(ee) {
          const Qe = "INTERNAL ASSERTION FAILED: " + ee;
          throw pe(Qe), new Error(Qe)
        }

        function te(ee, Qe) {
          ee || ge(Qe)
        }

        function Be() {
          var ee;
          return "undefined" !== typeof self && (null === (ee = self.location) || void 0 === ee ? void 0 : ee.href) || ""
        }

        function ze() {
          return "http:" === Le() || "https:" === Le()
        }

        function Le() {
          var ee;
          return "undefined" !== typeof self && (null === (ee = self.location) || void 0 === ee ? void 0 : ee.protocol) || null
        }
        class Te {
          constructor(ee, Qe) {
            this.shortDelay = ee, this.longDelay = Qe, te(Qe > ee, "Short delay should be less than long delay!"), this.isMobile = (0, le.S)() || (0, le.U)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (ze() || (0, le.H)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function Ue(ee, Qe) {
          te(ee.emulator, "Emulator should always be set here");
          const {
            url: je
          } = ee.emulator;
          return Qe ? `${je}${Qe.startsWith("/")?Qe.slice(1):Qe}` : je
        }
        class qe {
          static initialize(ee, Qe, je) {
            this.fetchImpl = ee, Qe && (this.headersImpl = Qe), je && (this.responseImpl = je)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void ge("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void ge("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void ge("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Je = {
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
          We = new Te(3e4, 6e4);

        function Ce(ee, Qe) {
          return ee.tenantId && !Qe.tenantId ? Object.assign(Object.assign({}, Qe), {
            tenantId: ee.tenantId
          }) : Qe
        }
        async function ye(ee, Qe, je, Me) {
          return Ie(ee, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let ae = {},
              Re = {};
            Me && ("GET" === Qe ? Re = Me : ae = {
              body: JSON.stringify(Me)
            });
            const ne = (0, le.Y)(Object.assign({
                key: ee.config.apiKey
              }, Re)).slice(1),
              Ye = await ee._getAdditionalHeaders();
            return Ye["Content-Type"] = "application/json", ee.languageCode && (Ye["X-Firebase-Locale"] = ee.languageCode), qe.fetch()(se(ee, ee.config.apiHost, je, ne), Object.assign({
              method: Qe,
              headers: Ye,
              referrerPolicy: "no-referrer"
            }, ae))
          }))
        }
        async function Ie(ee, Qe, je) {
          ee._canInitEmulator = !1;
          const Me = Object.assign(Object.assign({}, Je), Qe);
          try {
            const Qe = new be(ee),
              le = await Promise.race([je(), Qe.promise]);
            Qe.clearNetworkTimeout();
            const ae = await le.json();
            if ("needConfirmation" in ae) throw de(ee, "account-exists-with-different-credential", ae);
            if (le.ok && !("errorMessage" in ae)) return ae;
            {
              const Qe = le.ok ? ae.errorMessage : ae.error.message,
                [je, Re] = Qe.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === je) throw de(ee, "credential-already-in-use", ae);
              if ("EMAIL_EXISTS" === je) throw de(ee, "email-already-in-use", ae);
              if ("USER_DISABLED" === je) throw de(ee, "user-disabled", ae);
              const ne = Me[je] || je.toLowerCase().replace(/[_\s]+/g, "-");
              if (Re) throw Se(ee, ne, Re);
              ce(ee, ne)
            }
          } catch (ae) {
            if (ae instanceof le.g) throw ae;
            ce(ee, "network-request-failed", {
              message: String(ae)
            })
          }
        }
        async function He(ee, Qe, je, le) {
          let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const ae = await ye(ee, Qe, je, le, Me);
          return "mfaPendingCredential" in ae && ce(ee, "multi-factor-auth-required", {
            _serverResponse: ae
          }), ae
        }

        function se(ee, Qe, je, le) {
          const Me = `${Qe}${je}?${le}`;
          return ee.config.emulator ? Ue(ee.config, Me) : `${ee.config.apiScheme}://${Me}`
        }
        class be {
          constructor(ee) {
            this.auth = ee, this.timer = null, this.promise = new Promise(((ee, Qe) => {
              this.timer = setTimeout((() => Qe(ve(this.auth, "network-request-failed"))), We.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function de(ee, Qe, je) {
          const le = {
            appName: ee.name
          };
          je.email && (le.email = je.email), je.phoneNumber && (le.phoneNumber = je.phoneNumber);
          const Me = ve(ee, Qe, le);
          return Me.customData._tokenResponse = je, Me
        }

        function ke(ee) {
          if (ee) try {
            const Qe = new Date(Number(ee));
            if (!isNaN(Qe.getTime())) return Qe.toUTCString()
          } catch (Qe) {}
        }

        function Oe(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, le.D)(ee).getIdToken(Qe)
        }
        async function Xe(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const je = (0, le.D)(ee),
            Me = await je.getIdToken(Qe),
            ae = Ee(Me);
          Fe(ae && ae.exp && ae.auth_time && ae.iat, je.auth, "internal-error");
          const Re = "object" === typeof ae.firebase ? ae.firebase : void 0,
            ne = null === Re || void 0 === Re ? void 0 : Re.sign_in_provider;
          return {
            claims: ae,
            token: Me,
            authTime: ke(xe(ae.auth_time)),
            issuedAtTime: ke(xe(ae.iat)),
            expirationTime: ke(xe(ae.exp)),
            signInProvider: ne || null,
            signInSecondFactor: (null === Re || void 0 === Re ? void 0 : Re.sign_in_second_factor) || null
          }
        }

        function xe(ee) {
          return 1e3 * Number(ee)
        }

        function Ee(ee) {
          const [Qe, je, Me] = ee.split(".");
          if (void 0 === Qe || void 0 === je || void 0 === Me) return pe("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ee = (0, le.m)(je);
            return ee ? JSON.parse(ee) : (pe("Failed to decode base64 JWT payload"), null)
          } catch (ae) {
            return pe("Caught error parsing JWT payload as JSON", null === ae || void 0 === ae ? void 0 : ae.toString()), null
          }
        }
        async function Ve(ee, Qe) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Qe;
          try {
            return await Qe
          } catch (je) {
            throw je instanceof le.g && function(ee) {
              let {
                code: Qe
              } = ee;
              return "auth/user-disabled" === Qe || "auth/user-token-expired" === Qe
            }(je) && ee.auth.currentUser === ee && await ee.auth.signOut(), je
          }
        }
        class ue {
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
            var Qe;
            if (ee) {
              const ee = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ee
            } {
              this.errorBackoff = 3e4;
              const ee = (null !== (Qe = this.user.stsTokenManager.expirationTime) && void 0 !== Qe ? Qe : 0) - Date.now() - 3e5;
              return Math.max(0, ee)
            }
          }
          schedule() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Qe = this.getInterval(ee);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Qe)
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
        class Ze {
          constructor(ee, Qe) {
            this.createdAt = ee, this.lastLoginAt = Qe, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = ke(this.lastLoginAt), this.creationTime = ke(this.createdAt)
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
        async function De(ee) {
          var Qe;
          const je = ee.auth,
            le = await ee.getIdToken(),
            Me = await Ve(ee, async function(ee, Qe) {
              return ye(ee, "POST", "/v1/accounts:lookup", Qe)
            }(je, {
              idToken: le
            }));
          Fe(null === Me || void 0 === Me ? void 0 : Me.users.length, je, "internal-error");
          const Re = Me.users[0];
          ee._notifyReloadListener(Re);
          const ne = (null === (Qe = Re.providerUserInfo) || void 0 === Qe ? void 0 : Qe.length) ? Re.providerUserInfo.map((ee => {
            var {
              providerId: Qe
            } = ee, je = ae(ee, ["providerId"]);
            return {
              providerId: Qe,
              uid: je.rawId || "",
              displayName: je.displayName || null,
              email: je.email || null,
              phoneNumber: je.phoneNumber || null,
              photoURL: je.photoUrl || null
            }
          })) : [];
          const Ye = (re = ee.providerData, oe = ne, [...re.filter((ee => !oe.some((Qe => Qe.providerId === ee.providerId)))), ...oe]);
          var re, oe;
          const Ke = ee.isAnonymous,
            ie = !(ee.email && Re.passwordHash) && !(null === Ye || void 0 === Ye ? void 0 : Ye.length),
            Ae = !!Ke && ie,
            we = {
              uid: Re.localId,
              displayName: Re.displayName || null,
              photoURL: Re.photoUrl || null,
              email: Re.email || null,
              emailVerified: Re.emailVerified || !1,
              phoneNumber: Re.phoneNumber || null,
              tenantId: Re.tenantId || null,
              providerData: Ye,
              metadata: new Ze(Re.createdAt, Re.lastLoginAt),
              isAnonymous: Ae
            };
          Object.assign(ee, we)
        }
        async function eQ(ee) {
          const Qe = (0, le.D)(ee);
          await De(Qe), await Qe.auth._persistUserIfCurrent(Qe), Qe.auth._notifyListenersIfCurrent(Qe)
        }
        class QQ {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ee) {
            Fe(ee.idToken, "internal-error"), Fe("undefined" !== typeof ee.idToken, "internal-error"), Fe("undefined" !== typeof ee.refreshToken, "internal-error");
            const Qe = "expiresIn" in ee && "undefined" !== typeof ee.expiresIn ? Number(ee.expiresIn) : function(ee) {
              const Qe = Ee(ee);
              return Fe(Qe, "internal-error"), Fe("undefined" !== typeof Qe.exp, "internal-error"), Fe("undefined" !== typeof Qe.iat, "internal-error"), Number(Qe.exp) - Number(Qe.iat)
            }(ee.idToken);
            this.updateTokensAndExpiration(ee.idToken, ee.refreshToken, Qe)
          }
          async getToken(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return Fe(!this.accessToken || this.refreshToken, ee, "user-token-expired"), Qe || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ee, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ee, Qe) {
            const {
              accessToken: je,
              refreshToken: Me,
              expiresIn: ae
            } = await async function(ee, Qe) {
              const je = await Ie(ee, {}, (async () => {
                const je = (0, le.Y)({
                    grant_type: "refresh_token",
                    refresh_token: Qe
                  }).slice(1),
                  {
                    tokenApiHost: Me,
                    apiKey: ae
                  } = ee.config,
                  Re = se(ee, Me, "/v1/token", `key=${ae}`),
                  ne = await ee._getAdditionalHeaders();
                return ne["Content-Type"] = "application/x-www-form-urlencoded", qe.fetch()(Re, {
                  method: "POST",
                  headers: ne,
                  body: je
                })
              }));
              return {
                accessToken: je.access_token,
                expiresIn: je.expires_in,
                refreshToken: je.refresh_token
              }
            }(ee, Qe);
            this.updateTokensAndExpiration(je, Me, Number(ae))
          }
          updateTokensAndExpiration(ee, Qe, je) {
            this.refreshToken = Qe || null, this.accessToken = ee || null, this.expirationTime = Date.now() + 1e3 * je
          }
          static fromJSON(ee, Qe) {
            const {
              refreshToken: je,
              accessToken: le,
              expirationTime: Me
            } = Qe, ae = new QQ;
            return je && (Fe("string" === typeof je, "internal-error", {
              appName: ee
            }), ae.refreshToken = je), le && (Fe("string" === typeof le, "internal-error", {
              appName: ee
            }), ae.accessToken = le), Me && (Fe("number" === typeof Me, "internal-error", {
              appName: ee
            }), ae.expirationTime = Me), ae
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
            return Object.assign(new QQ, this.toJSON())
          }
          _performRefresh() {
            return ge("not implemented")
          }
        }

        function jQ(ee, Qe) {
          Fe("string" === typeof ee || "undefined" === typeof ee, "internal-error", {
            appName: Qe
          })
        }
        class lQ {
          constructor(ee) {
            var {
              uid: Qe,
              auth: je,
              stsTokenManager: le
            } = ee, Me = ae(ee, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new ue(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Qe, this.auth = je, this.stsTokenManager = le, this.accessToken = le.accessToken, this.displayName = Me.displayName || null, this.email = Me.email || null, this.emailVerified = Me.emailVerified || !1, this.phoneNumber = Me.phoneNumber || null, this.photoURL = Me.photoURL || null, this.isAnonymous = Me.isAnonymous || !1, this.tenantId = Me.tenantId || null, this.providerData = Me.providerData ? [...Me.providerData] : [], this.metadata = new Ze(Me.createdAt || void 0, Me.lastLoginAt || void 0)
          }
          async getIdToken(ee) {
            const Qe = await Ve(this, this.stsTokenManager.getToken(this.auth, ee));
            return Fe(Qe, this.auth, "internal-error"), this.accessToken !== Qe && (this.accessToken = Qe, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Qe
          }
          getIdTokenResult(ee) {
            return Xe(this, ee)
          }
          reload() {
            return eQ(this)
          }
          _assign(ee) {
            this !== ee && (Fe(this.uid === ee.uid, this.auth, "internal-error"), this.displayName = ee.displayName, this.photoURL = ee.photoURL, this.email = ee.email, this.emailVerified = ee.emailVerified, this.phoneNumber = ee.phoneNumber, this.isAnonymous = ee.isAnonymous, this.tenantId = ee.tenantId, this.providerData = ee.providerData.map((ee => Object.assign({}, ee))), this.metadata._copy(ee.metadata), this.stsTokenManager._assign(ee.stsTokenManager))
          }
          _clone(ee) {
            const Qe = new lQ(Object.assign(Object.assign({}, this), {
              auth: ee,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Qe.metadata._copy(this.metadata), Qe
          }
          _onReload(ee) {
            Fe(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ee, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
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
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              je = !1;
            ee.idToken && ee.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ee), je = !0), Qe && await De(this), await this.auth._persistUserIfCurrent(this), je && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ee = await this.getIdToken();
            return await Ve(this, async function(ee, Qe) {
              return ye(ee, "POST", "/v1/accounts:delete", Qe)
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
          static _fromJSON(ee, Qe) {
            var je, le, Me, ae, Re, ne, Ye, re;
            const oe = null !== (je = Qe.displayName) && void 0 !== je ? je : void 0,
              Ke = null !== (le = Qe.email) && void 0 !== le ? le : void 0,
              ie = null !== (Me = Qe.phoneNumber) && void 0 !== Me ? Me : void 0,
              Ae = null !== (ae = Qe.photoURL) && void 0 !== ae ? ae : void 0,
              we = null !== (Re = Qe.tenantId) && void 0 !== Re ? Re : void 0,
              fe = null !== (ne = Qe._redirectEventId) && void 0 !== ne ? ne : void 0,
              Ne = null !== (Ye = Qe.createdAt) && void 0 !== Ye ? Ye : void 0,
              Pe = null !== (re = Qe.lastLoginAt) && void 0 !== re ? re : void 0,
              {
                uid: me,
                emailVerified: pe,
                isAnonymous: ce,
                providerData: ve,
                stsTokenManager: Se
              } = Qe;
            Fe(me && Se, ee, "internal-error");
            const he = QQ.fromJSON(this.name, Se);
            Fe("string" === typeof me, ee, "internal-error"), jQ(oe, ee.name), jQ(Ke, ee.name), Fe("boolean" === typeof pe, ee, "internal-error"), Fe("boolean" === typeof ce, ee, "internal-error"), jQ(ie, ee.name), jQ(Ae, ee.name), jQ(we, ee.name), jQ(fe, ee.name), jQ(Ne, ee.name), jQ(Pe, ee.name);
            const Ge = new lQ({
              uid: me,
              auth: ee,
              email: Ke,
              emailVerified: pe,
              displayName: oe,
              isAnonymous: ce,
              photoURL: Ae,
              phoneNumber: ie,
              tenantId: we,
              stsTokenManager: he,
              createdAt: Ne,
              lastLoginAt: Pe
            });
            return ve && Array.isArray(ve) && (Ge.providerData = ve.map((ee => Object.assign({}, ee)))), fe && (Ge._redirectEventId = fe), Ge
          }
          static async _fromIdTokenResponse(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const le = new QQ;
            le.updateFromServerResponse(Qe);
            const Me = new lQ({
              uid: Qe.localId,
              auth: ee,
              stsTokenManager: le,
              isAnonymous: je
            });
            return await De(Me), Me
          }
        }
        const MQ = new Map;

        function aQ(ee) {
          te(ee instanceof Function, "Expected a class definition");
          let Qe = MQ.get(ee);
          return Qe ? (te(Qe instanceof ee, "Instance stored in cache mismatched with class"), Qe) : (Qe = new ee, MQ.set(ee, Qe), Qe)
        }
        class RQ {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ee, Qe) {
            this.storage[ee] = Qe
          }
          async _get(ee) {
            const Qe = this.storage[ee];
            return void 0 === Qe ? null : Qe
          }
          async _remove(ee) {
            delete this.storage[ee]
          }
          _addListener(ee, Qe) {}
          _removeListener(ee, Qe) {}
        }
        RQ.type = "NONE";
        const nQ = RQ;

        function YQ(ee, Qe, je) {
          return `firebase:${ee}:${Qe}:${je}`
        }
        class rQ {
          constructor(ee, Qe, je) {
            this.persistence = ee, this.auth = Qe, this.userKey = je;
            const {
              config: le,
              name: Me
            } = this.auth;
            this.fullUserKey = YQ(this.userKey, le.apiKey, Me), this.fullPersistenceKey = YQ("persistence", le.apiKey, Me), this.boundEventHandler = Qe._onStorageEvent.bind(Qe), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ee) {
            return this.persistence._set(this.fullUserKey, ee.toJSON())
          }
          async getCurrentUser() {
            const ee = await this.persistence._get(this.fullUserKey);
            return ee ? lQ._fromJSON(this.auth, ee) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ee) {
            if (this.persistence === ee) return;
            const Qe = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ee, Qe ? this.setCurrentUser(Qe) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Qe.length) return new rQ(aQ(nQ), ee, je);
            const le = (await Promise.all(Qe.map((async ee => {
              if (await ee._isAvailable()) return ee
            })))).filter((ee => ee));
            let Me = le[0] || aQ(nQ);
            const ae = YQ(je, ee.config.apiKey, ee.name);
            let Re = null;
            for (const re of Qe) try {
              const Qe = await re._get(ae);
              if (Qe) {
                const je = lQ._fromJSON(ee, Qe);
                re !== Me && (Re = je), Me = re;
                break
              }
            } catch (Ye) {}
            const ne = le.filter((ee => ee._shouldAllowMigration));
            return Me._shouldAllowMigration && ne.length ? (Me = ne[0], Re && await Me._set(ae, Re.toJSON()), await Promise.all(Qe.map((async ee => {
              if (ee !== Me) try {
                await ee._remove(ae)
              } catch (Ye) {}
            }))), new rQ(Me, ee, je)) : new rQ(Me, ee, je)
          }
        }

        function oQ(ee) {
          const Qe = ee.toLowerCase();
          if (Qe.includes("opera/") || Qe.includes("opr/") || Qe.includes("opios/")) return "Opera";
          if (wQ(Qe)) return "IEMobile";
          if (Qe.includes("msie") || Qe.includes("trident/")) return "IE";
          if (Qe.includes("edge/")) return "Edge";
          if (KQ(Qe)) return "Firefox";
          if (Qe.includes("silk/")) return "Silk";
          if (NQ(Qe)) return "Blackberry";
          if (PQ(Qe)) return "Webos";
          if (iQ(Qe)) return "Safari";
          if ((Qe.includes("chrome/") || AQ(Qe)) && !Qe.includes("edge/")) return "Chrome";
          if (fQ(Qe)) return "Android";
          {
            const Qe = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              je = ee.match(Qe);
            if (2 === (null === je || void 0 === je ? void 0 : je.length)) return je[1]
          }
          return "Other"
        }

        function KQ() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.F)();
          return /firefox\//i.test(ee)
        }

        function iQ() {
          const ee = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.F)()).toLowerCase();
          return ee.includes("safari/") && !ee.includes("chrome/") && !ee.includes("crios/") && !ee.includes("android")
        }

        function AQ() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.F)();
          return /crios\//i.test(ee)
        }

        function wQ() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.F)();
          return /iemobile/i.test(ee)
        }

        function fQ() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.F)();
          return /android/i.test(ee)
        }

        function NQ() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.F)();
          return /blackberry/i.test(ee)
        }

        function PQ() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.F)();
          return /webos/i.test(ee)
        }

        function mQ() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.F)();
          return /iphone|ipad|ipod/i.test(ee) || /macintosh/i.test(ee) && /mobile/i.test(ee)
        }

        function pQ() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.F)();
          return mQ(ee) || fQ(ee) || PQ(ee) || NQ(ee) || /windows phone/i.test(ee) || wQ(ee)
        }

        function cQ(ee) {
          let Qe, je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ee) {
            case "Browser":
              Qe = oQ((0, le.F)());
              break;
            case "Worker":
              Qe = `${oQ((0,le.F)())}-${ee}`;
              break;
            default:
              Qe = ee
          }
          const ae = je.length ? je.join(",") : "FirebaseCore-web";
          return `${Qe}/JsCore/${Me.f}/${ae}`
        }
        async function vQ(ee, Qe) {
          return ye(ee, "GET", "/v2/recaptchaConfig", Ce(ee, Qe))
        }

        function SQ(ee) {
          return void 0 !== ee && void 0 !== ee.getResponse
        }

        function hQ(ee) {
          return void 0 !== ee && void 0 !== ee.enterprise
        }
        class GQ {
          constructor(ee) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ee.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ee.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ee.recaptchaEnforcementState.some((ee => "EMAIL_PASSWORD_PROVIDER" === ee.provider && "OFF" !== ee.enforcementState))
          }
        }

        function FQ(ee) {
          return new Promise(((Qe, je) => {
            const le = document.createElement("script");
            le.setAttribute("src", ee), le.onload = Qe, le.onerror = ee => {
                const Qe = ve("internal-error");
                Qe.customData = ee, je(Qe)
              }, le.type = "text/javascript", le.charset = "UTF-8",
              function() {
                var ee, Qe;
                return null !== (Qe = null === (ee = document.getElementsByTagName("head")) || void 0 === ee ? void 0 : ee[0]) && void 0 !== Qe ? Qe : document
              }().appendChild(le)
          }))
        }

        function gQ(ee) {
          return `__${ee}${Math.floor(1e6*Math.random())}`
        }
        class tQ {
          constructor(ee) {
            this.type = "recaptcha-enterprise", this.auth = TQ(ee)
          }
          async verify() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function je(Qe, je, le) {
              const Me = window.grecaptcha;
              hQ(Me) ? Me.enterprise.ready((() => {
                Me.enterprise.execute(Qe, {
                  action: ee
                }).then((ee => {
                  je(ee)
                })).catch((() => {
                  je("NO_RECAPTCHA")
                }))
              })) : le(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ee, le) => {
              (async function(ee) {
                if (!Qe) {
                  if (null == ee.tenantId && null != ee._agentRecaptchaConfig) return ee._agentRecaptchaConfig.siteKey;
                  if (null != ee.tenantId && void 0 !== ee._tenantRecaptchaConfigs[ee.tenantId]) return ee._tenantRecaptchaConfigs[ee.tenantId].siteKey
                }
                return new Promise((async (Qe, je) => {
                  vQ(ee, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((le => {
                    if (void 0 !== le.recaptchaKey) {
                      const je = new GQ(le);
                      return null == ee.tenantId ? ee._agentRecaptchaConfig = je : ee._tenantRecaptchaConfigs[ee.tenantId] = je, Qe(je.siteKey)
                    }
                    je(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ee => {
                    je(ee)
                  }))
                }))
              })(this.auth).then((Me => {
                if (!Qe && hQ(window.grecaptcha)) je(Me, ee, le);
                else {
                  if ("undefined" === typeof window) return void le(new Error("RecaptchaVerifier is only supported in browser"));
                  FQ("https://www.google.com/recaptcha/enterprise.js?render=" + Me).then((() => {
                    je(Me, ee, le)
                  })).catch((ee => {
                    le(ee)
                  }))
                }
              })).catch((ee => {
                le(ee)
              }))
            }))
          }
        }
        async function BQ(ee, Qe, je) {
          let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Me = new tQ(ee);
          let ae;
          try {
            ae = await Me.verify(je)
          } catch (ne) {
            ae = await Me.verify(je, !0)
          }
          const Re = Object.assign({}, Qe);
          return le ? Object.assign(Re, {
            captchaResp: ae
          }) : Object.assign(Re, {
            captchaResponse: ae
          }), Object.assign(Re, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Re, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Re
        }
        class zQ {
          constructor(ee) {
            this.auth = ee, this.queue = []
          }
          pushCallback(ee, Qe) {
            const je = Qe => new Promise(((je, le) => {
              try {
                je(ee(Qe))
              } catch (Me) {
                le(Me)
              }
            }));
            je.onAbort = Qe, this.queue.push(je);
            const le = this.queue.length - 1;
            return () => {
              this.queue[le] = () => Promise.resolve()
            }
          }
          async runMiddleware(ee) {
            if (this.auth.currentUser === ee) return;
            const Qe = [];
            try {
              for (const je of this.queue) await je(ee), je.onAbort && Qe.push(je.onAbort)
            } catch (je) {
              Qe.reverse();
              for (const ee of Qe) try {
                ee()
              } catch (le) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === je || void 0 === je ? void 0 : je.message
              })
            }
          }
        }
        class LQ {
          constructor(ee, Qe, je, le) {
            this.app = ee, this.heartbeatServiceProvider = Qe, this.appCheckServiceProvider = je, this.config = le, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new UQ(this), this.idTokenSubscription = new UQ(this), this.beforeStateQueue = new zQ(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Ne, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ee.name, this.clientVersion = le.sdkClientVersion
          }
          _initializeWithPersistence(ee, Qe) {
            return Qe && (this._popupRedirectResolver = aQ(Qe)), this._initializationPromise = this.queue((async () => {
              var je, le;
              if (!this._deleted && (this.persistenceManager = await rQ.create(this, ee), !this._deleted)) {
                if (null === (je = this._popupRedirectResolver) || void 0 === je ? void 0 : je._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Me) {}
                await this.initializeCurrentUser(Qe), this.lastNotifiedUid = (null === (le = this.currentUser) || void 0 === le ? void 0 : le.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ee = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ee ? this.currentUser && ee && this.currentUser.uid === ee.uid ? (this._currentUser._assign(ee), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ee, !0) : void 0
          }
          async initializeCurrentUser(ee) {
            var Qe;
            const je = await this.assertedPersistence.getCurrentUser();
            let le = je,
              Me = !1;
            if (ee && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const je = null === (Qe = this.redirectUser) || void 0 === Qe ? void 0 : Qe._redirectEventId,
                ae = null === le || void 0 === le ? void 0 : le._redirectEventId,
                Re = await this.tryRedirectSignIn(ee);
              je && je !== ae || !(null === Re || void 0 === Re ? void 0 : Re.user) || (le = Re.user, Me = !0)
            }
            if (!le) return this.directlySetCurrentUser(null);
            if (!le._redirectEventId) {
              if (Me) try {
                await this.beforeStateQueue.runMiddleware(le)
              } catch (ae) {
                le = je, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(ae)))
              }
              return le ? this.reloadAndSetCurrentUserOrClear(le) : this.directlySetCurrentUser(null)
            }
            return Fe(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === le._redirectEventId ? this.directlySetCurrentUser(le) : this.reloadAndSetCurrentUserOrClear(le)
          }
          async tryRedirectSignIn(ee) {
            let Qe = null;
            try {
              Qe = await this._popupRedirectResolver._completeRedirectFn(this, ee, !0)
            } catch (je) {
              await this._setRedirectUser(null)
            }
            return Qe
          }
          async reloadAndSetCurrentUserOrClear(ee) {
            try {
              await De(ee)
            } catch (Qe) {
              if ("auth/network-request-failed" !== (null === Qe || void 0 === Qe ? void 0 : Qe.code)) return this.directlySetCurrentUser(null)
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
            const Qe = ee ? (0, le.D)(ee) : null;
            return Qe && Fe(Qe.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Qe && Qe._clone(this))
          }
          async _updateCurrentUser(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ee && Fe(this.tenantId === ee.tenantId, this, "tenant-id-mismatch"), Qe || await this.beforeStateQueue.runMiddleware(ee), this.queue((async () => {
              await this.directlySetCurrentUser(ee), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ee) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(aQ(ee))
            }))
          }
          async initializeRecaptchaConfig() {
            const ee = await vQ(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Qe = new GQ(ee);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Qe : this._tenantRecaptchaConfigs[this.tenantId] = Qe, Qe.emailPasswordEnabled) {
              new tQ(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ee) {
            this._errorFactory = new le.d("auth", "Firebase", ee())
          }
          onAuthStateChanged(ee, Qe, je) {
            return this.registerStateListener(this.authStateSubscription, ee, Qe, je)
          }
          beforeAuthStateChanged(ee, Qe) {
            return this.beforeStateQueue.pushCallback(ee, Qe)
          }
          onIdTokenChanged(ee, Qe, je) {
            return this.registerStateListener(this.idTokenSubscription, ee, Qe, je)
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
          async _setRedirectUser(ee, Qe) {
            const je = await this.getOrInitRedirectPersistenceManager(Qe);
            return null === ee ? je.removeCurrentUser() : je.setCurrentUser(ee)
          }
          async getOrInitRedirectPersistenceManager(ee) {
            if (!this.redirectPersistenceManager) {
              const Qe = ee && aQ(ee) || this._popupRedirectResolver;
              Fe(Qe, this, "argument-error"), this.redirectPersistenceManager = await rQ.create(this, [aQ(Qe._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ee) {
            var Qe, je;
            return this._isInitialized && await this.queue((async () => {})), (null === (Qe = this._currentUser) || void 0 === Qe ? void 0 : Qe._redirectEventId) === ee ? this._currentUser : (null === (je = this.redirectUser) || void 0 === je ? void 0 : je._redirectEventId) === ee ? this.redirectUser : null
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
            var ee, Qe;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const je = null !== (Qe = null === (ee = this.currentUser) || void 0 === ee ? void 0 : ee.uid) && void 0 !== Qe ? Qe : null;
            this.lastNotifiedUid !== je && (this.lastNotifiedUid = je, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ee, Qe, je, le) {
            if (this._deleted) return () => {};
            const Me = "function" === typeof Qe ? Qe : Qe.next.bind(Qe),
              ae = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return Fe(ae, this, "internal-error"), ae.then((() => Me(this.currentUser))), "function" === typeof Qe ? ee.addObserver(Qe, je, le) : ee.addObserver(Qe)
          }
          async directlySetCurrentUser(ee) {
            this.currentUser && this.currentUser !== ee && this._currentUser._stopProactiveRefresh(), ee && this.isProactiveRefreshEnabled && ee._startProactiveRefresh(), this.currentUser = ee, ee ? await this.assertedPersistence.setCurrentUser(ee) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ee) {
            return this.operations = this.operations.then(ee, ee), this.operations
          }
          get assertedPersistence() {
            return Fe(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ee) {
            ee && !this.frameworks.includes(ee) && (this.frameworks.push(ee), this.frameworks.sort(), this.clientVersion = cQ(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ee;
            const Qe = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Qe["X-Firebase-gmpid"] = this.app.options.appId);
            const je = await (null === (ee = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ee ? void 0 : ee.getHeartbeatsHeader());
            je && (Qe["X-Firebase-Client"] = je);
            const le = await this._getAppCheckToken();
            return le && (Qe["X-Firebase-AppCheck"] = le), Qe
          }
          async _getAppCheckToken() {
            var ee;
            const Qe = await (null === (ee = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ee ? void 0 : ee.getToken());
            return (null === Qe || void 0 === Qe ? void 0 : Qe.error) && function(ee) {
              if (me.logLevel <= Re.e.WARN) {
                for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
                me.warn(`Auth (${Me.f}): ${ee}`, ...je)
              }
            }(`Error while retrieving App Check token: ${Qe.error}`), null === Qe || void 0 === Qe ? void 0 : Qe.token
          }
        }

        function TQ(ee) {
          return (0, le.D)(ee)
        }
        class UQ {
          constructor(ee) {
            this.auth = ee, this.observer = null, this.addObserver = (0, le.u)((ee => this.observer = ee))
          }
          get next() {
            return Fe(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function qQ(ee, Qe) {
          const je = (0, Me.w)(ee, "auth");
          if (je.isInitialized()) {
            const ee = je.getImmediate(),
              Me = je.getOptions();
            if ((0, le.w)(Me, null !== Qe && void 0 !== Qe ? Qe : {})) return ee;
            ce(ee, "already-initialized")
          }
          return je.initialize({
            options: Qe
          })
        }

        function JQ(ee, Qe, je) {
          const le = TQ(ee);
          Fe(le._canInitEmulator, le, "emulator-config-failed"), Fe(/^https?:\/\//.test(Qe), le, "invalid-emulator-scheme");
          const Me = !!(null === je || void 0 === je ? void 0 : je.disableWarnings),
            ae = WQ(Qe),
            {
              host: Re,
              port: ne
            } = function(ee) {
              const Qe = WQ(ee),
                je = /(\/\/)?([^?#/]+)/.exec(ee.substr(Qe.length));
              if (!je) return {
                host: "",
                port: null
              };
              const le = je[2].split("@").pop() || "",
                Me = /^(\[[^\]]+\])(:|$)/.exec(le);
              if (Me) {
                const ee = Me[1];
                return {
                  host: ee,
                  port: CQ(le.substr(ee.length + 1))
                }
              } {
                const [ee, Qe] = le.split(":");
                return {
                  host: ee,
                  port: CQ(Qe)
                }
              }
            }(Qe),
            Ye = null === ne ? "" : `:${ne}`;
          le.config.emulator = {
            url: `${ae}//${Re}${Ye}/`
          }, le.settings.appVerificationDisabledForTesting = !0, le.emulatorConfig = Object.freeze({
            host: Re,
            port: ne,
            protocol: ae.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Me
            })
          }), Me || function() {
            function ee() {
              const ee = document.createElement("p"),
                Qe = ee.style;
              ee.innerText = "Running in emulator mode. Do not use with production credentials.", Qe.position = "fixed", Qe.width = "100%", Qe.backgroundColor = "#ffffff", Qe.border = ".1em solid #000000", Qe.color = "#b50000", Qe.bottom = "0px", Qe.left = "0px", Qe.margin = "0px", Qe.zIndex = "10000", Qe.textAlign = "center", ee.classList.add("firebase-emulator-warning"), document.body.appendChild(ee)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ee) : ee())
          }()
        }

        function WQ(ee) {
          const Qe = ee.indexOf(":");
          return Qe < 0 ? "" : ee.substr(0, Qe + 1)
        }

        function CQ(ee) {
          if (!ee) return null;
          const Qe = Number(ee);
          return isNaN(Qe) ? null : Qe
        }
        class yQ {
          constructor(ee, Qe) {
            this.providerId = ee, this.signInMethod = Qe
          }
          toJSON() {
            return ge("not implemented")
          }
          _getIdTokenResponse(ee) {
            return ge("not implemented")
          }
          _linkToIdToken(ee, Qe) {
            return ge("not implemented")
          }
          _getReauthenticationResolver(ee) {
            return ge("not implemented")
          }
        }
        async function IQ(ee, Qe) {
          return ye(ee, "POST", "/v1/accounts:resetPassword", Ce(ee, Qe))
        }
        async function HQ(ee, Qe) {
          return ye(ee, "POST", "/v1/accounts:update", Qe)
        }
        async function sQ(ee, Qe) {
          return He(ee, "POST", "/v1/accounts:signInWithPassword", Ce(ee, Qe))
        }
        async function bQ(ee, Qe) {
          return ye(ee, "POST", "/v1/accounts:sendOobCode", Ce(ee, Qe))
        }
        async function dQ(ee, Qe) {
          return bQ(ee, Qe)
        }
        async function kQ(ee, Qe) {
          return bQ(ee, Qe)
        }
        class OQ extends yQ {
          constructor(ee, Qe, je) {
            let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", je), this._email = ee, this._password = Qe, this._tenantId = le
          }
          static _fromEmailAndPassword(ee, Qe) {
            return new OQ(ee, Qe, "password")
          }
          static _fromEmailAndCode(ee, Qe) {
            return new OQ(ee, Qe, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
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
            const Qe = "string" === typeof ee ? JSON.parse(ee) : ee;
            if ((null === Qe || void 0 === Qe ? void 0 : Qe.email) && (null === Qe || void 0 === Qe ? void 0 : Qe.password)) {
              if ("password" === Qe.signInMethod) return this._fromEmailAndPassword(Qe.email, Qe.password);
              if ("emailLink" === Qe.signInMethod) return this._fromEmailAndCode(Qe.email, Qe.password, Qe.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ee) {
            var Qe;
            switch (this.signInMethod) {
              case "password":
                const je = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Qe = ee._getRecaptchaConfig()) || void 0 === Qe ? void 0 : Qe.emailPasswordEnabled) {
                  const Qe = await BQ(ee, je, "signInWithPassword");
                  return sQ(ee, Qe)
                }
                return sQ(ee, je).catch((async Qe => {
                  if ("auth/missing-recaptcha-token" === Qe.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Qe = await BQ(ee, je, "signInWithPassword");
                    return sQ(ee, Qe)
                  }
                  return Promise.reject(Qe)
                }));
              case "emailLink":
                return async function(ee, Qe) {
                  return He(ee, "POST", "/v1/accounts:signInWithEmailLink", Ce(ee, Qe))
                }(ee, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                ce(ee, "internal-error")
            }
          }
          async _linkToIdToken(ee, Qe) {
            switch (this.signInMethod) {
              case "password":
                return HQ(ee, {
                  idToken: Qe,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ee, Qe) {
                  return He(ee, "POST", "/v1/accounts:signInWithEmailLink", Ce(ee, Qe))
                }(ee, {
                  idToken: Qe,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                ce(ee, "internal-error")
            }
          }
          _getReauthenticationResolver(ee) {
            return this._getIdTokenResponse(ee)
          }
        }
        async function XQ(ee, Qe) {
          return He(ee, "POST", "/v1/accounts:signInWithIdp", Ce(ee, Qe))
        }
        class xQ extends yQ {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ee) {
            const Qe = new xQ(ee.providerId, ee.signInMethod);
            return ee.idToken || ee.accessToken ? (ee.idToken && (Qe.idToken = ee.idToken), ee.accessToken && (Qe.accessToken = ee.accessToken), ee.nonce && !ee.pendingToken && (Qe.nonce = ee.nonce), ee.pendingToken && (Qe.pendingToken = ee.pendingToken)) : ee.oauthToken && ee.oauthTokenSecret ? (Qe.accessToken = ee.oauthToken, Qe.secret = ee.oauthTokenSecret) : ce("argument-error"), Qe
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
            const Qe = "string" === typeof ee ? JSON.parse(ee) : ee,
              {
                providerId: je,
                signInMethod: le
              } = Qe,
              Me = ae(Qe, ["providerId", "signInMethod"]);
            if (!je || !le) return null;
            const Re = new xQ(je, le);
            return Re.idToken = Me.idToken || void 0, Re.accessToken = Me.accessToken || void 0, Re.secret = Me.secret, Re.nonce = Me.nonce, Re.pendingToken = Me.pendingToken || null, Re
          }
          _getIdTokenResponse(ee) {
            return XQ(ee, this.buildRequest())
          }
          _linkToIdToken(ee, Qe) {
            const je = this.buildRequest();
            return je.idToken = Qe, XQ(ee, je)
          }
          _getReauthenticationResolver(ee) {
            const Qe = this.buildRequest();
            return Qe.autoCreate = !1, XQ(ee, Qe)
          }
          buildRequest() {
            const ee = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ee.pendingToken = this.pendingToken;
            else {
              const Qe = {};
              this.idToken && (Qe.id_token = this.idToken), this.accessToken && (Qe.access_token = this.accessToken), this.secret && (Qe.oauth_token_secret = this.secret), Qe.providerId = this.providerId, this.nonce && !this.pendingToken && (Qe.nonce = this.nonce), ee.postBody = (0, le.Y)(Qe)
            }
            return ee
          }
        }
        const EQ = {
          USER_NOT_FOUND: "user-not-found"
        };
        class VQ extends yQ {
          constructor(ee) {
            super("phone", "phone"), this.params = ee
          }
          static _fromVerification(ee, Qe) {
            return new VQ({
              verificationId: ee,
              verificationCode: Qe
            })
          }
          static _fromTokenResponse(ee, Qe) {
            return new VQ({
              phoneNumber: ee,
              temporaryProof: Qe
            })
          }
          _getIdTokenResponse(ee) {
            return async function(ee, Qe) {
              return He(ee, "POST", "/v1/accounts:signInWithPhoneNumber", Ce(ee, Qe))
            }(ee, this._makeVerificationRequest())
          }
          _linkToIdToken(ee, Qe) {
            return async function(ee, Qe) {
              const je = await He(ee, "POST", "/v1/accounts:signInWithPhoneNumber", Ce(ee, Qe));
              if (je.temporaryProof) throw de(ee, "account-exists-with-different-credential", je);
              return je
            }(ee, Object.assign({
              idToken: Qe
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ee) {
            return async function(ee, Qe) {
              return He(ee, "POST", "/v1/accounts:signInWithPhoneNumber", Ce(ee, Object.assign(Object.assign({}, Qe), {
                operation: "REAUTH"
              })), EQ)
            }(ee, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ee,
              phoneNumber: Qe,
              verificationId: je,
              verificationCode: le
            } = this.params;
            return ee && Qe ? {
              temporaryProof: ee,
              phoneNumber: Qe
            } : {
              sessionInfo: je,
              code: le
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
              verificationId: Qe,
              verificationCode: je,
              phoneNumber: le,
              temporaryProof: Me
            } = ee;
            return je || Qe || le || Me ? new VQ({
              verificationId: Qe,
              verificationCode: je,
              phoneNumber: le,
              temporaryProof: Me
            }) : null
          }
        }
        class uQ {
          constructor(ee) {
            var Qe, je, Me, ae, Re, ne;
            const Ye = (0, le.W)((0, le.y)(ee)),
              re = null !== (Qe = Ye.apiKey) && void 0 !== Qe ? Qe : null,
              oe = null !== (je = Ye.oobCode) && void 0 !== je ? je : null,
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
              }(null !== (Me = Ye.mode) && void 0 !== Me ? Me : null);
            Fe(re && oe && Ke, "argument-error"), this.apiKey = re, this.operation = Ke, this.code = oe, this.continueUrl = null !== (ae = Ye.continueUrl) && void 0 !== ae ? ae : null, this.languageCode = null !== (Re = Ye.languageCode) && void 0 !== Re ? Re : null, this.tenantId = null !== (ne = Ye.tenantId) && void 0 !== ne ? ne : null
          }
          static parseLink(ee) {
            const Qe = function(ee) {
              const Qe = (0, le.W)((0, le.y)(ee)).link,
                je = Qe ? (0, le.W)((0, le.y)(Qe)).deep_link_id : null,
                Me = (0, le.W)((0, le.y)(ee)).deep_link_id;
              return (Me ? (0, le.W)((0, le.y)(Me)).link : null) || Me || je || Qe || ee
            }(ee);
            try {
              return new uQ(Qe)
            } catch (je) {
              return null
            }
          }
        }

        function ZQ(ee) {
          return uQ.parseLink(ee)
        }
        class DQ {
          constructor() {
            this.providerId = DQ.PROVIDER_ID
          }
          static credential(ee, Qe) {
            return OQ._fromEmailAndPassword(ee, Qe)
          }
          static credentialWithLink(ee, Qe) {
            const je = uQ.parseLink(Qe);
            return Fe(je, "argument-error"), OQ._fromEmailAndCode(ee, je.code, je.tenantId)
          }
        }
        DQ.PROVIDER_ID = "password", DQ.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", DQ.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class ej {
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
        class Qj extends ej {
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
        class jj extends Qj {
          static credentialFromJSON(ee) {
            const Qe = "string" === typeof ee ? JSON.parse(ee) : ee;
            return Fe("providerId" in Qe && "signInMethod" in Qe, "argument-error"), xQ._fromParams(Qe)
          }
          credential(ee) {
            return this._credential(Object.assign(Object.assign({}, ee), {
              nonce: ee.rawNonce
            }))
          }
          _credential(ee) {
            return Fe(ee.idToken || ee.accessToken, "argument-error"), xQ._fromParams(Object.assign(Object.assign({}, ee), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ee) {
            return jj.oauthCredentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return jj.oauthCredentialFromTaggedObject(ee.customData || {})
          }
          static oauthCredentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Qe
            } = ee;
            if (!Qe) return null;
            const {
              oauthIdToken: je,
              oauthAccessToken: le,
              oauthTokenSecret: Me,
              pendingToken: ae,
              nonce: Re,
              providerId: ne
            } = Qe;
            if (!le && !Me && !je && !ae) return null;
            if (!ne) return null;
            try {
              return new jj(ne)._credential({
                idToken: je,
                accessToken: le,
                nonce: Re,
                pendingToken: ae
              })
            } catch (Ye) {
              return null
            }
          }
        }
        class lj extends Qj {
          constructor() {
            super("facebook.com")
          }
          static credential(ee) {
            return xQ._fromParams({
              providerId: lj.PROVIDER_ID,
              signInMethod: lj.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ee
            })
          }
          static credentialFromResult(ee) {
            return lj.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return lj.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Qe
            } = ee;
            if (!Qe || !("oauthAccessToken" in Qe)) return null;
            if (!Qe.oauthAccessToken) return null;
            try {
              return lj.credential(Qe.oauthAccessToken)
            } catch (je) {
              return null
            }
          }
        }
        lj.FACEBOOK_SIGN_IN_METHOD = "facebook.com", lj.PROVIDER_ID = "facebook.com";
        class Mj extends Qj {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ee, Qe) {
            return xQ._fromParams({
              providerId: Mj.PROVIDER_ID,
              signInMethod: Mj.GOOGLE_SIGN_IN_METHOD,
              idToken: ee,
              accessToken: Qe
            })
          }
          static credentialFromResult(ee) {
            return Mj.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return Mj.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Qe
            } = ee;
            if (!Qe) return null;
            const {
              oauthIdToken: je,
              oauthAccessToken: le
            } = Qe;
            if (!je && !le) return null;
            try {
              return Mj.credential(je, le)
            } catch (Me) {
              return null
            }
          }
        }
        Mj.GOOGLE_SIGN_IN_METHOD = "google.com", Mj.PROVIDER_ID = "google.com";
        class aj extends Qj {
          constructor() {
            super("github.com")
          }
          static credential(ee) {
            return xQ._fromParams({
              providerId: aj.PROVIDER_ID,
              signInMethod: aj.GITHUB_SIGN_IN_METHOD,
              accessToken: ee
            })
          }
          static credentialFromResult(ee) {
            return aj.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return aj.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Qe
            } = ee;
            if (!Qe || !("oauthAccessToken" in Qe)) return null;
            if (!Qe.oauthAccessToken) return null;
            try {
              return aj.credential(Qe.oauthAccessToken)
            } catch (je) {
              return null
            }
          }
        }
        aj.GITHUB_SIGN_IN_METHOD = "github.com", aj.PROVIDER_ID = "github.com";
        class Rj extends yQ {
          constructor(ee, Qe) {
            super(ee, ee), this.pendingToken = Qe
          }
          _getIdTokenResponse(ee) {
            return XQ(ee, this.buildRequest())
          }
          _linkToIdToken(ee, Qe) {
            const je = this.buildRequest();
            return je.idToken = Qe, XQ(ee, je)
          }
          _getReauthenticationResolver(ee) {
            const Qe = this.buildRequest();
            return Qe.autoCreate = !1, XQ(ee, Qe)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ee) {
            const Qe = "string" === typeof ee ? JSON.parse(ee) : ee,
              {
                providerId: je,
                signInMethod: le,
                pendingToken: Me
              } = Qe;
            return je && le && Me && je === le ? new Rj(je, Me) : null
          }
          static _create(ee, Qe) {
            return new Rj(ee, Qe)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class nj extends ej {
          constructor(ee) {
            Fe(ee.startsWith("saml."), "argument-error"), super(ee)
          }
          static credentialFromResult(ee) {
            return nj.samlCredentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return nj.samlCredentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromJSON(ee) {
            const Qe = Rj.fromJSON(ee);
            return Fe(Qe, "argument-error"), Qe
          }
          static samlCredentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Qe
            } = ee;
            if (!Qe) return null;
            const {
              pendingToken: je,
              providerId: le
            } = Qe;
            if (!je || !le) return null;
            try {
              return Rj._create(le, je)
            } catch (Me) {
              return null
            }
          }
        }
        class Yj extends Qj {
          constructor() {
            super("twitter.com")
          }
          static credential(ee, Qe) {
            return xQ._fromParams({
              providerId: Yj.PROVIDER_ID,
              signInMethod: Yj.TWITTER_SIGN_IN_METHOD,
              oauthToken: ee,
              oauthTokenSecret: Qe
            })
          }
          static credentialFromResult(ee) {
            return Yj.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return Yj.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Qe
            } = ee;
            if (!Qe) return null;
            const {
              oauthAccessToken: je,
              oauthTokenSecret: le
            } = Qe;
            if (!je || !le) return null;
            try {
              return Yj.credential(je, le)
            } catch (Me) {
              return null
            }
          }
        }
        async function rj(ee, Qe) {
          return He(ee, "POST", "/v1/accounts:signUp", Ce(ee, Qe))
        }
        Yj.TWITTER_SIGN_IN_METHOD = "twitter.com", Yj.PROVIDER_ID = "twitter.com";
        class oj {
          constructor(ee) {
            this.user = ee.user, this.providerId = ee.providerId, this._tokenResponse = ee._tokenResponse, this.operationType = ee.operationType
          }
          static async _fromIdTokenResponse(ee, Qe, je) {
            let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Me = await lQ._fromIdTokenResponse(ee, je, le),
              ae = Kj(je);
            return new oj({
              user: Me,
              providerId: ae,
              _tokenResponse: je,
              operationType: Qe
            })
          }
          static async _forOperation(ee, Qe, je) {
            await ee._updateTokensIfNecessary(je, !0);
            const le = Kj(je);
            return new oj({
              user: ee,
              providerId: le,
              _tokenResponse: je,
              operationType: Qe
            })
          }
        }

        function Kj(ee) {
          return ee.providerId ? ee.providerId : "phoneNumber" in ee ? "phone" : null
        }
        async function ij(ee) {
          var Qe;
          const je = TQ(ee);
          if (await je._initializationPromise, null === (Qe = je.currentUser) || void 0 === Qe ? void 0 : Qe.isAnonymous) return new oj({
            user: je.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const le = await rj(je, {
              returnSecureToken: !0
            }),
            Me = await oj._fromIdTokenResponse(je, "signIn", le, !0);
          return await je._updateCurrentUser(Me.user), Me
        }
        class Aj extends le.g {
          constructor(ee, Qe, je, le) {
            var Me;
            super(Qe.code, Qe.message), this.operationType = je, this.user = le, Object.setPrototypeOf(this, Aj.prototype), this.customData = {
              appName: ee.name,
              tenantId: null !== (Me = ee.tenantId) && void 0 !== Me ? Me : void 0,
              _serverResponse: Qe.customData._serverResponse,
              operationType: je
            }
          }
          static _fromErrorAndOperation(ee, Qe, je, le) {
            return new Aj(ee, Qe, je, le)
          }
        }

        function wj(ee, Qe, je, le) {
          return ("reauthenticate" === Qe ? je._getReauthenticationResolver(ee) : je._getIdTokenResponse(ee)).catch((je => {
            if ("auth/multi-factor-auth-required" === je.code) throw Aj._fromErrorAndOperation(ee, je, Qe, le);
            throw je
          }))
        }

        function fj(ee) {
          return new Set(ee.map((ee => {
            let {
              providerId: Qe
            } = ee;
            return Qe
          })).filter((ee => !!ee)))
        }
        async function Nj(ee, Qe) {
          const je = (0, le.D)(ee);
          await mj(!0, je, Qe);
          const {
            providerUserInfo: Me
          } = await async function(ee, Qe) {
            return ye(ee, "POST", "/v1/accounts:update", Qe)
          }(je.auth, {
            idToken: await je.getIdToken(),
            deleteProvider: [Qe]
          }), ae = fj(Me || []);
          return je.providerData = je.providerData.filter((ee => ae.has(ee.providerId))), ae.has("phone") || (je.phoneNumber = null), await je.auth._persistUserIfCurrent(je), je
        }
        async function Pj(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const le = await Ve(ee, Qe._linkToIdToken(ee.auth, await ee.getIdToken()), je);
          return oj._forOperation(ee, "link", le)
        }
        async function mj(ee, Qe, je) {
          await De(Qe);
          const le = !1 === ee ? "provider-already-linked" : "no-such-provider";
          Fe(fj(Qe.providerData).has(je) === ee, Qe.auth, le)
        }
        async function pj(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: le
          } = ee, Me = "reauthenticate";
          try {
            const ae = await Ve(ee, wj(le, Me, Qe, ee), je);
            Fe(ae.idToken, le, "internal-error");
            const Re = Ee(ae.idToken);
            Fe(Re, le, "internal-error");
            const {
              sub: ne
            } = Re;
            return Fe(ee.uid === ne, le, "user-mismatch"), oj._forOperation(ee, Me, ae)
          } catch (ae) {
            throw "auth/user-not-found" === (null === ae || void 0 === ae ? void 0 : ae.code) && ce(le, "user-mismatch"), ae
          }
        }
        async function cj(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const le = "signIn",
            Me = await wj(ee, le, Qe),
            ae = await oj._fromIdTokenResponse(ee, le, Me);
          return je || await ee._updateCurrentUser(ae.user), ae
        }
        async function vj(ee, Qe) {
          return cj(TQ(ee), Qe)
        }
        async function Sj(ee, Qe) {
          const je = (0, le.D)(ee);
          return await mj(!1, je, Qe.providerId), Pj(je, Qe)
        }
        async function hj(ee, Qe) {
          return pj((0, le.D)(ee), Qe)
        }
        async function Gj(ee, Qe) {
          const je = TQ(ee),
            le = await async function(ee, Qe) {
              return He(ee, "POST", "/v1/accounts:signInWithCustomToken", Ce(ee, Qe))
            }(je, {
              token: Qe,
              returnSecureToken: !0
            }), Me = await oj._fromIdTokenResponse(je, "signIn", le);
          return await je._updateCurrentUser(Me.user), Me
        }
        class Fj {
          constructor(ee, Qe) {
            this.factorId = ee, this.uid = Qe.mfaEnrollmentId, this.enrollmentTime = new Date(Qe.enrolledAt).toUTCString(), this.displayName = Qe.displayName
          }
          static _fromServerResponse(ee, Qe) {
            return "phoneInfo" in Qe ? gj._fromServerResponse(ee, Qe) : "totpInfo" in Qe ? tj._fromServerResponse(ee, Qe) : ce(ee, "internal-error")
          }
        }
        class gj extends Fj {
          constructor(ee) {
            super("phone", ee), this.phoneNumber = ee.phoneInfo
          }
          static _fromServerResponse(ee, Qe) {
            return new gj(Qe)
          }
        }
        class tj extends Fj {
          constructor(ee) {
            super("totp", ee)
          }
          static _fromServerResponse(ee, Qe) {
            return new tj(Qe)
          }
        }

        function Bj(ee, Qe, je) {
          var le;
          Fe((null === (le = je.url) || void 0 === le ? void 0 : le.length) > 0, ee, "invalid-continue-uri"), Fe("undefined" === typeof je.dynamicLinkDomain || je.dynamicLinkDomain.length > 0, ee, "invalid-dynamic-link-domain"), Qe.continueUrl = je.url, Qe.dynamicLinkDomain = je.dynamicLinkDomain, Qe.canHandleCodeInApp = je.handleCodeInApp, je.iOS && (Fe(je.iOS.bundleId.length > 0, ee, "missing-ios-bundle-id"), Qe.iOSBundleId = je.iOS.bundleId), je.android && (Fe(je.android.packageName.length > 0, ee, "missing-android-pkg-name"), Qe.androidInstallApp = je.android.installApp, Qe.androidMinimumVersionCode = je.android.minimumVersion, Qe.androidPackageName = je.android.packageName)
        }
        async function zj(ee, Qe, je) {
          var le;
          const Me = TQ(ee),
            ae = {
              requestType: "PASSWORD_RESET",
              email: Qe,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (le = Me._getRecaptchaConfig()) || void 0 === le ? void 0 : le.emailPasswordEnabled) {
            const ee = await BQ(Me, ae, "getOobCode", !0);
            je && Bj(Me, ee, je), await dQ(Me, ee)
          } else je && Bj(Me, ae, je), await dQ(Me, ae).catch((async ee => {
            if ("auth/missing-recaptcha-token" !== ee.code) return Promise.reject(ee);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ee = await BQ(Me, ae, "getOobCode", !0);
              je && Bj(Me, ee, je), await dQ(Me, ee)
            }
          }))
        }
        async function Lj(ee, Qe, je) {
          await IQ((0, le.D)(ee), {
            oobCode: Qe,
            newPassword: je
          })
        }
        async function Tj(ee, Qe) {
          await async function(ee, Qe) {
            return ye(ee, "POST", "/v1/accounts:update", Ce(ee, Qe))
          }((0, le.D)(ee), {
            oobCode: Qe
          })
        }
        async function Uj(ee, Qe) {
          const je = (0, le.D)(ee),
            Me = await IQ(je, {
              oobCode: Qe
            }),
            ae = Me.requestType;
          switch (Fe(ae, je, "internal-error"), ae) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              Fe(Me.newEmail, je, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              Fe(Me.mfaInfo, je, "internal-error");
            default:
              Fe(Me.email, je, "internal-error")
          }
          let Re = null;
          return Me.mfaInfo && (Re = Fj._fromServerResponse(TQ(je), Me.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Me.requestType ? Me.newEmail : Me.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Me.requestType ? Me.email : Me.newEmail) || null,
              multiFactorInfo: Re
            },
            operation: ae
          }
        }
        async function qj(ee, Qe) {
          const {
            data: je
          } = await Uj((0, le.D)(ee), Qe);
          return je.email
        }
        async function Jj(ee, Qe, je) {
          var le;
          const Me = TQ(ee),
            ae = {
              returnSecureToken: !0,
              email: Qe,
              password: je,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Re;
          if (null === (le = Me._getRecaptchaConfig()) || void 0 === le ? void 0 : le.emailPasswordEnabled) {
            const ee = await BQ(Me, ae, "signUpPassword");
            Re = rj(Me, ee)
          } else Re = rj(Me, ae).catch((async ee => {
            if ("auth/missing-recaptcha-token" === ee.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ee = await BQ(Me, ae, "signUpPassword");
              return rj(Me, ee)
            }
            return Promise.reject(ee)
          }));
          const ne = await Re.catch((ee => Promise.reject(ee))),
            Ye = await oj._fromIdTokenResponse(Me, "signIn", ne);
          return await Me._updateCurrentUser(Ye.user), Ye
        }

        function Wj(ee, Qe, je) {
          return vj((0, le.D)(ee), DQ.credential(Qe, je))
        }
        async function Cj(ee, Qe, je) {
          var le;
          const Me = TQ(ee),
            ae = {
              requestType: "EMAIL_SIGNIN",
              email: Qe,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Re(ee, Qe) {
            Fe(Qe.handleCodeInApp, Me, "argument-error"), Qe && Bj(Me, ee, Qe)
          }
          if (null === (le = Me._getRecaptchaConfig()) || void 0 === le ? void 0 : le.emailPasswordEnabled) {
            const ee = await BQ(Me, ae, "getOobCode", !0);
            Re(ee, je), await kQ(Me, ee)
          } else Re(ae, je), await kQ(Me, ae).catch((async ee => {
            if ("auth/missing-recaptcha-token" !== ee.code) return Promise.reject(ee);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ee = await BQ(Me, ae, "getOobCode", !0);
              Re(ee, je), await kQ(Me, ee)
            }
          }))
        }

        function yj(ee, Qe) {
          const je = uQ.parseLink(Qe);
          return "EMAIL_SIGNIN" === (null === je || void 0 === je ? void 0 : je.operation)
        }
        async function Ij(ee, Qe, je) {
          const Me = (0, le.D)(ee),
            ae = DQ.credentialWithLink(Qe, je || Be());
          return Fe(ae._tenantId === (Me.tenantId || null), Me, "tenant-id-mismatch"), vj(Me, ae)
        }
        async function Hj(ee, Qe) {
          const je = {
              identifier: Qe,
              continueUri: ze() ? Be() : "http://localhost"
            },
            {
              signinMethods: Me
            } = await async function(ee, Qe) {
              return ye(ee, "POST", "/v1/accounts:createAuthUri", Ce(ee, Qe))
            }((0, le.D)(ee), je);
          return Me || []
        }
        async function sj(ee, Qe) {
          const je = (0, le.D)(ee),
            Me = {
              requestType: "VERIFY_EMAIL",
              idToken: await ee.getIdToken()
            };
          Qe && Bj(je.auth, Me, Qe);
          const {
            email: ae
          } = await async function(ee, Qe) {
            return bQ(ee, Qe)
          }(je.auth, Me);
          ae !== ee.email && await ee.reload()
        }
        async function bj(ee, Qe, je) {
          const Me = (0, le.D)(ee),
            ae = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ee.getIdToken(),
              newEmail: Qe
            };
          je && Bj(Me.auth, ae, je);
          const {
            email: Re
          } = await async function(ee, Qe) {
            return bQ(ee, Qe)
          }(Me.auth, ae);
          Re !== ee.email && await ee.reload()
        }
        async function dj(ee, Qe) {
          let {
            displayName: je,
            photoURL: Me
          } = Qe;
          if (void 0 === je && void 0 === Me) return;
          const ae = (0, le.D)(ee),
            Re = {
              idToken: await ae.getIdToken(),
              displayName: je,
              photoUrl: Me,
              returnSecureToken: !0
            },
            ne = await Ve(ae, async function(ee, Qe) {
              return ye(ee, "POST", "/v1/accounts:update", Qe)
            }(ae.auth, Re));
          ae.displayName = ne.displayName || null, ae.photoURL = ne.photoUrl || null;
          const Ye = ae.providerData.find((ee => {
            let {
              providerId: Qe
            } = ee;
            return "password" === Qe
          }));
          Ye && (Ye.displayName = ae.displayName, Ye.photoURL = ae.photoURL), await ae._updateTokensIfNecessary(ne)
        }

        function kj(ee, Qe) {
          return Xj((0, le.D)(ee), Qe, null)
        }

        function Oj(ee, Qe) {
          return Xj((0, le.D)(ee), null, Qe)
        }
        async function Xj(ee, Qe, je) {
          const {
            auth: le
          } = ee, Me = {
            idToken: await ee.getIdToken(),
            returnSecureToken: !0
          };
          Qe && (Me.email = Qe), je && (Me.password = je);
          const ae = await Ve(ee, HQ(le, Me));
          await ee._updateTokensIfNecessary(ae, !0)
        }
        class xj {
          constructor(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ee, this.providerId = Qe, this.profile = je
          }
        }
        class Ej extends xj {
          constructor(ee, Qe, je, le) {
            super(ee, Qe, je), this.username = le
          }
        }
        class Vj extends xj {
          constructor(ee, Qe) {
            super(ee, "facebook.com", Qe)
          }
        }
        class uj extends Ej {
          constructor(ee, Qe) {
            super(ee, "github.com", Qe, "string" === typeof(null === Qe || void 0 === Qe ? void 0 : Qe.login) ? null === Qe || void 0 === Qe ? void 0 : Qe.login : null)
          }
        }
        class Zj extends xj {
          constructor(ee, Qe) {
            super(ee, "google.com", Qe)
          }
        }
        class Dj extends Ej {
          constructor(ee, Qe, je) {
            super(ee, "twitter.com", Qe, je)
          }
        }

        function el(ee) {
          const {
            user: Qe,
            _tokenResponse: je
          } = ee;
          return Qe.isAnonymous && !je ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ee) {
            var Qe, je;
            if (!ee) return null;
            const {
              providerId: le
            } = ee, Me = ee.rawUserInfo ? JSON.parse(ee.rawUserInfo) : {}, ae = ee.isNewUser || "identitytoolkit#SignupNewUserResponse" === ee.kind;
            if (!le && (null === ee || void 0 === ee ? void 0 : ee.idToken)) {
              const le = null === (je = null === (Qe = Ee(ee.idToken)) || void 0 === Qe ? void 0 : Qe.firebase) || void 0 === je ? void 0 : je.sign_in_provider;
              if (le) return new xj(ae, "anonymous" !== le && "custom" !== le ? le : null)
            }
            if (!le) return null;
            switch (le) {
              case "facebook.com":
                return new Vj(ae, Me);
              case "github.com":
                return new uj(ae, Me);
              case "google.com":
                return new Zj(ae, Me);
              case "twitter.com":
                return new Dj(ae, Me, ee.screenName || null);
              case "custom":
              case "anonymous":
                return new xj(ae, null);
              default:
                return new xj(ae, le, Me)
            }
          }(je)
        }

        function Ql(ee, Qe) {
          return (0, le.D)(ee).setPersistence(Qe)
        }

        function jl(ee) {
          return TQ(ee).initializeRecaptchaConfig()
        }

        function ll(ee, Qe, je, Me) {
          return (0, le.D)(ee).onIdTokenChanged(Qe, je, Me)
        }

        function Ml(ee, Qe, je) {
          return (0, le.D)(ee).beforeAuthStateChanged(Qe, je)
        }

        function al(ee, Qe, je, Me) {
          return (0, le.D)(ee).onAuthStateChanged(Qe, je, Me)
        }

        function Rl(ee) {
          (0, le.D)(ee).useDeviceLanguage()
        }

        function nl(ee, Qe) {
          return (0, le.D)(ee).updateCurrentUser(Qe)
        }

        function Yl(ee) {
          return (0, le.D)(ee).signOut()
        }
        async function rl(ee) {
          return (0, le.D)(ee).delete()
        }
        class ol {
          constructor(ee, Qe, je) {
            this.type = ee, this.credential = Qe, this.auth = je
          }
          static _fromIdtoken(ee, Qe) {
            return new ol("enroll", ee, Qe)
          }
          static _fromMfaPendingCredential(ee) {
            return new ol("signin", ee)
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
            var Qe, je;
            if (null === ee || void 0 === ee ? void 0 : ee.multiFactorSession) {
              if (null === (Qe = ee.multiFactorSession) || void 0 === Qe ? void 0 : Qe.pendingCredential) return ol._fromMfaPendingCredential(ee.multiFactorSession.pendingCredential);
              if (null === (je = ee.multiFactorSession) || void 0 === je ? void 0 : je.idToken) return ol._fromIdtoken(ee.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Kl {
          constructor(ee, Qe, je) {
            this.session = ee, this.hints = Qe, this.signInResolver = je
          }
          static _fromError(ee, Qe) {
            const je = TQ(ee),
              le = Qe.customData._serverResponse,
              Me = (le.mfaInfo || []).map((ee => Fj._fromServerResponse(je, ee)));
            Fe(le.mfaPendingCredential, je, "internal-error");
            const ae = ol._fromMfaPendingCredential(le.mfaPendingCredential);
            return new Kl(ae, Me, (async ee => {
              const Me = await ee._process(je, ae);
              delete le.mfaInfo, delete le.mfaPendingCredential;
              const Re = Object.assign(Object.assign({}, le), {
                idToken: Me.idToken,
                refreshToken: Me.refreshToken
              });
              switch (Qe.operationType) {
                case "signIn":
                  const ee = await oj._fromIdTokenResponse(je, Qe.operationType, Re);
                  return await je._updateCurrentUser(ee.user), ee;
                case "reauthenticate":
                  return Fe(Qe.user, je, "internal-error"), oj._forOperation(Qe.user, Qe.operationType, Re);
                default:
                  ce(je, "internal-error")
              }
            }))
          }
          async resolveSignIn(ee) {
            const Qe = ee;
            return this.signInResolver(Qe)
          }
        }

        function il(ee, Qe) {
          var je;
          const Me = (0, le.D)(ee),
            ae = Qe;
          return Fe(Qe.customData.operationType, Me, "argument-error"), Fe(null === (je = ae.customData._serverResponse) || void 0 === je ? void 0 : je.mfaPendingCredential, Me, "argument-error"), Kl._fromError(Me, ae)
        }
        class Al {
          constructor(ee) {
            this.user = ee, this.enrolledFactors = [], ee._onReload((Qe => {
              Qe.mfaInfo && (this.enrolledFactors = Qe.mfaInfo.map((Qe => Fj._fromServerResponse(ee.auth, Qe))))
            }))
          }
          static _fromUser(ee) {
            return new Al(ee)
          }
          async getSession() {
            return ol._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ee, Qe) {
            const je = ee,
              le = await this.getSession(),
              Me = await Ve(this.user, je._process(this.user.auth, le, Qe));
            return await this.user._updateTokensIfNecessary(Me), this.user.reload()
          }
          async unenroll(ee) {
            const Qe = "string" === typeof ee ? ee : ee.uid,
              je = await this.user.getIdToken();
            try {
              const ee = await Ve(this.user, (le = this.user.auth, Me = {
                idToken: je,
                mfaEnrollmentId: Qe
              }, ye(le, "POST", "/v2/accounts/mfaEnrollment:withdraw", Ce(le, Me))));
              this.enrolledFactors = this.enrolledFactors.filter((ee => {
                let {
                  uid: je
                } = ee;
                return je !== Qe
              })), await this.user._updateTokensIfNecessary(ee), await this.user.reload()
            } catch (ae) {
              throw ae
            }
            var le, Me
          }
        }
        const wl = new WeakMap;

        function fl(ee) {
          const Qe = (0, le.D)(ee);
          return wl.has(Qe) || wl.set(Qe, Al._fromUser(Qe)), wl.get(Qe)
        }
        const Nl = "__sak";
        class Pl {
          constructor(ee, Qe) {
            this.storageRetriever = ee, this.type = Qe
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Nl, "1"), this.storage.removeItem(Nl), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ee) {
              return Promise.resolve(!1)
            }
          }
          _set(ee, Qe) {
            return this.storage.setItem(ee, JSON.stringify(Qe)), Promise.resolve()
          }
          _get(ee) {
            const Qe = this.storage.getItem(ee);
            return Promise.resolve(Qe ? JSON.parse(Qe) : null)
          }
          _remove(ee) {
            return this.storage.removeItem(ee), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class ml extends Pl {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ee, Qe) => this.onStorageEvent(ee, Qe), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ee = (0, le.F)();
              return iQ(ee) || mQ(ee)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ee) {
                return !1
              }
            }(), this.fallbackToPolling = pQ(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ee) {
            for (const Qe of Object.keys(this.listeners)) {
              const je = this.storage.getItem(Qe),
                le = this.localCache[Qe];
              je !== le && ee(Qe, le, je)
            }
          }
          onStorageEvent(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ee.key) return void this.forAllChangedKeys(((ee, Qe, je) => {
              this.notifyListeners(ee, je)
            }));
            const je = ee.key;
            if (Qe ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const le = this.storage.getItem(je);
              if (ee.newValue !== le) null !== ee.newValue ? this.storage.setItem(je, ee.newValue) : this.storage.removeItem(je);
              else if (this.localCache[je] === ee.newValue && !Qe) return
            }
            const Me = () => {
                const ee = this.storage.getItem(je);
                (Qe || this.localCache[je] !== ee) && this.notifyListeners(je, ee)
              },
              ae = this.storage.getItem(je);
            (0, le.M)() && 10 === document.documentMode && ae !== ee.newValue && ee.newValue !== ee.oldValue ? setTimeout(Me, 10) : Me()
          }
          notifyListeners(ee, Qe) {
            this.localCache[ee] = Qe;
            const je = this.listeners[ee];
            if (je)
              for (const le of Array.from(je)) le(Qe ? JSON.parse(Qe) : Qe)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ee, Qe, je) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ee,
                  oldValue: Qe,
                  newValue: je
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
          _addListener(ee, Qe) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ee] || (this.listeners[ee] = new Set, this.localCache[ee] = this.storage.getItem(ee)), this.listeners[ee].add(Qe)
          }
          _removeListener(ee, Qe) {
            this.listeners[ee] && (this.listeners[ee].delete(Qe), 0 === this.listeners[ee].size && delete this.listeners[ee]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ee, Qe) {
            await super._set(ee, Qe), this.localCache[ee] = JSON.stringify(Qe)
          }
          async _get(ee) {
            const Qe = await super._get(ee);
            return this.localCache[ee] = JSON.stringify(Qe), Qe
          }
          async _remove(ee) {
            await super._remove(ee), delete this.localCache[ee]
          }
        }
        ml.type = "LOCAL";
        const pl = ml;
        class cl extends Pl {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ee, Qe) {}
          _removeListener(ee, Qe) {}
        }
        cl.type = "SESSION";
        const vl = cl;
        class Sl {
          constructor(ee) {
            this.eventTarget = ee, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ee) {
            const Qe = this.receivers.find((Qe => Qe.isListeningto(ee)));
            if (Qe) return Qe;
            const je = new Sl(ee);
            return this.receivers.push(je), je
          }
          isListeningto(ee) {
            return this.eventTarget === ee
          }
          async handleEvent(ee) {
            const Qe = ee,
              {
                eventId: je,
                eventType: le,
                data: Me
              } = Qe.data,
              ae = this.handlersMap[le];
            if (!(null === ae || void 0 === ae ? void 0 : ae.size)) return;
            Qe.ports[0].postMessage({
              status: "ack",
              eventId: je,
              eventType: le
            });
            const Re = Array.from(ae).map((async ee => ee(Qe.origin, Me))),
              ne = await
            function(ee) {
              return Promise.all(ee.map((async ee => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ee
                  }
                } catch (Qe) {
                  return {
                    fulfilled: !1,
                    reason: Qe
                  }
                }
              })))
            }(Re);
            Qe.ports[0].postMessage({
              status: "done",
              eventId: je,
              eventType: le,
              response: ne
            })
          }
          _subscribe(ee, Qe) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ee] || (this.handlersMap[ee] = new Set), this.handlersMap[ee].add(Qe)
          }
          _unsubscribe(ee, Qe) {
            this.handlersMap[ee] && Qe && this.handlersMap[ee].delete(Qe), Qe && 0 !== this.handlersMap[ee].size || delete this.handlersMap[ee], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function hl() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            je = "";
          for (let le = 0; le < Qe; le++) je += Math.floor(10 * Math.random());
          return ee + je
        }
        Sl.receivers = [];
        class Gl {
          constructor(ee) {
            this.target = ee, this.handlers = new Set
          }
          removeMessageHandler(ee) {
            ee.messageChannel && (ee.messageChannel.port1.removeEventListener("message", ee.uN), ee.messageChannel.port1.close()), this.handlers.delete(ee)
          }
          async _send(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const le = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!le) throw new Error("connection_unavailable");
            let Me, ae;
            return new Promise(((Re, ne) => {
              const Ye = hl("", 20);
              le.port1.start();
              const re = setTimeout((() => {
                ne(new Error("unsupported_event"))
              }), je);
              ae = {
                messageChannel: le,
                uN(ee) {
                  const Qe = ee;
                  if (Qe.data.eventId === Ye) switch (Qe.data.status) {
                    case "ack":
                      clearTimeout(re), Me = setTimeout((() => {
                        ne(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Me), Re(Qe.data.response);
                      break;
                    default:
                      clearTimeout(re), clearTimeout(Me), ne(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(ae), le.port1.addEventListener("message", ae.uN), this.target.postMessage({
                eventType: ee,
                eventId: Ye,
                data: Qe
              }, [le.port2])
            })).finally((() => {
              ae && this.removeMessageHandler(ae)
            }))
          }
        }

        function Fl() {
          return window
        }

        function gl() {
          return "undefined" !== typeof Fl().WorkerGlobalScope && "function" === typeof Fl().importScripts
        }
        const tl = "firebaseLocalStorageDb",
          Bl = "firebaseLocalStorage",
          zl = "fbase_key";
        class Ll {
          constructor(ee) {
            this.request = ee
          }
          toPromise() {
            return new Promise(((ee, Qe) => {
              this.request.addEventListener("success", (() => {
                ee(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Qe(this.request.error)
              }))
            }))
          }
        }

        function Tl(ee, Qe) {
          return ee.transaction([Bl], Qe ? "readwrite" : "readonly").objectStore(Bl)
        }

        function Ul() {
          const ee = indexedDB.open(tl, 1);
          return new Promise(((Qe, je) => {
            ee.addEventListener("error", (() => {
              je(ee.error)
            })), ee.addEventListener("upgradeneeded", (() => {
              const Qe = ee.result;
              try {
                Qe.createObjectStore(Bl, {
                  keyPath: zl
                })
              } catch (le) {
                je(le)
              }
            })), ee.addEventListener("success", (async () => {
              const je = ee.result;
              je.objectStoreNames.contains(Bl) ? Qe(je) : (je.close(), await
                function() {
                  const ee = indexedDB.deleteDatabase(tl);
                  return new Ll(ee).toPromise()
                }(), Qe(await Ul()))
            }))
          }))
        }
        async function ql(ee, Qe, je) {
          const le = Tl(ee, !0).put({
            [zl]: Qe,
            value: je
          });
          return new Ll(le).toPromise()
        }

        function Jl(ee, Qe) {
          const je = Tl(ee, !0).delete(Qe);
          return new Ll(je).toPromise()
        }
        class Wl {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await Ul()), this.db
          }
          async _withRetries(ee) {
            let Qe = 0;
            for (;;) try {
              const Qe = await this._openDb();
              return await ee(Qe)
            } catch (je) {
              if (Qe++ > 3) throw je;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return gl() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Sl._getInstance(gl() ? self : null), this.receiver._subscribe("keyChanged", (async (ee, Qe) => ({
              keyProcessed: (await this._poll()).includes(Qe.key)
            }))), this.receiver._subscribe("ping", (async (ee, Qe) => ["keyChanged"]))
          }
          async initializeSender() {
            var ee, Qe;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ee) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Gl(this.activeServiceWorker);
            const je = await this.sender._send("ping", {}, 800);
            je && (null === (ee = je[0]) || void 0 === ee ? void 0 : ee.fulfilled) && (null === (Qe = je[0]) || void 0 === Qe ? void 0 : Qe.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ee) {
            if (this.sender && this.activeServiceWorker && function() {
                var ee;
                return (null === (ee = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ee ? void 0 : ee.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ee
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Qe) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ee = await Ul();
              return await ql(ee, Nl, "1"), await Jl(ee, Nl), !0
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
          async _set(ee, Qe) {
            return this._withPendingWrite((async () => (await this._withRetries((je => ql(je, ee, Qe))), this.localCache[ee] = Qe, this.notifyServiceWorker(ee))))
          }
          async _get(ee) {
            const Qe = await this._withRetries((Qe => async function(ee, Qe) {
              const je = Tl(ee, !1).get(Qe),
                le = await new Ll(je).toPromise();
              return void 0 === le ? null : le.value
            }(Qe, ee)));
            return this.localCache[ee] = Qe, Qe
          }
          async _remove(ee) {
            return this._withPendingWrite((async () => (await this._withRetries((Qe => Jl(Qe, ee))), delete this.localCache[ee], this.notifyServiceWorker(ee))))
          }
          async _poll() {
            const ee = await this._withRetries((ee => {
              const Qe = Tl(ee, !1).getAll();
              return new Ll(Qe).toPromise()
            }));
            if (!ee) return [];
            if (0 !== this.pendingWrites) return [];
            const Qe = [],
              je = new Set;
            for (const {
                fbase_key: le,
                value: Me
              }
              of ee) je.add(le), JSON.stringify(this.localCache[le]) !== JSON.stringify(Me) && (this.notifyListeners(le, Me), Qe.push(le));
            for (const le of Object.keys(this.localCache)) this.localCache[le] && !je.has(le) && (this.notifyListeners(le, null), Qe.push(le));
            return Qe
          }
          notifyListeners(ee, Qe) {
            this.localCache[ee] = Qe;
            const je = this.listeners[ee];
            if (je)
              for (const le of Array.from(je)) le(Qe)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ee, Qe) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ee] || (this.listeners[ee] = new Set, this._get(ee)), this.listeners[ee].add(Qe)
          }
          _removeListener(ee, Qe) {
            this.listeners[ee] && (this.listeners[ee].delete(Qe), 0 === this.listeners[ee].size && delete this.listeners[ee]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Wl.type = "LOCAL";
        const Cl = Wl;
        const yl = 1e12;
        class Il {
          constructor(ee) {
            this.auth = ee, this.counter = yl, this._widgets = new Map
          }
          render(ee, Qe) {
            const je = this.counter;
            return this._widgets.set(je, new Hl(ee, this.auth.name, Qe || {})), this.counter++, je
          }
          reset(ee) {
            var Qe;
            const je = ee || yl;
            null === (Qe = this._widgets.get(je)) || void 0 === Qe || Qe.delete(), this._widgets.delete(je)
          }
          getResponse(ee) {
            var Qe;
            const je = ee || yl;
            return (null === (Qe = this._widgets.get(je)) || void 0 === Qe ? void 0 : Qe.getResponse()) || ""
          }
          async execute(ee) {
            var Qe;
            const je = ee || yl;
            return null === (Qe = this._widgets.get(je)) || void 0 === Qe || Qe.execute(), ""
          }
        }
        class Hl {
          constructor(ee, Qe, je) {
            this.params = je, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const le = "string" === typeof ee ? document.getElementById(ee) : ee;
            Fe(le, "argument-error", {
              appName: Qe
            }), this.container = le, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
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
                const Qe = [],
                  je = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let le = 0; le < ee; le++) Qe.push(je.charAt(Math.floor(Math.random() * je.length)));
                return Qe.join("")
              }(50);
              const {
                callback: ee,
                "expired-callback": Qe
              } = this.params;
              if (ee) try {
                ee(this.responseToken)
              } catch (je) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Qe) try {
                  Qe()
                } catch (je) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const sl = gQ("rcb"),
          bl = new Te(3e4, 6e4);
        class dl {
          constructor() {
            var ee;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ee = Fl().grecaptcha) || void 0 === ee ? void 0 : ee.render)
          }
          load(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return Fe(function(ee) {
              return ee.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ee)
            }(Qe), ee, "argument-error"), this.shouldResolveImmediately(Qe) && SQ(Fl().grecaptcha) ? Promise.resolve(Fl().grecaptcha) : new Promise(((je, Me) => {
              const ae = Fl().setTimeout((() => {
                Me(ve(ee, "network-request-failed"))
              }), bl.get());
              Fl()[sl] = () => {
                Fl().clearTimeout(ae), delete Fl()[sl];
                const le = Fl().grecaptcha;
                if (!le || !SQ(le)) return void Me(ve(ee, "internal-error"));
                const Re = le.render;
                le.render = (ee, Qe) => {
                  const je = Re(ee, Qe);
                  return this.counter++, je
                }, this.hostLanguage = Qe, je(le)
              };
              FQ(`https://www.google.com/recaptcha/api.js??${(0,le.Y)({onload:sl,render:"explicit",hl:Qe})}`).catch((() => {
                clearTimeout(ae), Me(ve(ee, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ee) {
            var Qe;
            return !!(null === (Qe = Fl().grecaptcha) || void 0 === Qe ? void 0 : Qe.render) && (ee === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class kl {
          async load(ee) {
            return new Il(ee)
          }
          clearedOneInstance() {}
        }
        const Ol = "recaptcha",
          Xl = {
            theme: "light",
            type: "image"
          };
        class xl {
          constructor(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Xl),
              je = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Qe, this.type = Ol, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = TQ(je), this.isInvisible = "invisible" === this.parameters.size, Fe("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const le = "string" === typeof ee ? document.getElementById(ee) : ee;
            Fe(le, this.auth, "argument-error"), this.container = le, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new kl : new dl, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ee = await this.render(),
              Qe = this.getAssertedRecaptcha(),
              je = Qe.getResponse(ee);
            return je || new Promise((je => {
              const le = ee => {
                ee && (this.tokenChangeListeners.delete(le), je(ee))
              };
              this.tokenChangeListeners.add(le), this.isInvisible && Qe.execute(ee)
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
            Fe(!this.parameters.sitekey, this.auth, "argument-error"), Fe(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Fe("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ee) {
            return Qe => {
              if (this.tokenChangeListeners.forEach((ee => ee(Qe))), "function" === typeof ee) ee(Qe);
              else if ("string" === typeof ee) {
                const je = Fl()[ee];
                "function" === typeof je && je(Qe)
              }
            }
          }
          assertNotDestroyed() {
            Fe(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ee = this.container;
              if (!this.isInvisible) {
                const Qe = document.createElement("div");
                ee.appendChild(Qe), ee = Qe
              }
              this.widgetId = this.getAssertedRecaptcha().render(ee, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            Fe(ze() && !gl(), this.auth, "internal-error"), await
            function() {
              let ee = null;
              return new Promise((Qe => {
                "complete" !== document.readyState ? (ee = () => Qe(), window.addEventListener("load", ee)) : Qe()
              })).catch((Qe => {
                throw ee && window.removeEventListener("load", ee), Qe
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ee = await async function(ee) {
              return (await ye(ee, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            Fe(ee, this.auth, "internal-error"), this.parameters.sitekey = ee
          }
          getAssertedRecaptcha() {
            return Fe(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class El {
          constructor(ee, Qe) {
            this.verificationId = ee, this.onConfirmation = Qe
          }
          confirm(ee) {
            const Qe = VQ._fromVerification(this.verificationId, ee);
            return this.onConfirmation(Qe)
          }
        }
        async function Vl(ee, Qe, je) {
          const Me = TQ(ee),
            ae = await Dl(Me, Qe, (0, le.D)(je));
          return new El(ae, (ee => vj(Me, ee)))
        }
        async function ul(ee, Qe, je) {
          const Me = (0, le.D)(ee);
          await mj(!1, Me, "phone");
          const ae = await Dl(Me.auth, Qe, (0, le.D)(je));
          return new El(ae, (ee => Sj(Me, ee)))
        }
        async function Zl(ee, Qe, je) {
          const Me = (0, le.D)(ee),
            ae = await Dl(Me.auth, Qe, (0, le.D)(je));
          return new El(ae, (ee => hj(Me, ee)))
        }
        async function Dl(ee, Qe, je) {
          var le;
          const Me = await je.verify();
          try {
            let ae;
            if (Fe("string" === typeof Me, ee, "argument-error"), Fe(je.type === Ol, ee, "argument-error"), ae = "string" === typeof Qe ? {
                phoneNumber: Qe
              } : Qe, "session" in ae) {
              const Qe = ae.session;
              if ("phoneNumber" in ae) {
                Fe("enroll" === Qe.type, ee, "internal-error");
                const je = await
                function(ee, Qe) {
                  return ye(ee, "POST", "/v2/accounts/mfaEnrollment:start", Ce(ee, Qe))
                }(ee, {
                  idToken: Qe.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: ae.phoneNumber,
                    recaptchaToken: Me
                  }
                });
                return je.phoneSessionInfo.sessionInfo
              } {
                Fe("signin" === Qe.type, ee, "internal-error");
                const je = (null === (le = ae.multiFactorHint) || void 0 === le ? void 0 : le.uid) || ae.multiFactorUid;
                Fe(je, ee, "missing-multi-factor-info");
                const Re = await
                function(ee, Qe) {
                  return ye(ee, "POST", "/v2/accounts/mfaSignIn:start", Ce(ee, Qe))
                }(ee, {
                  mfaPendingCredential: Qe.credential,
                  mfaEnrollmentId: je,
                  phoneSignInInfo: {
                    recaptchaToken: Me
                  }
                });
                return Re.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Qe
              } = await async function(ee, Qe) {
                return ye(ee, "POST", "/v1/accounts:sendVerificationCode", Ce(ee, Qe))
              }(ee, {
                phoneNumber: ae.phoneNumber,
                recaptchaToken: Me
              });
              return Qe
            }
          } finally {
            je._reset()
          }
        }
        async function eM(ee, Qe) {
          await Pj((0, le.D)(ee), Qe)
        }
        class QM {
          constructor(ee) {
            this.providerId = QM.PROVIDER_ID, this.auth = TQ(ee)
          }
          verifyPhoneNumber(ee, Qe) {
            return Dl(this.auth, ee, (0, le.D)(Qe))
          }
          static credential(ee, Qe) {
            return VQ._fromVerification(ee, Qe)
          }
          static credentialFromResult(ee) {
            const Qe = ee;
            return QM.credentialFromTaggedObject(Qe)
          }
          static credentialFromError(ee) {
            return QM.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Qe
            } = ee;
            if (!Qe) return null;
            const {
              phoneNumber: je,
              temporaryProof: le
            } = Qe;
            return je && le ? VQ._fromTokenResponse(je, le) : null
          }
        }

        function jM(ee, Qe) {
          return Qe ? aQ(Qe) : (Fe(ee._popupRedirectResolver, ee, "argument-error"), ee._popupRedirectResolver)
        }
        QM.PROVIDER_ID = "phone", QM.PHONE_SIGN_IN_METHOD = "phone";
        class lM extends yQ {
          constructor(ee) {
            super("custom", "custom"), this.params = ee
          }
          _getIdTokenResponse(ee) {
            return XQ(ee, this._buildIdpRequest())
          }
          _linkToIdToken(ee, Qe) {
            return XQ(ee, this._buildIdpRequest(Qe))
          }
          _getReauthenticationResolver(ee) {
            return XQ(ee, this._buildIdpRequest())
          }
          _buildIdpRequest(ee) {
            const Qe = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ee && (Qe.idToken = ee), Qe
          }
        }

        function MM(ee) {
          return cj(ee.auth, new lM(ee), ee.bypassAuthState)
        }

        function aM(ee) {
          const {
            auth: Qe,
            user: je
          } = ee;
          return Fe(je, Qe, "internal-error"), pj(je, new lM(ee), ee.bypassAuthState)
        }
        async function RM(ee) {
          const {
            auth: Qe,
            user: je
          } = ee;
          return Fe(je, Qe, "internal-error"), Pj(je, new lM(ee), ee.bypassAuthState)
        }
        class nM {
          constructor(ee, Qe, je, le) {
            let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ee, this.resolver = je, this.user = le, this.bypassAuthState = Me, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Qe) ? Qe : [Qe]
          }
          execute() {
            return new Promise((async (ee, Qe) => {
              this.pendingPromise = {
                resolve: ee,
                reject: Qe
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (je) {
                this.reject(je)
              }
            }))
          }
          async onAuthEvent(ee) {
            const {
              urlResponse: Qe,
              sessionId: je,
              postBody: le,
              tenantId: Me,
              error: ae,
              type: Re
            } = ee;
            if (ae) return void this.reject(ae);
            const ne = {
              auth: this.auth,
              requestUri: Qe,
              sessionId: je,
              tenantId: Me || void 0,
              postBody: le || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Re)(ne))
            } catch (Ye) {
              this.reject(Ye)
            }
          }
          onError(ee) {
            this.reject(ee)
          }
          getIdpTask(ee) {
            switch (ee) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return MM;
              case "linkViaPopup":
              case "linkViaRedirect":
                return RM;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return aM;
              default:
                ce(this.auth, "internal-error")
            }
          }
          resolve(ee) {
            te(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ee), this.unregisterAndCleanUp()
          }
          reject(ee) {
            te(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ee), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const YM = new Te(2e3, 1e4);
        async function rM(ee, Qe, je) {
          const le = TQ(ee);
          he(ee, Qe, ej);
          const Me = jM(le, je);
          return new iM(le, "signInViaPopup", Qe, Me).executeNotNull()
        }
        async function oM(ee, Qe, je) {
          const Me = (0, le.D)(ee);
          he(Me.auth, Qe, ej);
          const ae = jM(Me.auth, je);
          return new iM(Me.auth, "reauthViaPopup", Qe, ae, Me).executeNotNull()
        }
        async function KM(ee, Qe, je) {
          const Me = (0, le.D)(ee);
          he(Me.auth, Qe, ej);
          const ae = jM(Me.auth, je);
          return new iM(Me.auth, "linkViaPopup", Qe, ae, Me).executeNotNull()
        }
        class iM extends nM {
          constructor(ee, Qe, je, le, Me) {
            super(ee, Qe, le, Me), this.provider = je, this.authWindow = null, this.pollId = null, iM.currentPopupAction && iM.currentPopupAction.cancel(), iM.currentPopupAction = this
          }
          async executeNotNull() {
            const ee = await this.execute();
            return Fe(ee, this.auth, "internal-error"), ee
          }
          async onExecution() {
            te(1 === this.filter.length, "Popup operations only handle one event");
            const ee = hl();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ee), this.authWindow.associatedEvent = ee, this.resolver._originValidation(this.auth).catch((ee => {
              this.reject(ee)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ee => {
              ee || this.reject(ve(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ee;
            return (null === (ee = this.authWindow) || void 0 === ee ? void 0 : ee.associatedEvent) || null
          }
          cancel() {
            this.reject(ve(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, iM.currentPopupAction = null
          }
          pollUserCancellation() {
            const ee = () => {
              var Qe, je;
              (null === (je = null === (Qe = this.authWindow) || void 0 === Qe ? void 0 : Qe.window) || void 0 === je ? void 0 : je.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(ve(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ee, YM.get())
            };
            ee()
          }
        }
        iM.currentPopupAction = null;
        const AM = "pendingRedirect",
          wM = new Map;
        class fM extends nM {
          constructor(ee, Qe) {
            super(ee, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Qe, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ee = wM.get(this.auth._key());
            if (!ee) {
              try {
                const Qe = await async function(ee, Qe) {
                  const je = pM(Qe),
                    le = mM(ee);
                  if (!await le._isAvailable()) return !1;
                  const Me = "true" === await le._get(je);
                  return await le._remove(je), Me
                }(this.resolver, this.auth) ? await super.execute() : null;
                ee = () => Promise.resolve(Qe)
              } catch (Qe) {
                ee = () => Promise.reject(Qe)
              }
              wM.set(this.auth._key(), ee)
            }
            return this.bypassAuthState || wM.set(this.auth._key(), (() => Promise.resolve(null))), ee()
          }
          async onAuthEvent(ee) {
            if ("signInViaRedirect" === ee.type) return super.onAuthEvent(ee);
            if ("unknown" !== ee.type) {
              if (ee.eventId) {
                const Qe = await this.auth._redirectUserForId(ee.eventId);
                if (Qe) return this.user = Qe, super.onAuthEvent(ee);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function NM(ee, Qe) {
          return mM(ee)._set(pM(Qe), "true")
        }

        function PM(ee, Qe) {
          wM.set(ee._key(), Qe)
        }

        function mM(ee) {
          return aQ(ee._redirectPersistence)
        }

        function pM(ee) {
          return YQ(AM, ee.config.apiKey, ee.name)
        }

        function cM(ee, Qe, je) {
          return async function(ee, Qe, je) {
            const le = TQ(ee);
            he(ee, Qe, ej), await le._initializationPromise;
            const Me = jM(le, je);
            return await NM(Me, le), Me._openRedirect(le, Qe, "signInViaRedirect")
          }(ee, Qe, je)
        }

        function vM(ee, Qe, je) {
          return async function(ee, Qe, je) {
            const Me = (0, le.D)(ee);
            he(Me.auth, Qe, ej), await Me.auth._initializationPromise;
            const ae = jM(Me.auth, je);
            await NM(ae, Me.auth);
            const Re = await FM(Me);
            return ae._openRedirect(Me.auth, Qe, "reauthViaRedirect", Re)
          }(ee, Qe, je)
        }

        function SM(ee, Qe, je) {
          return async function(ee, Qe, je) {
            const Me = (0, le.D)(ee);
            he(Me.auth, Qe, ej), await Me.auth._initializationPromise;
            const ae = jM(Me.auth, je);
            await mj(!1, Me, Qe.providerId), await NM(ae, Me.auth);
            const Re = await FM(Me);
            return ae._openRedirect(Me.auth, Qe, "linkViaRedirect", Re)
          }(ee, Qe, je)
        }
        async function hM(ee, Qe) {
          return await TQ(ee)._initializationPromise, GM(ee, Qe, !1)
        }
        async function GM(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const le = TQ(ee),
            Me = jM(le, Qe),
            ae = new fM(le, Me, je),
            Re = await ae.execute();
          return Re && !je && (delete Re.user._redirectEventId, await le._persistUserIfCurrent(Re.user), await le._setRedirectUser(null, Qe)), Re
        }
        async function FM(ee) {
          const Qe = hl(`${ee.uid}:::`);
          return ee._redirectEventId = Qe, await ee.auth._setRedirectUser(ee), await ee.auth._persistUserIfCurrent(ee), Qe
        }
        class gM {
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
            let Qe = !1;
            return this.consumers.forEach((je => {
              this.isEventForConsumer(ee, je) && (Qe = !0, this.sendToConsumer(ee, je), this.saveEventToCache(ee))
            })), this.hasHandledPotentialRedirect || ! function(ee) {
              switch (ee.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return BM(ee);
                default:
                  return !1
              }
            }(ee) || (this.hasHandledPotentialRedirect = !0, Qe || (this.queuedRedirectEvent = ee, Qe = !0)), Qe
          }
          sendToConsumer(ee, Qe) {
            var je;
            if (ee.error && !BM(ee)) {
              const le = (null === (je = ee.error.code) || void 0 === je ? void 0 : je.split("auth/")[1]) || "internal-error";
              Qe.onError(ve(this.auth, le))
            } else Qe.onAuthEvent(ee)
          }
          isEventForConsumer(ee, Qe) {
            const je = null === Qe.eventId || !!ee.eventId && ee.eventId === Qe.eventId;
            return Qe.filter.includes(ee.type) && je
          }
          hasEventBeenHandled(ee) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(tM(ee))
          }
          saveEventToCache(ee) {
            this.cachedEventUids.add(tM(ee)), this.lastProcessedEventTime = Date.now()
          }
        }

        function tM(ee) {
          return [ee.type, ee.eventId, ee.sessionId, ee.tenantId].filter((ee => ee)).join("-")
        }

        function BM(ee) {
          let {
            type: Qe,
            error: je
          } = ee;
          return "unknown" === Qe && "auth/no-auth-event" === (null === je || void 0 === je ? void 0 : je.code)
        }
        const zM = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          LM = /^https?/;
        async function TM(ee) {
          if (ee.config.emulator) return;
          const {
            authorizedDomains: Qe
          } = await async function(ee) {
            return ye(ee, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ee);
          for (const le of Qe) try {
            if (UM(le)) return
          } catch (je) {}
          ce(ee, "unauthorized-domain")
        }

        function UM(ee) {
          const Qe = Be(),
            {
              protocol: je,
              hostname: le
            } = new URL(Qe);
          if (ee.startsWith("chrome-extension://")) {
            const Me = new URL(ee);
            return "" === Me.hostname && "" === le ? "chrome-extension:" === je && ee.replace("chrome-extension://", "") === Qe.replace("chrome-extension://", "") : "chrome-extension:" === je && Me.hostname === le
          }
          if (!LM.test(je)) return !1;
          if (zM.test(ee)) return le === ee;
          const Me = ee.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Me + "|" + Me + ")$", "i").test(le)
        }
        const qM = new Te(3e4, 6e4);

        function JM() {
          const ee = Fl().___jsl;
          if (null === ee || void 0 === ee ? void 0 : ee.H)
            for (const Qe of Object.keys(ee.H))
              if (ee.H[Qe].r = ee.H[Qe].r || [], ee.H[Qe].L = ee.H[Qe].L || [], ee.H[Qe].r = [...ee.H[Qe].L], ee.CP)
                for (let je = 0; je < ee.CP.length; je++) ee.CP[je] = null
        }
        let WM = null;

        function CM(ee) {
          return WM = WM || function(ee) {
            return new Promise(((Qe, je) => {
              var le, Me, ae;

              function Re() {
                JM(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Qe(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    JM(), je(ve(ee, "network-request-failed"))
                  },
                  timeout: qM.get()
                })
              }
              if (null === (Me = null === (le = Fl().gapi) || void 0 === le ? void 0 : le.iframes) || void 0 === Me ? void 0 : Me.Iframe) Qe(gapi.iframes.getContext());
              else {
                if (!(null === (ae = Fl().gapi) || void 0 === ae ? void 0 : ae.load)) {
                  const Qe = gQ("iframefcb");
                  return Fl()[Qe] = () => {
                    gapi.load ? Re() : je(ve(ee, "network-request-failed"))
                  }, FQ(`https://apis.google.com/js/api.js?onload=${Qe}`).catch((ee => je(ee)))
                }
                Re()
              }
            })).catch((ee => {
              throw WM = null, ee
            }))
          }(ee), WM
        }
        const yM = new Te(5e3, 15e3),
          IM = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          HM = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function sM(ee) {
          const Qe = ee.config;
          Fe(Qe.authDomain, ee, "auth-domain-config-required");
          const je = Qe.emulator ? Ue(Qe, "emulator/auth/iframe") : `https://${ee.config.authDomain}/__/auth/iframe`,
            ae = {
              apiKey: Qe.apiKey,
              appName: ee.name,
              v: Me.f
            },
            Re = HM.get(ee.config.apiHost);
          Re && (ae.eid = Re);
          const ne = ee._getFrameworks();
          return ne.length && (ae.fw = ne.join(",")), `${je}?${(0,le.Y)(ae).slice(1)}`
        }
        const bM = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class dM {
          constructor(ee) {
            this.window = ee, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ee) {}
          }
        }

        function kM(ee, Qe, je) {
          let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Re = Math.max((window.screen.availHeight - ae) / 2, 0).toString(),
            ne = Math.max((window.screen.availWidth - Me) / 2, 0).toString();
          let Ye = "";
          const re = Object.assign(Object.assign({}, bM), {
              width: Me.toString(),
              height: ae.toString(),
              top: Re,
              left: ne
            }),
            oe = (0, le.F)().toLowerCase();
          je && (Ye = AQ(oe) ? "_blank" : je), KQ(oe) && (Qe = Qe || "http://localhost", re.scrollbars = "yes");
          const Ke = Object.entries(re).reduce(((ee, Qe) => {
            let [je, le] = Qe;
            return `${ee}${je}=${le},`
          }), "");
          if (function() {
              var ee;
              return mQ(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.F)()) && !!(null === (ee = window.navigator) || void 0 === ee ? void 0 : ee.standalone)
            }(oe) && "_self" !== Ye) return function(ee, Qe) {
            const je = document.createElement("a");
            je.href = ee, je.target = Qe;
            const le = document.createEvent("MouseEvent");
            le.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), je.dispatchEvent(le)
          }(Qe || "", Ye), new dM(null);
          const ie = window.open(Qe || "", Ye, Ke);
          Fe(ie, ee, "popup-blocked");
          try {
            ie.focus()
          } catch (Ae) {}
          return new dM(ie)
        }
        const OM = "__/auth/handler",
          XM = "emulator/auth/handler",
          xM = encodeURIComponent("fac");
        async function EM(ee, Qe, je, ae, Re, ne) {
            Fe(ee.config.authDomain, ee, "auth-domain-config-required"), Fe(ee.config.apiKey, ee, "invalid-api-key");
            const Ye = {
              apiKey: ee.config.apiKey,
              appName: ee.name,
              authType: je,
              redirectUrl: ae,
              v: Me.f,
              eventId: Re
            };
            if (Qe instanceof ej) {
              Qe.setDefaultLanguage(ee.languageCode), Ye.providerId = Qe.providerId || "", (0, le.K)(Qe.getCustomParameters()) || (Ye.customParameters = JSON.stringify(Qe.getCustomParameters()));
              for (const [ee, Qe] of Object.entries(ne || {})) Ye[ee] = Qe
            }
            if (Qe instanceof Qj) {
              const ee = Qe.getScopes().filter((ee => "" !== ee));
              ee.length > 0 && (Ye.scopes = ee.join(","))
            }
            ee.tenantId && (Ye.tid = ee.tenantId);
            const re = Ye;
            for (const le of Object.keys(re)) void 0 === re[le] && delete re[le];
            const oe = await ee._getAppCheckToken(),
              Ke = oe ? `#${xM}=${encodeURIComponent(oe)}` : "";
            return `${function(ee){let{config:Qe}=ee;if(!Qe.emulator)return`
            https: //${Qe.authDomain}/${OM}`;return Ue(Qe,XM)}(ee)}?${(0,le.Y)(re).slice(1)}${Ke}`}const VM="webStorageSupport";const uM=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=vl,this._completeRedirectFn=GM,this._overrideRedirectResult=PM}async _openPopup(ee,Qe,je,le){var Me;te(null===(Me=this.eventManagers[ee._key()])||void 0===Me?void 0:Me.manager,"_initialize() not called before _openPopup()");return kM(ee,await EM(ee,Qe,je,Be(),le),hl())}async _openRedirect(ee,Qe,je,le){await this._originValidation(ee);return function(ee){Fl().location.href=ee}(await EM(ee,Qe,je,Be(),le)),new Promise((()=>{}))}_initialize(ee){const Qe=ee._key();if(this.eventManagers[Qe]){const{manager:ee,promise:je}=this.eventManagers[Qe];return ee?Promise.resolve(ee):(te(je,"If manager is not set, promise should be"),je)}const je=this.initAndGetManager(ee);return this.eventManagers[Qe]={promise:je},je.catch((()=>{delete this.eventManagers[Qe]})),je}async initAndGetManager(ee){const Qe=await async function(ee){const Qe=await CM(ee),je=Fl().gapi;return Fe(je,ee,"internal-error"),Qe.open({where:document.body,url:sM(ee),messageHandlersFilter:je.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:IM,dontclear:!0},(Qe=>new Promise((async(je,le)=>{await Qe.restyle({setHideOnLeave:!1});const Me=ve(ee,"network-request-failed"),ae=Fl().setTimeout((()=>{le(Me)}),yM.get());function Re(){Fl().clearTimeout(ae),je(Qe)}Qe.ping(Re).then(Re,(()=>{le(Me)}))}))))}(ee),je=new gM(ee);return Qe.register("authEvent",(Qe=>{Fe(null===Qe||void 0===Qe?void 0:Qe.authEvent,ee,"invalid-auth-event");return{status:je.onEvent(Qe.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ee._key()]={manager:je},this.iframes[ee._key()]=Qe,je}_isIframeWebStorageSupported(ee,Qe){this.iframes[ee._key()].send(VM,{type:VM},(je=>{var le;const Me=null===(le=null===je||void 0===je?void 0:je[0])||void 0===le?void 0:le[VM];void 0!==Me&&Qe(!!Me),ce(ee,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ee){const Qe=ee._key();return this.originValidationPromises[Qe]||(this.originValidationPromises[Qe]=TM(ee)),this.originValidationPromises[Qe]}get _shouldInitProactively(){return pQ()||iQ()||mQ()}};class ZM{constructor(ee){this.factorId=ee}_process(ee,Qe,je){switch(Qe.type){case"enroll":return this._finalizeEnroll(ee,Qe.credential,je);case"signin":return this._finalizeSignIn(ee,Qe.credential);default:return ge("unexpected MultiFactorSessionType")}}}class DM extends ZM{constructor(ee){super("phone"),this.credential=ee}static _fromCredential(ee){return new DM(ee)}_finalizeEnroll(ee,Qe,je){return function(ee,Qe){return ye(ee,"POST","/v2/accounts/mfaEnrollment:finalize",Ce(ee,Qe))}(ee,{idToken:Qe,displayName:je,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ee,Qe){return function(ee,Qe){return ye(ee,"POST","/v2/accounts/mfaSignIn:finalize",Ce(ee,Qe))}(ee,{mfaPendingCredential:Qe,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class ea{constructor(){}static assertion(ee){return DM._fromCredential(ee)}}ea.FACTOR_ID="phone";class Qa{static assertionForEnrollment(ee,Qe){return ja._fromSecret(ee,Qe)}static assertionForSignIn(ee,Qe){return ja._fromEnrollmentId(ee,Qe)}static async generateSecret(ee){const Qe=ee;Fe("undefined"!==typeof Qe.auth,"internal-error");const je=await(le=Qe.auth,Me={idToken:Qe.credential,totpEnrollmentInfo:{}},ye(le,"POST","/v2/accounts/mfaEnrollment:start",Ce(le,Me)));var le,Me;return la._fromStartTotpMfaEnrollmentResponse(je,Qe.auth)}}Qa.FACTOR_ID="totp";class ja extends ZM{constructor(ee,Qe,je){super("totp"),this.otp=ee,this.enrollmentId=Qe,this.secret=je}static _fromSecret(ee,Qe){return new ja(Qe,void 0,ee)}static _fromEnrollmentId(ee,Qe){return new ja(Qe,ee)}async _finalizeEnroll(ee,Qe,je){return Fe("undefined"!==typeof this.secret,ee,"argument-error"),function(ee,Qe){return ye(ee,"POST","/v2/accounts/mfaEnrollment:finalize",Ce(ee,Qe))}(ee,{idToken:Qe,displayName:je,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ee,Qe){Fe(void 0!==this.enrollmentId&&void 0!==this.otp,ee,"argument-error");const je={verificationCode:this.otp};return function(ee,Qe){return ye(ee,"POST","/v2/accounts/mfaSignIn:finalize",Ce(ee,Qe))}(ee,{mfaPendingCredential:Qe,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:je})}}class la{constructor(ee,Qe,je,le,Me,ae,Re){this.sessionInfo=ae,this.auth=Re,this.secretKey=ee,this.hashingAlgorithm=Qe,this.codeLength=je,this.codeIntervalSeconds=le,this.enrollmentCompletionDeadline=Me}static _fromStartTotpMfaEnrollmentResponse(ee,Qe){return new la(ee.totpSessionInfo.sharedSecretKey,ee.totpSessionInfo.hashingAlgorithm,ee.totpSessionInfo.verificationCodeLength,ee.totpSessionInfo.periodSec,new Date(ee.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ee.totpSessionInfo.sessionInfo,Qe)}_makeTotpVerificationInfo(ee){return{sessionInfo:this.sessionInfo,verificationCode:ee}}generateQrCodeUrl(ee,Qe){var je;let le=!1;return(Ma(ee)||Ma(Qe))&&(le=!0),le&&(Ma(ee)&&(ee=(null===(je=this.auth.currentUser)||void 0===je?void 0:je.email)||"unknownuser"),Ma(Qe)&&(Qe=this.auth.name)),`otpauth://totp/${Qe}:${ee}?secret=${this.secretKey}&issuer=${Qe}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Ma(ee){return"undefined"===typeof ee||0===(null===ee||void 0===ee?void 0:ee.length)}var aa="@firebase/auth",Ra="0.23.2";class na{constructor(ee){this.auth=ee,this.internalListeners=new Map}getUid(){var ee;return this.assertAuthConfigured(),(null===(ee=this.auth.currentUser)||void 0===ee?void 0:ee.uid)||null}async getToken(ee){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ee)}}addAuthTokenListener(ee){if(this.assertAuthConfigured(),this.internalListeners.has(ee))return;const Qe=this.auth.onIdTokenChanged((Qe=>{ee((null===Qe||void 0===Qe?void 0:Qe.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ee,Qe),this.updateProactiveRefresh()}removeAuthTokenListener(ee){this.assertAuthConfigured();const Qe=this.internalListeners.get(ee);Qe&&(this.internalListeners.delete(ee),Qe(),this.updateProactiveRefresh())}assertAuthConfigured(){Fe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Ya=(0,le.B)("authIdTokenMaxAge")||300;let ra=null;const oa=ee=>async Qe=>{const je=Qe&&await Qe.getIdTokenResult(),le=je&&((new Date).getTime()-Date.parse(je.issuedAtTime))/1e3;if(le&&le>Ya)return;const Me=null===je||void 0===je?void 0:je.token;ra!==Me&&(ra=Me,await fetch(ee,{method:Me?"POST":"DELETE",headers:Me?{Authorization:`Bearer ${Me}`}:{}}))};function Ka(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Me.I)();const Qe=(0,Me.w)(ee,"auth");if(Qe.isInitialized())return Qe.getImmediate();const je=qQ(ee,{popupRedirectResolver:uM,persistence:[Cl,pl,vl]}),ae=(0,le.B)("authTokenSyncURL");if(ae){const ee=oa(ae);Ml(je,ee,(()=>ee(je.currentUser))),ll(je,(Qe=>ee(Qe)))}const Re=(0,le.A)("auth");return Re&&JQ(je,`http://${Re}`),je}var ia;ia="Browser",(0,Me.A)(new ne.f("auth",((ee,Qe)=>{let{options:je}=Qe;const le=ee.getProvider("app").getImmediate(),Me=ee.getProvider("heartbeat"),ae=ee.getProvider("app-check-internal"),{apiKey:Re,authDomain:ne}=le.options;Fe(Re&&!Re.includes(":"),"invalid-api-key",{appName:le.name});const Ye={apiKey:Re,authDomain:ne,clientPlatform:ia,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:cQ(ia)},re=new LQ(le,Me,ae,Ye);return function(ee,Qe){const je=(null===Qe||void 0===Qe?void 0:Qe.persistence)||[],le=(Array.isArray(je)?je:[je]).map(aQ);(null===Qe||void 0===Qe?void 0:Qe.errorMap)&&ee._updateErrorMap(Qe.errorMap),ee._initializeWithPersistence(le,null===Qe||void 0===Qe?void 0:Qe.popupRedirectResolver)}(re,je),re}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ee,Qe,je)=>{ee.getProvider("auth-internal").initialize()}))),(0,Me.A)(new ne.f("auth-internal",(ee=>(ee=>new na(ee))(TQ(ee.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Me.T)(aa,Ra,function(ee){switch(ee){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(ia)),(0,Me.T)(aa,Ra,"esm2017")}};Object.freeze(modules);for(const ee in modules)Object.freeze(modules[ee]);