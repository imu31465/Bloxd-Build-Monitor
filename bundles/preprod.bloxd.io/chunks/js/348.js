export const id = 348;
export const ids = [348];
export const modules = {
  44170: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      VenatusHashedEmailId: () => xI,
      hashEmailForVenatus: () => uI,
      normaliseEmailForVenatus: () => MI,
      startVenatusHashedEmailId: () => kI
    });
    var pI = iI(1108),
      rI = iI(1222),
      mI = iI(1821),
      EI = iI(6252),
      gI = iI(19),
      wI = iI(1488);

    function MI(II) {
      const JI = II.trim().toLowerCase(),
        iI = JI.lastIndexOf("@");
      return "gmail.com" !== JI.slice(iI + 1) ? JI : `${JI.slice(0,iI).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function uI(II) {
      const JI = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(MI(II)));
      return (0, EI.l)(new Uint8Array(JI))
    }
    class xI {
      constructor(II, JI, iI) {
        this.firebaseSdk = II, this.setHashedEmail = JI, this.clearHashedEmail = iI, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(II) {
        const JI = ++this.latestUpdate,
          iI = (0, pI.h)(rI.j, II) ? await this.emailOf(II) : null,
          mI = null === iI ? null : await uI(iI);
        JI === this.latestUpdate && mI !== this.sentHash && (this.sentHash = mI, null === mI ? this.clearHashedEmail() : this.setHashedEmail(mI))
      }
      async emailOf(II) {
        var JI, iI;
        const pI = null !== (JI = await (null === (iI = await this.firebaseSdk()) || void 0 === iI ? void 0 : iI.getCurrentUserEmail(II))) && void 0 !== JI ? JI : null;
        return null === pI && console.warn(`AD: The ${II} login has no email to hash for Venatus`), pI
      }
    }

    function kI() {
      const II = new xI((() => mI.bloxdSdkManager.firebase()), (II => {
          window.__VM.push(((JI, iI) => {
            iI.Instances.userIdentityManager.setUserHashedUserEmail(II), console.log("AD: Gave Venatus the hashed email ID", II)
          }))
        }), (() => {
          window.__VM.push(((II, JI) => {
            JI.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        JI = JI => {
          II.onLogin(JI.type).catch((II => {
            console.error("AD: Failed to give Venatus the hashed email ID:", II)
          }))
        },
        iI = wI.userContextManager.peekCurrentUserContext();
      null !== iI && JI(iI), gI.p.subscribe("userContextUpdated", JI)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);