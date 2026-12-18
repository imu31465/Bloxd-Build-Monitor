export const id = 350;
export const ids = [350];
export const modules = {
  43654: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      VenatusHashedEmailId: () => xe,
      hashEmailForVenatus: () => Qe,
      normaliseEmailForVenatus: () => se,
      startVenatusHashedEmailId: () => Re
    });
    var Me = Ne(1084),
      qe = Ne(1199),
      ye = Ne(1802),
      Ye = Ne(6260),
      te = Ne(29),
      le = Ne(1464);

    function se(ee) {
      const Pe = ee.trim().toLowerCase(),
        Ne = Pe.lastIndexOf("@");
      return "gmail.com" !== Pe.slice(Ne + 1) ? Pe : `${Pe.slice(0,Ne).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function Qe(ee) {
      const Pe = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(se(ee)));
      return (0, Ye.h)(new Uint8Array(Pe))
    }
    class xe {
      constructor(ee, Pe, Ne) {
        this.firebaseSdk = ee, this.setHashedEmail = Pe, this.clearHashedEmail = Ne, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(ee) {
        const Pe = ++this.latestUpdate,
          Ne = (0, Me.k)(qe.p, ee) ? await this.emailOf(ee) : null,
          ye = null === Ne ? null : await Qe(Ne);
        Pe === this.latestUpdate && ye !== this.sentHash && (this.sentHash = ye, null === ye ? this.clearHashedEmail() : this.setHashedEmail(ye))
      }
      async emailOf(ee) {
        var Pe, Ne;
        const Me = null !== (Pe = await (null === (Ne = await this.firebaseSdk()) || void 0 === Ne ? void 0 : Ne.getCurrentUserEmail(ee))) && void 0 !== Pe ? Pe : null;
        return null === Me && console.warn(`AD: The ${ee} login has no email to hash for Venatus`), Me
      }
    }

    function Re() {
      const ee = new xe((() => ye.bloxdSdkManager.firebase()), (ee => {
          window.__VM.push(((Pe, Ne) => {
            Ne.Instances.userIdentityManager.setUserHashedUserEmail(ee), console.log("AD: Gave Venatus the hashed email ID", ee)
          }))
        }), (() => {
          window.__VM.push(((ee, Pe) => {
            Pe.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        Pe = Pe => {
          ee.onLogin(Pe.type).catch((ee => {
            console.error("AD: Failed to give Venatus the hashed email ID:", ee)
          }))
        },
        Ne = le.userContextManager.peekCurrentUserContext();
      null !== Ne && Pe(Ne), te.l.subscribe("userContextUpdated", Pe)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);