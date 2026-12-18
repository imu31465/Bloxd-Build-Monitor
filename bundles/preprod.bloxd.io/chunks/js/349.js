/*! For license information please see wnn0nb.349.f466d0a7.chunk.js.LICENSE.txt */
export const id = 349;
export const ids = [349];
export const modules = {
    43649: (ee, Pe, Ne) => {
        Ne.r(Pe), Ne.d(Pe, {
          ActionCodeOperation: () => Re,
          ActionCodeURL: () => cP,
          AuthCredential: () => EP,
          AuthErrorCodes: () => He,
          EmailAuthCredential: () => CP,
          EmailAuthProvider: () => bP,
          FacebookAuthProvider: () => MN,
          FactorId: () => le,
          GithubAuthProvider: () => yN,
          GoogleAuthProvider: () => qN,
          OAuthCredential: () => IP,
          OAuthProvider: () => NN,
          OperationType: () => xe,
          PhoneAuthCredential: () => OP,
          PhoneAuthProvider: () => Pq,
          PhoneMultiFactorGenerator: () => ey,
          ProviderId: () => se,
          RecaptchaVerifier: () => IM,
          SAMLAuthProvider: () => tN,
          SignInMethod: () => Qe,
          TotpMultiFactorGenerator: () => Py,
          TotpSecret: () => My,
          TwitterAuthProvider: () => lN,
          applyActionCode: () => vN,
          beforeAuthStateChanged: () => qM,
          browserLocalPersistence: () => dM,
          browserPopupRedirectResolver: () => cq,
          browserSessionPersistence: () => FM,
          checkActionCode: () => pN,
          confirmPasswordReset: () => JN,
          connectAuthEmulator: () => nP,
          createUserWithEmailAndPassword: () => nN,
          debugErrorMap: () => me,
          deleteUser: () => sM,
          fetchSignInMethodsForEmail: () => oN,
          getAdditionalUserInfo: () => eM,
          getAuth: () => xy,
          getIdToken: () => Ce,
          getIdTokenResult: () => fe,
          getMultiFactorResolver: () => RM,
          getRedirectResult: () => Zq,
          inMemoryPersistence: () => tP,
          indexedDBLocalPersistence: () => wM,
          initializeAuth: () => AP,
          initializeRecaptchaConfig: () => NM,
          isSignInWithEmailLink: () => EN,
          linkWithCredential: () => SN,
          linkWithPhoneNumber: () => cM,
          linkWithPopup: () => xq,
          linkWithRedirect: () => Sq,
          multiFactor: () => hM,
          onAuthStateChanged: () => yM,
          onIdTokenChanged: () => MM,
          parseActionCodeURL: () => aP,
          prodErrorMap: () => he,
          reauthenticateWithCredential: () => ZN,
          reauthenticateWithPhoneNumber: () => aM,
          reauthenticateWithPopup: () => Qq,
          reauthenticateWithRedirect: () => Fq,
          reload: () => eP,
          sendEmailVerification: () => gN,
          sendPasswordResetEmail: () => DN,
          sendSignInLinkToEmail: () => wN,
          setPersistence: () => PM,
          signInAnonymously: () => RN,
          signInWithCredential: () => FN,
          signInWithCustomToken: () => jN,
          signInWithEmailAndPassword: () => UN,
          signInWithEmailLink: () => TN,
          signInWithPhoneNumber: () => OM,
          signInWithPopup: () => sq,
          signInWithRedirect: () => Vq,
          signOut: () => lM,
          unlink: () => uN,
          updateCurrentUser: () => tM,
          updateEmail: () => BN,
          updatePassword: () => CN,
          updatePhoneNumber: () => eq,
          updateProfile: () => rN,
          useDeviceLanguage: () => YM,
          verifyBeforeUpdateEmail: () => GN,
          verifyPasswordResetCode: () => AN
        });
        var Me = Ne(43632),
          qe = Ne(43619);

        function ye(ee, Pe) {
          var Ne = {};
          for (var Me in ee) Object.prototype.hasOwnProperty.call(ee, Me) && Pe.indexOf(Me) < 0 && (Ne[Me] = ee[Me]);
          if (null != ee && "function" === typeof Object.getOwnPropertySymbols) {
            var qe = 0;
            for (Me = Object.getOwnPropertySymbols(ee); qe < Me.length; qe++) Pe.indexOf(Me[qe]) < 0 && Object.prototype.propertyIsEnumerable.call(ee, Me[qe]) && (Ne[Me[qe]] = ee[Me[qe]])
          }
          return Ne
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Ye = Ne(43641),
          te = Ne(43626);
        const le = {
            PHONE: "phone",
            TOTP: "totp"
          },
          se = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Qe = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          xe = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          Re = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Le() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const me = function() {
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
          he = Le,
          ue = new Me.e("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          He = {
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
          Xe = new Ye.g("@firebase/auth");

        function de(ee) {
          if (Xe.logLevel <= Ye.e.ERROR) {
            for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
            Xe.error(`Auth (${qe.e}): ${ee}`, ...Ne)
          }
        }

        function Ve(ee) {
          for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
          throw je(ee, ...Ne)
        }

        function Fe(ee) {
          for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
          return je(ee, ...Ne)
        }

        function Se(ee, Pe, Ne) {
          const qe = Object.assign(Object.assign({}, he()), {
            [Pe]: Ne
          });
          return new Me.e("auth", "Firebase", qe).create(Pe, {
            appName: ee.name
          })
        }

        function Ze(ee, Pe, Ne) {
          if (!(Pe instanceof Ne)) throw Ne.name !== Pe.constructor.name && Ve(ee, "argument-error"), Se(ee, "argument-error", `Type of ${Pe.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function je(ee) {
          for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
          if ("string" !== typeof ee) {
            const Pe = Ne[0],
              Me = [...Ne.slice(1)];
            return Me[0] && (Me[0].appName = ee.name), ee._errorFactory.create(Pe, ...Me)
          }
          return ue.create(ee, ...Ne)
        }

        function Ke(ee, Pe) {
          if (!ee) {
            for (var Ne = arguments.length, Me = new Array(Ne > 2 ? Ne - 2 : 0), qe = 2; qe < Ne; qe++) Me[qe - 2] = arguments[qe];
            throw je(Pe, ...Me)
          }
        }

        function ze(ee) {
          const Pe = "INTERNAL ASSERTION FAILED: " + ee;
          throw de(Pe), new Error(Pe)
        }

        function We(ee, Pe) {
          ee || ze(Pe)
        }

        function ke() {
          var ee;
          return "undefined" !== typeof self && (null === (ee = self.location) || void 0 === ee ? void 0 : ee.href) || ""
        }

        function De() {
          return "http:" === Je() || "https:" === Je()
        }

        function Je() {
          var ee;
          return "undefined" !== typeof self && (null === (ee = self.location) || void 0 === ee ? void 0 : ee.protocol) || null
        }
        class ve {
          constructor(ee, Pe) {
            this.shortDelay = ee, this.longDelay = Pe, We(Pe > ee, "Short delay should be less than long delay!"), this.isMobile = (0, Me.T)() || (0, Me.U)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (De() || (0, Me.I)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function pe(ee, Pe) {
          We(ee.emulator, "Emulator should always be set here");
          const {
            url: Ne
          } = ee.emulator;
          return Pe ? `${Ne}${Pe.startsWith("/")?Pe.slice(1):Pe}` : Ne
        }
        class Ae {
          static initialize(ee, Pe, Ne) {
            this.fetchImpl = ee, Pe && (this.headersImpl = Pe), Ne && (this.responseImpl = Ne)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void ze("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void ze("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void ze("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const ne = {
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
          Ue = new ve(3e4, 6e4);

        function we(ee, Pe) {
          return ee.tenantId && !Pe.tenantId ? Object.assign(Object.assign({}, Pe), {
            tenantId: ee.tenantId
          }) : Pe
        }
        async function Ee(ee, Pe, Ne, qe) {
          return Te(ee, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let ye = {},
              Ye = {};
            qe && ("GET" === Pe ? Ye = qe : ye = {
              body: JSON.stringify(qe)
            });
            const te = (0, Me.ab)(Object.assign({
                key: ee.config.apiKey
              }, Ye)).slice(1),
              le = await ee._getAdditionalHeaders();
            return le["Content-Type"] = "application/json", ee.languageCode && (le["X-Firebase-Locale"] = ee.languageCode), Ae.fetch()(ge(ee, ee.config.apiHost, Ne, te), Object.assign({
              method: Pe,
              headers: le,
              referrerPolicy: "no-referrer"
            }, ye))
          }))
        }
        async function Te(ee, Pe, Ne) {
          ee._canInitEmulator = !1;
          const qe = Object.assign(Object.assign({}, ne), Pe);
          try {
            const Pe = new Ge(ee),
              Me = await Promise.race([Ne(), Pe.promise]);
            Pe.clearNetworkTimeout();
            const ye = await Me.json();
            if ("needConfirmation" in ye) throw re(ee, "account-exists-with-different-credential", ye);
            if (Me.ok && !("errorMessage" in ye)) return ye;
            {
              const Pe = Me.ok ? ye.errorMessage : ye.error.message,
                [Ne, Ye] = Pe.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Ne) throw re(ee, "credential-already-in-use", ye);
              if ("EMAIL_EXISTS" === Ne) throw re(ee, "email-already-in-use", ye);
              if ("USER_DISABLED" === Ne) throw re(ee, "user-disabled", ye);
              const te = qe[Ne] || Ne.toLowerCase().replace(/[_\s]+/g, "-");
              if (Ye) throw Se(ee, te, Ye);
              Ve(ee, te)
            }
          } catch (ye) {
            if (ye instanceof Me.f) throw ye;
            Ve(ee, "network-request-failed", {
              message: String(ye)
            })
          }
        }
        async function oe(ee, Pe, Ne, Me) {
          let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const ye = await Ee(ee, Pe, Ne, Me, qe);
          return "mfaPendingCredential" in ye && Ve(ee, "multi-factor-auth-required", {
            _serverResponse: ye
          }), ye
        }

        function ge(ee, Pe, Ne, Me) {
          const qe = `${Pe}${Ne}?${Me}`;
          return ee.config.emulator ? pe(ee.config, qe) : `${ee.config.apiScheme}://${qe}`
        }
        class Ge {
          constructor(ee) {
            this.auth = ee, this.timer = null, this.promise = new Promise(((ee, Pe) => {
              this.timer = setTimeout((() => Pe(Fe(this.auth, "network-request-failed"))), Ue.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function re(ee, Pe, Ne) {
          const Me = {
            appName: ee.name
          };
          Ne.email && (Me.email = Ne.email), Ne.phoneNumber && (Me.phoneNumber = Ne.phoneNumber);
          const qe = Fe(ee, Pe, Me);
          return qe.customData._tokenResponse = Ne, qe
        }

        function Be(ee) {
          if (ee) try {
            const Pe = new Date(Number(ee));
            if (!isNaN(Pe.getTime())) return Pe.toUTCString()
          } catch (Pe) {}
        }

        function Ce(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Me.D)(ee).getIdToken(Pe)
        }
        async function fe(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Ne = (0, Me.D)(ee),
            qe = await Ne.getIdToken(Pe),
            ye = ie(qe);
          Ke(ye && ye.exp && ye.auth_time && ye.iat, Ne.auth, "internal-error");
          const Ye = "object" === typeof ye.firebase ? ye.firebase : void 0,
            te = null === Ye || void 0 === Ye ? void 0 : Ye.sign_in_provider;
          return {
            claims: ye,
            token: qe,
            authTime: Be(Ie(ye.auth_time)),
            issuedAtTime: Be(Ie(ye.iat)),
            expirationTime: Be(Ie(ye.exp)),
            signInProvider: te || null,
            signInSecondFactor: (null === Ye || void 0 === Ye ? void 0 : Ye.sign_in_second_factor) || null
          }
        }

        function Ie(ee) {
          return 1e3 * Number(ee)
        }

        function ie(ee) {
          const [Pe, Ne, qe] = ee.split(".");
          if (void 0 === Pe || void 0 === Ne || void 0 === qe) return de("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ee = (0, Me.i)(Ne);
            return ee ? JSON.parse(ee) : (de("Failed to decode base64 JWT payload"), null)
          } catch (ye) {
            return de("Caught error parsing JWT payload as JSON", null === ye || void 0 === ye ? void 0 : ye.toString()), null
          }
        }
        async function Oe(ee, Pe) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Pe;
          try {
            return await Pe
          } catch (Ne) {
            throw Ne instanceof Me.f && function(ee) {
              let {
                code: Pe
              } = ee;
              return "auth/user-disabled" === Pe || "auth/user-token-expired" === Pe
            }(Ne) && ee.auth.currentUser === ee && await ee.auth.signOut(), Ne
          }
        }
        class ce {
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
            var Pe;
            if (ee) {
              const ee = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ee
            } {
              this.errorBackoff = 3e4;
              const ee = (null !== (Pe = this.user.stsTokenManager.expirationTime) && void 0 !== Pe ? Pe : 0) - Date.now() - 3e5;
              return Math.max(0, ee)
            }
          }
          schedule() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Pe = this.getInterval(ee);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Pe)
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
        class ae {
          constructor(ee, Pe) {
            this.createdAt = ee, this.lastLoginAt = Pe, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Be(this.lastLoginAt), this.creationTime = Be(this.createdAt)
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
        async function be(ee) {
          var Pe;
          const Ne = ee.auth,
            Me = await ee.getIdToken(),
            qe = await Oe(ee, async function(ee, Pe) {
              return Ee(ee, "POST", "/v1/accounts:lookup", Pe)
            }(Ne, {
              idToken: Me
            }));
          Ke(null === qe || void 0 === qe ? void 0 : qe.users.length, Ne, "internal-error");
          const Ye = qe.users[0];
          ee._notifyReloadListener(Ye);
          const te = (null === (Pe = Ye.providerUserInfo) || void 0 === Pe ? void 0 : Pe.length) ? Ye.providerUserInfo.map((ee => {
            var {
              providerId: Pe
            } = ee, Ne = ye(ee, ["providerId"]);
            return {
              providerId: Pe,
              uid: Ne.rawId || "",
              displayName: Ne.displayName || null,
              email: Ne.email || null,
              phoneNumber: Ne.phoneNumber || null,
              photoURL: Ne.photoUrl || null
            }
          })) : [];
          const le = (se = ee.providerData, Qe = te, [...se.filter((ee => !Qe.some((Pe => Pe.providerId === ee.providerId)))), ...Qe]);
          var se, Qe;
          const xe = ee.isAnonymous,
            Re = !(ee.email && Ye.passwordHash) && !(null === le || void 0 === le ? void 0 : le.length),
            Le = !!xe && Re,
            me = {
              uid: Ye.localId,
              displayName: Ye.displayName || null,
              photoURL: Ye.photoUrl || null,
              email: Ye.email || null,
              emailVerified: Ye.emailVerified || !1,
              phoneNumber: Ye.phoneNumber || null,
              tenantId: Ye.tenantId || null,
              providerData: le,
              metadata: new ae(Ye.createdAt, Ye.lastLoginAt),
              isAnonymous: Le
            };
          Object.assign(ee, me)
        }
        async function eP(ee) {
          const Pe = (0, Me.D)(ee);
          await be(Pe), await Pe.auth._persistUserIfCurrent(Pe), Pe.auth._notifyListenersIfCurrent(Pe)
        }
        class PP {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ee) {
            Ke(ee.idToken, "internal-error"), Ke("undefined" !== typeof ee.idToken, "internal-error"), Ke("undefined" !== typeof ee.refreshToken, "internal-error");
            const Pe = "expiresIn" in ee && "undefined" !== typeof ee.expiresIn ? Number(ee.expiresIn) : function(ee) {
              const Pe = ie(ee);
              return Ke(Pe, "internal-error"), Ke("undefined" !== typeof Pe.exp, "internal-error"), Ke("undefined" !== typeof Pe.iat, "internal-error"), Number(Pe.exp) - Number(Pe.iat)
            }(ee.idToken);
            this.updateTokensAndExpiration(ee.idToken, ee.refreshToken, Pe)
          }
          async getToken(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return Ke(!this.accessToken || this.refreshToken, ee, "user-token-expired"), Pe || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ee, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ee, Pe) {
            const {
              accessToken: Ne,
              refreshToken: qe,
              expiresIn: ye
            } = await async function(ee, Pe) {
              const Ne = await Te(ee, {}, (async () => {
                const Ne = (0, Me.ab)({
                    grant_type: "refresh_token",
                    refresh_token: Pe
                  }).slice(1),
                  {
                    tokenApiHost: qe,
                    apiKey: ye
                  } = ee.config,
                  Ye = ge(ee, qe, "/v1/token", `key=${ye}`),
                  te = await ee._getAdditionalHeaders();
                return te["Content-Type"] = "application/x-www-form-urlencoded", Ae.fetch()(Ye, {
                  method: "POST",
                  headers: te,
                  body: Ne
                })
              }));
              return {
                accessToken: Ne.access_token,
                expiresIn: Ne.expires_in,
                refreshToken: Ne.refresh_token
              }
            }(ee, Pe);
            this.updateTokensAndExpiration(Ne, qe, Number(ye))
          }
          updateTokensAndExpiration(ee, Pe, Ne) {
            this.refreshToken = Pe || null, this.accessToken = ee || null, this.expirationTime = Date.now() + 1e3 * Ne
          }
          static fromJSON(ee, Pe) {
            const {
              refreshToken: Ne,
              accessToken: Me,
              expirationTime: qe
            } = Pe, ye = new PP;
            return Ne && (Ke("string" === typeof Ne, "internal-error", {
              appName: ee
            }), ye.refreshToken = Ne), Me && (Ke("string" === typeof Me, "internal-error", {
              appName: ee
            }), ye.accessToken = Me), qe && (Ke("number" === typeof qe, "internal-error", {
              appName: ee
            }), ye.expirationTime = qe), ye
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
            return Object.assign(new PP, this.toJSON())
          }
          _performRefresh() {
            return ze("not implemented")
          }
        }

        function NP(ee, Pe) {
          Ke("string" === typeof ee || "undefined" === typeof ee, "internal-error", {
            appName: Pe
          })
        }
        class MP {
          constructor(ee) {
            var {
              uid: Pe,
              auth: Ne,
              stsTokenManager: Me
            } = ee, qe = ye(ee, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new ce(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Pe, this.auth = Ne, this.stsTokenManager = Me, this.accessToken = Me.accessToken, this.displayName = qe.displayName || null, this.email = qe.email || null, this.emailVerified = qe.emailVerified || !1, this.phoneNumber = qe.phoneNumber || null, this.photoURL = qe.photoURL || null, this.isAnonymous = qe.isAnonymous || !1, this.tenantId = qe.tenantId || null, this.providerData = qe.providerData ? [...qe.providerData] : [], this.metadata = new ae(qe.createdAt || void 0, qe.lastLoginAt || void 0)
          }
          async getIdToken(ee) {
            const Pe = await Oe(this, this.stsTokenManager.getToken(this.auth, ee));
            return Ke(Pe, this.auth, "internal-error"), this.accessToken !== Pe && (this.accessToken = Pe, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Pe
          }
          getIdTokenResult(ee) {
            return fe(this, ee)
          }
          reload() {
            return eP(this)
          }
          _assign(ee) {
            this !== ee && (Ke(this.uid === ee.uid, this.auth, "internal-error"), this.displayName = ee.displayName, this.photoURL = ee.photoURL, this.email = ee.email, this.emailVerified = ee.emailVerified, this.phoneNumber = ee.phoneNumber, this.isAnonymous = ee.isAnonymous, this.tenantId = ee.tenantId, this.providerData = ee.providerData.map((ee => Object.assign({}, ee))), this.metadata._copy(ee.metadata), this.stsTokenManager._assign(ee.stsTokenManager))
          }
          _clone(ee) {
            const Pe = new MP(Object.assign(Object.assign({}, this), {
              auth: ee,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Pe.metadata._copy(this.metadata), Pe
          }
          _onReload(ee) {
            Ke(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ee, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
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
            let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Ne = !1;
            ee.idToken && ee.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ee), Ne = !0), Pe && await be(this), await this.auth._persistUserIfCurrent(this), Ne && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ee = await this.getIdToken();
            return await Oe(this, async function(ee, Pe) {
              return Ee(ee, "POST", "/v1/accounts:delete", Pe)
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
          static _fromJSON(ee, Pe) {
            var Ne, Me, qe, ye, Ye, te, le, se;
            const Qe = null !== (Ne = Pe.displayName) && void 0 !== Ne ? Ne : void 0,
              xe = null !== (Me = Pe.email) && void 0 !== Me ? Me : void 0,
              Re = null !== (qe = Pe.phoneNumber) && void 0 !== qe ? qe : void 0,
              Le = null !== (ye = Pe.photoURL) && void 0 !== ye ? ye : void 0,
              me = null !== (Ye = Pe.tenantId) && void 0 !== Ye ? Ye : void 0,
              he = null !== (te = Pe._redirectEventId) && void 0 !== te ? te : void 0,
              ue = null !== (le = Pe.createdAt) && void 0 !== le ? le : void 0,
              He = null !== (se = Pe.lastLoginAt) && void 0 !== se ? se : void 0,
              {
                uid: Xe,
                emailVerified: de,
                isAnonymous: Ve,
                providerData: Fe,
                stsTokenManager: Se
              } = Pe;
            Ke(Xe && Se, ee, "internal-error");
            const Ze = PP.fromJSON(this.name, Se);
            Ke("string" === typeof Xe, ee, "internal-error"), NP(Qe, ee.name), NP(xe, ee.name), Ke("boolean" === typeof de, ee, "internal-error"), Ke("boolean" === typeof Ve, ee, "internal-error"), NP(Re, ee.name), NP(Le, ee.name), NP(me, ee.name), NP(he, ee.name), NP(ue, ee.name), NP(He, ee.name);
            const je = new MP({
              uid: Xe,
              auth: ee,
              email: xe,
              emailVerified: de,
              displayName: Qe,
              isAnonymous: Ve,
              photoURL: Le,
              phoneNumber: Re,
              tenantId: me,
              stsTokenManager: Ze,
              createdAt: ue,
              lastLoginAt: He
            });
            return Fe && Array.isArray(Fe) && (je.providerData = Fe.map((ee => Object.assign({}, ee)))), he && (je._redirectEventId = he), je
          }
          static async _fromIdTokenResponse(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Me = new PP;
            Me.updateFromServerResponse(Pe);
            const qe = new MP({
              uid: Pe.localId,
              auth: ee,
              stsTokenManager: Me,
              isAnonymous: Ne
            });
            return await be(qe), qe
          }
        }
        const qP = new Map;

        function yP(ee) {
          We(ee instanceof Function, "Expected a class definition");
          let Pe = qP.get(ee);
          return Pe ? (We(Pe instanceof ee, "Instance stored in cache mismatched with class"), Pe) : (Pe = new ee, qP.set(ee, Pe), Pe)
        }
        class YP {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ee, Pe) {
            this.storage[ee] = Pe
          }
          async _get(ee) {
            const Pe = this.storage[ee];
            return void 0 === Pe ? null : Pe
          }
          async _remove(ee) {
            delete this.storage[ee]
          }
          _addListener(ee, Pe) {}
          _removeListener(ee, Pe) {}
        }
        YP.type = "NONE";
        const tP = YP;

        function lP(ee, Pe, Ne) {
          return `firebase:${ee}:${Pe}:${Ne}`
        }
        class sP {
          constructor(ee, Pe, Ne) {
            this.persistence = ee, this.auth = Pe, this.userKey = Ne;
            const {
              config: Me,
              name: qe
            } = this.auth;
            this.fullUserKey = lP(this.userKey, Me.apiKey, qe), this.fullPersistenceKey = lP("persistence", Me.apiKey, qe), this.boundEventHandler = Pe._onStorageEvent.bind(Pe), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ee) {
            return this.persistence._set(this.fullUserKey, ee.toJSON())
          }
          async getCurrentUser() {
            const ee = await this.persistence._get(this.fullUserKey);
            return ee ? MP._fromJSON(this.auth, ee) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ee) {
            if (this.persistence === ee) return;
            const Pe = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ee, Pe ? this.setCurrentUser(Pe) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Pe.length) return new sP(yP(tP), ee, Ne);
            const Me = (await Promise.all(Pe.map((async ee => {
              if (await ee._isAvailable()) return ee
            })))).filter((ee => ee));
            let qe = Me[0] || yP(tP);
            const ye = lP(Ne, ee.config.apiKey, ee.name);
            let Ye = null;
            for (const se of Pe) try {
              const Pe = await se._get(ye);
              if (Pe) {
                const Ne = MP._fromJSON(ee, Pe);
                se !== qe && (Ye = Ne), qe = se;
                break
              }
            } catch (le) {}
            const te = Me.filter((ee => ee._shouldAllowMigration));
            return qe._shouldAllowMigration && te.length ? (qe = te[0], Ye && await qe._set(ye, Ye.toJSON()), await Promise.all(Pe.map((async ee => {
              if (ee !== qe) try {
                await ee._remove(ye)
              } catch (le) {}
            }))), new sP(qe, ee, Ne)) : new sP(qe, ee, Ne)
          }
        }

        function QP(ee) {
          const Pe = ee.toLowerCase();
          if (Pe.includes("opera/") || Pe.includes("opr/") || Pe.includes("opios/")) return "Opera";
          if (mP(Pe)) return "IEMobile";
          if (Pe.includes("msie") || Pe.includes("trident/")) return "IE";
          if (Pe.includes("edge/")) return "Edge";
          if (xP(Pe)) return "Firefox";
          if (Pe.includes("silk/")) return "Silk";
          if (uP(Pe)) return "Blackberry";
          if (HP(Pe)) return "Webos";
          if (RP(Pe)) return "Safari";
          if ((Pe.includes("chrome/") || LP(Pe)) && !Pe.includes("edge/")) return "Chrome";
          if (hP(Pe)) return "Android";
          {
            const Pe = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Ne = ee.match(Pe);
            if (2 === (null === Ne || void 0 === Ne ? void 0 : Ne.length)) return Ne[1]
          }
          return "Other"
        }

        function xP() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.G)();
          return /firefox\//i.test(ee)
        }

        function RP() {
          const ee = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.G)()).toLowerCase();
          return ee.includes("safari/") && !ee.includes("chrome/") && !ee.includes("crios/") && !ee.includes("android")
        }

        function LP() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.G)();
          return /crios\//i.test(ee)
        }

        function mP() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.G)();
          return /iemobile/i.test(ee)
        }

        function hP() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.G)();
          return /android/i.test(ee)
        }

        function uP() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.G)();
          return /blackberry/i.test(ee)
        }

        function HP() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.G)();
          return /webos/i.test(ee)
        }

        function XP() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.G)();
          return /iphone|ipad|ipod/i.test(ee) || /macintosh/i.test(ee) && /mobile/i.test(ee)
        }

        function dP() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.G)();
          return XP(ee) || hP(ee) || HP(ee) || uP(ee) || /windows phone/i.test(ee) || mP(ee)
        }

        function VP(ee) {
          let Pe, Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ee) {
            case "Browser":
              Pe = QP((0, Me.G)());
              break;
            case "Worker":
              Pe = `${QP((0,Me.G)())}-${ee}`;
              break;
            default:
              Pe = ee
          }
          const ye = Ne.length ? Ne.join(",") : "FirebaseCore-web";
          return `${Pe}/JsCore/${qe.e}/${ye}`
        }
        async function FP(ee, Pe) {
          return Ee(ee, "GET", "/v2/recaptchaConfig", we(ee, Pe))
        }

        function SP(ee) {
          return void 0 !== ee && void 0 !== ee.getResponse
        }

        function ZP(ee) {
          return void 0 !== ee && void 0 !== ee.enterprise
        }
        class jP {
          constructor(ee) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ee.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ee.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ee.recaptchaEnforcementState.some((ee => "EMAIL_PASSWORD_PROVIDER" === ee.provider && "OFF" !== ee.enforcementState))
          }
        }

        function KP(ee) {
          return new Promise(((Pe, Ne) => {
            const Me = document.createElement("script");
            Me.setAttribute("src", ee), Me.onload = Pe, Me.onerror = ee => {
                const Pe = Fe("internal-error");
                Pe.customData = ee, Ne(Pe)
              }, Me.type = "text/javascript", Me.charset = "UTF-8",
              function() {
                var ee, Pe;
                return null !== (Pe = null === (ee = document.getElementsByTagName("head")) || void 0 === ee ? void 0 : ee[0]) && void 0 !== Pe ? Pe : document
              }().appendChild(Me)
          }))
        }

        function zP(ee) {
          return `__${ee}${Math.floor(1e6*Math.random())}`
        }
        class WP {
          constructor(ee) {
            this.type = "recaptcha-enterprise", this.auth = vP(ee)
          }
          async verify() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Ne(Pe, Ne, Me) {
              const qe = window.grecaptcha;
              ZP(qe) ? qe.enterprise.ready((() => {
                qe.enterprise.execute(Pe, {
                  action: ee
                }).then((ee => {
                  Ne(ee)
                })).catch((() => {
                  Ne("NO_RECAPTCHA")
                }))
              })) : Me(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ee, Me) => {
              (async function(ee) {
                if (!Pe) {
                  if (null == ee.tenantId && null != ee._agentRecaptchaConfig) return ee._agentRecaptchaConfig.siteKey;
                  if (null != ee.tenantId && void 0 !== ee._tenantRecaptchaConfigs[ee.tenantId]) return ee._tenantRecaptchaConfigs[ee.tenantId].siteKey
                }
                return new Promise((async (Pe, Ne) => {
                  FP(ee, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Me => {
                    if (void 0 !== Me.recaptchaKey) {
                      const Ne = new jP(Me);
                      return null == ee.tenantId ? ee._agentRecaptchaConfig = Ne : ee._tenantRecaptchaConfigs[ee.tenantId] = Ne, Pe(Ne.siteKey)
                    }
                    Ne(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ee => {
                    Ne(ee)
                  }))
                }))
              })(this.auth).then((qe => {
                if (!Pe && ZP(window.grecaptcha)) Ne(qe, ee, Me);
                else {
                  if ("undefined" === typeof window) return void Me(new Error("RecaptchaVerifier is only supported in browser"));
                  KP("https://www.google.com/recaptcha/enterprise.js?render=" + qe).then((() => {
                    Ne(qe, ee, Me)
                  })).catch((ee => {
                    Me(ee)
                  }))
                }
              })).catch((ee => {
                Me(ee)
              }))
            }))
          }
        }
        async function kP(ee, Pe, Ne) {
          let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const qe = new WP(ee);
          let ye;
          try {
            ye = await qe.verify(Ne)
          } catch (te) {
            ye = await qe.verify(Ne, !0)
          }
          const Ye = Object.assign({}, Pe);
          return Me ? Object.assign(Ye, {
            captchaResp: ye
          }) : Object.assign(Ye, {
            captchaResponse: ye
          }), Object.assign(Ye, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Ye, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Ye
        }
        class DP {
          constructor(ee) {
            this.auth = ee, this.queue = []
          }
          pushCallback(ee, Pe) {
            const Ne = Pe => new Promise(((Ne, Me) => {
              try {
                Ne(ee(Pe))
              } catch (qe) {
                Me(qe)
              }
            }));
            Ne.onAbort = Pe, this.queue.push(Ne);
            const Me = this.queue.length - 1;
            return () => {
              this.queue[Me] = () => Promise.resolve()
            }
          }
          async runMiddleware(ee) {
            if (this.auth.currentUser === ee) return;
            const Pe = [];
            try {
              for (const Ne of this.queue) await Ne(ee), Ne.onAbort && Pe.push(Ne.onAbort)
            } catch (Ne) {
              Pe.reverse();
              for (const ee of Pe) try {
                ee()
              } catch (Me) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Ne || void 0 === Ne ? void 0 : Ne.message
              })
            }
          }
        }
        class JP {
          constructor(ee, Pe, Ne, Me) {
            this.app = ee, this.heartbeatServiceProvider = Pe, this.appCheckServiceProvider = Ne, this.config = Me, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new pP(this), this.idTokenSubscription = new pP(this), this.beforeStateQueue = new DP(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = ue, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ee.name, this.clientVersion = Me.sdkClientVersion
          }
          _initializeWithPersistence(ee, Pe) {
            return Pe && (this._popupRedirectResolver = yP(Pe)), this._initializationPromise = this.queue((async () => {
              var Ne, Me;
              if (!this._deleted && (this.persistenceManager = await sP.create(this, ee), !this._deleted)) {
                if (null === (Ne = this._popupRedirectResolver) || void 0 === Ne ? void 0 : Ne._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (qe) {}
                await this.initializeCurrentUser(Pe), this.lastNotifiedUid = (null === (Me = this.currentUser) || void 0 === Me ? void 0 : Me.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ee = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ee ? this.currentUser && ee && this.currentUser.uid === ee.uid ? (this._currentUser._assign(ee), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ee, !0) : void 0
          }
          async initializeCurrentUser(ee) {
            var Pe;
            const Ne = await this.assertedPersistence.getCurrentUser();
            let Me = Ne,
              qe = !1;
            if (ee && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Ne = null === (Pe = this.redirectUser) || void 0 === Pe ? void 0 : Pe._redirectEventId,
                ye = null === Me || void 0 === Me ? void 0 : Me._redirectEventId,
                Ye = await this.tryRedirectSignIn(ee);
              Ne && Ne !== ye || !(null === Ye || void 0 === Ye ? void 0 : Ye.user) || (Me = Ye.user, qe = !0)
            }
            if (!Me) return this.directlySetCurrentUser(null);
            if (!Me._redirectEventId) {
              if (qe) try {
                await this.beforeStateQueue.runMiddleware(Me)
              } catch (ye) {
                Me = Ne, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(ye)))
              }
              return Me ? this.reloadAndSetCurrentUserOrClear(Me) : this.directlySetCurrentUser(null)
            }
            return Ke(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Me._redirectEventId ? this.directlySetCurrentUser(Me) : this.reloadAndSetCurrentUserOrClear(Me)
          }
          async tryRedirectSignIn(ee) {
            let Pe = null;
            try {
              Pe = await this._popupRedirectResolver._completeRedirectFn(this, ee, !0)
            } catch (Ne) {
              await this._setRedirectUser(null)
            }
            return Pe
          }
          async reloadAndSetCurrentUserOrClear(ee) {
            try {
              await be(ee)
            } catch (Pe) {
              if ("auth/network-request-failed" !== (null === Pe || void 0 === Pe ? void 0 : Pe.code)) return this.directlySetCurrentUser(null)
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
            const Pe = ee ? (0, Me.D)(ee) : null;
            return Pe && Ke(Pe.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Pe && Pe._clone(this))
          }
          async _updateCurrentUser(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ee && Ke(this.tenantId === ee.tenantId, this, "tenant-id-mismatch"), Pe || await this.beforeStateQueue.runMiddleware(ee), this.queue((async () => {
              await this.directlySetCurrentUser(ee), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ee) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(yP(ee))
            }))
          }
          async initializeRecaptchaConfig() {
            const ee = await FP(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Pe = new jP(ee);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Pe : this._tenantRecaptchaConfigs[this.tenantId] = Pe, Pe.emailPasswordEnabled) {
              new WP(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ee) {
            this._errorFactory = new Me.e("auth", "Firebase", ee())
          }
          onAuthStateChanged(ee, Pe, Ne) {
            return this.registerStateListener(this.authStateSubscription, ee, Pe, Ne)
          }
          beforeAuthStateChanged(ee, Pe) {
            return this.beforeStateQueue.pushCallback(ee, Pe)
          }
          onIdTokenChanged(ee, Pe, Ne) {
            return this.registerStateListener(this.idTokenSubscription, ee, Pe, Ne)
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
          async _setRedirectUser(ee, Pe) {
            const Ne = await this.getOrInitRedirectPersistenceManager(Pe);
            return null === ee ? Ne.removeCurrentUser() : Ne.setCurrentUser(ee)
          }
          async getOrInitRedirectPersistenceManager(ee) {
            if (!this.redirectPersistenceManager) {
              const Pe = ee && yP(ee) || this._popupRedirectResolver;
              Ke(Pe, this, "argument-error"), this.redirectPersistenceManager = await sP.create(this, [yP(Pe._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ee) {
            var Pe, Ne;
            return this._isInitialized && await this.queue((async () => {})), (null === (Pe = this._currentUser) || void 0 === Pe ? void 0 : Pe._redirectEventId) === ee ? this._currentUser : (null === (Ne = this.redirectUser) || void 0 === Ne ? void 0 : Ne._redirectEventId) === ee ? this.redirectUser : null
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
            var ee, Pe;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Ne = null !== (Pe = null === (ee = this.currentUser) || void 0 === ee ? void 0 : ee.uid) && void 0 !== Pe ? Pe : null;
            this.lastNotifiedUid !== Ne && (this.lastNotifiedUid = Ne, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ee, Pe, Ne, Me) {
            if (this._deleted) return () => {};
            const qe = "function" === typeof Pe ? Pe : Pe.next.bind(Pe),
              ye = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return Ke(ye, this, "internal-error"), ye.then((() => qe(this.currentUser))), "function" === typeof Pe ? ee.addObserver(Pe, Ne, Me) : ee.addObserver(Pe)
          }
          async directlySetCurrentUser(ee) {
            this.currentUser && this.currentUser !== ee && this._currentUser._stopProactiveRefresh(), ee && this.isProactiveRefreshEnabled && ee._startProactiveRefresh(), this.currentUser = ee, ee ? await this.assertedPersistence.setCurrentUser(ee) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ee) {
            return this.operations = this.operations.then(ee, ee), this.operations
          }
          get assertedPersistence() {
            return Ke(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ee) {
            ee && !this.frameworks.includes(ee) && (this.frameworks.push(ee), this.frameworks.sort(), this.clientVersion = VP(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ee;
            const Pe = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Pe["X-Firebase-gmpid"] = this.app.options.appId);
            const Ne = await (null === (ee = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ee ? void 0 : ee.getHeartbeatsHeader());
            Ne && (Pe["X-Firebase-Client"] = Ne);
            const Me = await this._getAppCheckToken();
            return Me && (Pe["X-Firebase-AppCheck"] = Me), Pe
          }
          async _getAppCheckToken() {
            var ee;
            const Pe = await (null === (ee = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ee ? void 0 : ee.getToken());
            return (null === Pe || void 0 === Pe ? void 0 : Pe.error) && function(ee) {
              if (Xe.logLevel <= Ye.e.WARN) {
                for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
                Xe.warn(`Auth (${qe.e}): ${ee}`, ...Ne)
              }
            }(`Error while retrieving App Check token: ${Pe.error}`), null === Pe || void 0 === Pe ? void 0 : Pe.token
          }
        }

        function vP(ee) {
          return (0, Me.D)(ee)
        }
        class pP {
          constructor(ee) {
            this.auth = ee, this.observer = null, this.addObserver = (0, Me.o)((ee => this.observer = ee))
          }
          get next() {
            return Ke(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function AP(ee, Pe) {
          const Ne = (0, qe.u)(ee, "auth");
          if (Ne.isInitialized()) {
            const ee = Ne.getImmediate(),
              qe = Ne.getOptions();
            if ((0, Me.r)(qe, null !== Pe && void 0 !== Pe ? Pe : {})) return ee;
            Ve(ee, "already-initialized")
          }
          return Ne.initialize({
            options: Pe
          })
        }

        function nP(ee, Pe, Ne) {
          const Me = vP(ee);
          Ke(Me._canInitEmulator, Me, "emulator-config-failed"), Ke(/^https?:\/\//.test(Pe), Me, "invalid-emulator-scheme");
          const qe = !!(null === Ne || void 0 === Ne ? void 0 : Ne.disableWarnings),
            ye = UP(Pe),
            {
              host: Ye,
              port: te
            } = function(ee) {
              const Pe = UP(ee),
                Ne = /(\/\/)?([^?#/]+)/.exec(ee.substr(Pe.length));
              if (!Ne) return {
                host: "",
                port: null
              };
              const Me = Ne[2].split("@").pop() || "",
                qe = /^(\[[^\]]+\])(:|$)/.exec(Me);
              if (qe) {
                const ee = qe[1];
                return {
                  host: ee,
                  port: wP(Me.substr(ee.length + 1))
                }
              } {
                const [ee, Pe] = Me.split(":");
                return {
                  host: ee,
                  port: wP(Pe)
                }
              }
            }(Pe),
            le = null === te ? "" : `:${te}`;
          Me.config.emulator = {
            url: `${ye}//${Ye}${le}/`
          }, Me.settings.appVerificationDisabledForTesting = !0, Me.emulatorConfig = Object.freeze({
            host: Ye,
            port: te,
            protocol: ye.replace(":", ""),
            options: Object.freeze({
              disableWarnings: qe
            })
          }), qe || function() {
            function ee() {
              const ee = document.createElement("p"),
                Pe = ee.style;
              ee.innerText = "Running in emulator mode. Do not use with production credentials.", Pe.position = "fixed", Pe.width = "100%", Pe.backgroundColor = "#ffffff", Pe.border = ".1em solid #000000", Pe.color = "#b50000", Pe.bottom = "0px", Pe.left = "0px", Pe.margin = "0px", Pe.zIndex = "10000", Pe.textAlign = "center", ee.classList.add("firebase-emulator-warning"), document.body.appendChild(ee)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ee) : ee())
          }()
        }

        function UP(ee) {
          const Pe = ee.indexOf(":");
          return Pe < 0 ? "" : ee.substr(0, Pe + 1)
        }

        function wP(ee) {
          if (!ee) return null;
          const Pe = Number(ee);
          return isNaN(Pe) ? null : Pe
        }
        class EP {
          constructor(ee, Pe) {
            this.providerId = ee, this.signInMethod = Pe
          }
          toJSON() {
            return ze("not implemented")
          }
          _getIdTokenResponse(ee) {
            return ze("not implemented")
          }
          _linkToIdToken(ee, Pe) {
            return ze("not implemented")
          }
          _getReauthenticationResolver(ee) {
            return ze("not implemented")
          }
        }
        async function TP(ee, Pe) {
          return Ee(ee, "POST", "/v1/accounts:resetPassword", we(ee, Pe))
        }
        async function oP(ee, Pe) {
          return Ee(ee, "POST", "/v1/accounts:update", Pe)
        }
        async function gP(ee, Pe) {
          return oe(ee, "POST", "/v1/accounts:signInWithPassword", we(ee, Pe))
        }
        async function GP(ee, Pe) {
          return Ee(ee, "POST", "/v1/accounts:sendOobCode", we(ee, Pe))
        }
        async function rP(ee, Pe) {
          return GP(ee, Pe)
        }
        async function BP(ee, Pe) {
          return GP(ee, Pe)
        }
        class CP extends EP {
          constructor(ee, Pe, Ne) {
            let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Ne), this._email = ee, this._password = Pe, this._tenantId = Me
          }
          static _fromEmailAndPassword(ee, Pe) {
            return new CP(ee, Pe, "password")
          }
          static _fromEmailAndCode(ee, Pe) {
            return new CP(ee, Pe, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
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
            const Pe = "string" === typeof ee ? JSON.parse(ee) : ee;
            if ((null === Pe || void 0 === Pe ? void 0 : Pe.email) && (null === Pe || void 0 === Pe ? void 0 : Pe.password)) {
              if ("password" === Pe.signInMethod) return this._fromEmailAndPassword(Pe.email, Pe.password);
              if ("emailLink" === Pe.signInMethod) return this._fromEmailAndCode(Pe.email, Pe.password, Pe.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ee) {
            var Pe;
            switch (this.signInMethod) {
              case "password":
                const Ne = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Pe = ee._getRecaptchaConfig()) || void 0 === Pe ? void 0 : Pe.emailPasswordEnabled) {
                  const Pe = await kP(ee, Ne, "signInWithPassword");
                  return gP(ee, Pe)
                }
                return gP(ee, Ne).catch((async Pe => {
                  if ("auth/missing-recaptcha-token" === Pe.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Pe = await kP(ee, Ne, "signInWithPassword");
                    return gP(ee, Pe)
                  }
                  return Promise.reject(Pe)
                }));
              case "emailLink":
                return async function(ee, Pe) {
                  return oe(ee, "POST", "/v1/accounts:signInWithEmailLink", we(ee, Pe))
                }(ee, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Ve(ee, "internal-error")
            }
          }
          async _linkToIdToken(ee, Pe) {
            switch (this.signInMethod) {
              case "password":
                return oP(ee, {
                  idToken: Pe,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ee, Pe) {
                  return oe(ee, "POST", "/v1/accounts:signInWithEmailLink", we(ee, Pe))
                }(ee, {
                  idToken: Pe,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Ve(ee, "internal-error")
            }
          }
          _getReauthenticationResolver(ee) {
            return this._getIdTokenResponse(ee)
          }
        }
        async function fP(ee, Pe) {
          return oe(ee, "POST", "/v1/accounts:signInWithIdp", we(ee, Pe))
        }
        class IP extends EP {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ee) {
            const Pe = new IP(ee.providerId, ee.signInMethod);
            return ee.idToken || ee.accessToken ? (ee.idToken && (Pe.idToken = ee.idToken), ee.accessToken && (Pe.accessToken = ee.accessToken), ee.nonce && !ee.pendingToken && (Pe.nonce = ee.nonce), ee.pendingToken && (Pe.pendingToken = ee.pendingToken)) : ee.oauthToken && ee.oauthTokenSecret ? (Pe.accessToken = ee.oauthToken, Pe.secret = ee.oauthTokenSecret) : Ve("argument-error"), Pe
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
            const Pe = "string" === typeof ee ? JSON.parse(ee) : ee,
              {
                providerId: Ne,
                signInMethod: Me
              } = Pe,
              qe = ye(Pe, ["providerId", "signInMethod"]);
            if (!Ne || !Me) return null;
            const Ye = new IP(Ne, Me);
            return Ye.idToken = qe.idToken || void 0, Ye.accessToken = qe.accessToken || void 0, Ye.secret = qe.secret, Ye.nonce = qe.nonce, Ye.pendingToken = qe.pendingToken || null, Ye
          }
          _getIdTokenResponse(ee) {
            return fP(ee, this.buildRequest())
          }
          _linkToIdToken(ee, Pe) {
            const Ne = this.buildRequest();
            return Ne.idToken = Pe, fP(ee, Ne)
          }
          _getReauthenticationResolver(ee) {
            const Pe = this.buildRequest();
            return Pe.autoCreate = !1, fP(ee, Pe)
          }
          buildRequest() {
            const ee = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ee.pendingToken = this.pendingToken;
            else {
              const Pe = {};
              this.idToken && (Pe.id_token = this.idToken), this.accessToken && (Pe.access_token = this.accessToken), this.secret && (Pe.oauth_token_secret = this.secret), Pe.providerId = this.providerId, this.nonce && !this.pendingToken && (Pe.nonce = this.nonce), ee.postBody = (0, Me.ab)(Pe)
            }
            return ee
          }
        }
        const iP = {
          USER_NOT_FOUND: "user-not-found"
        };
        class OP extends EP {
          constructor(ee) {
            super("phone", "phone"), this.params = ee
          }
          static _fromVerification(ee, Pe) {
            return new OP({
              verificationId: ee,
              verificationCode: Pe
            })
          }
          static _fromTokenResponse(ee, Pe) {
            return new OP({
              phoneNumber: ee,
              temporaryProof: Pe
            })
          }
          _getIdTokenResponse(ee) {
            return async function(ee, Pe) {
              return oe(ee, "POST", "/v1/accounts:signInWithPhoneNumber", we(ee, Pe))
            }(ee, this._makeVerificationRequest())
          }
          _linkToIdToken(ee, Pe) {
            return async function(ee, Pe) {
              const Ne = await oe(ee, "POST", "/v1/accounts:signInWithPhoneNumber", we(ee, Pe));
              if (Ne.temporaryProof) throw re(ee, "account-exists-with-different-credential", Ne);
              return Ne
            }(ee, Object.assign({
              idToken: Pe
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ee) {
            return async function(ee, Pe) {
              return oe(ee, "POST", "/v1/accounts:signInWithPhoneNumber", we(ee, Object.assign(Object.assign({}, Pe), {
                operation: "REAUTH"
              })), iP)
            }(ee, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ee,
              phoneNumber: Pe,
              verificationId: Ne,
              verificationCode: Me
            } = this.params;
            return ee && Pe ? {
              temporaryProof: ee,
              phoneNumber: Pe
            } : {
              sessionInfo: Ne,
              code: Me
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
              verificationId: Pe,
              verificationCode: Ne,
              phoneNumber: Me,
              temporaryProof: qe
            } = ee;
            return Ne || Pe || Me || qe ? new OP({
              verificationId: Pe,
              verificationCode: Ne,
              phoneNumber: Me,
              temporaryProof: qe
            }) : null
          }
        }
        class cP {
          constructor(ee) {
            var Pe, Ne, qe, ye, Ye, te;
            const le = (0, Me.Y)((0, Me.t)(ee)),
              se = null !== (Pe = le.apiKey) && void 0 !== Pe ? Pe : null,
              Qe = null !== (Ne = le.oobCode) && void 0 !== Ne ? Ne : null,
              xe = function(ee) {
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
              }(null !== (qe = le.mode) && void 0 !== qe ? qe : null);
            Ke(se && Qe && xe, "argument-error"), this.apiKey = se, this.operation = xe, this.code = Qe, this.continueUrl = null !== (ye = le.continueUrl) && void 0 !== ye ? ye : null, this.languageCode = null !== (Ye = le.languageCode) && void 0 !== Ye ? Ye : null, this.tenantId = null !== (te = le.tenantId) && void 0 !== te ? te : null
          }
          static parseLink(ee) {
            const Pe = function(ee) {
              const Pe = (0, Me.Y)((0, Me.t)(ee)).link,
                Ne = Pe ? (0, Me.Y)((0, Me.t)(Pe)).deep_link_id : null,
                qe = (0, Me.Y)((0, Me.t)(ee)).deep_link_id;
              return (qe ? (0, Me.Y)((0, Me.t)(qe)).link : null) || qe || Ne || Pe || ee
            }(ee);
            try {
              return new cP(Pe)
            } catch (Ne) {
              return null
            }
          }
        }

        function aP(ee) {
          return cP.parseLink(ee)
        }
        class bP {
          constructor() {
            this.providerId = bP.PROVIDER_ID
          }
          static credential(ee, Pe) {
            return CP._fromEmailAndPassword(ee, Pe)
          }
          static credentialWithLink(ee, Pe) {
            const Ne = cP.parseLink(Pe);
            return Ke(Ne, "argument-error"), CP._fromEmailAndCode(ee, Ne.code, Ne.tenantId)
          }
        }
        bP.PROVIDER_ID = "password", bP.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", bP.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class eN {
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
        class PN extends eN {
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
        class NN extends PN {
          static credentialFromJSON(ee) {
            const Pe = "string" === typeof ee ? JSON.parse(ee) : ee;
            return Ke("providerId" in Pe && "signInMethod" in Pe, "argument-error"), IP._fromParams(Pe)
          }
          credential(ee) {
            return this._credential(Object.assign(Object.assign({}, ee), {
              nonce: ee.rawNonce
            }))
          }
          _credential(ee) {
            return Ke(ee.idToken || ee.accessToken, "argument-error"), IP._fromParams(Object.assign(Object.assign({}, ee), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ee) {
            return NN.oauthCredentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return NN.oauthCredentialFromTaggedObject(ee.customData || {})
          }
          static oauthCredentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Pe
            } = ee;
            if (!Pe) return null;
            const {
              oauthIdToken: Ne,
              oauthAccessToken: Me,
              oauthTokenSecret: qe,
              pendingToken: ye,
              nonce: Ye,
              providerId: te
            } = Pe;
            if (!Me && !qe && !Ne && !ye) return null;
            if (!te) return null;
            try {
              return new NN(te)._credential({
                idToken: Ne,
                accessToken: Me,
                nonce: Ye,
                pendingToken: ye
              })
            } catch (le) {
              return null
            }
          }
        }
        class MN extends PN {
          constructor() {
            super("facebook.com")
          }
          static credential(ee) {
            return IP._fromParams({
              providerId: MN.PROVIDER_ID,
              signInMethod: MN.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ee
            })
          }
          static credentialFromResult(ee) {
            return MN.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return MN.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Pe
            } = ee;
            if (!Pe || !("oauthAccessToken" in Pe)) return null;
            if (!Pe.oauthAccessToken) return null;
            try {
              return MN.credential(Pe.oauthAccessToken)
            } catch (Ne) {
              return null
            }
          }
        }
        MN.FACEBOOK_SIGN_IN_METHOD = "facebook.com", MN.PROVIDER_ID = "facebook.com";
        class qN extends PN {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ee, Pe) {
            return IP._fromParams({
              providerId: qN.PROVIDER_ID,
              signInMethod: qN.GOOGLE_SIGN_IN_METHOD,
              idToken: ee,
              accessToken: Pe
            })
          }
          static credentialFromResult(ee) {
            return qN.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return qN.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Pe
            } = ee;
            if (!Pe) return null;
            const {
              oauthIdToken: Ne,
              oauthAccessToken: Me
            } = Pe;
            if (!Ne && !Me) return null;
            try {
              return qN.credential(Ne, Me)
            } catch (qe) {
              return null
            }
          }
        }
        qN.GOOGLE_SIGN_IN_METHOD = "google.com", qN.PROVIDER_ID = "google.com";
        class yN extends PN {
          constructor() {
            super("github.com")
          }
          static credential(ee) {
            return IP._fromParams({
              providerId: yN.PROVIDER_ID,
              signInMethod: yN.GITHUB_SIGN_IN_METHOD,
              accessToken: ee
            })
          }
          static credentialFromResult(ee) {
            return yN.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return yN.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Pe
            } = ee;
            if (!Pe || !("oauthAccessToken" in Pe)) return null;
            if (!Pe.oauthAccessToken) return null;
            try {
              return yN.credential(Pe.oauthAccessToken)
            } catch (Ne) {
              return null
            }
          }
        }
        yN.GITHUB_SIGN_IN_METHOD = "github.com", yN.PROVIDER_ID = "github.com";
        class YN extends EP {
          constructor(ee, Pe) {
            super(ee, ee), this.pendingToken = Pe
          }
          _getIdTokenResponse(ee) {
            return fP(ee, this.buildRequest())
          }
          _linkToIdToken(ee, Pe) {
            const Ne = this.buildRequest();
            return Ne.idToken = Pe, fP(ee, Ne)
          }
          _getReauthenticationResolver(ee) {
            const Pe = this.buildRequest();
            return Pe.autoCreate = !1, fP(ee, Pe)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ee) {
            const Pe = "string" === typeof ee ? JSON.parse(ee) : ee,
              {
                providerId: Ne,
                signInMethod: Me,
                pendingToken: qe
              } = Pe;
            return Ne && Me && qe && Ne === Me ? new YN(Ne, qe) : null
          }
          static _create(ee, Pe) {
            return new YN(ee, Pe)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class tN extends eN {
          constructor(ee) {
            Ke(ee.startsWith("saml."), "argument-error"), super(ee)
          }
          static credentialFromResult(ee) {
            return tN.samlCredentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return tN.samlCredentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromJSON(ee) {
            const Pe = YN.fromJSON(ee);
            return Ke(Pe, "argument-error"), Pe
          }
          static samlCredentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Pe
            } = ee;
            if (!Pe) return null;
            const {
              pendingToken: Ne,
              providerId: Me
            } = Pe;
            if (!Ne || !Me) return null;
            try {
              return YN._create(Me, Ne)
            } catch (qe) {
              return null
            }
          }
        }
        class lN extends PN {
          constructor() {
            super("twitter.com")
          }
          static credential(ee, Pe) {
            return IP._fromParams({
              providerId: lN.PROVIDER_ID,
              signInMethod: lN.TWITTER_SIGN_IN_METHOD,
              oauthToken: ee,
              oauthTokenSecret: Pe
            })
          }
          static credentialFromResult(ee) {
            return lN.credentialFromTaggedObject(ee)
          }
          static credentialFromError(ee) {
            return lN.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Pe
            } = ee;
            if (!Pe) return null;
            const {
              oauthAccessToken: Ne,
              oauthTokenSecret: Me
            } = Pe;
            if (!Ne || !Me) return null;
            try {
              return lN.credential(Ne, Me)
            } catch (qe) {
              return null
            }
          }
        }
        async function sN(ee, Pe) {
          return oe(ee, "POST", "/v1/accounts:signUp", we(ee, Pe))
        }
        lN.TWITTER_SIGN_IN_METHOD = "twitter.com", lN.PROVIDER_ID = "twitter.com";
        class QN {
          constructor(ee) {
            this.user = ee.user, this.providerId = ee.providerId, this._tokenResponse = ee._tokenResponse, this.operationType = ee.operationType
          }
          static async _fromIdTokenResponse(ee, Pe, Ne) {
            let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const qe = await MP._fromIdTokenResponse(ee, Ne, Me),
              ye = xN(Ne);
            return new QN({
              user: qe,
              providerId: ye,
              _tokenResponse: Ne,
              operationType: Pe
            })
          }
          static async _forOperation(ee, Pe, Ne) {
            await ee._updateTokensIfNecessary(Ne, !0);
            const Me = xN(Ne);
            return new QN({
              user: ee,
              providerId: Me,
              _tokenResponse: Ne,
              operationType: Pe
            })
          }
        }

        function xN(ee) {
          return ee.providerId ? ee.providerId : "phoneNumber" in ee ? "phone" : null
        }
        async function RN(ee) {
          var Pe;
          const Ne = vP(ee);
          if (await Ne._initializationPromise, null === (Pe = Ne.currentUser) || void 0 === Pe ? void 0 : Pe.isAnonymous) return new QN({
            user: Ne.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Me = await sN(Ne, {
              returnSecureToken: !0
            }),
            qe = await QN._fromIdTokenResponse(Ne, "signIn", Me, !0);
          return await Ne._updateCurrentUser(qe.user), qe
        }
        class LN extends Me.f {
          constructor(ee, Pe, Ne, Me) {
            var qe;
            super(Pe.code, Pe.message), this.operationType = Ne, this.user = Me, Object.setPrototypeOf(this, LN.prototype), this.customData = {
              appName: ee.name,
              tenantId: null !== (qe = ee.tenantId) && void 0 !== qe ? qe : void 0,
              _serverResponse: Pe.customData._serverResponse,
              operationType: Ne
            }
          }
          static _fromErrorAndOperation(ee, Pe, Ne, Me) {
            return new LN(ee, Pe, Ne, Me)
          }
        }

        function mN(ee, Pe, Ne, Me) {
          return ("reauthenticate" === Pe ? Ne._getReauthenticationResolver(ee) : Ne._getIdTokenResponse(ee)).catch((Ne => {
            if ("auth/multi-factor-auth-required" === Ne.code) throw LN._fromErrorAndOperation(ee, Ne, Pe, Me);
            throw Ne
          }))
        }

        function hN(ee) {
          return new Set(ee.map((ee => {
            let {
              providerId: Pe
            } = ee;
            return Pe
          })).filter((ee => !!ee)))
        }
        async function uN(ee, Pe) {
          const Ne = (0, Me.D)(ee);
          await XN(!0, Ne, Pe);
          const {
            providerUserInfo: qe
          } = await async function(ee, Pe) {
            return Ee(ee, "POST", "/v1/accounts:update", Pe)
          }(Ne.auth, {
            idToken: await Ne.getIdToken(),
            deleteProvider: [Pe]
          }), ye = hN(qe || []);
          return Ne.providerData = Ne.providerData.filter((ee => ye.has(ee.providerId))), ye.has("phone") || (Ne.phoneNumber = null), await Ne.auth._persistUserIfCurrent(Ne), Ne
        }
        async function HN(ee, Pe) {
          let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Me = await Oe(ee, Pe._linkToIdToken(ee.auth, await ee.getIdToken()), Ne);
          return QN._forOperation(ee, "link", Me)
        }
        async function XN(ee, Pe, Ne) {
          await be(Pe);
          const Me = !1 === ee ? "provider-already-linked" : "no-such-provider";
          Ke(hN(Pe.providerData).has(Ne) === ee, Pe.auth, Me)
        }
        async function dN(ee, Pe) {
          let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Me
          } = ee, qe = "reauthenticate";
          try {
            const ye = await Oe(ee, mN(Me, qe, Pe, ee), Ne);
            Ke(ye.idToken, Me, "internal-error");
            const Ye = ie(ye.idToken);
            Ke(Ye, Me, "internal-error");
            const {
              sub: te
            } = Ye;
            return Ke(ee.uid === te, Me, "user-mismatch"), QN._forOperation(ee, qe, ye)
          } catch (ye) {
            throw "auth/user-not-found" === (null === ye || void 0 === ye ? void 0 : ye.code) && Ve(Me, "user-mismatch"), ye
          }
        }
        async function VN(ee, Pe) {
          let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Me = "signIn",
            qe = await mN(ee, Me, Pe),
            ye = await QN._fromIdTokenResponse(ee, Me, qe);
          return Ne || await ee._updateCurrentUser(ye.user), ye
        }
        async function FN(ee, Pe) {
          return VN(vP(ee), Pe)
        }
        async function SN(ee, Pe) {
          const Ne = (0, Me.D)(ee);
          return await XN(!1, Ne, Pe.providerId), HN(Ne, Pe)
        }
        async function ZN(ee, Pe) {
          return dN((0, Me.D)(ee), Pe)
        }
        async function jN(ee, Pe) {
          const Ne = vP(ee),
            Me = await async function(ee, Pe) {
              return oe(ee, "POST", "/v1/accounts:signInWithCustomToken", we(ee, Pe))
            }(Ne, {
              token: Pe,
              returnSecureToken: !0
            }), qe = await QN._fromIdTokenResponse(Ne, "signIn", Me);
          return await Ne._updateCurrentUser(qe.user), qe
        }
        class KN {
          constructor(ee, Pe) {
            this.factorId = ee, this.uid = Pe.mfaEnrollmentId, this.enrollmentTime = new Date(Pe.enrolledAt).toUTCString(), this.displayName = Pe.displayName
          }
          static _fromServerResponse(ee, Pe) {
            return "phoneInfo" in Pe ? zN._fromServerResponse(ee, Pe) : "totpInfo" in Pe ? WN._fromServerResponse(ee, Pe) : Ve(ee, "internal-error")
          }
        }
        class zN extends KN {
          constructor(ee) {
            super("phone", ee), this.phoneNumber = ee.phoneInfo
          }
          static _fromServerResponse(ee, Pe) {
            return new zN(Pe)
          }
        }
        class WN extends KN {
          constructor(ee) {
            super("totp", ee)
          }
          static _fromServerResponse(ee, Pe) {
            return new WN(Pe)
          }
        }

        function kN(ee, Pe, Ne) {
          var Me;
          Ke((null === (Me = Ne.url) || void 0 === Me ? void 0 : Me.length) > 0, ee, "invalid-continue-uri"), Ke("undefined" === typeof Ne.dynamicLinkDomain || Ne.dynamicLinkDomain.length > 0, ee, "invalid-dynamic-link-domain"), Pe.continueUrl = Ne.url, Pe.dynamicLinkDomain = Ne.dynamicLinkDomain, Pe.canHandleCodeInApp = Ne.handleCodeInApp, Ne.iOS && (Ke(Ne.iOS.bundleId.length > 0, ee, "missing-ios-bundle-id"), Pe.iOSBundleId = Ne.iOS.bundleId), Ne.android && (Ke(Ne.android.packageName.length > 0, ee, "missing-android-pkg-name"), Pe.androidInstallApp = Ne.android.installApp, Pe.androidMinimumVersionCode = Ne.android.minimumVersion, Pe.androidPackageName = Ne.android.packageName)
        }
        async function DN(ee, Pe, Ne) {
          var Me;
          const qe = vP(ee),
            ye = {
              requestType: "PASSWORD_RESET",
              email: Pe,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Me = qe._getRecaptchaConfig()) || void 0 === Me ? void 0 : Me.emailPasswordEnabled) {
            const ee = await kP(qe, ye, "getOobCode", !0);
            Ne && kN(qe, ee, Ne), await rP(qe, ee)
          } else Ne && kN(qe, ye, Ne), await rP(qe, ye).catch((async ee => {
            if ("auth/missing-recaptcha-token" !== ee.code) return Promise.reject(ee);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ee = await kP(qe, ye, "getOobCode", !0);
              Ne && kN(qe, ee, Ne), await rP(qe, ee)
            }
          }))
        }
        async function JN(ee, Pe, Ne) {
          await TP((0, Me.D)(ee), {
            oobCode: Pe,
            newPassword: Ne
          })
        }
        async function vN(ee, Pe) {
          await async function(ee, Pe) {
            return Ee(ee, "POST", "/v1/accounts:update", we(ee, Pe))
          }((0, Me.D)(ee), {
            oobCode: Pe
          })
        }
        async function pN(ee, Pe) {
          const Ne = (0, Me.D)(ee),
            qe = await TP(Ne, {
              oobCode: Pe
            }),
            ye = qe.requestType;
          switch (Ke(ye, Ne, "internal-error"), ye) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              Ke(qe.newEmail, Ne, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              Ke(qe.mfaInfo, Ne, "internal-error");
            default:
              Ke(qe.email, Ne, "internal-error")
          }
          let Ye = null;
          return qe.mfaInfo && (Ye = KN._fromServerResponse(vP(Ne), qe.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === qe.requestType ? qe.newEmail : qe.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === qe.requestType ? qe.email : qe.newEmail) || null,
              multiFactorInfo: Ye
            },
            operation: ye
          }
        }
        async function AN(ee, Pe) {
          const {
            data: Ne
          } = await pN((0, Me.D)(ee), Pe);
          return Ne.email
        }
        async function nN(ee, Pe, Ne) {
          var Me;
          const qe = vP(ee),
            ye = {
              returnSecureToken: !0,
              email: Pe,
              password: Ne,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Ye;
          if (null === (Me = qe._getRecaptchaConfig()) || void 0 === Me ? void 0 : Me.emailPasswordEnabled) {
            const ee = await kP(qe, ye, "signUpPassword");
            Ye = sN(qe, ee)
          } else Ye = sN(qe, ye).catch((async ee => {
            if ("auth/missing-recaptcha-token" === ee.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ee = await kP(qe, ye, "signUpPassword");
              return sN(qe, ee)
            }
            return Promise.reject(ee)
          }));
          const te = await Ye.catch((ee => Promise.reject(ee))),
            le = await QN._fromIdTokenResponse(qe, "signIn", te);
          return await qe._updateCurrentUser(le.user), le
        }

        function UN(ee, Pe, Ne) {
          return FN((0, Me.D)(ee), bP.credential(Pe, Ne))
        }
        async function wN(ee, Pe, Ne) {
          var Me;
          const qe = vP(ee),
            ye = {
              requestType: "EMAIL_SIGNIN",
              email: Pe,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Ye(ee, Pe) {
            Ke(Pe.handleCodeInApp, qe, "argument-error"), Pe && kN(qe, ee, Pe)
          }
          if (null === (Me = qe._getRecaptchaConfig()) || void 0 === Me ? void 0 : Me.emailPasswordEnabled) {
            const ee = await kP(qe, ye, "getOobCode", !0);
            Ye(ee, Ne), await BP(qe, ee)
          } else Ye(ye, Ne), await BP(qe, ye).catch((async ee => {
            if ("auth/missing-recaptcha-token" !== ee.code) return Promise.reject(ee);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ee = await kP(qe, ye, "getOobCode", !0);
              Ye(ee, Ne), await BP(qe, ee)
            }
          }))
        }

        function EN(ee, Pe) {
          const Ne = cP.parseLink(Pe);
          return "EMAIL_SIGNIN" === (null === Ne || void 0 === Ne ? void 0 : Ne.operation)
        }
        async function TN(ee, Pe, Ne) {
          const qe = (0, Me.D)(ee),
            ye = bP.credentialWithLink(Pe, Ne || ke());
          return Ke(ye._tenantId === (qe.tenantId || null), qe, "tenant-id-mismatch"), FN(qe, ye)
        }
        async function oN(ee, Pe) {
          const Ne = {
              identifier: Pe,
              continueUri: De() ? ke() : "http://localhost"
            },
            {
              signinMethods: qe
            } = await async function(ee, Pe) {
              return Ee(ee, "POST", "/v1/accounts:createAuthUri", we(ee, Pe))
            }((0, Me.D)(ee), Ne);
          return qe || []
        }
        async function gN(ee, Pe) {
          const Ne = (0, Me.D)(ee),
            qe = {
              requestType: "VERIFY_EMAIL",
              idToken: await ee.getIdToken()
            };
          Pe && kN(Ne.auth, qe, Pe);
          const {
            email: ye
          } = await async function(ee, Pe) {
            return GP(ee, Pe)
          }(Ne.auth, qe);
          ye !== ee.email && await ee.reload()
        }
        async function GN(ee, Pe, Ne) {
          const qe = (0, Me.D)(ee),
            ye = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ee.getIdToken(),
              newEmail: Pe
            };
          Ne && kN(qe.auth, ye, Ne);
          const {
            email: Ye
          } = await async function(ee, Pe) {
            return GP(ee, Pe)
          }(qe.auth, ye);
          Ye !== ee.email && await ee.reload()
        }
        async function rN(ee, Pe) {
          let {
            displayName: Ne,
            photoURL: qe
          } = Pe;
          if (void 0 === Ne && void 0 === qe) return;
          const ye = (0, Me.D)(ee),
            Ye = {
              idToken: await ye.getIdToken(),
              displayName: Ne,
              photoUrl: qe,
              returnSecureToken: !0
            },
            te = await Oe(ye, async function(ee, Pe) {
              return Ee(ee, "POST", "/v1/accounts:update", Pe)
            }(ye.auth, Ye));
          ye.displayName = te.displayName || null, ye.photoURL = te.photoUrl || null;
          const le = ye.providerData.find((ee => {
            let {
              providerId: Pe
            } = ee;
            return "password" === Pe
          }));
          le && (le.displayName = ye.displayName, le.photoURL = ye.photoURL), await ye._updateTokensIfNecessary(te)
        }

        function BN(ee, Pe) {
          return fN((0, Me.D)(ee), Pe, null)
        }

        function CN(ee, Pe) {
          return fN((0, Me.D)(ee), null, Pe)
        }
        async function fN(ee, Pe, Ne) {
          const {
            auth: Me
          } = ee, qe = {
            idToken: await ee.getIdToken(),
            returnSecureToken: !0
          };
          Pe && (qe.email = Pe), Ne && (qe.password = Ne);
          const ye = await Oe(ee, oP(Me, qe));
          await ee._updateTokensIfNecessary(ye, !0)
        }
        class IN {
          constructor(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ee, this.providerId = Pe, this.profile = Ne
          }
        }
        class iN extends IN {
          constructor(ee, Pe, Ne, Me) {
            super(ee, Pe, Ne), this.username = Me
          }
        }
        class ON extends IN {
          constructor(ee, Pe) {
            super(ee, "facebook.com", Pe)
          }
        }
        class cN extends iN {
          constructor(ee, Pe) {
            super(ee, "github.com", Pe, "string" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.login) ? null === Pe || void 0 === Pe ? void 0 : Pe.login : null)
          }
        }
        class aN extends IN {
          constructor(ee, Pe) {
            super(ee, "google.com", Pe)
          }
        }
        class bN extends iN {
          constructor(ee, Pe, Ne) {
            super(ee, "twitter.com", Pe, Ne)
          }
        }

        function eM(ee) {
          const {
            user: Pe,
            _tokenResponse: Ne
          } = ee;
          return Pe.isAnonymous && !Ne ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ee) {
            var Pe, Ne;
            if (!ee) return null;
            const {
              providerId: Me
            } = ee, qe = ee.rawUserInfo ? JSON.parse(ee.rawUserInfo) : {}, ye = ee.isNewUser || "identitytoolkit#SignupNewUserResponse" === ee.kind;
            if (!Me && (null === ee || void 0 === ee ? void 0 : ee.idToken)) {
              const Me = null === (Ne = null === (Pe = ie(ee.idToken)) || void 0 === Pe ? void 0 : Pe.firebase) || void 0 === Ne ? void 0 : Ne.sign_in_provider;
              if (Me) return new IN(ye, "anonymous" !== Me && "custom" !== Me ? Me : null)
            }
            if (!Me) return null;
            switch (Me) {
              case "facebook.com":
                return new ON(ye, qe);
              case "github.com":
                return new cN(ye, qe);
              case "google.com":
                return new aN(ye, qe);
              case "twitter.com":
                return new bN(ye, qe, ee.screenName || null);
              case "custom":
              case "anonymous":
                return new IN(ye, null);
              default:
                return new IN(ye, Me, qe)
            }
          }(Ne)
        }

        function PM(ee, Pe) {
          return (0, Me.D)(ee).setPersistence(Pe)
        }

        function NM(ee) {
          return vP(ee).initializeRecaptchaConfig()
        }

        function MM(ee, Pe, Ne, qe) {
          return (0, Me.D)(ee).onIdTokenChanged(Pe, Ne, qe)
        }

        function qM(ee, Pe, Ne) {
          return (0, Me.D)(ee).beforeAuthStateChanged(Pe, Ne)
        }

        function yM(ee, Pe, Ne, qe) {
          return (0, Me.D)(ee).onAuthStateChanged(Pe, Ne, qe)
        }

        function YM(ee) {
          (0, Me.D)(ee).useDeviceLanguage()
        }

        function tM(ee, Pe) {
          return (0, Me.D)(ee).updateCurrentUser(Pe)
        }

        function lM(ee) {
          return (0, Me.D)(ee).signOut()
        }
        async function sM(ee) {
          return (0, Me.D)(ee).delete()
        }
        class QM {
          constructor(ee, Pe, Ne) {
            this.type = ee, this.credential = Pe, this.auth = Ne
          }
          static _fromIdtoken(ee, Pe) {
            return new QM("enroll", ee, Pe)
          }
          static _fromMfaPendingCredential(ee) {
            return new QM("signin", ee)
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
            var Pe, Ne;
            if (null === ee || void 0 === ee ? void 0 : ee.multiFactorSession) {
              if (null === (Pe = ee.multiFactorSession) || void 0 === Pe ? void 0 : Pe.pendingCredential) return QM._fromMfaPendingCredential(ee.multiFactorSession.pendingCredential);
              if (null === (Ne = ee.multiFactorSession) || void 0 === Ne ? void 0 : Ne.idToken) return QM._fromIdtoken(ee.multiFactorSession.idToken)
            }
            return null
          }
        }
        class xM {
          constructor(ee, Pe, Ne) {
            this.session = ee, this.hints = Pe, this.signInResolver = Ne
          }
          static _fromError(ee, Pe) {
            const Ne = vP(ee),
              Me = Pe.customData._serverResponse,
              qe = (Me.mfaInfo || []).map((ee => KN._fromServerResponse(Ne, ee)));
            Ke(Me.mfaPendingCredential, Ne, "internal-error");
            const ye = QM._fromMfaPendingCredential(Me.mfaPendingCredential);
            return new xM(ye, qe, (async ee => {
              const qe = await ee._process(Ne, ye);
              delete Me.mfaInfo, delete Me.mfaPendingCredential;
              const Ye = Object.assign(Object.assign({}, Me), {
                idToken: qe.idToken,
                refreshToken: qe.refreshToken
              });
              switch (Pe.operationType) {
                case "signIn":
                  const ee = await QN._fromIdTokenResponse(Ne, Pe.operationType, Ye);
                  return await Ne._updateCurrentUser(ee.user), ee;
                case "reauthenticate":
                  return Ke(Pe.user, Ne, "internal-error"), QN._forOperation(Pe.user, Pe.operationType, Ye);
                default:
                  Ve(Ne, "internal-error")
              }
            }))
          }
          async resolveSignIn(ee) {
            const Pe = ee;
            return this.signInResolver(Pe)
          }
        }

        function RM(ee, Pe) {
          var Ne;
          const qe = (0, Me.D)(ee),
            ye = Pe;
          return Ke(Pe.customData.operationType, qe, "argument-error"), Ke(null === (Ne = ye.customData._serverResponse) || void 0 === Ne ? void 0 : Ne.mfaPendingCredential, qe, "argument-error"), xM._fromError(qe, ye)
        }
        class LM {
          constructor(ee) {
            this.user = ee, this.enrolledFactors = [], ee._onReload((Pe => {
              Pe.mfaInfo && (this.enrolledFactors = Pe.mfaInfo.map((Pe => KN._fromServerResponse(ee.auth, Pe))))
            }))
          }
          static _fromUser(ee) {
            return new LM(ee)
          }
          async getSession() {
            return QM._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ee, Pe) {
            const Ne = ee,
              Me = await this.getSession(),
              qe = await Oe(this.user, Ne._process(this.user.auth, Me, Pe));
            return await this.user._updateTokensIfNecessary(qe), this.user.reload()
          }
          async unenroll(ee) {
            const Pe = "string" === typeof ee ? ee : ee.uid,
              Ne = await this.user.getIdToken();
            try {
              const ee = await Oe(this.user, (Me = this.user.auth, qe = {
                idToken: Ne,
                mfaEnrollmentId: Pe
              }, Ee(Me, "POST", "/v2/accounts/mfaEnrollment:withdraw", we(Me, qe))));
              this.enrolledFactors = this.enrolledFactors.filter((ee => {
                let {
                  uid: Ne
                } = ee;
                return Ne !== Pe
              })), await this.user._updateTokensIfNecessary(ee), await this.user.reload()
            } catch (ye) {
              throw ye
            }
            var Me, qe
          }
        }
        const mM = new WeakMap;

        function hM(ee) {
          const Pe = (0, Me.D)(ee);
          return mM.has(Pe) || mM.set(Pe, LM._fromUser(Pe)), mM.get(Pe)
        }
        const uM = "__sak";
        class HM {
          constructor(ee, Pe) {
            this.storageRetriever = ee, this.type = Pe
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(uM, "1"), this.storage.removeItem(uM), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ee) {
              return Promise.resolve(!1)
            }
          }
          _set(ee, Pe) {
            return this.storage.setItem(ee, JSON.stringify(Pe)), Promise.resolve()
          }
          _get(ee) {
            const Pe = this.storage.getItem(ee);
            return Promise.resolve(Pe ? JSON.parse(Pe) : null)
          }
          _remove(ee) {
            return this.storage.removeItem(ee), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class XM extends HM {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ee, Pe) => this.onStorageEvent(ee, Pe), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ee = (0, Me.G)();
              return RP(ee) || XP(ee)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ee) {
                return !1
              }
            }(), this.fallbackToPolling = dP(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ee) {
            for (const Pe of Object.keys(this.listeners)) {
              const Ne = this.storage.getItem(Pe),
                Me = this.localCache[Pe];
              Ne !== Me && ee(Pe, Me, Ne)
            }
          }
          onStorageEvent(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ee.key) return void this.forAllChangedKeys(((ee, Pe, Ne) => {
              this.notifyListeners(ee, Ne)
            }));
            const Ne = ee.key;
            if (Pe ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Me = this.storage.getItem(Ne);
              if (ee.newValue !== Me) null !== ee.newValue ? this.storage.setItem(Ne, ee.newValue) : this.storage.removeItem(Ne);
              else if (this.localCache[Ne] === ee.newValue && !Pe) return
            }
            const qe = () => {
                const ee = this.storage.getItem(Ne);
                (Pe || this.localCache[Ne] !== ee) && this.notifyListeners(Ne, ee)
              },
              ye = this.storage.getItem(Ne);
            (0, Me.M)() && 10 === document.documentMode && ye !== ee.newValue && ee.newValue !== ee.oldValue ? setTimeout(qe, 10) : qe()
          }
          notifyListeners(ee, Pe) {
            this.localCache[ee] = Pe;
            const Ne = this.listeners[ee];
            if (Ne)
              for (const Me of Array.from(Ne)) Me(Pe ? JSON.parse(Pe) : Pe)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ee, Pe, Ne) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ee,
                  oldValue: Pe,
                  newValue: Ne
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
          _addListener(ee, Pe) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ee] || (this.listeners[ee] = new Set, this.localCache[ee] = this.storage.getItem(ee)), this.listeners[ee].add(Pe)
          }
          _removeListener(ee, Pe) {
            this.listeners[ee] && (this.listeners[ee].delete(Pe), 0 === this.listeners[ee].size && delete this.listeners[ee]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ee, Pe) {
            await super._set(ee, Pe), this.localCache[ee] = JSON.stringify(Pe)
          }
          async _get(ee) {
            const Pe = await super._get(ee);
            return this.localCache[ee] = JSON.stringify(Pe), Pe
          }
          async _remove(ee) {
            await super._remove(ee), delete this.localCache[ee]
          }
        }
        XM.type = "LOCAL";
        const dM = XM;
        class VM extends HM {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ee, Pe) {}
          _removeListener(ee, Pe) {}
        }
        VM.type = "SESSION";
        const FM = VM;
        class SM {
          constructor(ee) {
            this.eventTarget = ee, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ee) {
            const Pe = this.receivers.find((Pe => Pe.isListeningto(ee)));
            if (Pe) return Pe;
            const Ne = new SM(ee);
            return this.receivers.push(Ne), Ne
          }
          isListeningto(ee) {
            return this.eventTarget === ee
          }
          async handleEvent(ee) {
            const Pe = ee,
              {
                eventId: Ne,
                eventType: Me,
                data: qe
              } = Pe.data,
              ye = this.handlersMap[Me];
            if (!(null === ye || void 0 === ye ? void 0 : ye.size)) return;
            Pe.ports[0].postMessage({
              status: "ack",
              eventId: Ne,
              eventType: Me
            });
            const Ye = Array.from(ye).map((async ee => ee(Pe.origin, qe))),
              te = await
            function(ee) {
              return Promise.all(ee.map((async ee => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ee
                  }
                } catch (Pe) {
                  return {
                    fulfilled: !1,
                    reason: Pe
                  }
                }
              })))
            }(Ye);
            Pe.ports[0].postMessage({
              status: "done",
              eventId: Ne,
              eventType: Me,
              response: te
            })
          }
          _subscribe(ee, Pe) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ee] || (this.handlersMap[ee] = new Set), this.handlersMap[ee].add(Pe)
          }
          _unsubscribe(ee, Pe) {
            this.handlersMap[ee] && Pe && this.handlersMap[ee].delete(Pe), Pe && 0 !== this.handlersMap[ee].size || delete this.handlersMap[ee], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function ZM() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Ne = "";
          for (let Me = 0; Me < Pe; Me++) Ne += Math.floor(10 * Math.random());
          return ee + Ne
        }
        SM.receivers = [];
        class jM {
          constructor(ee) {
            this.target = ee, this.handlers = new Set
          }
          removeMessageHandler(ee) {
            ee.messageChannel && (ee.messageChannel.port1.removeEventListener("message", ee.VR), ee.messageChannel.port1.close()), this.handlers.delete(ee)
          }
          async _send(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Me = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Me) throw new Error("connection_unavailable");
            let qe, ye;
            return new Promise(((Ye, te) => {
              const le = ZM("", 20);
              Me.port1.start();
              const se = setTimeout((() => {
                te(new Error("unsupported_event"))
              }), Ne);
              ye = {
                messageChannel: Me,
                VR(ee) {
                  const Pe = ee;
                  if (Pe.data.eventId === le) switch (Pe.data.status) {
                    case "ack":
                      clearTimeout(se), qe = setTimeout((() => {
                        te(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(qe), Ye(Pe.data.response);
                      break;
                    default:
                      clearTimeout(se), clearTimeout(qe), te(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(ye), Me.port1.addEventListener("message", ye.VR), this.target.postMessage({
                eventType: ee,
                eventId: le,
                data: Pe
              }, [Me.port2])
            })).finally((() => {
              ye && this.removeMessageHandler(ye)
            }))
          }
        }

        function KM() {
          return window
        }

        function zM() {
          return "undefined" !== typeof KM().WorkerGlobalScope && "function" === typeof KM().importScripts
        }
        const WM = "firebaseLocalStorageDb",
          kM = "firebaseLocalStorage",
          DM = "fbase_key";
        class JM {
          constructor(ee) {
            this.request = ee
          }
          toPromise() {
            return new Promise(((ee, Pe) => {
              this.request.addEventListener("success", (() => {
                ee(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Pe(this.request.error)
              }))
            }))
          }
        }

        function vM(ee, Pe) {
          return ee.transaction([kM], Pe ? "readwrite" : "readonly").objectStore(kM)
        }

        function pM() {
          const ee = indexedDB.open(WM, 1);
          return new Promise(((Pe, Ne) => {
            ee.addEventListener("error", (() => {
              Ne(ee.error)
            })), ee.addEventListener("upgradeneeded", (() => {
              const Pe = ee.result;
              try {
                Pe.createObjectStore(kM, {
                  keyPath: DM
                })
              } catch (Me) {
                Ne(Me)
              }
            })), ee.addEventListener("success", (async () => {
              const Ne = ee.result;
              Ne.objectStoreNames.contains(kM) ? Pe(Ne) : (Ne.close(), await
                function() {
                  const ee = indexedDB.deleteDatabase(WM);
                  return new JM(ee).toPromise()
                }(), Pe(await pM()))
            }))
          }))
        }
        async function AM(ee, Pe, Ne) {
          const Me = vM(ee, !0).put({
            [DM]: Pe,
            value: Ne
          });
          return new JM(Me).toPromise()
        }

        function nM(ee, Pe) {
          const Ne = vM(ee, !0).delete(Pe);
          return new JM(Ne).toPromise()
        }
        class UM {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await pM()), this.db
          }
          async _withRetries(ee) {
            let Pe = 0;
            for (;;) try {
              const Pe = await this._openDb();
              return await ee(Pe)
            } catch (Ne) {
              if (Pe++ > 3) throw Ne;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return zM() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = SM._getInstance(zM() ? self : null), this.receiver._subscribe("keyChanged", (async (ee, Pe) => ({
              keyProcessed: (await this._poll()).includes(Pe.key)
            }))), this.receiver._subscribe("ping", (async (ee, Pe) => ["keyChanged"]))
          }
          async initializeSender() {
            var ee, Pe;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ee) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new jM(this.activeServiceWorker);
            const Ne = await this.sender._send("ping", {}, 800);
            Ne && (null === (ee = Ne[0]) || void 0 === ee ? void 0 : ee.fulfilled) && (null === (Pe = Ne[0]) || void 0 === Pe ? void 0 : Pe.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ee) {
            if (this.sender && this.activeServiceWorker && function() {
                var ee;
                return (null === (ee = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ee ? void 0 : ee.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ee
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Pe) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ee = await pM();
              return await AM(ee, uM, "1"), await nM(ee, uM), !0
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
          async _set(ee, Pe) {
            return this._withPendingWrite((async () => (await this._withRetries((Ne => AM(Ne, ee, Pe))), this.localCache[ee] = Pe, this.notifyServiceWorker(ee))))
          }
          async _get(ee) {
            const Pe = await this._withRetries((Pe => async function(ee, Pe) {
              const Ne = vM(ee, !1).get(Pe),
                Me = await new JM(Ne).toPromise();
              return void 0 === Me ? null : Me.value
            }(Pe, ee)));
            return this.localCache[ee] = Pe, Pe
          }
          async _remove(ee) {
            return this._withPendingWrite((async () => (await this._withRetries((Pe => nM(Pe, ee))), delete this.localCache[ee], this.notifyServiceWorker(ee))))
          }
          async _poll() {
            const ee = await this._withRetries((ee => {
              const Pe = vM(ee, !1).getAll();
              return new JM(Pe).toPromise()
            }));
            if (!ee) return [];
            if (0 !== this.pendingWrites) return [];
            const Pe = [],
              Ne = new Set;
            for (const {
                fbase_key: Me,
                value: qe
              }
              of ee) Ne.add(Me), JSON.stringify(this.localCache[Me]) !== JSON.stringify(qe) && (this.notifyListeners(Me, qe), Pe.push(Me));
            for (const Me of Object.keys(this.localCache)) this.localCache[Me] && !Ne.has(Me) && (this.notifyListeners(Me, null), Pe.push(Me));
            return Pe
          }
          notifyListeners(ee, Pe) {
            this.localCache[ee] = Pe;
            const Ne = this.listeners[ee];
            if (Ne)
              for (const Me of Array.from(Ne)) Me(Pe)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ee, Pe) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ee] || (this.listeners[ee] = new Set, this._get(ee)), this.listeners[ee].add(Pe)
          }
          _removeListener(ee, Pe) {
            this.listeners[ee] && (this.listeners[ee].delete(Pe), 0 === this.listeners[ee].size && delete this.listeners[ee]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        UM.type = "LOCAL";
        const wM = UM;
        const EM = 1e12;
        class TM {
          constructor(ee) {
            this.auth = ee, this.counter = EM, this._widgets = new Map
          }
          render(ee, Pe) {
            const Ne = this.counter;
            return this._widgets.set(Ne, new oM(ee, this.auth.name, Pe || {})), this.counter++, Ne
          }
          reset(ee) {
            var Pe;
            const Ne = ee || EM;
            null === (Pe = this._widgets.get(Ne)) || void 0 === Pe || Pe.delete(), this._widgets.delete(Ne)
          }
          getResponse(ee) {
            var Pe;
            const Ne = ee || EM;
            return (null === (Pe = this._widgets.get(Ne)) || void 0 === Pe ? void 0 : Pe.getResponse()) || ""
          }
          async execute(ee) {
            var Pe;
            const Ne = ee || EM;
            return null === (Pe = this._widgets.get(Ne)) || void 0 === Pe || Pe.execute(), ""
          }
        }
        class oM {
          constructor(ee, Pe, Ne) {
            this.params = Ne, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Me = "string" === typeof ee ? document.getElementById(ee) : ee;
            Ke(Me, "argument-error", {
              appName: Pe
            }), this.container = Me, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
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
                const Pe = [],
                  Ne = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Me = 0; Me < ee; Me++) Pe.push(Ne.charAt(Math.floor(Math.random() * Ne.length)));
                return Pe.join("")
              }(50);
              const {
                callback: ee,
                "expired-callback": Pe
              } = this.params;
              if (ee) try {
                ee(this.responseToken)
              } catch (Ne) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Pe) try {
                  Pe()
                } catch (Ne) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const gM = zP("rcb"),
          GM = new ve(3e4, 6e4);
        class rM {
          constructor() {
            var ee;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ee = KM().grecaptcha) || void 0 === ee ? void 0 : ee.render)
          }
          load(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return Ke(function(ee) {
              return ee.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ee)
            }(Pe), ee, "argument-error"), this.shouldResolveImmediately(Pe) && SP(KM().grecaptcha) ? Promise.resolve(KM().grecaptcha) : new Promise(((Ne, qe) => {
              const ye = KM().setTimeout((() => {
                qe(Fe(ee, "network-request-failed"))
              }), GM.get());
              KM()[gM] = () => {
                KM().clearTimeout(ye), delete KM()[gM];
                const Me = KM().grecaptcha;
                if (!Me || !SP(Me)) return void qe(Fe(ee, "internal-error"));
                const Ye = Me.render;
                Me.render = (ee, Pe) => {
                  const Ne = Ye(ee, Pe);
                  return this.counter++, Ne
                }, this.hostLanguage = Pe, Ne(Me)
              };
              KP(`https://www.google.com/recaptcha/api.js??${(0,Me.ab)({onload:gM,render:"explicit",hl:Pe})}`).catch((() => {
                clearTimeout(ye), qe(Fe(ee, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ee) {
            var Pe;
            return !!(null === (Pe = KM().grecaptcha) || void 0 === Pe ? void 0 : Pe.render) && (ee === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class BM {
          async load(ee) {
            return new TM(ee)
          }
          clearedOneInstance() {}
        }
        const CM = "recaptcha",
          fM = {
            theme: "light",
            type: "image"
          };
        class IM {
          constructor(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, fM),
              Ne = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Pe, this.type = CM, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = vP(Ne), this.isInvisible = "invisible" === this.parameters.size, Ke("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Me = "string" === typeof ee ? document.getElementById(ee) : ee;
            Ke(Me, this.auth, "argument-error"), this.container = Me, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new BM : new rM, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ee = await this.render(),
              Pe = this.getAssertedRecaptcha(),
              Ne = Pe.getResponse(ee);
            return Ne || new Promise((Ne => {
              const Me = ee => {
                ee && (this.tokenChangeListeners.delete(Me), Ne(ee))
              };
              this.tokenChangeListeners.add(Me), this.isInvisible && Pe.execute(ee)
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
            Ke(!this.parameters.sitekey, this.auth, "argument-error"), Ke(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Ke("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ee) {
            return Pe => {
              if (this.tokenChangeListeners.forEach((ee => ee(Pe))), "function" === typeof ee) ee(Pe);
              else if ("string" === typeof ee) {
                const Ne = KM()[ee];
                "function" === typeof Ne && Ne(Pe)
              }
            }
          }
          assertNotDestroyed() {
            Ke(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ee = this.container;
              if (!this.isInvisible) {
                const Pe = document.createElement("div");
                ee.appendChild(Pe), ee = Pe
              }
              this.widgetId = this.getAssertedRecaptcha().render(ee, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            Ke(De() && !zM(), this.auth, "internal-error"), await
            function() {
              let ee = null;
              return new Promise((Pe => {
                "complete" !== document.readyState ? (ee = () => Pe(), window.addEventListener("load", ee)) : Pe()
              })).catch((Pe => {
                throw ee && window.removeEventListener("load", ee), Pe
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ee = await async function(ee) {
              return (await Ee(ee, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            Ke(ee, this.auth, "internal-error"), this.parameters.sitekey = ee
          }
          getAssertedRecaptcha() {
            return Ke(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class iM {
          constructor(ee, Pe) {
            this.verificationId = ee, this.onConfirmation = Pe
          }
          confirm(ee) {
            const Pe = OP._fromVerification(this.verificationId, ee);
            return this.onConfirmation(Pe)
          }
        }
        async function OM(ee, Pe, Ne) {
          const qe = vP(ee),
            ye = await bM(qe, Pe, (0, Me.D)(Ne));
          return new iM(ye, (ee => FN(qe, ee)))
        }
        async function cM(ee, Pe, Ne) {
          const qe = (0, Me.D)(ee);
          await XN(!1, qe, "phone");
          const ye = await bM(qe.auth, Pe, (0, Me.D)(Ne));
          return new iM(ye, (ee => SN(qe, ee)))
        }
        async function aM(ee, Pe, Ne) {
          const qe = (0, Me.D)(ee),
            ye = await bM(qe.auth, Pe, (0, Me.D)(Ne));
          return new iM(ye, (ee => ZN(qe, ee)))
        }
        async function bM(ee, Pe, Ne) {
          var Me;
          const qe = await Ne.verify();
          try {
            let ye;
            if (Ke("string" === typeof qe, ee, "argument-error"), Ke(Ne.type === CM, ee, "argument-error"), ye = "string" === typeof Pe ? {
                phoneNumber: Pe
              } : Pe, "session" in ye) {
              const Pe = ye.session;
              if ("phoneNumber" in ye) {
                Ke("enroll" === Pe.type, ee, "internal-error");
                const Ne = await
                function(ee, Pe) {
                  return Ee(ee, "POST", "/v2/accounts/mfaEnrollment:start", we(ee, Pe))
                }(ee, {
                  idToken: Pe.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: ye.phoneNumber,
                    recaptchaToken: qe
                  }
                });
                return Ne.phoneSessionInfo.sessionInfo
              } {
                Ke("signin" === Pe.type, ee, "internal-error");
                const Ne = (null === (Me = ye.multiFactorHint) || void 0 === Me ? void 0 : Me.uid) || ye.multiFactorUid;
                Ke(Ne, ee, "missing-multi-factor-info");
                const Ye = await
                function(ee, Pe) {
                  return Ee(ee, "POST", "/v2/accounts/mfaSignIn:start", we(ee, Pe))
                }(ee, {
                  mfaPendingCredential: Pe.credential,
                  mfaEnrollmentId: Ne,
                  phoneSignInInfo: {
                    recaptchaToken: qe
                  }
                });
                return Ye.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Pe
              } = await async function(ee, Pe) {
                return Ee(ee, "POST", "/v1/accounts:sendVerificationCode", we(ee, Pe))
              }(ee, {
                phoneNumber: ye.phoneNumber,
                recaptchaToken: qe
              });
              return Pe
            }
          } finally {
            Ne._reset()
          }
        }
        async function eq(ee, Pe) {
          await HN((0, Me.D)(ee), Pe)
        }
        class Pq {
          constructor(ee) {
            this.providerId = Pq.PROVIDER_ID, this.auth = vP(ee)
          }
          verifyPhoneNumber(ee, Pe) {
            return bM(this.auth, ee, (0, Me.D)(Pe))
          }
          static credential(ee, Pe) {
            return OP._fromVerification(ee, Pe)
          }
          static credentialFromResult(ee) {
            const Pe = ee;
            return Pq.credentialFromTaggedObject(Pe)
          }
          static credentialFromError(ee) {
            return Pq.credentialFromTaggedObject(ee.customData || {})
          }
          static credentialFromTaggedObject(ee) {
            let {
              _tokenResponse: Pe
            } = ee;
            if (!Pe) return null;
            const {
              phoneNumber: Ne,
              temporaryProof: Me
            } = Pe;
            return Ne && Me ? OP._fromTokenResponse(Ne, Me) : null
          }
        }

        function Nq(ee, Pe) {
          return Pe ? yP(Pe) : (Ke(ee._popupRedirectResolver, ee, "argument-error"), ee._popupRedirectResolver)
        }
        Pq.PROVIDER_ID = "phone", Pq.PHONE_SIGN_IN_METHOD = "phone";
        class Mq extends EP {
          constructor(ee) {
            super("custom", "custom"), this.params = ee
          }
          _getIdTokenResponse(ee) {
            return fP(ee, this._buildIdpRequest())
          }
          _linkToIdToken(ee, Pe) {
            return fP(ee, this._buildIdpRequest(Pe))
          }
          _getReauthenticationResolver(ee) {
            return fP(ee, this._buildIdpRequest())
          }
          _buildIdpRequest(ee) {
            const Pe = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ee && (Pe.idToken = ee), Pe
          }
        }

        function qq(ee) {
          return VN(ee.auth, new Mq(ee), ee.bypassAuthState)
        }

        function yq(ee) {
          const {
            auth: Pe,
            user: Ne
          } = ee;
          return Ke(Ne, Pe, "internal-error"), dN(Ne, new Mq(ee), ee.bypassAuthState)
        }
        async function Yq(ee) {
          const {
            auth: Pe,
            user: Ne
          } = ee;
          return Ke(Ne, Pe, "internal-error"), HN(Ne, new Mq(ee), ee.bypassAuthState)
        }
        class tq {
          constructor(ee, Pe, Ne, Me) {
            let qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ee, this.resolver = Ne, this.user = Me, this.bypassAuthState = qe, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Pe) ? Pe : [Pe]
          }
          execute() {
            return new Promise((async (ee, Pe) => {
              this.pendingPromise = {
                resolve: ee,
                reject: Pe
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Ne) {
                this.reject(Ne)
              }
            }))
          }
          async onAuthEvent(ee) {
            const {
              urlResponse: Pe,
              sessionId: Ne,
              postBody: Me,
              tenantId: qe,
              error: ye,
              type: Ye
            } = ee;
            if (ye) return void this.reject(ye);
            const te = {
              auth: this.auth,
              requestUri: Pe,
              sessionId: Ne,
              tenantId: qe || void 0,
              postBody: Me || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Ye)(te))
            } catch (le) {
              this.reject(le)
            }
          }
          onError(ee) {
            this.reject(ee)
          }
          getIdpTask(ee) {
            switch (ee) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return qq;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Yq;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return yq;
              default:
                Ve(this.auth, "internal-error")
            }
          }
          resolve(ee) {
            We(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ee), this.unregisterAndCleanUp()
          }
          reject(ee) {
            We(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ee), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const lq = new ve(2e3, 1e4);
        async function sq(ee, Pe, Ne) {
          const Me = vP(ee);
          Ze(ee, Pe, eN);
          const qe = Nq(Me, Ne);
          return new Rq(Me, "signInViaPopup", Pe, qe).executeNotNull()
        }
        async function Qq(ee, Pe, Ne) {
          const qe = (0, Me.D)(ee);
          Ze(qe.auth, Pe, eN);
          const ye = Nq(qe.auth, Ne);
          return new Rq(qe.auth, "reauthViaPopup", Pe, ye, qe).executeNotNull()
        }
        async function xq(ee, Pe, Ne) {
          const qe = (0, Me.D)(ee);
          Ze(qe.auth, Pe, eN);
          const ye = Nq(qe.auth, Ne);
          return new Rq(qe.auth, "linkViaPopup", Pe, ye, qe).executeNotNull()
        }
        class Rq extends tq {
          constructor(ee, Pe, Ne, Me, qe) {
            super(ee, Pe, Me, qe), this.provider = Ne, this.authWindow = null, this.pollId = null, Rq.currentPopupAction && Rq.currentPopupAction.cancel(), Rq.currentPopupAction = this
          }
          async executeNotNull() {
            const ee = await this.execute();
            return Ke(ee, this.auth, "internal-error"), ee
          }
          async onExecution() {
            We(1 === this.filter.length, "Popup operations only handle one event");
            const ee = ZM();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ee), this.authWindow.associatedEvent = ee, this.resolver._originValidation(this.auth).catch((ee => {
              this.reject(ee)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ee => {
              ee || this.reject(Fe(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ee;
            return (null === (ee = this.authWindow) || void 0 === ee ? void 0 : ee.associatedEvent) || null
          }
          cancel() {
            this.reject(Fe(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Rq.currentPopupAction = null
          }
          pollUserCancellation() {
            const ee = () => {
              var Pe, Ne;
              (null === (Ne = null === (Pe = this.authWindow) || void 0 === Pe ? void 0 : Pe.window) || void 0 === Ne ? void 0 : Ne.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Fe(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ee, lq.get())
            };
            ee()
          }
        }
        Rq.currentPopupAction = null;
        const Lq = "pendingRedirect",
          mq = new Map;
        class hq extends tq {
          constructor(ee, Pe) {
            super(ee, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Pe, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ee = mq.get(this.auth._key());
            if (!ee) {
              try {
                const Pe = await async function(ee, Pe) {
                  const Ne = dq(Pe),
                    Me = Xq(ee);
                  if (!await Me._isAvailable()) return !1;
                  const qe = "true" === await Me._get(Ne);
                  return await Me._remove(Ne), qe
                }(this.resolver, this.auth) ? await super.execute() : null;
                ee = () => Promise.resolve(Pe)
              } catch (Pe) {
                ee = () => Promise.reject(Pe)
              }
              mq.set(this.auth._key(), ee)
            }
            return this.bypassAuthState || mq.set(this.auth._key(), (() => Promise.resolve(null))), ee()
          }
          async onAuthEvent(ee) {
            if ("signInViaRedirect" === ee.type) return super.onAuthEvent(ee);
            if ("unknown" !== ee.type) {
              if (ee.eventId) {
                const Pe = await this.auth._redirectUserForId(ee.eventId);
                if (Pe) return this.user = Pe, super.onAuthEvent(ee);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function uq(ee, Pe) {
          return Xq(ee)._set(dq(Pe), "true")
        }

        function Hq(ee, Pe) {
          mq.set(ee._key(), Pe)
        }

        function Xq(ee) {
          return yP(ee._redirectPersistence)
        }

        function dq(ee) {
          return lP(Lq, ee.config.apiKey, ee.name)
        }

        function Vq(ee, Pe, Ne) {
          return async function(ee, Pe, Ne) {
            const Me = vP(ee);
            Ze(ee, Pe, eN), await Me._initializationPromise;
            const qe = Nq(Me, Ne);
            return await uq(qe, Me), qe._openRedirect(Me, Pe, "signInViaRedirect")
          }(ee, Pe, Ne)
        }

        function Fq(ee, Pe, Ne) {
          return async function(ee, Pe, Ne) {
            const qe = (0, Me.D)(ee);
            Ze(qe.auth, Pe, eN), await qe.auth._initializationPromise;
            const ye = Nq(qe.auth, Ne);
            await uq(ye, qe.auth);
            const Ye = await Kq(qe);
            return ye._openRedirect(qe.auth, Pe, "reauthViaRedirect", Ye)
          }(ee, Pe, Ne)
        }

        function Sq(ee, Pe, Ne) {
          return async function(ee, Pe, Ne) {
            const qe = (0, Me.D)(ee);
            Ze(qe.auth, Pe, eN), await qe.auth._initializationPromise;
            const ye = Nq(qe.auth, Ne);
            await XN(!1, qe, Pe.providerId), await uq(ye, qe.auth);
            const Ye = await Kq(qe);
            return ye._openRedirect(qe.auth, Pe, "linkViaRedirect", Ye)
          }(ee, Pe, Ne)
        }
        async function Zq(ee, Pe) {
          return await vP(ee)._initializationPromise, jq(ee, Pe, !1)
        }
        async function jq(ee, Pe) {
          let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Me = vP(ee),
            qe = Nq(Me, Pe),
            ye = new hq(Me, qe, Ne),
            Ye = await ye.execute();
          return Ye && !Ne && (delete Ye.user._redirectEventId, await Me._persistUserIfCurrent(Ye.user), await Me._setRedirectUser(null, Pe)), Ye
        }
        async function Kq(ee) {
          const Pe = ZM(`${ee.uid}:::`);
          return ee._redirectEventId = Pe, await ee.auth._setRedirectUser(ee), await ee.auth._persistUserIfCurrent(ee), Pe
        }
        class zq {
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
            let Pe = !1;
            return this.consumers.forEach((Ne => {
              this.isEventForConsumer(ee, Ne) && (Pe = !0, this.sendToConsumer(ee, Ne), this.saveEventToCache(ee))
            })), this.hasHandledPotentialRedirect || ! function(ee) {
              switch (ee.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return kq(ee);
                default:
                  return !1
              }
            }(ee) || (this.hasHandledPotentialRedirect = !0, Pe || (this.queuedRedirectEvent = ee, Pe = !0)), Pe
          }
          sendToConsumer(ee, Pe) {
            var Ne;
            if (ee.error && !kq(ee)) {
              const Me = (null === (Ne = ee.error.code) || void 0 === Ne ? void 0 : Ne.split("auth/")[1]) || "internal-error";
              Pe.onError(Fe(this.auth, Me))
            } else Pe.onAuthEvent(ee)
          }
          isEventForConsumer(ee, Pe) {
            const Ne = null === Pe.eventId || !!ee.eventId && ee.eventId === Pe.eventId;
            return Pe.filter.includes(ee.type) && Ne
          }
          hasEventBeenHandled(ee) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Wq(ee))
          }
          saveEventToCache(ee) {
            this.cachedEventUids.add(Wq(ee)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Wq(ee) {
          return [ee.type, ee.eventId, ee.sessionId, ee.tenantId].filter((ee => ee)).join("-")
        }

        function kq(ee) {
          let {
            type: Pe,
            error: Ne
          } = ee;
          return "unknown" === Pe && "auth/no-auth-event" === (null === Ne || void 0 === Ne ? void 0 : Ne.code)
        }
        const Dq = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Jq = /^https?/;
        async function vq(ee) {
          if (ee.config.emulator) return;
          const {
            authorizedDomains: Pe
          } = await async function(ee) {
            return Ee(ee, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ee);
          for (const Me of Pe) try {
            if (pq(Me)) return
          } catch (Ne) {}
          Ve(ee, "unauthorized-domain")
        }

        function pq(ee) {
          const Pe = ke(),
            {
              protocol: Ne,
              hostname: Me
            } = new URL(Pe);
          if (ee.startsWith("chrome-extension://")) {
            const qe = new URL(ee);
            return "" === qe.hostname && "" === Me ? "chrome-extension:" === Ne && ee.replace("chrome-extension://", "") === Pe.replace("chrome-extension://", "") : "chrome-extension:" === Ne && qe.hostname === Me
          }
          if (!Jq.test(Ne)) return !1;
          if (Dq.test(ee)) return Me === ee;
          const qe = ee.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + qe + "|" + qe + ")$", "i").test(Me)
        }
        const Aq = new ve(3e4, 6e4);

        function nq() {
          const ee = KM().___jsl;
          if (null === ee || void 0 === ee ? void 0 : ee.H)
            for (const Pe of Object.keys(ee.H))
              if (ee.H[Pe].r = ee.H[Pe].r || [], ee.H[Pe].L = ee.H[Pe].L || [], ee.H[Pe].r = [...ee.H[Pe].L], ee.CP)
                for (let Ne = 0; Ne < ee.CP.length; Ne++) ee.CP[Ne] = null
        }
        let Uq = null;

        function wq(ee) {
          return Uq = Uq || function(ee) {
            return new Promise(((Pe, Ne) => {
              var Me, qe, ye;

              function Ye() {
                nq(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Pe(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    nq(), Ne(Fe(ee, "network-request-failed"))
                  },
                  timeout: Aq.get()
                })
              }
              if (null === (qe = null === (Me = KM().gapi) || void 0 === Me ? void 0 : Me.iframes) || void 0 === qe ? void 0 : qe.Iframe) Pe(gapi.iframes.getContext());
              else {
                if (!(null === (ye = KM().gapi) || void 0 === ye ? void 0 : ye.load)) {
                  const Pe = zP("iframefcb");
                  return KM()[Pe] = () => {
                    gapi.load ? Ye() : Ne(Fe(ee, "network-request-failed"))
                  }, KP(`https://apis.google.com/js/api.js?onload=${Pe}`).catch((ee => Ne(ee)))
                }
                Ye()
              }
            })).catch((ee => {
              throw Uq = null, ee
            }))
          }(ee), Uq
        }
        const Eq = new ve(5e3, 15e3),
          Tq = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          oq = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function gq(ee) {
          const Pe = ee.config;
          Ke(Pe.authDomain, ee, "auth-domain-config-required");
          const Ne = Pe.emulator ? pe(Pe, "emulator/auth/iframe") : `https://${ee.config.authDomain}/__/auth/iframe`,
            ye = {
              apiKey: Pe.apiKey,
              appName: ee.name,
              v: qe.e
            },
            Ye = oq.get(ee.config.apiHost);
          Ye && (ye.eid = Ye);
          const te = ee._getFrameworks();
          return te.length && (ye.fw = te.join(",")), `${Ne}?${(0,Me.ab)(ye).slice(1)}`
        }
        const Gq = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class rq {
          constructor(ee) {
            this.window = ee, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ee) {}
          }
        }

        function Bq(ee, Pe, Ne) {
          let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Ye = Math.max((window.screen.availHeight - ye) / 2, 0).toString(),
            te = Math.max((window.screen.availWidth - qe) / 2, 0).toString();
          let le = "";
          const se = Object.assign(Object.assign({}, Gq), {
              width: qe.toString(),
              height: ye.toString(),
              top: Ye,
              left: te
            }),
            Qe = (0, Me.G)().toLowerCase();
          Ne && (le = LP(Qe) ? "_blank" : Ne), xP(Qe) && (Pe = Pe || "http://localhost", se.scrollbars = "yes");
          const xe = Object.entries(se).reduce(((ee, Pe) => {
            let [Ne, Me] = Pe;
            return `${ee}${Ne}=${Me},`
          }), "");
          if (function() {
              var ee;
              return XP(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.G)()) && !!(null === (ee = window.navigator) || void 0 === ee ? void 0 : ee.standalone)
            }(Qe) && "_self" !== le) return function(ee, Pe) {
            const Ne = document.createElement("a");
            Ne.href = ee, Ne.target = Pe;
            const Me = document.createEvent("MouseEvent");
            Me.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Ne.dispatchEvent(Me)
          }(Pe || "", le), new rq(null);
          const Re = window.open(Pe || "", le, xe);
          Ke(Re, ee, "popup-blocked");
          try {
            Re.focus()
          } catch (Le) {}
          return new rq(Re)
        }
        const Cq = "__/auth/handler",
          fq = "emulator/auth/handler",
          Iq = encodeURIComponent("fac");
        async function iq(ee, Pe, Ne, ye, Ye, te) {
            Ke(ee.config.authDomain, ee, "auth-domain-config-required"), Ke(ee.config.apiKey, ee, "invalid-api-key");
            const le = {
              apiKey: ee.config.apiKey,
              appName: ee.name,
              authType: Ne,
              redirectUrl: ye,
              v: qe.e,
              eventId: Ye
            };
            if (Pe instanceof eN) {
              Pe.setDefaultLanguage(ee.languageCode), le.providerId = Pe.providerId || "", (0, Me.L)(Pe.getCustomParameters()) || (le.customParameters = JSON.stringify(Pe.getCustomParameters()));
              for (const [ee, Pe] of Object.entries(te || {})) le[ee] = Pe
            }
            if (Pe instanceof PN) {
              const ee = Pe.getScopes().filter((ee => "" !== ee));
              ee.length > 0 && (le.scopes = ee.join(","))
            }
            ee.tenantId && (le.tid = ee.tenantId);
            const se = le;
            for (const Me of Object.keys(se)) void 0 === se[Me] && delete se[Me];
            const Qe = await ee._getAppCheckToken(),
              xe = Qe ? `#${Iq}=${encodeURIComponent(Qe)}` : "";
            return `${function(ee){let{config:Pe}=ee;if(!Pe.emulator)return`
            https: //${Pe.authDomain}/${Cq}`;return pe(Pe,fq)}(ee)}?${(0,Me.ab)(se).slice(1)}${xe}`}const Oq="webStorageSupport";const cq=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=FM,this._completeRedirectFn=jq,this._overrideRedirectResult=Hq}async _openPopup(ee,Pe,Ne,Me){var qe;We(null===(qe=this.eventManagers[ee._key()])||void 0===qe?void 0:qe.manager,"_initialize() not called before _openPopup()");return Bq(ee,await iq(ee,Pe,Ne,ke(),Me),ZM())}async _openRedirect(ee,Pe,Ne,Me){await this._originValidation(ee);return function(ee){KM().location.href=ee}(await iq(ee,Pe,Ne,ke(),Me)),new Promise((()=>{}))}_initialize(ee){const Pe=ee._key();if(this.eventManagers[Pe]){const{manager:ee,promise:Ne}=this.eventManagers[Pe];return ee?Promise.resolve(ee):(We(Ne,"If manager is not set, promise should be"),Ne)}const Ne=this.initAndGetManager(ee);return this.eventManagers[Pe]={promise:Ne},Ne.catch((()=>{delete this.eventManagers[Pe]})),Ne}async initAndGetManager(ee){const Pe=await async function(ee){const Pe=await wq(ee),Ne=KM().gapi;return Ke(Ne,ee,"internal-error"),Pe.open({where:document.body,url:gq(ee),messageHandlersFilter:Ne.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Tq,dontclear:!0},(Pe=>new Promise((async(Ne,Me)=>{await Pe.restyle({setHideOnLeave:!1});const qe=Fe(ee,"network-request-failed"),ye=KM().setTimeout((()=>{Me(qe)}),Eq.get());function Ye(){KM().clearTimeout(ye),Ne(Pe)}Pe.ping(Ye).then(Ye,(()=>{Me(qe)}))}))))}(ee),Ne=new zq(ee);return Pe.register("authEvent",(Pe=>{Ke(null===Pe||void 0===Pe?void 0:Pe.authEvent,ee,"invalid-auth-event");return{status:Ne.onEvent(Pe.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ee._key()]={manager:Ne},this.iframes[ee._key()]=Pe,Ne}_isIframeWebStorageSupported(ee,Pe){this.iframes[ee._key()].send(Oq,{type:Oq},(Ne=>{var Me;const qe=null===(Me=null===Ne||void 0===Ne?void 0:Ne[0])||void 0===Me?void 0:Me[Oq];void 0!==qe&&Pe(!!qe),Ve(ee,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ee){const Pe=ee._key();return this.originValidationPromises[Pe]||(this.originValidationPromises[Pe]=vq(ee)),this.originValidationPromises[Pe]}get _shouldInitProactively(){return dP()||RP()||XP()}};class aq{constructor(ee){this.factorId=ee}_process(ee,Pe,Ne){switch(Pe.type){case"enroll":return this._finalizeEnroll(ee,Pe.credential,Ne);case"signin":return this._finalizeSignIn(ee,Pe.credential);default:return ze("unexpected MultiFactorSessionType")}}}class bq extends aq{constructor(ee){super("phone"),this.credential=ee}static _fromCredential(ee){return new bq(ee)}_finalizeEnroll(ee,Pe,Ne){return function(ee,Pe){return Ee(ee,"POST","/v2/accounts/mfaEnrollment:finalize",we(ee,Pe))}(ee,{idToken:Pe,displayName:Ne,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ee,Pe){return function(ee,Pe){return Ee(ee,"POST","/v2/accounts/mfaSignIn:finalize",we(ee,Pe))}(ee,{mfaPendingCredential:Pe,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class ey{constructor(){}static assertion(ee){return bq._fromCredential(ee)}}ey.FACTOR_ID="phone";class Py{static assertionForEnrollment(ee,Pe){return Ny._fromSecret(ee,Pe)}static assertionForSignIn(ee,Pe){return Ny._fromEnrollmentId(ee,Pe)}static async generateSecret(ee){const Pe=ee;Ke("undefined"!==typeof Pe.auth,"internal-error");const Ne=await(Me=Pe.auth,qe={idToken:Pe.credential,totpEnrollmentInfo:{}},Ee(Me,"POST","/v2/accounts/mfaEnrollment:start",we(Me,qe)));var Me,qe;return My._fromStartTotpMfaEnrollmentResponse(Ne,Pe.auth)}}Py.FACTOR_ID="totp";class Ny extends aq{constructor(ee,Pe,Ne){super("totp"),this.otp=ee,this.enrollmentId=Pe,this.secret=Ne}static _fromSecret(ee,Pe){return new Ny(Pe,void 0,ee)}static _fromEnrollmentId(ee,Pe){return new Ny(Pe,ee)}async _finalizeEnroll(ee,Pe,Ne){return Ke("undefined"!==typeof this.secret,ee,"argument-error"),function(ee,Pe){return Ee(ee,"POST","/v2/accounts/mfaEnrollment:finalize",we(ee,Pe))}(ee,{idToken:Pe,displayName:Ne,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ee,Pe){Ke(void 0!==this.enrollmentId&&void 0!==this.otp,ee,"argument-error");const Ne={verificationCode:this.otp};return function(ee,Pe){return Ee(ee,"POST","/v2/accounts/mfaSignIn:finalize",we(ee,Pe))}(ee,{mfaPendingCredential:Pe,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Ne})}}class My{constructor(ee,Pe,Ne,Me,qe,ye,Ye){this.sessionInfo=ye,this.auth=Ye,this.secretKey=ee,this.hashingAlgorithm=Pe,this.codeLength=Ne,this.codeIntervalSeconds=Me,this.enrollmentCompletionDeadline=qe}static _fromStartTotpMfaEnrollmentResponse(ee,Pe){return new My(ee.totpSessionInfo.sharedSecretKey,ee.totpSessionInfo.hashingAlgorithm,ee.totpSessionInfo.verificationCodeLength,ee.totpSessionInfo.periodSec,new Date(ee.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ee.totpSessionInfo.sessionInfo,Pe)}_makeTotpVerificationInfo(ee){return{sessionInfo:this.sessionInfo,verificationCode:ee}}generateQrCodeUrl(ee,Pe){var Ne;let Me=!1;return(qy(ee)||qy(Pe))&&(Me=!0),Me&&(qy(ee)&&(ee=(null===(Ne=this.auth.currentUser)||void 0===Ne?void 0:Ne.email)||"unknownuser"),qy(Pe)&&(Pe=this.auth.name)),`otpauth://totp/${Pe}:${ee}?secret=${this.secretKey}&issuer=${Pe}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function qy(ee){return"undefined"===typeof ee||0===(null===ee||void 0===ee?void 0:ee.length)}var yy="@firebase/auth",Yy="0.23.2";class ty{constructor(ee){this.auth=ee,this.internalListeners=new Map}getUid(){var ee;return this.assertAuthConfigured(),(null===(ee=this.auth.currentUser)||void 0===ee?void 0:ee.uid)||null}async getToken(ee){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ee)}}addAuthTokenListener(ee){if(this.assertAuthConfigured(),this.internalListeners.has(ee))return;const Pe=this.auth.onIdTokenChanged((Pe=>{ee((null===Pe||void 0===Pe?void 0:Pe.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ee,Pe),this.updateProactiveRefresh()}removeAuthTokenListener(ee){this.assertAuthConfigured();const Pe=this.internalListeners.get(ee);Pe&&(this.internalListeners.delete(ee),Pe(),this.updateProactiveRefresh())}assertAuthConfigured(){Ke(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const ly=(0,Me.B)("authIdTokenMaxAge")||300;let sy=null;const Qy=ee=>async Pe=>{const Ne=Pe&&await Pe.getIdTokenResult(),Me=Ne&&((new Date).getTime()-Date.parse(Ne.issuedAtTime))/1e3;if(Me&&Me>ly)return;const qe=null===Ne||void 0===Ne?void 0:Ne.token;sy!==qe&&(sy=qe,await fetch(ee,{method:qe?"POST":"DELETE",headers:qe?{Authorization:`Bearer ${qe}`}:{}}))};function xy(){let ee=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,qe.A)();const Pe=(0,qe.u)(ee,"auth");if(Pe.isInitialized())return Pe.getImmediate();const Ne=AP(ee,{popupRedirectResolver:cq,persistence:[wM,dM,FM]}),ye=(0,Me.B)("authTokenSyncURL");if(ye){const ee=Qy(ye);qM(Ne,ee,(()=>ee(Ne.currentUser))),MM(Ne,(Pe=>ee(Pe)))}const Ye=(0,Me.y)("auth");return Ye&&nP(Ne,`http://${Ye}`),Ne}var Ry;Ry="Browser",(0,qe.v)(new te.i("auth",((ee,Pe)=>{let{options:Ne}=Pe;const Me=ee.getProvider("app").getImmediate(),qe=ee.getProvider("heartbeat"),ye=ee.getProvider("app-check-internal"),{apiKey:Ye,authDomain:te}=Me.options;Ke(Ye&&!Ye.includes(":"),"invalid-api-key",{appName:Me.name});const le={apiKey:Ye,authDomain:te,clientPlatform:Ry,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:VP(Ry)},se=new JP(Me,qe,ye,le);return function(ee,Pe){const Ne=(null===Pe||void 0===Pe?void 0:Pe.persistence)||[],Me=(Array.isArray(Ne)?Ne:[Ne]).map(yP);(null===Pe||void 0===Pe?void 0:Pe.errorMap)&&ee._updateErrorMap(Pe.errorMap),ee._initializeWithPersistence(Me,null===Pe||void 0===Pe?void 0:Pe.popupRedirectResolver)}(se,Ne),se}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ee,Pe,Ne)=>{ee.getProvider("auth-internal").initialize()}))),(0,qe.v)(new te.i("auth-internal",(ee=>(ee=>new ty(ee))(vP(ee.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,qe.F)(yy,Yy,function(ee){switch(ee){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Ry)),(0,qe.F)(yy,Yy,"esm2017")}};Object.freeze(modules);for(const ee in modules)Object.freeze(modules[ee]);