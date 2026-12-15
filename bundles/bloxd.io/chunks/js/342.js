export const id = 342;
export const ids = [342];
export const modules = {
  43811: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      VenatusHashedEmailId: () => jD,
      hashEmailForVenatus: () => zD,
      normaliseEmailForVenatus: () => pD,
      startVenatusHashedEmailId: () => tD
    });
    var kD = FD(1055),
      sD = FD(1158),
      UD = FD(1710),
      xD = FD(5965),
      dD = FD(22),
      uD = FD(1393);

    function pD(DD) {
      const JD = DD.trim().toLowerCase(),
        FD = JD.lastIndexOf("@");
      return "gmail.com" !== JD.slice(FD + 1) ? JD : `${JD.slice(0,FD).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function zD(DD) {
      const JD = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(pD(DD)));
      return (0, xD.g)(new Uint8Array(JD))
    }
    class jD {
      constructor(DD, JD, FD) {
        this.firebaseSdk = DD, this.setHashedEmail = JD, this.clearHashedEmail = FD, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(DD) {
        const JD = ++this.latestUpdate,
          FD = (0, kD.g)(sD.i, DD) ? await this.emailOf(DD) : null,
          UD = null === FD ? null : await zD(FD);
        JD === this.latestUpdate && UD !== this.sentHash && (this.sentHash = UD, null === UD ? this.clearHashedEmail() : this.setHashedEmail(UD))
      }
      async emailOf(DD) {
        var JD, FD;
        const kD = null !== (JD = await (null === (FD = await this.firebaseSdk()) || void 0 === FD ? void 0 : FD.getCurrentUserEmail(DD))) && void 0 !== JD ? JD : null;
        return null === kD && console.warn(`AD: The ${DD} login has no email to hash for Venatus`), kD
      }
    }

    function tD() {
      const DD = new jD((() => UD.bloxdSdkManager.firebase()), (DD => {
          window.__VM.push(((JD, FD) => {
            FD.Instances.userIdentityManager.setUserHashedUserEmail(DD), console.log("AD: Gave Venatus the hashed email ID", DD)
          }))
        }), (() => {
          window.__VM.push(((DD, JD) => {
            JD.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        JD = JD => {
          DD.onLogin(JD.type).catch((DD => {
            console.error("AD: Failed to give Venatus the hashed email ID:", DD)
          }))
        },
        FD = uD.userContextManager.peekCurrentUserContext();
      null !== FD && JD(FD), dD.h.subscribe("userContextUpdated", JD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);