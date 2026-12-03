/*! For license information please see 0vgmun.333.6952e204.chunk.js.LICENSE.txt */
export const id = 333;
export const ids = [333];
export const modules = {
    44171: (II, RI, sI) => {
        sI.r(RI), sI.d(RI, {
          ActionCodeOperation: () => cI,
          ActionCodeURL: () => PR,
          AuthCredential: () => VR,
          AuthErrorCodes: () => wI,
          EmailAuthCredential: () => GR,
          EmailAuthProvider: () => hR,
          FacebookAuthProvider: () => Ws,
          FactorId: () => MI,
          GithubAuthProvider: () => Ts,
          GoogleAuthProvider: () => Qs,
          OAuthCredential: () => NR,
          OAuthProvider: () => ss,
          OperationType: () => AI,
          PhoneAuthCredential: () => oR,
          PhoneAuthProvider: () => WQ,
          PhoneMultiFactorGenerator: () => sT,
          ProviderId: () => OI,
          RecaptchaVerifier: () => oW,
          SAMLAuthProvider: () => gs,
          SignInMethod: () => lI,
          TotpMultiFactorGenerator: () => WT,
          TotpSecret: () => TT,
          TwitterAuthProvider: () => Ms,
          applyActionCode: () => Cs,
          beforeAuthStateChanged: () => eW,
          browserLocalPersistence: () => xW,
          browserPopupRedirectResolver: () => hQ,
          browserSessionPersistence: () => HW,
          checkActionCode: () => Fs,
          confirmPasswordReset: () => Ls,
          connectAuthEmulator: () => FR,
          createUserWithEmailAndPassword: () => ms,
          debugErrorMap: () => JI,
          deleteUser: () => AW,
          fetchSignInMethodsForEmail: () => fs,
          getAdditionalUserInfo: () => sW,
          getAuth: () => zT,
          getIdToken: () => GI,
          getIdTokenResult: () => uI,
          getMultiFactorResolver: () => JW,
          getRedirectResult: () => vQ,
          inMemoryPersistence: () => gR,
          indexedDBLocalPersistence: () => DW,
          initializeAuth: () => CR,
          initializeRecaptchaConfig: () => QW,
          isSignInWithEmailLink: () => Bs,
          linkWithCredential: () => Hs,
          linkWithPhoneNumber: () => hW,
          linkWithPopup: () => zQ,
          linkWithRedirect: () => pQ,
          multiFactor: () => wW,
          onAuthStateChanged: () => gW,
          onIdTokenChanged: () => TW,
          parseActionCodeURL: () => yR,
          prodErrorMap: () => qI,
          reauthenticateWithCredential: () => ps,
          reauthenticateWithPhoneNumber: () => IQ,
          reauthenticateWithPopup: () => cQ,
          reauthenticateWithRedirect: () => HQ,
          reload: () => IR,
          sendEmailVerification: () => Ys,
          sendPasswordResetEmail: () => Zs,
          sendSignInLinkToEmail: () => Ds,
          setPersistence: () => WW,
          signInAnonymously: () => cs,
          signInWithCredential: () => Ss,
          signInWithCustomToken: () => vs,
          signInWithEmailAndPassword: () => Vs,
          signInWithEmailLink: () => ts,
          signInWithPhoneNumber: () => yW,
          signInWithPopup: () => AQ,
          signInWithRedirect: () => SQ,
          signOut: () => lW,
          unlink: () => ws,
          updateCurrentUser: () => OW,
          updateEmail: () => us,
          updatePassword: () => Ns,
          updatePhoneNumber: () => sQ,
          updateProfile: () => Gs,
          useDeviceLanguage: () => MW,
          verifyBeforeUpdateEmail: () => Us,
          verifyPasswordResetCode: () => is
        });
        var WI = sI(44160),
          QI = sI(44147);

        function TI(II, RI) {
          var sI = {};
          for (var WI in II) Object.prototype.hasOwnProperty.call(II, WI) && RI.indexOf(WI) < 0 && (sI[WI] = II[WI]);
          if (null != II && "function" === typeof Object.getOwnPropertySymbols) {
            var QI = 0;
            for (WI = Object.getOwnPropertySymbols(II); QI < WI.length; QI++) RI.indexOf(WI[QI]) < 0 && Object.prototype.propertyIsEnumerable.call(II, WI[QI]) && (sI[WI[QI]] = II[WI[QI]])
          }
          return sI
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var eI = sI(44162),
          gI = sI(44152);
        const MI = {
            PHONE: "phone",
            TOTP: "totp"
          },
          OI = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          lI = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          AI = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          cI = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function zI() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const JI = function() {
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
          qI = zI,
          XI = new WI.g("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          wI = {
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
          EI = new eI.e("@firebase/auth");

        function kI(II) {
          if (EI.logLevel <= eI.c.ERROR) {
            for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
            EI.error(`Auth (${QI.e}): ${II}`, ...sI)
          }
        }

        function bI(II) {
          for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
          throw pI(II, ...sI)
        }

        function xI(II) {
          for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
          return pI(II, ...sI)
        }

        function SI(II, RI, sI) {
          const QI = Object.assign(Object.assign({}, qI()), {
            [RI]: sI
          });
          return new WI.g("auth", "Firebase", QI).create(RI, {
            appName: II.name
          })
        }

        function HI(II, RI, sI) {
          if (!(RI instanceof sI)) throw sI.name !== RI.constructor.name && bI(II, "argument-error"), SI(II, "argument-error", `Type of ${RI.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function pI(II) {
          for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
          if ("string" !== typeof II) {
            const RI = sI[0],
              WI = [...sI.slice(1)];
            return WI[0] && (WI[0].appName = II.name), II._errorFactory.create(RI, ...WI)
          }
          return XI.create(II, ...sI)
        }

        function vI(II, RI) {
          if (!II) {
            for (var sI = arguments.length, WI = new Array(sI > 2 ? sI - 2 : 0), QI = 2; QI < sI; QI++) WI[QI - 2] = arguments[QI];
            throw pI(RI, ...WI)
          }
        }

        function KI(II) {
          const RI = "INTERNAL ASSERTION FAILED: " + II;
          throw kI(RI), new Error(RI)
        }

        function rI(II, RI) {
          II || KI(RI)
        }

        function dI() {
          var II;
          return "undefined" !== typeof self && (null === (II = self.location) || void 0 === II ? void 0 : II.href) || ""
        }

        function jI() {
          return "http:" === nI() || "https:" === nI()
        }

        function nI() {
          var II;
          return "undefined" !== typeof self && (null === (II = self.location) || void 0 === II ? void 0 : II.protocol) || null
        }
        class ZI {
          constructor(II, RI) {
            this.shortDelay = II, this.longDelay = RI, rI(RI > II, "Short delay should be less than long delay!"), this.isMobile = (0, WI.gb)() || (0, WI.hb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (jI() || (0, WI.V)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function LI(II, RI) {
          rI(II.emulator, "Emulator should always be set here");
          const {
            url: sI
          } = II.emulator;
          return RI ? `${sI}${RI.startsWith("/")?RI.slice(1):RI}` : sI
        }
        class CI {
          static initialize(II, RI, sI) {
            this.fetchImpl = II, RI && (this.headersImpl = RI), sI && (this.responseImpl = sI)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void KI("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void KI("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void KI("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const FI = {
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
          iI = new ZI(3e4, 6e4);

        function mI(II, RI) {
          return II.tenantId && !RI.tenantId ? Object.assign(Object.assign({}, RI), {
            tenantId: II.tenantId
          }) : RI
        }
        async function VI(II, RI, sI, QI) {
          return DI(II, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let TI = {},
              eI = {};
            QI && ("GET" === RI ? eI = QI : TI = {
              body: JSON.stringify(QI)
            });
            const gI = (0, WI.lb)(Object.assign({
                key: II.config.apiKey
              }, eI)).slice(1),
              MI = await II._getAdditionalHeaders();
            return MI["Content-Type"] = "application/json", II.languageCode && (MI["X-Firebase-Locale"] = II.languageCode), CI.fetch()(tI(II, II.config.apiHost, sI, gI), Object.assign({
              method: RI,
              headers: MI,
              referrerPolicy: "no-referrer"
            }, TI))
          }))
        }
        async function DI(II, RI, sI) {
          II._canInitEmulator = !1;
          const QI = Object.assign(Object.assign({}, FI), RI);
          try {
            const RI = new fI(II),
              WI = await Promise.race([sI(), RI.promise]);
            RI.clearNetworkTimeout();
            const TI = await WI.json();
            if ("needConfirmation" in TI) throw YI(II, "account-exists-with-different-credential", TI);
            if (WI.ok && !("errorMessage" in TI)) return TI;
            {
              const RI = WI.ok ? TI.errorMessage : TI.error.message,
                [sI, eI] = RI.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === sI) throw YI(II, "credential-already-in-use", TI);
              if ("EMAIL_EXISTS" === sI) throw YI(II, "email-already-in-use", TI);
              if ("USER_DISABLED" === sI) throw YI(II, "user-disabled", TI);
              const gI = QI[sI] || sI.toLowerCase().replace(/[_\s]+/g, "-");
              if (eI) throw SI(II, gI, eI);
              bI(II, gI)
            }
          } catch (TI) {
            if (TI instanceof WI.j) throw TI;
            bI(II, "network-request-failed", {
              message: String(TI)
            })
          }
        }
        async function BI(II, RI, sI, WI) {
          let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const TI = await VI(II, RI, sI, WI, QI);
          return "mfaPendingCredential" in TI && bI(II, "multi-factor-auth-required", {
            _serverResponse: TI
          }), TI
        }

        function tI(II, RI, sI, WI) {
          const QI = `${RI}${sI}?${WI}`;
          return II.config.emulator ? LI(II.config, QI) : `${II.config.apiScheme}://${QI}`
        }
        class fI {
          constructor(II) {
            this.auth = II, this.timer = null, this.promise = new Promise(((II, RI) => {
              this.timer = setTimeout((() => RI(xI(this.auth, "network-request-failed"))), iI.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function YI(II, RI, sI) {
          const WI = {
            appName: II.name
          };
          sI.email && (WI.email = sI.email), sI.phoneNumber && (WI.phoneNumber = sI.phoneNumber);
          const QI = xI(II, RI, WI);
          return QI.customData._tokenResponse = sI, QI
        }

        function UI(II) {
          if (II) try {
            const RI = new Date(Number(II));
            if (!isNaN(RI.getTime())) return RI.toUTCString()
          } catch (RI) {}
        }

        function GI(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, WI.O)(II).getIdToken(RI)
        }
        async function uI(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const sI = (0, WI.O)(II),
            QI = await sI.getIdToken(RI),
            TI = aI(QI);
          vI(TI && TI.exp && TI.auth_time && TI.iat, sI.auth, "internal-error");
          const eI = "object" === typeof TI.firebase ? TI.firebase : void 0,
            gI = null === eI || void 0 === eI ? void 0 : eI.sign_in_provider;
          return {
            claims: TI,
            token: QI,
            authTime: UI(NI(TI.auth_time)),
            issuedAtTime: UI(NI(TI.iat)),
            expirationTime: UI(NI(TI.exp)),
            signInProvider: gI || null,
            signInSecondFactor: (null === eI || void 0 === eI ? void 0 : eI.sign_in_second_factor) || null
          }
        }

        function NI(II) {
          return 1e3 * Number(II)
        }

        function aI(II) {
          const [RI, sI, QI] = II.split(".");
          if (void 0 === RI || void 0 === sI || void 0 === QI) return kI("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const II = (0, WI.n)(sI);
            return II ? JSON.parse(II) : (kI("Failed to decode base64 JWT payload"), null)
          } catch (TI) {
            return kI("Caught error parsing JWT payload as JSON", null === TI || void 0 === TI ? void 0 : TI.toString()), null
          }
        }
        async function oI(II, RI) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return RI;
          try {
            return await RI
          } catch (sI) {
            throw sI instanceof WI.j && function(II) {
              let {
                code: RI
              } = II;
              return "auth/user-disabled" === RI || "auth/user-token-expired" === RI
            }(sI) && II.auth.currentUser === II && await II.auth.signOut(), sI
          }
        }
        class PI {
          constructor(II) {
            this.user = II, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(II) {
            var RI;
            if (II) {
              const II = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), II
            } {
              this.errorBackoff = 3e4;
              const II = (null !== (RI = this.user.stsTokenManager.expirationTime) && void 0 !== RI ? RI : 0) - Date.now() - 3e5;
              return Math.max(0, II)
            }
          }
          schedule() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const RI = this.getInterval(II);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), RI)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (II) {
              return void("auth/network-request-failed" === (null === II || void 0 === II ? void 0 : II.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class yI {
          constructor(II, RI) {
            this.createdAt = II, this.lastLoginAt = RI, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = UI(this.lastLoginAt), this.creationTime = UI(this.createdAt)
          }
          _copy(II) {
            this.createdAt = II.createdAt, this.lastLoginAt = II.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function hI(II) {
          var RI;
          const sI = II.auth,
            WI = await II.getIdToken(),
            QI = await oI(II, async function(II, RI) {
              return VI(II, "POST", "/v1/accounts:lookup", RI)
            }(sI, {
              idToken: WI
            }));
          vI(null === QI || void 0 === QI ? void 0 : QI.users.length, sI, "internal-error");
          const eI = QI.users[0];
          II._notifyReloadListener(eI);
          const gI = (null === (RI = eI.providerUserInfo) || void 0 === RI ? void 0 : RI.length) ? eI.providerUserInfo.map((II => {
            var {
              providerId: RI
            } = II, sI = TI(II, ["providerId"]);
            return {
              providerId: RI,
              uid: sI.rawId || "",
              displayName: sI.displayName || null,
              email: sI.email || null,
              phoneNumber: sI.phoneNumber || null,
              photoURL: sI.photoUrl || null
            }
          })) : [];
          const MI = (OI = II.providerData, lI = gI, [...OI.filter((II => !lI.some((RI => RI.providerId === II.providerId)))), ...lI]);
          var OI, lI;
          const AI = II.isAnonymous,
            cI = !(II.email && eI.passwordHash) && !(null === MI || void 0 === MI ? void 0 : MI.length),
            zI = !!AI && cI,
            JI = {
              uid: eI.localId,
              displayName: eI.displayName || null,
              photoURL: eI.photoUrl || null,
              email: eI.email || null,
              emailVerified: eI.emailVerified || !1,
              phoneNumber: eI.phoneNumber || null,
              tenantId: eI.tenantId || null,
              providerData: MI,
              metadata: new yI(eI.createdAt, eI.lastLoginAt),
              isAnonymous: zI
            };
          Object.assign(II, JI)
        }
        async function IR(II) {
          const RI = (0, WI.O)(II);
          await hI(RI), await RI.auth._persistUserIfCurrent(RI), RI.auth._notifyListenersIfCurrent(RI)
        }
        class RR {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(II) {
            vI(II.idToken, "internal-error"), vI("undefined" !== typeof II.idToken, "internal-error"), vI("undefined" !== typeof II.refreshToken, "internal-error");
            const RI = "expiresIn" in II && "undefined" !== typeof II.expiresIn ? Number(II.expiresIn) : function(II) {
              const RI = aI(II);
              return vI(RI, "internal-error"), vI("undefined" !== typeof RI.exp, "internal-error"), vI("undefined" !== typeof RI.iat, "internal-error"), Number(RI.exp) - Number(RI.iat)
            }(II.idToken);
            this.updateTokensAndExpiration(II.idToken, II.refreshToken, RI)
          }
          async getToken(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return vI(!this.accessToken || this.refreshToken, II, "user-token-expired"), RI || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(II, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(II, RI) {
            const {
              accessToken: sI,
              refreshToken: QI,
              expiresIn: TI
            } = await async function(II, RI) {
              const sI = await DI(II, {}, (async () => {
                const sI = (0, WI.lb)({
                    grant_type: "refresh_token",
                    refresh_token: RI
                  }).slice(1),
                  {
                    tokenApiHost: QI,
                    apiKey: TI
                  } = II.config,
                  eI = tI(II, QI, "/v1/token", `key=${TI}`),
                  gI = await II._getAdditionalHeaders();
                return gI["Content-Type"] = "application/x-www-form-urlencoded", CI.fetch()(eI, {
                  method: "POST",
                  headers: gI,
                  body: sI
                })
              }));
              return {
                accessToken: sI.access_token,
                expiresIn: sI.expires_in,
                refreshToken: sI.refresh_token
              }
            }(II, RI);
            this.updateTokensAndExpiration(sI, QI, Number(TI))
          }
          updateTokensAndExpiration(II, RI, sI) {
            this.refreshToken = RI || null, this.accessToken = II || null, this.expirationTime = Date.now() + 1e3 * sI
          }
          static fromJSON(II, RI) {
            const {
              refreshToken: sI,
              accessToken: WI,
              expirationTime: QI
            } = RI, TI = new RR;
            return sI && (vI("string" === typeof sI, "internal-error", {
              appName: II
            }), TI.refreshToken = sI), WI && (vI("string" === typeof WI, "internal-error", {
              appName: II
            }), TI.accessToken = WI), QI && (vI("number" === typeof QI, "internal-error", {
              appName: II
            }), TI.expirationTime = QI), TI
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(II) {
            this.accessToken = II.accessToken, this.refreshToken = II.refreshToken, this.expirationTime = II.expirationTime
          }
          _clone() {
            return Object.assign(new RR, this.toJSON())
          }
          _performRefresh() {
            return KI("not implemented")
          }
        }

        function sR(II, RI) {
          vI("string" === typeof II || "undefined" === typeof II, "internal-error", {
            appName: RI
          })
        }
        class WR {
          constructor(II) {
            var {
              uid: RI,
              auth: sI,
              stsTokenManager: WI
            } = II, QI = TI(II, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new PI(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = RI, this.auth = sI, this.stsTokenManager = WI, this.accessToken = WI.accessToken, this.displayName = QI.displayName || null, this.email = QI.email || null, this.emailVerified = QI.emailVerified || !1, this.phoneNumber = QI.phoneNumber || null, this.photoURL = QI.photoURL || null, this.isAnonymous = QI.isAnonymous || !1, this.tenantId = QI.tenantId || null, this.providerData = QI.providerData ? [...QI.providerData] : [], this.metadata = new yI(QI.createdAt || void 0, QI.lastLoginAt || void 0)
          }
          async getIdToken(II) {
            const RI = await oI(this, this.stsTokenManager.getToken(this.auth, II));
            return vI(RI, this.auth, "internal-error"), this.accessToken !== RI && (this.accessToken = RI, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), RI
          }
          getIdTokenResult(II) {
            return uI(this, II)
          }
          reload() {
            return IR(this)
          }
          _assign(II) {
            this !== II && (vI(this.uid === II.uid, this.auth, "internal-error"), this.displayName = II.displayName, this.photoURL = II.photoURL, this.email = II.email, this.emailVerified = II.emailVerified, this.phoneNumber = II.phoneNumber, this.isAnonymous = II.isAnonymous, this.tenantId = II.tenantId, this.providerData = II.providerData.map((II => Object.assign({}, II))), this.metadata._copy(II.metadata), this.stsTokenManager._assign(II.stsTokenManager))
          }
          _clone(II) {
            const RI = new WR(Object.assign(Object.assign({}, this), {
              auth: II,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return RI.metadata._copy(this.metadata), RI
          }
          _onReload(II) {
            vI(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = II, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(II) {
            this.reloadListener ? this.reloadListener(II) : this.reloadUserInfo = II
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              sI = !1;
            II.idToken && II.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(II), sI = !0), RI && await hI(this), await this.auth._persistUserIfCurrent(this), sI && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const II = await this.getIdToken();
            return await oI(this, async function(II, RI) {
              return VI(II, "POST", "/v1/accounts:delete", RI)
            }(this.auth, {
              idToken: II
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
              providerData: this.providerData.map((II => Object.assign({}, II))),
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
          static _fromJSON(II, RI) {
            var sI, WI, QI, TI, eI, gI, MI, OI;
            const lI = null !== (sI = RI.displayName) && void 0 !== sI ? sI : void 0,
              AI = null !== (WI = RI.email) && void 0 !== WI ? WI : void 0,
              cI = null !== (QI = RI.phoneNumber) && void 0 !== QI ? QI : void 0,
              zI = null !== (TI = RI.photoURL) && void 0 !== TI ? TI : void 0,
              JI = null !== (eI = RI.tenantId) && void 0 !== eI ? eI : void 0,
              qI = null !== (gI = RI._redirectEventId) && void 0 !== gI ? gI : void 0,
              XI = null !== (MI = RI.createdAt) && void 0 !== MI ? MI : void 0,
              wI = null !== (OI = RI.lastLoginAt) && void 0 !== OI ? OI : void 0,
              {
                uid: EI,
                emailVerified: kI,
                isAnonymous: bI,
                providerData: xI,
                stsTokenManager: SI
              } = RI;
            vI(EI && SI, II, "internal-error");
            const HI = RR.fromJSON(this.name, SI);
            vI("string" === typeof EI, II, "internal-error"), sR(lI, II.name), sR(AI, II.name), vI("boolean" === typeof kI, II, "internal-error"), vI("boolean" === typeof bI, II, "internal-error"), sR(cI, II.name), sR(zI, II.name), sR(JI, II.name), sR(qI, II.name), sR(XI, II.name), sR(wI, II.name);
            const pI = new WR({
              uid: EI,
              auth: II,
              email: AI,
              emailVerified: kI,
              displayName: lI,
              isAnonymous: bI,
              photoURL: zI,
              phoneNumber: cI,
              tenantId: JI,
              stsTokenManager: HI,
              createdAt: XI,
              lastLoginAt: wI
            });
            return xI && Array.isArray(xI) && (pI.providerData = xI.map((II => Object.assign({}, II)))), qI && (pI._redirectEventId = qI), pI
          }
          static async _fromIdTokenResponse(II, RI) {
            let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const WI = new RR;
            WI.updateFromServerResponse(RI);
            const QI = new WR({
              uid: RI.localId,
              auth: II,
              stsTokenManager: WI,
              isAnonymous: sI
            });
            return await hI(QI), QI
          }
        }
        const QR = new Map;

        function TR(II) {
          rI(II instanceof Function, "Expected a class definition");
          let RI = QR.get(II);
          return RI ? (rI(RI instanceof II, "Instance stored in cache mismatched with class"), RI) : (RI = new II, QR.set(II, RI), RI)
        }
        class eR {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(II, RI) {
            this.storage[II] = RI
          }
          async _get(II) {
            const RI = this.storage[II];
            return void 0 === RI ? null : RI
          }
          async _remove(II) {
            delete this.storage[II]
          }
          _addListener(II, RI) {}
          _removeListener(II, RI) {}
        }
        eR.type = "NONE";
        const gR = eR;

        function MR(II, RI, sI) {
          return `firebase:${II}:${RI}:${sI}`
        }
        class OR {
          constructor(II, RI, sI) {
            this.persistence = II, this.auth = RI, this.userKey = sI;
            const {
              config: WI,
              name: QI
            } = this.auth;
            this.fullUserKey = MR(this.userKey, WI.apiKey, QI), this.fullPersistenceKey = MR("persistence", WI.apiKey, QI), this.boundEventHandler = RI._onStorageEvent.bind(RI), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(II) {
            return this.persistence._set(this.fullUserKey, II.toJSON())
          }
          async getCurrentUser() {
            const II = await this.persistence._get(this.fullUserKey);
            return II ? WR._fromJSON(this.auth, II) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(II) {
            if (this.persistence === II) return;
            const RI = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = II, RI ? this.setCurrentUser(RI) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(II, RI) {
            let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!RI.length) return new OR(TR(gR), II, sI);
            const WI = (await Promise.all(RI.map((async II => {
              if (await II._isAvailable()) return II
            })))).filter((II => II));
            let QI = WI[0] || TR(gR);
            const TI = MR(sI, II.config.apiKey, II.name);
            let eI = null;
            for (const OI of RI) try {
              const RI = await OI._get(TI);
              if (RI) {
                const sI = WR._fromJSON(II, RI);
                OI !== QI && (eI = sI), QI = OI;
                break
              }
            } catch (MI) {}
            const gI = WI.filter((II => II._shouldAllowMigration));
            return QI._shouldAllowMigration && gI.length ? (QI = gI[0], eI && await QI._set(TI, eI.toJSON()), await Promise.all(RI.map((async II => {
              if (II !== QI) try {
                await II._remove(TI)
              } catch (MI) {}
            }))), new OR(QI, II, sI)) : new OR(QI, II, sI)
          }
        }

        function lR(II) {
          const RI = II.toLowerCase();
          if (RI.includes("opera/") || RI.includes("opr/") || RI.includes("opios/")) return "Opera";
          if (JR(RI)) return "IEMobile";
          if (RI.includes("msie") || RI.includes("trident/")) return "IE";
          if (RI.includes("edge/")) return "Edge";
          if (AR(RI)) return "Firefox";
          if (RI.includes("silk/")) return "Silk";
          if (XR(RI)) return "Blackberry";
          if (wR(RI)) return "Webos";
          if (cR(RI)) return "Safari";
          if ((RI.includes("chrome/") || zR(RI)) && !RI.includes("edge/")) return "Chrome";
          if (qR(RI)) return "Android";
          {
            const RI = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              sI = II.match(RI);
            if (2 === (null === sI || void 0 === sI ? void 0 : sI.length)) return sI[1]
          }
          return "Other"
        }

        function AR() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WI.S)();
          return /firefox\//i.test(II)
        }

        function cR() {
          const II = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WI.S)()).toLowerCase();
          return II.includes("safari/") && !II.includes("chrome/") && !II.includes("crios/") && !II.includes("android")
        }

        function zR() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WI.S)();
          return /crios\//i.test(II)
        }

        function JR() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WI.S)();
          return /iemobile/i.test(II)
        }

        function qR() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WI.S)();
          return /android/i.test(II)
        }

        function XR() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WI.S)();
          return /blackberry/i.test(II)
        }

        function wR() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WI.S)();
          return /webos/i.test(II)
        }

        function ER() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WI.S)();
          return /iphone|ipad|ipod/i.test(II) || /macintosh/i.test(II) && /mobile/i.test(II)
        }

        function kR() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WI.S)();
          return ER(II) || qR(II) || wR(II) || XR(II) || /windows phone/i.test(II) || JR(II)
        }

        function bR(II) {
          let RI, sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (II) {
            case "Browser":
              RI = lR((0, WI.S)());
              break;
            case "Worker":
              RI = `${lR((0,WI.S)())}-${II}`;
              break;
            default:
              RI = II
          }
          const TI = sI.length ? sI.join(",") : "FirebaseCore-web";
          return `${RI}/JsCore/${QI.e}/${TI}`
        }
        async function xR(II, RI) {
          return VI(II, "GET", "/v2/recaptchaConfig", mI(II, RI))
        }

        function SR(II) {
          return void 0 !== II && void 0 !== II.getResponse
        }

        function HR(II) {
          return void 0 !== II && void 0 !== II.enterprise
        }
        class pR {
          constructor(II) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === II.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = II.recaptchaKey.split("/")[3], this.emailPasswordEnabled = II.recaptchaEnforcementState.some((II => "EMAIL_PASSWORD_PROVIDER" === II.provider && "OFF" !== II.enforcementState))
          }
        }

        function vR(II) {
          return new Promise(((RI, sI) => {
            const WI = document.createElement("script");
            WI.setAttribute("src", II), WI.onload = RI, WI.onerror = II => {
                const RI = xI("internal-error");
                RI.customData = II, sI(RI)
              }, WI.type = "text/javascript", WI.charset = "UTF-8",
              function() {
                var II, RI;
                return null !== (RI = null === (II = document.getElementsByTagName("head")) || void 0 === II ? void 0 : II[0]) && void 0 !== RI ? RI : document
              }().appendChild(WI)
          }))
        }

        function KR(II) {
          return `__${II}${Math.floor(1e6*Math.random())}`
        }
        class rR {
          constructor(II) {
            this.type = "recaptcha-enterprise", this.auth = ZR(II)
          }
          async verify() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function sI(RI, sI, WI) {
              const QI = window.grecaptcha;
              HR(QI) ? QI.enterprise.ready((() => {
                QI.enterprise.execute(RI, {
                  action: II
                }).then((II => {
                  sI(II)
                })).catch((() => {
                  sI("NO_RECAPTCHA")
                }))
              })) : WI(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((II, WI) => {
              (async function(II) {
                if (!RI) {
                  if (null == II.tenantId && null != II._agentRecaptchaConfig) return II._agentRecaptchaConfig.siteKey;
                  if (null != II.tenantId && void 0 !== II._tenantRecaptchaConfigs[II.tenantId]) return II._tenantRecaptchaConfigs[II.tenantId].siteKey
                }
                return new Promise((async (RI, sI) => {
                  xR(II, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((WI => {
                    if (void 0 !== WI.recaptchaKey) {
                      const sI = new pR(WI);
                      return null == II.tenantId ? II._agentRecaptchaConfig = sI : II._tenantRecaptchaConfigs[II.tenantId] = sI, RI(sI.siteKey)
                    }
                    sI(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((II => {
                    sI(II)
                  }))
                }))
              })(this.auth).then((QI => {
                if (!RI && HR(window.grecaptcha)) sI(QI, II, WI);
                else {
                  if ("undefined" === typeof window) return void WI(new Error("RecaptchaVerifier is only supported in browser"));
                  vR("https://www.google.com/recaptcha/enterprise.js?render=" + QI).then((() => {
                    sI(QI, II, WI)
                  })).catch((II => {
                    WI(II)
                  }))
                }
              })).catch((II => {
                WI(II)
              }))
            }))
          }
        }
        async function dR(II, RI, sI) {
          let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const QI = new rR(II);
          let TI;
          try {
            TI = await QI.verify(sI)
          } catch (gI) {
            TI = await QI.verify(sI, !0)
          }
          const eI = Object.assign({}, RI);
          return WI ? Object.assign(eI, {
            captchaResp: TI
          }) : Object.assign(eI, {
            captchaResponse: TI
          }), Object.assign(eI, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(eI, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), eI
        }
        class jR {
          constructor(II) {
            this.auth = II, this.queue = []
          }
          pushCallback(II, RI) {
            const sI = RI => new Promise(((sI, WI) => {
              try {
                sI(II(RI))
              } catch (QI) {
                WI(QI)
              }
            }));
            sI.onAbort = RI, this.queue.push(sI);
            const WI = this.queue.length - 1;
            return () => {
              this.queue[WI] = () => Promise.resolve()
            }
          }
          async runMiddleware(II) {
            if (this.auth.currentUser === II) return;
            const RI = [];
            try {
              for (const sI of this.queue) await sI(II), sI.onAbort && RI.push(sI.onAbort)
            } catch (sI) {
              RI.reverse();
              for (const II of RI) try {
                II()
              } catch (WI) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === sI || void 0 === sI ? void 0 : sI.message
              })
            }
          }
        }
        class nR {
          constructor(II, RI, sI, WI) {
            this.app = II, this.heartbeatServiceProvider = RI, this.appCheckServiceProvider = sI, this.config = WI, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new LR(this), this.idTokenSubscription = new LR(this), this.beforeStateQueue = new jR(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = XI, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = II.name, this.clientVersion = WI.sdkClientVersion
          }
          _initializeWithPersistence(II, RI) {
            return RI && (this._popupRedirectResolver = TR(RI)), this._initializationPromise = this.queue((async () => {
              var sI, WI;
              if (!this._deleted && (this.persistenceManager = await OR.create(this, II), !this._deleted)) {
                if (null === (sI = this._popupRedirectResolver) || void 0 === sI ? void 0 : sI._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (QI) {}
                await this.initializeCurrentUser(RI), this.lastNotifiedUid = (null === (WI = this.currentUser) || void 0 === WI ? void 0 : WI.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const II = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || II ? this.currentUser && II && this.currentUser.uid === II.uid ? (this._currentUser._assign(II), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(II, !0) : void 0
          }
          async initializeCurrentUser(II) {
            var RI;
            const sI = await this.assertedPersistence.getCurrentUser();
            let WI = sI,
              QI = !1;
            if (II && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const sI = null === (RI = this.redirectUser) || void 0 === RI ? void 0 : RI._redirectEventId,
                TI = null === WI || void 0 === WI ? void 0 : WI._redirectEventId,
                eI = await this.tryRedirectSignIn(II);
              sI && sI !== TI || !(null === eI || void 0 === eI ? void 0 : eI.user) || (WI = eI.user, QI = !0)
            }
            if (!WI) return this.directlySetCurrentUser(null);
            if (!WI._redirectEventId) {
              if (QI) try {
                await this.beforeStateQueue.runMiddleware(WI)
              } catch (TI) {
                WI = sI, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(TI)))
              }
              return WI ? this.reloadAndSetCurrentUserOrClear(WI) : this.directlySetCurrentUser(null)
            }
            return vI(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === WI._redirectEventId ? this.directlySetCurrentUser(WI) : this.reloadAndSetCurrentUserOrClear(WI)
          }
          async tryRedirectSignIn(II) {
            let RI = null;
            try {
              RI = await this._popupRedirectResolver._completeRedirectFn(this, II, !0)
            } catch (sI) {
              await this._setRedirectUser(null)
            }
            return RI
          }
          async reloadAndSetCurrentUserOrClear(II) {
            try {
              await hI(II)
            } catch (RI) {
              if ("auth/network-request-failed" !== (null === RI || void 0 === RI ? void 0 : RI.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(II)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const II = navigator;
              return II.languages && II.languages[0] || II.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(II) {
            const RI = II ? (0, WI.O)(II) : null;
            return RI && vI(RI.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(RI && RI._clone(this))
          }
          async _updateCurrentUser(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return II && vI(this.tenantId === II.tenantId, this, "tenant-id-mismatch"), RI || await this.beforeStateQueue.runMiddleware(II), this.queue((async () => {
              await this.directlySetCurrentUser(II), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(II) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(TR(II))
            }))
          }
          async initializeRecaptchaConfig() {
            const II = await xR(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              RI = new pR(II);
            if (null == this.tenantId ? this._agentRecaptchaConfig = RI : this._tenantRecaptchaConfigs[this.tenantId] = RI, RI.emailPasswordEnabled) {
              new rR(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(II) {
            this._errorFactory = new WI.g("auth", "Firebase", II())
          }
          onAuthStateChanged(II, RI, sI) {
            return this.registerStateListener(this.authStateSubscription, II, RI, sI)
          }
          beforeAuthStateChanged(II, RI) {
            return this.beforeStateQueue.pushCallback(II, RI)
          }
          onIdTokenChanged(II, RI, sI) {
            return this.registerStateListener(this.idTokenSubscription, II, RI, sI)
          }
          toJSON() {
            var II;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (II = this._currentUser) || void 0 === II ? void 0 : II.toJSON()
            }
          }
          async _setRedirectUser(II, RI) {
            const sI = await this.getOrInitRedirectPersistenceManager(RI);
            return null === II ? sI.removeCurrentUser() : sI.setCurrentUser(II)
          }
          async getOrInitRedirectPersistenceManager(II) {
            if (!this.redirectPersistenceManager) {
              const RI = II && TR(II) || this._popupRedirectResolver;
              vI(RI, this, "argument-error"), this.redirectPersistenceManager = await OR.create(this, [TR(RI._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(II) {
            var RI, sI;
            return this._isInitialized && await this.queue((async () => {})), (null === (RI = this._currentUser) || void 0 === RI ? void 0 : RI._redirectEventId) === II ? this._currentUser : (null === (sI = this.redirectUser) || void 0 === sI ? void 0 : sI._redirectEventId) === II ? this.redirectUser : null
          }
          async _persistUserIfCurrent(II) {
            if (II === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(II)))
          }
          _notifyListenersIfCurrent(II) {
            II === this.currentUser && this.notifyAuthListeners()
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
            var II, RI;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const sI = null !== (RI = null === (II = this.currentUser) || void 0 === II ? void 0 : II.uid) && void 0 !== RI ? RI : null;
            this.lastNotifiedUid !== sI && (this.lastNotifiedUid = sI, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(II, RI, sI, WI) {
            if (this._deleted) return () => {};
            const QI = "function" === typeof RI ? RI : RI.next.bind(RI),
              TI = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return vI(TI, this, "internal-error"), TI.then((() => QI(this.currentUser))), "function" === typeof RI ? II.addObserver(RI, sI, WI) : II.addObserver(RI)
          }
          async directlySetCurrentUser(II) {
            this.currentUser && this.currentUser !== II && this._currentUser._stopProactiveRefresh(), II && this.isProactiveRefreshEnabled && II._startProactiveRefresh(), this.currentUser = II, II ? await this.assertedPersistence.setCurrentUser(II) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(II) {
            return this.operations = this.operations.then(II, II), this.operations
          }
          get assertedPersistence() {
            return vI(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(II) {
            II && !this.frameworks.includes(II) && (this.frameworks.push(II), this.frameworks.sort(), this.clientVersion = bR(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var II;
            const RI = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (RI["X-Firebase-gmpid"] = this.app.options.appId);
            const sI = await (null === (II = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === II ? void 0 : II.getHeartbeatsHeader());
            sI && (RI["X-Firebase-Client"] = sI);
            const WI = await this._getAppCheckToken();
            return WI && (RI["X-Firebase-AppCheck"] = WI), RI
          }
          async _getAppCheckToken() {
            var II;
            const RI = await (null === (II = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === II ? void 0 : II.getToken());
            return (null === RI || void 0 === RI ? void 0 : RI.error) && function(II) {
              if (EI.logLevel <= eI.c.WARN) {
                for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
                EI.warn(`Auth (${QI.e}): ${II}`, ...sI)
              }
            }(`Error while retrieving App Check token: ${RI.error}`), null === RI || void 0 === RI ? void 0 : RI.token
          }
        }

        function ZR(II) {
          return (0, WI.O)(II)
        }
        class LR {
          constructor(II) {
            this.auth = II, this.observer = null, this.addObserver = (0, WI.u)((II => this.observer = II))
          }
          get next() {
            return vI(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function CR(II, RI) {
          const sI = (0, QI.s)(II, "auth");
          if (sI.isInitialized()) {
            const II = sI.getImmediate(),
              QI = sI.getOptions();
            if ((0, WI.y)(QI, null !== RI && void 0 !== RI ? RI : {})) return II;
            bI(II, "already-initialized")
          }
          return sI.initialize({
            options: RI
          })
        }

        function FR(II, RI, sI) {
          const WI = ZR(II);
          vI(WI._canInitEmulator, WI, "emulator-config-failed"), vI(/^https?:\/\//.test(RI), WI, "invalid-emulator-scheme");
          const QI = !!(null === sI || void 0 === sI ? void 0 : sI.disableWarnings),
            TI = iR(RI),
            {
              host: eI,
              port: gI
            } = function(II) {
              const RI = iR(II),
                sI = /(\/\/)?([^?#/]+)/.exec(II.substr(RI.length));
              if (!sI) return {
                host: "",
                port: null
              };
              const WI = sI[2].split("@").pop() || "",
                QI = /^(\[[^\]]+\])(:|$)/.exec(WI);
              if (QI) {
                const II = QI[1];
                return {
                  host: II,
                  port: mR(WI.substr(II.length + 1))
                }
              } {
                const [II, RI] = WI.split(":");
                return {
                  host: II,
                  port: mR(RI)
                }
              }
            }(RI),
            MI = null === gI ? "" : `:${gI}`;
          WI.config.emulator = {
            url: `${TI}//${eI}${MI}/`
          }, WI.settings.appVerificationDisabledForTesting = !0, WI.emulatorConfig = Object.freeze({
            host: eI,
            port: gI,
            protocol: TI.replace(":", ""),
            options: Object.freeze({
              disableWarnings: QI
            })
          }), QI || function() {
            function II() {
              const II = document.createElement("p"),
                RI = II.style;
              II.innerText = "Running in emulator mode. Do not use with production credentials.", RI.position = "fixed", RI.width = "100%", RI.backgroundColor = "#ffffff", RI.border = ".1em solid #000000", RI.color = "#b50000", RI.bottom = "0px", RI.left = "0px", RI.margin = "0px", RI.zIndex = "10000", RI.textAlign = "center", II.classList.add("firebase-emulator-warning"), document.body.appendChild(II)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", II) : II())
          }()
        }

        function iR(II) {
          const RI = II.indexOf(":");
          return RI < 0 ? "" : II.substr(0, RI + 1)
        }

        function mR(II) {
          if (!II) return null;
          const RI = Number(II);
          return isNaN(RI) ? null : RI
        }
        class VR {
          constructor(II, RI) {
            this.providerId = II, this.signInMethod = RI
          }
          toJSON() {
            return KI("not implemented")
          }
          _getIdTokenResponse(II) {
            return KI("not implemented")
          }
          _linkToIdToken(II, RI) {
            return KI("not implemented")
          }
          _getReauthenticationResolver(II) {
            return KI("not implemented")
          }
        }
        async function DR(II, RI) {
          return VI(II, "POST", "/v1/accounts:resetPassword", mI(II, RI))
        }
        async function BR(II, RI) {
          return VI(II, "POST", "/v1/accounts:update", RI)
        }
        async function tR(II, RI) {
          return BI(II, "POST", "/v1/accounts:signInWithPassword", mI(II, RI))
        }
        async function fR(II, RI) {
          return VI(II, "POST", "/v1/accounts:sendOobCode", mI(II, RI))
        }
        async function YR(II, RI) {
          return fR(II, RI)
        }
        async function UR(II, RI) {
          return fR(II, RI)
        }
        class GR extends VR {
          constructor(II, RI, sI) {
            let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", sI), this._email = II, this._password = RI, this._tenantId = WI
          }
          static _fromEmailAndPassword(II, RI) {
            return new GR(II, RI, "password")
          }
          static _fromEmailAndCode(II, RI) {
            return new GR(II, RI, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(II) {
            const RI = "string" === typeof II ? JSON.parse(II) : II;
            if ((null === RI || void 0 === RI ? void 0 : RI.email) && (null === RI || void 0 === RI ? void 0 : RI.password)) {
              if ("password" === RI.signInMethod) return this._fromEmailAndPassword(RI.email, RI.password);
              if ("emailLink" === RI.signInMethod) return this._fromEmailAndCode(RI.email, RI.password, RI.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(II) {
            var RI;
            switch (this.signInMethod) {
              case "password":
                const sI = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (RI = II._getRecaptchaConfig()) || void 0 === RI ? void 0 : RI.emailPasswordEnabled) {
                  const RI = await dR(II, sI, "signInWithPassword");
                  return tR(II, RI)
                }
                return tR(II, sI).catch((async RI => {
                  if ("auth/missing-recaptcha-token" === RI.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const RI = await dR(II, sI, "signInWithPassword");
                    return tR(II, RI)
                  }
                  return Promise.reject(RI)
                }));
              case "emailLink":
                return async function(II, RI) {
                  return BI(II, "POST", "/v1/accounts:signInWithEmailLink", mI(II, RI))
                }(II, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                bI(II, "internal-error")
            }
          }
          async _linkToIdToken(II, RI) {
            switch (this.signInMethod) {
              case "password":
                return BR(II, {
                  idToken: RI,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(II, RI) {
                  return BI(II, "POST", "/v1/accounts:signInWithEmailLink", mI(II, RI))
                }(II, {
                  idToken: RI,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                bI(II, "internal-error")
            }
          }
          _getReauthenticationResolver(II) {
            return this._getIdTokenResponse(II)
          }
        }
        async function uR(II, RI) {
          return BI(II, "POST", "/v1/accounts:signInWithIdp", mI(II, RI))
        }
        class NR extends VR {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(II) {
            const RI = new NR(II.providerId, II.signInMethod);
            return II.idToken || II.accessToken ? (II.idToken && (RI.idToken = II.idToken), II.accessToken && (RI.accessToken = II.accessToken), II.nonce && !II.pendingToken && (RI.nonce = II.nonce), II.pendingToken && (RI.pendingToken = II.pendingToken)) : II.oauthToken && II.oauthTokenSecret ? (RI.accessToken = II.oauthToken, RI.secret = II.oauthTokenSecret) : bI("argument-error"), RI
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
          static fromJSON(II) {
            const RI = "string" === typeof II ? JSON.parse(II) : II,
              {
                providerId: sI,
                signInMethod: WI
              } = RI,
              QI = TI(RI, ["providerId", "signInMethod"]);
            if (!sI || !WI) return null;
            const eI = new NR(sI, WI);
            return eI.idToken = QI.idToken || void 0, eI.accessToken = QI.accessToken || void 0, eI.secret = QI.secret, eI.nonce = QI.nonce, eI.pendingToken = QI.pendingToken || null, eI
          }
          _getIdTokenResponse(II) {
            return uR(II, this.buildRequest())
          }
          _linkToIdToken(II, RI) {
            const sI = this.buildRequest();
            return sI.idToken = RI, uR(II, sI)
          }
          _getReauthenticationResolver(II) {
            const RI = this.buildRequest();
            return RI.autoCreate = !1, uR(II, RI)
          }
          buildRequest() {
            const II = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) II.pendingToken = this.pendingToken;
            else {
              const RI = {};
              this.idToken && (RI.id_token = this.idToken), this.accessToken && (RI.access_token = this.accessToken), this.secret && (RI.oauth_token_secret = this.secret), RI.providerId = this.providerId, this.nonce && !this.pendingToken && (RI.nonce = this.nonce), II.postBody = (0, WI.lb)(RI)
            }
            return II
          }
        }
        const aR = {
          USER_NOT_FOUND: "user-not-found"
        };
        class oR extends VR {
          constructor(II) {
            super("phone", "phone"), this.params = II
          }
          static _fromVerification(II, RI) {
            return new oR({
              verificationId: II,
              verificationCode: RI
            })
          }
          static _fromTokenResponse(II, RI) {
            return new oR({
              phoneNumber: II,
              temporaryProof: RI
            })
          }
          _getIdTokenResponse(II) {
            return async function(II, RI) {
              return BI(II, "POST", "/v1/accounts:signInWithPhoneNumber", mI(II, RI))
            }(II, this._makeVerificationRequest())
          }
          _linkToIdToken(II, RI) {
            return async function(II, RI) {
              const sI = await BI(II, "POST", "/v1/accounts:signInWithPhoneNumber", mI(II, RI));
              if (sI.temporaryProof) throw YI(II, "account-exists-with-different-credential", sI);
              return sI
            }(II, Object.assign({
              idToken: RI
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(II) {
            return async function(II, RI) {
              return BI(II, "POST", "/v1/accounts:signInWithPhoneNumber", mI(II, Object.assign(Object.assign({}, RI), {
                operation: "REAUTH"
              })), aR)
            }(II, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: II,
              phoneNumber: RI,
              verificationId: sI,
              verificationCode: WI
            } = this.params;
            return II && RI ? {
              temporaryProof: II,
              phoneNumber: RI
            } : {
              sessionInfo: sI,
              code: WI
            }
          }
          toJSON() {
            const II = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (II.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (II.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (II.verificationCode = this.params.verificationCode), this.params.verificationId && (II.verificationId = this.params.verificationId), II
          }
          static fromJSON(II) {
            "string" === typeof II && (II = JSON.parse(II));
            const {
              verificationId: RI,
              verificationCode: sI,
              phoneNumber: WI,
              temporaryProof: QI
            } = II;
            return sI || RI || WI || QI ? new oR({
              verificationId: RI,
              verificationCode: sI,
              phoneNumber: WI,
              temporaryProof: QI
            }) : null
          }
        }
        class PR {
          constructor(II) {
            var RI, sI, QI, TI, eI, gI;
            const MI = (0, WI.ib)((0, WI.A)(II)),
              OI = null !== (RI = MI.apiKey) && void 0 !== RI ? RI : null,
              lI = null !== (sI = MI.oobCode) && void 0 !== sI ? sI : null,
              AI = function(II) {
                switch (II) {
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
              }(null !== (QI = MI.mode) && void 0 !== QI ? QI : null);
            vI(OI && lI && AI, "argument-error"), this.apiKey = OI, this.operation = AI, this.code = lI, this.continueUrl = null !== (TI = MI.continueUrl) && void 0 !== TI ? TI : null, this.languageCode = null !== (eI = MI.languageCode) && void 0 !== eI ? eI : null, this.tenantId = null !== (gI = MI.tenantId) && void 0 !== gI ? gI : null
          }
          static parseLink(II) {
            const RI = function(II) {
              const RI = (0, WI.ib)((0, WI.A)(II)).link,
                sI = RI ? (0, WI.ib)((0, WI.A)(RI)).deep_link_id : null,
                QI = (0, WI.ib)((0, WI.A)(II)).deep_link_id;
              return (QI ? (0, WI.ib)((0, WI.A)(QI)).link : null) || QI || sI || RI || II
            }(II);
            try {
              return new PR(RI)
            } catch (sI) {
              return null
            }
          }
        }

        function yR(II) {
          return PR.parseLink(II)
        }
        class hR {
          constructor() {
            this.providerId = hR.PROVIDER_ID
          }
          static credential(II, RI) {
            return GR._fromEmailAndPassword(II, RI)
          }
          static credentialWithLink(II, RI) {
            const sI = PR.parseLink(RI);
            return vI(sI, "argument-error"), GR._fromEmailAndCode(II, sI.code, sI.tenantId)
          }
        }
        hR.PROVIDER_ID = "password", hR.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", hR.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Is {
          constructor(II) {
            this.providerId = II, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(II) {
            this.defaultLanguageCode = II
          }
          setCustomParameters(II) {
            return this.customParameters = II, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Rs extends Is {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(II) {
            return this.scopes.includes(II) || this.scopes.push(II), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class ss extends Rs {
          static credentialFromJSON(II) {
            const RI = "string" === typeof II ? JSON.parse(II) : II;
            return vI("providerId" in RI && "signInMethod" in RI, "argument-error"), NR._fromParams(RI)
          }
          credential(II) {
            return this._credential(Object.assign(Object.assign({}, II), {
              nonce: II.rawNonce
            }))
          }
          _credential(II) {
            return vI(II.idToken || II.accessToken, "argument-error"), NR._fromParams(Object.assign(Object.assign({}, II), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(II) {
            return ss.oauthCredentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return ss.oauthCredentialFromTaggedObject(II.customData || {})
          }
          static oauthCredentialFromTaggedObject(II) {
            let {
              _tokenResponse: RI
            } = II;
            if (!RI) return null;
            const {
              oauthIdToken: sI,
              oauthAccessToken: WI,
              oauthTokenSecret: QI,
              pendingToken: TI,
              nonce: eI,
              providerId: gI
            } = RI;
            if (!WI && !QI && !sI && !TI) return null;
            if (!gI) return null;
            try {
              return new ss(gI)._credential({
                idToken: sI,
                accessToken: WI,
                nonce: eI,
                pendingToken: TI
              })
            } catch (MI) {
              return null
            }
          }
        }
        class Ws extends Rs {
          constructor() {
            super("facebook.com")
          }
          static credential(II) {
            return NR._fromParams({
              providerId: Ws.PROVIDER_ID,
              signInMethod: Ws.FACEBOOK_SIGN_IN_METHOD,
              accessToken: II
            })
          }
          static credentialFromResult(II) {
            return Ws.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return Ws.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: RI
            } = II;
            if (!RI || !("oauthAccessToken" in RI)) return null;
            if (!RI.oauthAccessToken) return null;
            try {
              return Ws.credential(RI.oauthAccessToken)
            } catch (sI) {
              return null
            }
          }
        }
        Ws.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Ws.PROVIDER_ID = "facebook.com";
        class Qs extends Rs {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(II, RI) {
            return NR._fromParams({
              providerId: Qs.PROVIDER_ID,
              signInMethod: Qs.GOOGLE_SIGN_IN_METHOD,
              idToken: II,
              accessToken: RI
            })
          }
          static credentialFromResult(II) {
            return Qs.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return Qs.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: RI
            } = II;
            if (!RI) return null;
            const {
              oauthIdToken: sI,
              oauthAccessToken: WI
            } = RI;
            if (!sI && !WI) return null;
            try {
              return Qs.credential(sI, WI)
            } catch (QI) {
              return null
            }
          }
        }
        Qs.GOOGLE_SIGN_IN_METHOD = "google.com", Qs.PROVIDER_ID = "google.com";
        class Ts extends Rs {
          constructor() {
            super("github.com")
          }
          static credential(II) {
            return NR._fromParams({
              providerId: Ts.PROVIDER_ID,
              signInMethod: Ts.GITHUB_SIGN_IN_METHOD,
              accessToken: II
            })
          }
          static credentialFromResult(II) {
            return Ts.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return Ts.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: RI
            } = II;
            if (!RI || !("oauthAccessToken" in RI)) return null;
            if (!RI.oauthAccessToken) return null;
            try {
              return Ts.credential(RI.oauthAccessToken)
            } catch (sI) {
              return null
            }
          }
        }
        Ts.GITHUB_SIGN_IN_METHOD = "github.com", Ts.PROVIDER_ID = "github.com";
        class es extends VR {
          constructor(II, RI) {
            super(II, II), this.pendingToken = RI
          }
          _getIdTokenResponse(II) {
            return uR(II, this.buildRequest())
          }
          _linkToIdToken(II, RI) {
            const sI = this.buildRequest();
            return sI.idToken = RI, uR(II, sI)
          }
          _getReauthenticationResolver(II) {
            const RI = this.buildRequest();
            return RI.autoCreate = !1, uR(II, RI)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(II) {
            const RI = "string" === typeof II ? JSON.parse(II) : II,
              {
                providerId: sI,
                signInMethod: WI,
                pendingToken: QI
              } = RI;
            return sI && WI && QI && sI === WI ? new es(sI, QI) : null
          }
          static _create(II, RI) {
            return new es(II, RI)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class gs extends Is {
          constructor(II) {
            vI(II.startsWith("saml."), "argument-error"), super(II)
          }
          static credentialFromResult(II) {
            return gs.samlCredentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return gs.samlCredentialFromTaggedObject(II.customData || {})
          }
          static credentialFromJSON(II) {
            const RI = es.fromJSON(II);
            return vI(RI, "argument-error"), RI
          }
          static samlCredentialFromTaggedObject(II) {
            let {
              _tokenResponse: RI
            } = II;
            if (!RI) return null;
            const {
              pendingToken: sI,
              providerId: WI
            } = RI;
            if (!sI || !WI) return null;
            try {
              return es._create(WI, sI)
            } catch (QI) {
              return null
            }
          }
        }
        class Ms extends Rs {
          constructor() {
            super("twitter.com")
          }
          static credential(II, RI) {
            return NR._fromParams({
              providerId: Ms.PROVIDER_ID,
              signInMethod: Ms.TWITTER_SIGN_IN_METHOD,
              oauthToken: II,
              oauthTokenSecret: RI
            })
          }
          static credentialFromResult(II) {
            return Ms.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return Ms.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: RI
            } = II;
            if (!RI) return null;
            const {
              oauthAccessToken: sI,
              oauthTokenSecret: WI
            } = RI;
            if (!sI || !WI) return null;
            try {
              return Ms.credential(sI, WI)
            } catch (QI) {
              return null
            }
          }
        }
        async function Os(II, RI) {
          return BI(II, "POST", "/v1/accounts:signUp", mI(II, RI))
        }
        Ms.TWITTER_SIGN_IN_METHOD = "twitter.com", Ms.PROVIDER_ID = "twitter.com";
        class ls {
          constructor(II) {
            this.user = II.user, this.providerId = II.providerId, this._tokenResponse = II._tokenResponse, this.operationType = II.operationType
          }
          static async _fromIdTokenResponse(II, RI, sI) {
            let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const QI = await WR._fromIdTokenResponse(II, sI, WI),
              TI = As(sI);
            return new ls({
              user: QI,
              providerId: TI,
              _tokenResponse: sI,
              operationType: RI
            })
          }
          static async _forOperation(II, RI, sI) {
            await II._updateTokensIfNecessary(sI, !0);
            const WI = As(sI);
            return new ls({
              user: II,
              providerId: WI,
              _tokenResponse: sI,
              operationType: RI
            })
          }
        }

        function As(II) {
          return II.providerId ? II.providerId : "phoneNumber" in II ? "phone" : null
        }
        async function cs(II) {
          var RI;
          const sI = ZR(II);
          if (await sI._initializationPromise, null === (RI = sI.currentUser) || void 0 === RI ? void 0 : RI.isAnonymous) return new ls({
            user: sI.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const WI = await Os(sI, {
              returnSecureToken: !0
            }),
            QI = await ls._fromIdTokenResponse(sI, "signIn", WI, !0);
          return await sI._updateCurrentUser(QI.user), QI
        }
        class zs extends WI.j {
          constructor(II, RI, sI, WI) {
            var QI;
            super(RI.code, RI.message), this.operationType = sI, this.user = WI, Object.setPrototypeOf(this, zs.prototype), this.customData = {
              appName: II.name,
              tenantId: null !== (QI = II.tenantId) && void 0 !== QI ? QI : void 0,
              _serverResponse: RI.customData._serverResponse,
              operationType: sI
            }
          }
          static _fromErrorAndOperation(II, RI, sI, WI) {
            return new zs(II, RI, sI, WI)
          }
        }

        function qs(II, RI, sI, WI) {
          return ("reauthenticate" === RI ? sI._getReauthenticationResolver(II) : sI._getIdTokenResponse(II)).catch((sI => {
            if ("auth/multi-factor-auth-required" === sI.code) throw zs._fromErrorAndOperation(II, sI, RI, WI);
            throw sI
          }))
        }

        function Xs(II) {
          return new Set(II.map((II => {
            let {
              providerId: RI
            } = II;
            return RI
          })).filter((II => !!II)))
        }
        async function ws(II, RI) {
          const sI = (0, WI.O)(II);
          await ks(!0, sI, RI);
          const {
            providerUserInfo: QI
          } = await async function(II, RI) {
            return VI(II, "POST", "/v1/accounts:update", RI)
          }(sI.auth, {
            idToken: await sI.getIdToken(),
            deleteProvider: [RI]
          }), TI = Xs(QI || []);
          return sI.providerData = sI.providerData.filter((II => TI.has(II.providerId))), TI.has("phone") || (sI.phoneNumber = null), await sI.auth._persistUserIfCurrent(sI), sI
        }
        async function Es(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const WI = await oI(II, RI._linkToIdToken(II.auth, await II.getIdToken()), sI);
          return ls._forOperation(II, "link", WI)
        }
        async function ks(II, RI, sI) {
          await hI(RI);
          const WI = !1 === II ? "provider-already-linked" : "no-such-provider";
          vI(Xs(RI.providerData).has(sI) === II, RI.auth, WI)
        }
        async function bs(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: WI
          } = II, QI = "reauthenticate";
          try {
            const TI = await oI(II, qs(WI, QI, RI, II), sI);
            vI(TI.idToken, WI, "internal-error");
            const eI = aI(TI.idToken);
            vI(eI, WI, "internal-error");
            const {
              sub: gI
            } = eI;
            return vI(II.uid === gI, WI, "user-mismatch"), ls._forOperation(II, QI, TI)
          } catch (TI) {
            throw "auth/user-not-found" === (null === TI || void 0 === TI ? void 0 : TI.code) && bI(WI, "user-mismatch"), TI
          }
        }
        async function xs(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const WI = "signIn",
            QI = await qs(II, WI, RI),
            TI = await ls._fromIdTokenResponse(II, WI, QI);
          return sI || await II._updateCurrentUser(TI.user), TI
        }
        async function Ss(II, RI) {
          return xs(ZR(II), RI)
        }
        async function Hs(II, RI) {
          const sI = (0, WI.O)(II);
          return await ks(!1, sI, RI.providerId), Es(sI, RI)
        }
        async function ps(II, RI) {
          return bs((0, WI.O)(II), RI)
        }
        async function vs(II, RI) {
          const sI = ZR(II),
            WI = await async function(II, RI) {
              return BI(II, "POST", "/v1/accounts:signInWithCustomToken", mI(II, RI))
            }(sI, {
              token: RI,
              returnSecureToken: !0
            }), QI = await ls._fromIdTokenResponse(sI, "signIn", WI);
          return await sI._updateCurrentUser(QI.user), QI
        }
        class Ks {
          constructor(II, RI) {
            this.factorId = II, this.uid = RI.mfaEnrollmentId, this.enrollmentTime = new Date(RI.enrolledAt).toUTCString(), this.displayName = RI.displayName
          }
          static _fromServerResponse(II, RI) {
            return "phoneInfo" in RI ? rs._fromServerResponse(II, RI) : "totpInfo" in RI ? ds._fromServerResponse(II, RI) : bI(II, "internal-error")
          }
        }
        class rs extends Ks {
          constructor(II) {
            super("phone", II), this.phoneNumber = II.phoneInfo
          }
          static _fromServerResponse(II, RI) {
            return new rs(RI)
          }
        }
        class ds extends Ks {
          constructor(II) {
            super("totp", II)
          }
          static _fromServerResponse(II, RI) {
            return new ds(RI)
          }
        }

        function ns(II, RI, sI) {
          var WI;
          vI((null === (WI = sI.url) || void 0 === WI ? void 0 : WI.length) > 0, II, "invalid-continue-uri"), vI("undefined" === typeof sI.dynamicLinkDomain || sI.dynamicLinkDomain.length > 0, II, "invalid-dynamic-link-domain"), RI.continueUrl = sI.url, RI.dynamicLinkDomain = sI.dynamicLinkDomain, RI.canHandleCodeInApp = sI.handleCodeInApp, sI.iOS && (vI(sI.iOS.bundleId.length > 0, II, "missing-ios-bundle-id"), RI.iOSBundleId = sI.iOS.bundleId), sI.android && (vI(sI.android.packageName.length > 0, II, "missing-android-pkg-name"), RI.androidInstallApp = sI.android.installApp, RI.androidMinimumVersionCode = sI.android.minimumVersion, RI.androidPackageName = sI.android.packageName)
        }
        async function Zs(II, RI, sI) {
          var WI;
          const QI = ZR(II),
            TI = {
              requestType: "PASSWORD_RESET",
              email: RI,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (WI = QI._getRecaptchaConfig()) || void 0 === WI ? void 0 : WI.emailPasswordEnabled) {
            const II = await dR(QI, TI, "getOobCode", !0);
            sI && ns(QI, II, sI), await YR(QI, II)
          } else sI && ns(QI, TI, sI), await YR(QI, TI).catch((async II => {
            if ("auth/missing-recaptcha-token" !== II.code) return Promise.reject(II);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const II = await dR(QI, TI, "getOobCode", !0);
              sI && ns(QI, II, sI), await YR(QI, II)
            }
          }))
        }
        async function Ls(II, RI, sI) {
          await DR((0, WI.O)(II), {
            oobCode: RI,
            newPassword: sI
          })
        }
        async function Cs(II, RI) {
          await async function(II, RI) {
            return VI(II, "POST", "/v1/accounts:update", mI(II, RI))
          }((0, WI.O)(II), {
            oobCode: RI
          })
        }
        async function Fs(II, RI) {
          const sI = (0, WI.O)(II),
            QI = await DR(sI, {
              oobCode: RI
            }),
            TI = QI.requestType;
          switch (vI(TI, sI, "internal-error"), TI) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              vI(QI.newEmail, sI, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              vI(QI.mfaInfo, sI, "internal-error");
            default:
              vI(QI.email, sI, "internal-error")
          }
          let eI = null;
          return QI.mfaInfo && (eI = Ks._fromServerResponse(ZR(sI), QI.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === QI.requestType ? QI.newEmail : QI.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === QI.requestType ? QI.email : QI.newEmail) || null,
              multiFactorInfo: eI
            },
            operation: TI
          }
        }
        async function is(II, RI) {
          const {
            data: sI
          } = await Fs((0, WI.O)(II), RI);
          return sI.email
        }
        async function ms(II, RI, sI) {
          var WI;
          const QI = ZR(II),
            TI = {
              returnSecureToken: !0,
              email: RI,
              password: sI,
              clientType: "CLIENT_TYPE_WEB"
            };
          let eI;
          if (null === (WI = QI._getRecaptchaConfig()) || void 0 === WI ? void 0 : WI.emailPasswordEnabled) {
            const II = await dR(QI, TI, "signUpPassword");
            eI = Os(QI, II)
          } else eI = Os(QI, TI).catch((async II => {
            if ("auth/missing-recaptcha-token" === II.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const II = await dR(QI, TI, "signUpPassword");
              return Os(QI, II)
            }
            return Promise.reject(II)
          }));
          const gI = await eI.catch((II => Promise.reject(II))),
            MI = await ls._fromIdTokenResponse(QI, "signIn", gI);
          return await QI._updateCurrentUser(MI.user), MI
        }

        function Vs(II, RI, sI) {
          return Ss((0, WI.O)(II), hR.credential(RI, sI))
        }
        async function Ds(II, RI, sI) {
          var WI;
          const QI = ZR(II),
            TI = {
              requestType: "EMAIL_SIGNIN",
              email: RI,
              clientType: "CLIENT_TYPE_WEB"
            };

          function eI(II, RI) {
            vI(RI.handleCodeInApp, QI, "argument-error"), RI && ns(QI, II, RI)
          }
          if (null === (WI = QI._getRecaptchaConfig()) || void 0 === WI ? void 0 : WI.emailPasswordEnabled) {
            const II = await dR(QI, TI, "getOobCode", !0);
            eI(II, sI), await UR(QI, II)
          } else eI(TI, sI), await UR(QI, TI).catch((async II => {
            if ("auth/missing-recaptcha-token" !== II.code) return Promise.reject(II);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const II = await dR(QI, TI, "getOobCode", !0);
              eI(II, sI), await UR(QI, II)
            }
          }))
        }

        function Bs(II, RI) {
          const sI = PR.parseLink(RI);
          return "EMAIL_SIGNIN" === (null === sI || void 0 === sI ? void 0 : sI.operation)
        }
        async function ts(II, RI, sI) {
          const QI = (0, WI.O)(II),
            TI = hR.credentialWithLink(RI, sI || dI());
          return vI(TI._tenantId === (QI.tenantId || null), QI, "tenant-id-mismatch"), Ss(QI, TI)
        }
        async function fs(II, RI) {
          const sI = {
              identifier: RI,
              continueUri: jI() ? dI() : "http://localhost"
            },
            {
              signinMethods: QI
            } = await async function(II, RI) {
              return VI(II, "POST", "/v1/accounts:createAuthUri", mI(II, RI))
            }((0, WI.O)(II), sI);
          return QI || []
        }
        async function Ys(II, RI) {
          const sI = (0, WI.O)(II),
            QI = {
              requestType: "VERIFY_EMAIL",
              idToken: await II.getIdToken()
            };
          RI && ns(sI.auth, QI, RI);
          const {
            email: TI
          } = await async function(II, RI) {
            return fR(II, RI)
          }(sI.auth, QI);
          TI !== II.email && await II.reload()
        }
        async function Us(II, RI, sI) {
          const QI = (0, WI.O)(II),
            TI = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await II.getIdToken(),
              newEmail: RI
            };
          sI && ns(QI.auth, TI, sI);
          const {
            email: eI
          } = await async function(II, RI) {
            return fR(II, RI)
          }(QI.auth, TI);
          eI !== II.email && await II.reload()
        }
        async function Gs(II, RI) {
          let {
            displayName: sI,
            photoURL: QI
          } = RI;
          if (void 0 === sI && void 0 === QI) return;
          const TI = (0, WI.O)(II),
            eI = {
              idToken: await TI.getIdToken(),
              displayName: sI,
              photoUrl: QI,
              returnSecureToken: !0
            },
            gI = await oI(TI, async function(II, RI) {
              return VI(II, "POST", "/v1/accounts:update", RI)
            }(TI.auth, eI));
          TI.displayName = gI.displayName || null, TI.photoURL = gI.photoUrl || null;
          const MI = TI.providerData.find((II => {
            let {
              providerId: RI
            } = II;
            return "password" === RI
          }));
          MI && (MI.displayName = TI.displayName, MI.photoURL = TI.photoURL), await TI._updateTokensIfNecessary(gI)
        }

        function us(II, RI) {
          return as((0, WI.O)(II), RI, null)
        }

        function Ns(II, RI) {
          return as((0, WI.O)(II), null, RI)
        }
        async function as(II, RI, sI) {
          const {
            auth: WI
          } = II, QI = {
            idToken: await II.getIdToken(),
            returnSecureToken: !0
          };
          RI && (QI.email = RI), sI && (QI.password = sI);
          const TI = await oI(II, BR(WI, QI));
          await II._updateTokensIfNecessary(TI, !0)
        }
        class os {
          constructor(II, RI) {
            let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = II, this.providerId = RI, this.profile = sI
          }
        }
        class Ps extends os {
          constructor(II, RI, sI, WI) {
            super(II, RI, sI), this.username = WI
          }
        }
        class ys extends os {
          constructor(II, RI) {
            super(II, "facebook.com", RI)
          }
        }
        class hs extends Ps {
          constructor(II, RI) {
            super(II, "github.com", RI, "string" === typeof(null === RI || void 0 === RI ? void 0 : RI.login) ? null === RI || void 0 === RI ? void 0 : RI.login : null)
          }
        }
        class IW extends os {
          constructor(II, RI) {
            super(II, "google.com", RI)
          }
        }
        class RW extends Ps {
          constructor(II, RI, sI) {
            super(II, "twitter.com", RI, sI)
          }
        }

        function sW(II) {
          const {
            user: RI,
            _tokenResponse: sI
          } = II;
          return RI.isAnonymous && !sI ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(II) {
            var RI, sI;
            if (!II) return null;
            const {
              providerId: WI
            } = II, QI = II.rawUserInfo ? JSON.parse(II.rawUserInfo) : {}, TI = II.isNewUser || "identitytoolkit#SignupNewUserResponse" === II.kind;
            if (!WI && (null === II || void 0 === II ? void 0 : II.idToken)) {
              const WI = null === (sI = null === (RI = aI(II.idToken)) || void 0 === RI ? void 0 : RI.firebase) || void 0 === sI ? void 0 : sI.sign_in_provider;
              if (WI) return new os(TI, "anonymous" !== WI && "custom" !== WI ? WI : null)
            }
            if (!WI) return null;
            switch (WI) {
              case "facebook.com":
                return new ys(TI, QI);
              case "github.com":
                return new hs(TI, QI);
              case "google.com":
                return new IW(TI, QI);
              case "twitter.com":
                return new RW(TI, QI, II.screenName || null);
              case "custom":
              case "anonymous":
                return new os(TI, null);
              default:
                return new os(TI, WI, QI)
            }
          }(sI)
        }

        function WW(II, RI) {
          return (0, WI.O)(II).setPersistence(RI)
        }

        function QW(II) {
          return ZR(II).initializeRecaptchaConfig()
        }

        function TW(II, RI, sI, QI) {
          return (0, WI.O)(II).onIdTokenChanged(RI, sI, QI)
        }

        function eW(II, RI, sI) {
          return (0, WI.O)(II).beforeAuthStateChanged(RI, sI)
        }

        function gW(II, RI, sI, QI) {
          return (0, WI.O)(II).onAuthStateChanged(RI, sI, QI)
        }

        function MW(II) {
          (0, WI.O)(II).useDeviceLanguage()
        }

        function OW(II, RI) {
          return (0, WI.O)(II).updateCurrentUser(RI)
        }

        function lW(II) {
          return (0, WI.O)(II).signOut()
        }
        async function AW(II) {
          return (0, WI.O)(II).delete()
        }
        class cW {
          constructor(II, RI, sI) {
            this.type = II, this.credential = RI, this.auth = sI
          }
          static _fromIdtoken(II, RI) {
            return new cW("enroll", II, RI)
          }
          static _fromMfaPendingCredential(II) {
            return new cW("signin", II)
          }
          toJSON() {
            const II = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [II]: this.credential
              }
            }
          }
          static fromJSON(II) {
            var RI, sI;
            if (null === II || void 0 === II ? void 0 : II.multiFactorSession) {
              if (null === (RI = II.multiFactorSession) || void 0 === RI ? void 0 : RI.pendingCredential) return cW._fromMfaPendingCredential(II.multiFactorSession.pendingCredential);
              if (null === (sI = II.multiFactorSession) || void 0 === sI ? void 0 : sI.idToken) return cW._fromIdtoken(II.multiFactorSession.idToken)
            }
            return null
          }
        }
        class zW {
          constructor(II, RI, sI) {
            this.session = II, this.hints = RI, this.signInResolver = sI
          }
          static _fromError(II, RI) {
            const sI = ZR(II),
              WI = RI.customData._serverResponse,
              QI = (WI.mfaInfo || []).map((II => Ks._fromServerResponse(sI, II)));
            vI(WI.mfaPendingCredential, sI, "internal-error");
            const TI = cW._fromMfaPendingCredential(WI.mfaPendingCredential);
            return new zW(TI, QI, (async II => {
              const QI = await II._process(sI, TI);
              delete WI.mfaInfo, delete WI.mfaPendingCredential;
              const eI = Object.assign(Object.assign({}, WI), {
                idToken: QI.idToken,
                refreshToken: QI.refreshToken
              });
              switch (RI.operationType) {
                case "signIn":
                  const II = await ls._fromIdTokenResponse(sI, RI.operationType, eI);
                  return await sI._updateCurrentUser(II.user), II;
                case "reauthenticate":
                  return vI(RI.user, sI, "internal-error"), ls._forOperation(RI.user, RI.operationType, eI);
                default:
                  bI(sI, "internal-error")
              }
            }))
          }
          async resolveSignIn(II) {
            const RI = II;
            return this.signInResolver(RI)
          }
        }

        function JW(II, RI) {
          var sI;
          const QI = (0, WI.O)(II),
            TI = RI;
          return vI(RI.customData.operationType, QI, "argument-error"), vI(null === (sI = TI.customData._serverResponse) || void 0 === sI ? void 0 : sI.mfaPendingCredential, QI, "argument-error"), zW._fromError(QI, TI)
        }
        class qW {
          constructor(II) {
            this.user = II, this.enrolledFactors = [], II._onReload((RI => {
              RI.mfaInfo && (this.enrolledFactors = RI.mfaInfo.map((RI => Ks._fromServerResponse(II.auth, RI))))
            }))
          }
          static _fromUser(II) {
            return new qW(II)
          }
          async getSession() {
            return cW._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(II, RI) {
            const sI = II,
              WI = await this.getSession(),
              QI = await oI(this.user, sI._process(this.user.auth, WI, RI));
            return await this.user._updateTokensIfNecessary(QI), this.user.reload()
          }
          async unenroll(II) {
            const RI = "string" === typeof II ? II : II.uid,
              sI = await this.user.getIdToken();
            try {
              const II = await oI(this.user, (WI = this.user.auth, QI = {
                idToken: sI,
                mfaEnrollmentId: RI
              }, VI(WI, "POST", "/v2/accounts/mfaEnrollment:withdraw", mI(WI, QI))));
              this.enrolledFactors = this.enrolledFactors.filter((II => {
                let {
                  uid: sI
                } = II;
                return sI !== RI
              })), await this.user._updateTokensIfNecessary(II), await this.user.reload()
            } catch (TI) {
              throw TI
            }
            var WI, QI
          }
        }
        const XW = new WeakMap;

        function wW(II) {
          const RI = (0, WI.O)(II);
          return XW.has(RI) || XW.set(RI, qW._fromUser(RI)), XW.get(RI)
        }
        const EW = "__sak";
        class kW {
          constructor(II, RI) {
            this.storageRetriever = II, this.type = RI
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(EW, "1"), this.storage.removeItem(EW), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (II) {
              return Promise.resolve(!1)
            }
          }
          _set(II, RI) {
            return this.storage.setItem(II, JSON.stringify(RI)), Promise.resolve()
          }
          _get(II) {
            const RI = this.storage.getItem(II);
            return Promise.resolve(RI ? JSON.parse(RI) : null)
          }
          _remove(II) {
            return this.storage.removeItem(II), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class bW extends kW {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (II, RI) => this.onStorageEvent(II, RI), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const II = (0, WI.S)();
              return cR(II) || ER(II)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (II) {
                return !1
              }
            }(), this.fallbackToPolling = kR(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(II) {
            for (const RI of Object.keys(this.listeners)) {
              const sI = this.storage.getItem(RI),
                WI = this.localCache[RI];
              sI !== WI && II(RI, WI, sI)
            }
          }
          onStorageEvent(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!II.key) return void this.forAllChangedKeys(((II, RI, sI) => {
              this.notifyListeners(II, sI)
            }));
            const sI = II.key;
            if (RI ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const WI = this.storage.getItem(sI);
              if (II.newValue !== WI) null !== II.newValue ? this.storage.setItem(sI, II.newValue) : this.storage.removeItem(sI);
              else if (this.localCache[sI] === II.newValue && !RI) return
            }
            const QI = () => {
                const II = this.storage.getItem(sI);
                (RI || this.localCache[sI] !== II) && this.notifyListeners(sI, II)
              },
              TI = this.storage.getItem(sI);
            (0, WI.ab)() && 10 === document.documentMode && TI !== II.newValue && II.newValue !== II.oldValue ? setTimeout(QI, 10) : QI()
          }
          notifyListeners(II, RI) {
            this.localCache[II] = RI;
            const sI = this.listeners[II];
            if (sI)
              for (const WI of Array.from(sI)) WI(RI ? JSON.parse(RI) : RI)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((II, RI, sI) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: II,
                  oldValue: RI,
                  newValue: sI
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
          _addListener(II, RI) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[II] || (this.listeners[II] = new Set, this.localCache[II] = this.storage.getItem(II)), this.listeners[II].add(RI)
          }
          _removeListener(II, RI) {
            this.listeners[II] && (this.listeners[II].delete(RI), 0 === this.listeners[II].size && delete this.listeners[II]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(II, RI) {
            await super._set(II, RI), this.localCache[II] = JSON.stringify(RI)
          }
          async _get(II) {
            const RI = await super._get(II);
            return this.localCache[II] = JSON.stringify(RI), RI
          }
          async _remove(II) {
            await super._remove(II), delete this.localCache[II]
          }
        }
        bW.type = "LOCAL";
        const xW = bW;
        class SW extends kW {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(II, RI) {}
          _removeListener(II, RI) {}
        }
        SW.type = "SESSION";
        const HW = SW;
        class pW {
          constructor(II) {
            this.eventTarget = II, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(II) {
            const RI = this.receivers.find((RI => RI.isListeningto(II)));
            if (RI) return RI;
            const sI = new pW(II);
            return this.receivers.push(sI), sI
          }
          isListeningto(II) {
            return this.eventTarget === II
          }
          async handleEvent(II) {
            const RI = II,
              {
                eventId: sI,
                eventType: WI,
                data: QI
              } = RI.data,
              TI = this.handlersMap[WI];
            if (!(null === TI || void 0 === TI ? void 0 : TI.size)) return;
            RI.ports[0].postMessage({
              status: "ack",
              eventId: sI,
              eventType: WI
            });
            const eI = Array.from(TI).map((async II => II(RI.origin, QI))),
              gI = await
            function(II) {
              return Promise.all(II.map((async II => {
                try {
                  return {
                    fulfilled: !0,
                    value: await II
                  }
                } catch (RI) {
                  return {
                    fulfilled: !1,
                    reason: RI
                  }
                }
              })))
            }(eI);
            RI.ports[0].postMessage({
              status: "done",
              eventId: sI,
              eventType: WI,
              response: gI
            })
          }
          _subscribe(II, RI) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[II] || (this.handlersMap[II] = new Set), this.handlersMap[II].add(RI)
          }
          _unsubscribe(II, RI) {
            this.handlersMap[II] && RI && this.handlersMap[II].delete(RI), RI && 0 !== this.handlersMap[II].size || delete this.handlersMap[II], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function vW() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            sI = "";
          for (let WI = 0; WI < RI; WI++) sI += Math.floor(10 * Math.random());
          return II + sI
        }
        pW.receivers = [];
        class KW {
          constructor(II) {
            this.target = II, this.handlers = new Set
          }
          removeMessageHandler(II) {
            II.messageChannel && (II.messageChannel.port1.removeEventListener("message", II.mX), II.messageChannel.port1.close()), this.handlers.delete(II)
          }
          async _send(II, RI) {
            let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const WI = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!WI) throw new Error("connection_unavailable");
            let QI, TI;
            return new Promise(((eI, gI) => {
              const MI = vW("", 20);
              WI.port1.start();
              const OI = setTimeout((() => {
                gI(new Error("unsupported_event"))
              }), sI);
              TI = {
                messageChannel: WI,
                mX(II) {
                  const RI = II;
                  if (RI.data.eventId === MI) switch (RI.data.status) {
                    case "ack":
                      clearTimeout(OI), QI = setTimeout((() => {
                        gI(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(QI), eI(RI.data.response);
                      break;
                    default:
                      clearTimeout(OI), clearTimeout(QI), gI(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(TI), WI.port1.addEventListener("message", TI.mX), this.target.postMessage({
                eventType: II,
                eventId: MI,
                data: RI
              }, [WI.port2])
            })).finally((() => {
              TI && this.removeMessageHandler(TI)
            }))
          }
        }

        function rW() {
          return window
        }

        function dW() {
          return "undefined" !== typeof rW().WorkerGlobalScope && "function" === typeof rW().importScripts
        }
        const jW = "firebaseLocalStorageDb",
          nW = "firebaseLocalStorage",
          ZW = "fbase_key";
        class LW {
          constructor(II) {
            this.request = II
          }
          toPromise() {
            return new Promise(((II, RI) => {
              this.request.addEventListener("success", (() => {
                II(this.request.result)
              })), this.request.addEventListener("error", (() => {
                RI(this.request.error)
              }))
            }))
          }
        }

        function CW(II, RI) {
          return II.transaction([nW], RI ? "readwrite" : "readonly").objectStore(nW)
        }

        function FW() {
          const II = indexedDB.open(jW, 1);
          return new Promise(((RI, sI) => {
            II.addEventListener("error", (() => {
              sI(II.error)
            })), II.addEventListener("upgradeneeded", (() => {
              const RI = II.result;
              try {
                RI.createObjectStore(nW, {
                  keyPath: ZW
                })
              } catch (WI) {
                sI(WI)
              }
            })), II.addEventListener("success", (async () => {
              const sI = II.result;
              sI.objectStoreNames.contains(nW) ? RI(sI) : (sI.close(), await
                function() {
                  const II = indexedDB.deleteDatabase(jW);
                  return new LW(II).toPromise()
                }(), RI(await FW()))
            }))
          }))
        }
        async function iW(II, RI, sI) {
          const WI = CW(II, !0).put({
            [ZW]: RI,
            value: sI
          });
          return new LW(WI).toPromise()
        }

        function mW(II, RI) {
          const sI = CW(II, !0).delete(RI);
          return new LW(sI).toPromise()
        }
        class VW {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await FW()), this.db
          }
          async _withRetries(II) {
            let RI = 0;
            for (;;) try {
              const RI = await this._openDb();
              return await II(RI)
            } catch (sI) {
              if (RI++ > 3) throw sI;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return dW() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = pW._getInstance(dW() ? self : null), this.receiver._subscribe("keyChanged", (async (II, RI) => ({
              keyProcessed: (await this._poll()).includes(RI.key)
            }))), this.receiver._subscribe("ping", (async (II, RI) => ["keyChanged"]))
          }
          async initializeSender() {
            var II, RI;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (II) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new KW(this.activeServiceWorker);
            const sI = await this.sender._send("ping", {}, 800);
            sI && (null === (II = sI[0]) || void 0 === II ? void 0 : II.fulfilled) && (null === (RI = sI[0]) || void 0 === RI ? void 0 : RI.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(II) {
            if (this.sender && this.activeServiceWorker && function() {
                var II;
                return (null === (II = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === II ? void 0 : II.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: II
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (RI) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const II = await FW();
              return await iW(II, EW, "1"), await mW(II, EW), !0
            } catch (II) {}
            return !1
          }
          async _withPendingWrite(II) {
            this.pendingWrites++;
            try {
              await II()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(II, RI) {
            return this._withPendingWrite((async () => (await this._withRetries((sI => iW(sI, II, RI))), this.localCache[II] = RI, this.notifyServiceWorker(II))))
          }
          async _get(II) {
            const RI = await this._withRetries((RI => async function(II, RI) {
              const sI = CW(II, !1).get(RI),
                WI = await new LW(sI).toPromise();
              return void 0 === WI ? null : WI.value
            }(RI, II)));
            return this.localCache[II] = RI, RI
          }
          async _remove(II) {
            return this._withPendingWrite((async () => (await this._withRetries((RI => mW(RI, II))), delete this.localCache[II], this.notifyServiceWorker(II))))
          }
          async _poll() {
            const II = await this._withRetries((II => {
              const RI = CW(II, !1).getAll();
              return new LW(RI).toPromise()
            }));
            if (!II) return [];
            if (0 !== this.pendingWrites) return [];
            const RI = [],
              sI = new Set;
            for (const {
                fbase_key: WI,
                value: QI
              }
              of II) sI.add(WI), JSON.stringify(this.localCache[WI]) !== JSON.stringify(QI) && (this.notifyListeners(WI, QI), RI.push(WI));
            for (const WI of Object.keys(this.localCache)) this.localCache[WI] && !sI.has(WI) && (this.notifyListeners(WI, null), RI.push(WI));
            return RI
          }
          notifyListeners(II, RI) {
            this.localCache[II] = RI;
            const sI = this.listeners[II];
            if (sI)
              for (const WI of Array.from(sI)) WI(RI)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(II, RI) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[II] || (this.listeners[II] = new Set, this._get(II)), this.listeners[II].add(RI)
          }
          _removeListener(II, RI) {
            this.listeners[II] && (this.listeners[II].delete(RI), 0 === this.listeners[II].size && delete this.listeners[II]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        VW.type = "LOCAL";
        const DW = VW;
        const BW = 1e12;
        class tW {
          constructor(II) {
            this.auth = II, this.counter = BW, this._widgets = new Map
          }
          render(II, RI) {
            const sI = this.counter;
            return this._widgets.set(sI, new fW(II, this.auth.name, RI || {})), this.counter++, sI
          }
          reset(II) {
            var RI;
            const sI = II || BW;
            null === (RI = this._widgets.get(sI)) || void 0 === RI || RI.delete(), this._widgets.delete(sI)
          }
          getResponse(II) {
            var RI;
            const sI = II || BW;
            return (null === (RI = this._widgets.get(sI)) || void 0 === RI ? void 0 : RI.getResponse()) || ""
          }
          async execute(II) {
            var RI;
            const sI = II || BW;
            return null === (RI = this._widgets.get(sI)) || void 0 === RI || RI.execute(), ""
          }
        }
        class fW {
          constructor(II, RI, sI) {
            this.params = sI, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const WI = "string" === typeof II ? document.getElementById(II) : II;
            vI(WI, "argument-error", {
              appName: RI
            }), this.container = WI, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(II) {
                const RI = [],
                  sI = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let WI = 0; WI < II; WI++) RI.push(sI.charAt(Math.floor(Math.random() * sI.length)));
                return RI.join("")
              }(50);
              const {
                callback: II,
                "expired-callback": RI
              } = this.params;
              if (II) try {
                II(this.responseToken)
              } catch (sI) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, RI) try {
                  RI()
                } catch (sI) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const YW = KR("rcb"),
          UW = new ZI(3e4, 6e4);
        class GW {
          constructor() {
            var II;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (II = rW().grecaptcha) || void 0 === II ? void 0 : II.render)
          }
          load(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return vI(function(II) {
              return II.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(II)
            }(RI), II, "argument-error"), this.shouldResolveImmediately(RI) && SR(rW().grecaptcha) ? Promise.resolve(rW().grecaptcha) : new Promise(((sI, QI) => {
              const TI = rW().setTimeout((() => {
                QI(xI(II, "network-request-failed"))
              }), UW.get());
              rW()[YW] = () => {
                rW().clearTimeout(TI), delete rW()[YW];
                const WI = rW().grecaptcha;
                if (!WI || !SR(WI)) return void QI(xI(II, "internal-error"));
                const eI = WI.render;
                WI.render = (II, RI) => {
                  const sI = eI(II, RI);
                  return this.counter++, sI
                }, this.hostLanguage = RI, sI(WI)
              };
              vR(`https://www.google.com/recaptcha/api.js??${(0,WI.lb)({onload:YW,render:"explicit",hl:RI})}`).catch((() => {
                clearTimeout(TI), QI(xI(II, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(II) {
            var RI;
            return !!(null === (RI = rW().grecaptcha) || void 0 === RI ? void 0 : RI.render) && (II === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class uW {
          async load(II) {
            return new tW(II)
          }
          clearedOneInstance() {}
        }
        const NW = "recaptcha",
          aW = {
            theme: "light",
            type: "image"
          };
        class oW {
          constructor(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, aW),
              sI = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = RI, this.type = NW, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = ZR(sI), this.isInvisible = "invisible" === this.parameters.size, vI("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const WI = "string" === typeof II ? document.getElementById(II) : II;
            vI(WI, this.auth, "argument-error"), this.container = WI, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new uW : new GW, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const II = await this.render(),
              RI = this.getAssertedRecaptcha(),
              sI = RI.getResponse(II);
            return sI || new Promise((sI => {
              const WI = II => {
                II && (this.tokenChangeListeners.delete(WI), sI(II))
              };
              this.tokenChangeListeners.add(WI), this.isInvisible && RI.execute(II)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (II) {
              return Promise.reject(II)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((II => {
              throw this.renderPromise = null, II
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((II => {
              this.container.removeChild(II)
            }))
          }
          validateStartingState() {
            vI(!this.parameters.sitekey, this.auth, "argument-error"), vI(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), vI("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(II) {
            return RI => {
              if (this.tokenChangeListeners.forEach((II => II(RI))), "function" === typeof II) II(RI);
              else if ("string" === typeof II) {
                const sI = rW()[II];
                "function" === typeof sI && sI(RI)
              }
            }
          }
          assertNotDestroyed() {
            vI(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let II = this.container;
              if (!this.isInvisible) {
                const RI = document.createElement("div");
                II.appendChild(RI), II = RI
              }
              this.widgetId = this.getAssertedRecaptcha().render(II, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            vI(jI() && !dW(), this.auth, "internal-error"), await
            function() {
              let II = null;
              return new Promise((RI => {
                "complete" !== document.readyState ? (II = () => RI(), window.addEventListener("load", II)) : RI()
              })).catch((RI => {
                throw II && window.removeEventListener("load", II), RI
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const II = await async function(II) {
              return (await VI(II, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            vI(II, this.auth, "internal-error"), this.parameters.sitekey = II
          }
          getAssertedRecaptcha() {
            return vI(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class PW {
          constructor(II, RI) {
            this.verificationId = II, this.onConfirmation = RI
          }
          confirm(II) {
            const RI = oR._fromVerification(this.verificationId, II);
            return this.onConfirmation(RI)
          }
        }
        async function yW(II, RI, sI) {
          const QI = ZR(II),
            TI = await RQ(QI, RI, (0, WI.O)(sI));
          return new PW(TI, (II => Ss(QI, II)))
        }
        async function hW(II, RI, sI) {
          const QI = (0, WI.O)(II);
          await ks(!1, QI, "phone");
          const TI = await RQ(QI.auth, RI, (0, WI.O)(sI));
          return new PW(TI, (II => Hs(QI, II)))
        }
        async function IQ(II, RI, sI) {
          const QI = (0, WI.O)(II),
            TI = await RQ(QI.auth, RI, (0, WI.O)(sI));
          return new PW(TI, (II => ps(QI, II)))
        }
        async function RQ(II, RI, sI) {
          var WI;
          const QI = await sI.verify();
          try {
            let TI;
            if (vI("string" === typeof QI, II, "argument-error"), vI(sI.type === NW, II, "argument-error"), TI = "string" === typeof RI ? {
                phoneNumber: RI
              } : RI, "session" in TI) {
              const RI = TI.session;
              if ("phoneNumber" in TI) {
                vI("enroll" === RI.type, II, "internal-error");
                const sI = await
                function(II, RI) {
                  return VI(II, "POST", "/v2/accounts/mfaEnrollment:start", mI(II, RI))
                }(II, {
                  idToken: RI.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: TI.phoneNumber,
                    recaptchaToken: QI
                  }
                });
                return sI.phoneSessionInfo.sessionInfo
              } {
                vI("signin" === RI.type, II, "internal-error");
                const sI = (null === (WI = TI.multiFactorHint) || void 0 === WI ? void 0 : WI.uid) || TI.multiFactorUid;
                vI(sI, II, "missing-multi-factor-info");
                const eI = await
                function(II, RI) {
                  return VI(II, "POST", "/v2/accounts/mfaSignIn:start", mI(II, RI))
                }(II, {
                  mfaPendingCredential: RI.credential,
                  mfaEnrollmentId: sI,
                  phoneSignInInfo: {
                    recaptchaToken: QI
                  }
                });
                return eI.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: RI
              } = await async function(II, RI) {
                return VI(II, "POST", "/v1/accounts:sendVerificationCode", mI(II, RI))
              }(II, {
                phoneNumber: TI.phoneNumber,
                recaptchaToken: QI
              });
              return RI
            }
          } finally {
            sI._reset()
          }
        }
        async function sQ(II, RI) {
          await Es((0, WI.O)(II), RI)
        }
        class WQ {
          constructor(II) {
            this.providerId = WQ.PROVIDER_ID, this.auth = ZR(II)
          }
          verifyPhoneNumber(II, RI) {
            return RQ(this.auth, II, (0, WI.O)(RI))
          }
          static credential(II, RI) {
            return oR._fromVerification(II, RI)
          }
          static credentialFromResult(II) {
            const RI = II;
            return WQ.credentialFromTaggedObject(RI)
          }
          static credentialFromError(II) {
            return WQ.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: RI
            } = II;
            if (!RI) return null;
            const {
              phoneNumber: sI,
              temporaryProof: WI
            } = RI;
            return sI && WI ? oR._fromTokenResponse(sI, WI) : null
          }
        }

        function QQ(II, RI) {
          return RI ? TR(RI) : (vI(II._popupRedirectResolver, II, "argument-error"), II._popupRedirectResolver)
        }
        WQ.PROVIDER_ID = "phone", WQ.PHONE_SIGN_IN_METHOD = "phone";
        class TQ extends VR {
          constructor(II) {
            super("custom", "custom"), this.params = II
          }
          _getIdTokenResponse(II) {
            return uR(II, this._buildIdpRequest())
          }
          _linkToIdToken(II, RI) {
            return uR(II, this._buildIdpRequest(RI))
          }
          _getReauthenticationResolver(II) {
            return uR(II, this._buildIdpRequest())
          }
          _buildIdpRequest(II) {
            const RI = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return II && (RI.idToken = II), RI
          }
        }

        function eQ(II) {
          return xs(II.auth, new TQ(II), II.bypassAuthState)
        }

        function gQ(II) {
          const {
            auth: RI,
            user: sI
          } = II;
          return vI(sI, RI, "internal-error"), bs(sI, new TQ(II), II.bypassAuthState)
        }
        async function MQ(II) {
          const {
            auth: RI,
            user: sI
          } = II;
          return vI(sI, RI, "internal-error"), Es(sI, new TQ(II), II.bypassAuthState)
        }
        class OQ {
          constructor(II, RI, sI, WI) {
            let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = II, this.resolver = sI, this.user = WI, this.bypassAuthState = QI, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(RI) ? RI : [RI]
          }
          execute() {
            return new Promise((async (II, RI) => {
              this.pendingPromise = {
                resolve: II,
                reject: RI
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (sI) {
                this.reject(sI)
              }
            }))
          }
          async onAuthEvent(II) {
            const {
              urlResponse: RI,
              sessionId: sI,
              postBody: WI,
              tenantId: QI,
              error: TI,
              type: eI
            } = II;
            if (TI) return void this.reject(TI);
            const gI = {
              auth: this.auth,
              requestUri: RI,
              sessionId: sI,
              tenantId: QI || void 0,
              postBody: WI || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(eI)(gI))
            } catch (MI) {
              this.reject(MI)
            }
          }
          onError(II) {
            this.reject(II)
          }
          getIdpTask(II) {
            switch (II) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return eQ;
              case "linkViaPopup":
              case "linkViaRedirect":
                return MQ;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return gQ;
              default:
                bI(this.auth, "internal-error")
            }
          }
          resolve(II) {
            rI(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(II), this.unregisterAndCleanUp()
          }
          reject(II) {
            rI(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(II), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const lQ = new ZI(2e3, 1e4);
        async function AQ(II, RI, sI) {
          const WI = ZR(II);
          HI(II, RI, Is);
          const QI = QQ(WI, sI);
          return new JQ(WI, "signInViaPopup", RI, QI).executeNotNull()
        }
        async function cQ(II, RI, sI) {
          const QI = (0, WI.O)(II);
          HI(QI.auth, RI, Is);
          const TI = QQ(QI.auth, sI);
          return new JQ(QI.auth, "reauthViaPopup", RI, TI, QI).executeNotNull()
        }
        async function zQ(II, RI, sI) {
          const QI = (0, WI.O)(II);
          HI(QI.auth, RI, Is);
          const TI = QQ(QI.auth, sI);
          return new JQ(QI.auth, "linkViaPopup", RI, TI, QI).executeNotNull()
        }
        class JQ extends OQ {
          constructor(II, RI, sI, WI, QI) {
            super(II, RI, WI, QI), this.provider = sI, this.authWindow = null, this.pollId = null, JQ.currentPopupAction && JQ.currentPopupAction.cancel(), JQ.currentPopupAction = this
          }
          async executeNotNull() {
            const II = await this.execute();
            return vI(II, this.auth, "internal-error"), II
          }
          async onExecution() {
            rI(1 === this.filter.length, "Popup operations only handle one event");
            const II = vW();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], II), this.authWindow.associatedEvent = II, this.resolver._originValidation(this.auth).catch((II => {
              this.reject(II)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (II => {
              II || this.reject(xI(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var II;
            return (null === (II = this.authWindow) || void 0 === II ? void 0 : II.associatedEvent) || null
          }
          cancel() {
            this.reject(xI(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, JQ.currentPopupAction = null
          }
          pollUserCancellation() {
            const II = () => {
              var RI, sI;
              (null === (sI = null === (RI = this.authWindow) || void 0 === RI ? void 0 : RI.window) || void 0 === sI ? void 0 : sI.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(xI(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(II, lQ.get())
            };
            II()
          }
        }
        JQ.currentPopupAction = null;
        const qQ = "pendingRedirect",
          XQ = new Map;
        class wQ extends OQ {
          constructor(II, RI) {
            super(II, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], RI, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let II = XQ.get(this.auth._key());
            if (!II) {
              try {
                const RI = await async function(II, RI) {
                  const sI = xQ(RI),
                    WI = bQ(II);
                  if (!await WI._isAvailable()) return !1;
                  const QI = "true" === await WI._get(sI);
                  return await WI._remove(sI), QI
                }(this.resolver, this.auth) ? await super.execute() : null;
                II = () => Promise.resolve(RI)
              } catch (RI) {
                II = () => Promise.reject(RI)
              }
              XQ.set(this.auth._key(), II)
            }
            return this.bypassAuthState || XQ.set(this.auth._key(), (() => Promise.resolve(null))), II()
          }
          async onAuthEvent(II) {
            if ("signInViaRedirect" === II.type) return super.onAuthEvent(II);
            if ("unknown" !== II.type) {
              if (II.eventId) {
                const RI = await this.auth._redirectUserForId(II.eventId);
                if (RI) return this.user = RI, super.onAuthEvent(II);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function EQ(II, RI) {
          return bQ(II)._set(xQ(RI), "true")
        }

        function kQ(II, RI) {
          XQ.set(II._key(), RI)
        }

        function bQ(II) {
          return TR(II._redirectPersistence)
        }

        function xQ(II) {
          return MR(qQ, II.config.apiKey, II.name)
        }

        function SQ(II, RI, sI) {
          return async function(II, RI, sI) {
            const WI = ZR(II);
            HI(II, RI, Is), await WI._initializationPromise;
            const QI = QQ(WI, sI);
            return await EQ(QI, WI), QI._openRedirect(WI, RI, "signInViaRedirect")
          }(II, RI, sI)
        }

        function HQ(II, RI, sI) {
          return async function(II, RI, sI) {
            const QI = (0, WI.O)(II);
            HI(QI.auth, RI, Is), await QI.auth._initializationPromise;
            const TI = QQ(QI.auth, sI);
            await EQ(TI, QI.auth);
            const eI = await rQ(QI);
            return TI._openRedirect(QI.auth, RI, "reauthViaRedirect", eI)
          }(II, RI, sI)
        }

        function pQ(II, RI, sI) {
          return async function(II, RI, sI) {
            const QI = (0, WI.O)(II);
            HI(QI.auth, RI, Is), await QI.auth._initializationPromise;
            const TI = QQ(QI.auth, sI);
            await ks(!1, QI, RI.providerId), await EQ(TI, QI.auth);
            const eI = await rQ(QI);
            return TI._openRedirect(QI.auth, RI, "linkViaRedirect", eI)
          }(II, RI, sI)
        }
        async function vQ(II, RI) {
          return await ZR(II)._initializationPromise, KQ(II, RI, !1)
        }
        async function KQ(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const WI = ZR(II),
            QI = QQ(WI, RI),
            TI = new wQ(WI, QI, sI),
            eI = await TI.execute();
          return eI && !sI && (delete eI.user._redirectEventId, await WI._persistUserIfCurrent(eI.user), await WI._setRedirectUser(null, RI)), eI
        }
        async function rQ(II) {
          const RI = vW(`${II.uid}:::`);
          return II._redirectEventId = RI, await II.auth._setRedirectUser(II), await II.auth._persistUserIfCurrent(II), RI
        }
        class dQ {
          constructor(II) {
            this.auth = II, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(II) {
            this.consumers.add(II), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, II) && (this.sendToConsumer(this.queuedRedirectEvent, II), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(II) {
            this.consumers.delete(II)
          }
          onEvent(II) {
            if (this.hasEventBeenHandled(II)) return !1;
            let RI = !1;
            return this.consumers.forEach((sI => {
              this.isEventForConsumer(II, sI) && (RI = !0, this.sendToConsumer(II, sI), this.saveEventToCache(II))
            })), this.hasHandledPotentialRedirect || ! function(II) {
              switch (II.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return nQ(II);
                default:
                  return !1
              }
            }(II) || (this.hasHandledPotentialRedirect = !0, RI || (this.queuedRedirectEvent = II, RI = !0)), RI
          }
          sendToConsumer(II, RI) {
            var sI;
            if (II.error && !nQ(II)) {
              const WI = (null === (sI = II.error.code) || void 0 === sI ? void 0 : sI.split("auth/")[1]) || "internal-error";
              RI.onError(xI(this.auth, WI))
            } else RI.onAuthEvent(II)
          }
          isEventForConsumer(II, RI) {
            const sI = null === RI.eventId || !!II.eventId && II.eventId === RI.eventId;
            return RI.filter.includes(II.type) && sI
          }
          hasEventBeenHandled(II) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(jQ(II))
          }
          saveEventToCache(II) {
            this.cachedEventUids.add(jQ(II)), this.lastProcessedEventTime = Date.now()
          }
        }

        function jQ(II) {
          return [II.type, II.eventId, II.sessionId, II.tenantId].filter((II => II)).join("-")
        }

        function nQ(II) {
          let {
            type: RI,
            error: sI
          } = II;
          return "unknown" === RI && "auth/no-auth-event" === (null === sI || void 0 === sI ? void 0 : sI.code)
        }
        const ZQ = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          LQ = /^https?/;
        async function CQ(II) {
          if (II.config.emulator) return;
          const {
            authorizedDomains: RI
          } = await async function(II) {
            return VI(II, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(II);
          for (const WI of RI) try {
            if (FQ(WI)) return
          } catch (sI) {}
          bI(II, "unauthorized-domain")
        }

        function FQ(II) {
          const RI = dI(),
            {
              protocol: sI,
              hostname: WI
            } = new URL(RI);
          if (II.startsWith("chrome-extension://")) {
            const QI = new URL(II);
            return "" === QI.hostname && "" === WI ? "chrome-extension:" === sI && II.replace("chrome-extension://", "") === RI.replace("chrome-extension://", "") : "chrome-extension:" === sI && QI.hostname === WI
          }
          if (!LQ.test(sI)) return !1;
          if (ZQ.test(II)) return WI === II;
          const QI = II.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + QI + "|" + QI + ")$", "i").test(WI)
        }
        const iQ = new ZI(3e4, 6e4);

        function mQ() {
          const II = rW().___jsl;
          if (null === II || void 0 === II ? void 0 : II.H)
            for (const RI of Object.keys(II.H))
              if (II.H[RI].r = II.H[RI].r || [], II.H[RI].L = II.H[RI].L || [], II.H[RI].r = [...II.H[RI].L], II.CP)
                for (let sI = 0; sI < II.CP.length; sI++) II.CP[sI] = null
        }
        let VQ = null;

        function DQ(II) {
          return VQ = VQ || function(II) {
            return new Promise(((RI, sI) => {
              var WI, QI, TI;

              function eI() {
                mQ(), gapi.load("gapi.iframes", {
                  callback: () => {
                    RI(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    mQ(), sI(xI(II, "network-request-failed"))
                  },
                  timeout: iQ.get()
                })
              }
              if (null === (QI = null === (WI = rW().gapi) || void 0 === WI ? void 0 : WI.iframes) || void 0 === QI ? void 0 : QI.Iframe) RI(gapi.iframes.getContext());
              else {
                if (!(null === (TI = rW().gapi) || void 0 === TI ? void 0 : TI.load)) {
                  const RI = KR("iframefcb");
                  return rW()[RI] = () => {
                    gapi.load ? eI() : sI(xI(II, "network-request-failed"))
                  }, vR(`https://apis.google.com/js/api.js?onload=${RI}`).catch((II => sI(II)))
                }
                eI()
              }
            })).catch((II => {
              throw VQ = null, II
            }))
          }(II), VQ
        }
        const BQ = new ZI(5e3, 15e3),
          tQ = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          fQ = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function YQ(II) {
          const RI = II.config;
          vI(RI.authDomain, II, "auth-domain-config-required");
          const sI = RI.emulator ? LI(RI, "emulator/auth/iframe") : `https://${II.config.authDomain}/__/auth/iframe`,
            TI = {
              apiKey: RI.apiKey,
              appName: II.name,
              v: QI.e
            },
            eI = fQ.get(II.config.apiHost);
          eI && (TI.eid = eI);
          const gI = II._getFrameworks();
          return gI.length && (TI.fw = gI.join(",")), `${sI}?${(0,WI.lb)(TI).slice(1)}`
        }
        const UQ = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class GQ {
          constructor(II) {
            this.window = II, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (II) {}
          }
        }

        function uQ(II, RI, sI) {
          let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const eI = Math.max((window.screen.availHeight - TI) / 2, 0).toString(),
            gI = Math.max((window.screen.availWidth - QI) / 2, 0).toString();
          let MI = "";
          const OI = Object.assign(Object.assign({}, UQ), {
              width: QI.toString(),
              height: TI.toString(),
              top: eI,
              left: gI
            }),
            lI = (0, WI.S)().toLowerCase();
          sI && (MI = zR(lI) ? "_blank" : sI), AR(lI) && (RI = RI || "http://localhost", OI.scrollbars = "yes");
          const AI = Object.entries(OI).reduce(((II, RI) => {
            let [sI, WI] = RI;
            return `${II}${sI}=${WI},`
          }), "");
          if (function() {
              var II;
              return ER(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WI.S)()) && !!(null === (II = window.navigator) || void 0 === II ? void 0 : II.standalone)
            }(lI) && "_self" !== MI) return function(II, RI) {
            const sI = document.createElement("a");
            sI.href = II, sI.target = RI;
            const WI = document.createEvent("MouseEvent");
            WI.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), sI.dispatchEvent(WI)
          }(RI || "", MI), new GQ(null);
          const cI = window.open(RI || "", MI, AI);
          vI(cI, II, "popup-blocked");
          try {
            cI.focus()
          } catch (zI) {}
          return new GQ(cI)
        }
        const NQ = "__/auth/handler",
          aQ = "emulator/auth/handler",
          oQ = encodeURIComponent("fac");
        async function PQ(II, RI, sI, TI, eI, gI) {
            vI(II.config.authDomain, II, "auth-domain-config-required"), vI(II.config.apiKey, II, "invalid-api-key");
            const MI = {
              apiKey: II.config.apiKey,
              appName: II.name,
              authType: sI,
              redirectUrl: TI,
              v: QI.e,
              eventId: eI
            };
            if (RI instanceof Is) {
              RI.setDefaultLanguage(II.languageCode), MI.providerId = RI.providerId || "", (0, WI.Y)(RI.getCustomParameters()) || (MI.customParameters = JSON.stringify(RI.getCustomParameters()));
              for (const [II, RI] of Object.entries(gI || {})) MI[II] = RI
            }
            if (RI instanceof Rs) {
              const II = RI.getScopes().filter((II => "" !== II));
              II.length > 0 && (MI.scopes = II.join(","))
            }
            II.tenantId && (MI.tid = II.tenantId);
            const OI = MI;
            for (const WI of Object.keys(OI)) void 0 === OI[WI] && delete OI[WI];
            const lI = await II._getAppCheckToken(),
              AI = lI ? `#${oQ}=${encodeURIComponent(lI)}` : "";
            return `${function(II){let{config:RI}=II;if(!RI.emulator)return`
            https: //${RI.authDomain}/${NQ}`;return LI(RI,aQ)}(II)}?${(0,WI.lb)(OI).slice(1)}${AI}`}const yQ="webStorageSupport";const hQ=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=HW,this._completeRedirectFn=KQ,this._overrideRedirectResult=kQ}async _openPopup(II,RI,sI,WI){var QI;rI(null===(QI=this.eventManagers[II._key()])||void 0===QI?void 0:QI.manager,"_initialize() not called before _openPopup()");return uQ(II,await PQ(II,RI,sI,dI(),WI),vW())}async _openRedirect(II,RI,sI,WI){await this._originValidation(II);return function(II){rW().location.href=II}(await PQ(II,RI,sI,dI(),WI)),new Promise((()=>{}))}_initialize(II){const RI=II._key();if(this.eventManagers[RI]){const{manager:II,promise:sI}=this.eventManagers[RI];return II?Promise.resolve(II):(rI(sI,"If manager is not set, promise should be"),sI)}const sI=this.initAndGetManager(II);return this.eventManagers[RI]={promise:sI},sI.catch((()=>{delete this.eventManagers[RI]})),sI}async initAndGetManager(II){const RI=await async function(II){const RI=await DQ(II),sI=rW().gapi;return vI(sI,II,"internal-error"),RI.open({where:document.body,url:YQ(II),messageHandlersFilter:sI.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:tQ,dontclear:!0},(RI=>new Promise((async(sI,WI)=>{await RI.restyle({setHideOnLeave:!1});const QI=xI(II,"network-request-failed"),TI=rW().setTimeout((()=>{WI(QI)}),BQ.get());function eI(){rW().clearTimeout(TI),sI(RI)}RI.ping(eI).then(eI,(()=>{WI(QI)}))}))))}(II),sI=new dQ(II);return RI.register("authEvent",(RI=>{vI(null===RI||void 0===RI?void 0:RI.authEvent,II,"invalid-auth-event");return{status:sI.onEvent(RI.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[II._key()]={manager:sI},this.iframes[II._key()]=RI,sI}_isIframeWebStorageSupported(II,RI){this.iframes[II._key()].send(yQ,{type:yQ},(sI=>{var WI;const QI=null===(WI=null===sI||void 0===sI?void 0:sI[0])||void 0===WI?void 0:WI[yQ];void 0!==QI&&RI(!!QI),bI(II,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(II){const RI=II._key();return this.originValidationPromises[RI]||(this.originValidationPromises[RI]=CQ(II)),this.originValidationPromises[RI]}get _shouldInitProactively(){return kR()||cR()||ER()}};class IT{constructor(II){this.factorId=II}_process(II,RI,sI){switch(RI.type){case"enroll":return this._finalizeEnroll(II,RI.credential,sI);case"signin":return this._finalizeSignIn(II,RI.credential);default:return KI("unexpected MultiFactorSessionType")}}}class RT extends IT{constructor(II){super("phone"),this.credential=II}static _fromCredential(II){return new RT(II)}_finalizeEnroll(II,RI,sI){return function(II,RI){return VI(II,"POST","/v2/accounts/mfaEnrollment:finalize",mI(II,RI))}(II,{idToken:RI,displayName:sI,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(II,RI){return function(II,RI){return VI(II,"POST","/v2/accounts/mfaSignIn:finalize",mI(II,RI))}(II,{mfaPendingCredential:RI,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class sT{constructor(){}static assertion(II){return RT._fromCredential(II)}}sT.FACTOR_ID="phone";class WT{static assertionForEnrollment(II,RI){return QT._fromSecret(II,RI)}static assertionForSignIn(II,RI){return QT._fromEnrollmentId(II,RI)}static async generateSecret(II){const RI=II;vI("undefined"!==typeof RI.auth,"internal-error");const sI=await(WI=RI.auth,QI={idToken:RI.credential,totpEnrollmentInfo:{}},VI(WI,"POST","/v2/accounts/mfaEnrollment:start",mI(WI,QI)));var WI,QI;return TT._fromStartTotpMfaEnrollmentResponse(sI,RI.auth)}}WT.FACTOR_ID="totp";class QT extends IT{constructor(II,RI,sI){super("totp"),this.otp=II,this.enrollmentId=RI,this.secret=sI}static _fromSecret(II,RI){return new QT(RI,void 0,II)}static _fromEnrollmentId(II,RI){return new QT(RI,II)}async _finalizeEnroll(II,RI,sI){return vI("undefined"!==typeof this.secret,II,"argument-error"),function(II,RI){return VI(II,"POST","/v2/accounts/mfaEnrollment:finalize",mI(II,RI))}(II,{idToken:RI,displayName:sI,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(II,RI){vI(void 0!==this.enrollmentId&&void 0!==this.otp,II,"argument-error");const sI={verificationCode:this.otp};return function(II,RI){return VI(II,"POST","/v2/accounts/mfaSignIn:finalize",mI(II,RI))}(II,{mfaPendingCredential:RI,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:sI})}}class TT{constructor(II,RI,sI,WI,QI,TI,eI){this.sessionInfo=TI,this.auth=eI,this.secretKey=II,this.hashingAlgorithm=RI,this.codeLength=sI,this.codeIntervalSeconds=WI,this.enrollmentCompletionDeadline=QI}static _fromStartTotpMfaEnrollmentResponse(II,RI){return new TT(II.totpSessionInfo.sharedSecretKey,II.totpSessionInfo.hashingAlgorithm,II.totpSessionInfo.verificationCodeLength,II.totpSessionInfo.periodSec,new Date(II.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),II.totpSessionInfo.sessionInfo,RI)}_makeTotpVerificationInfo(II){return{sessionInfo:this.sessionInfo,verificationCode:II}}generateQrCodeUrl(II,RI){var sI;let WI=!1;return(eT(II)||eT(RI))&&(WI=!0),WI&&(eT(II)&&(II=(null===(sI=this.auth.currentUser)||void 0===sI?void 0:sI.email)||"unknownuser"),eT(RI)&&(RI=this.auth.name)),`otpauth://totp/${RI}:${II}?secret=${this.secretKey}&issuer=${RI}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function eT(II){return"undefined"===typeof II||0===(null===II||void 0===II?void 0:II.length)}var gT="@firebase/auth",MT="0.23.2";class OT{constructor(II){this.auth=II,this.internalListeners=new Map}getUid(){var II;return this.assertAuthConfigured(),(null===(II=this.auth.currentUser)||void 0===II?void 0:II.uid)||null}async getToken(II){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(II)}}addAuthTokenListener(II){if(this.assertAuthConfigured(),this.internalListeners.has(II))return;const RI=this.auth.onIdTokenChanged((RI=>{II((null===RI||void 0===RI?void 0:RI.stsTokenManager.accessToken)||null)}));this.internalListeners.set(II,RI),this.updateProactiveRefresh()}removeAuthTokenListener(II){this.assertAuthConfigured();const RI=this.internalListeners.get(II);RI&&(this.internalListeners.delete(II),RI(),this.updateProactiveRefresh())}assertAuthConfigured(){vI(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const lT=(0,WI.K)("authIdTokenMaxAge")||300;let AT=null;const cT=II=>async RI=>{const sI=RI&&await RI.getIdTokenResult(),WI=sI&&((new Date).getTime()-Date.parse(sI.issuedAtTime))/1e3;if(WI&&WI>lT)return;const QI=null===sI||void 0===sI?void 0:sI.token;AT!==QI&&(AT=QI,await fetch(II,{method:QI?"POST":"DELETE",headers:QI?{Authorization:`Bearer ${QI}`}:{}}))};function zT(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,QI.J)();const RI=(0,QI.s)(II,"auth");if(RI.isInitialized())return RI.getImmediate();const sI=CR(II,{popupRedirectResolver:hQ,persistence:[DW,xW,HW]}),TI=(0,WI.K)("authTokenSyncURL");if(TI){const II=cT(TI);eW(sI,II,(()=>II(sI.currentUser))),TW(sI,(RI=>II(RI)))}const eI=(0,WI.G)("auth");return eI&&FR(sI,`http://${eI}`),sI}var JT;JT="Browser",(0,QI.w)(new gI.e("auth",((II,RI)=>{let{options:sI}=RI;const WI=II.getProvider("app").getImmediate(),QI=II.getProvider("heartbeat"),TI=II.getProvider("app-check-internal"),{apiKey:eI,authDomain:gI}=WI.options;vI(eI&&!eI.includes(":"),"invalid-api-key",{appName:WI.name});const MI={apiKey:eI,authDomain:gI,clientPlatform:JT,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:bR(JT)},OI=new nR(WI,QI,TI,MI);return function(II,RI){const sI=(null===RI||void 0===RI?void 0:RI.persistence)||[],WI=(Array.isArray(sI)?sI:[sI]).map(TR);(null===RI||void 0===RI?void 0:RI.errorMap)&&II._updateErrorMap(RI.errorMap),II._initializeWithPersistence(WI,null===RI||void 0===RI?void 0:RI.popupRedirectResolver)}(OI,sI),OI}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((II,RI,sI)=>{II.getProvider("auth-internal").initialize()}))),(0,QI.w)(new gI.e("auth-internal",(II=>(II=>new OT(II))(ZR(II.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,QI.P)(gT,MT,function(II){switch(II){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(JT)),(0,QI.P)(gT,MT,"esm2017")}};Object.freeze(modules);for(const II in modules)Object.freeze(modules[II]);