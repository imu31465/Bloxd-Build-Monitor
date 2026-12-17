export const id = 72;
export const ids = [72];
export const modules = {
  66421: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      SkyblockEntityFacing: () => KU,
      needsSkyblockEntityFacing: () => pU
    });
    var nU = eU(778),
      FU = eU(4005),
      OU = eU(55668);

    function pU(UU, jU) {
      if (UU.metaInfo === nU.e || "Iron Guardian" === UU.type || "Gold Guardian" === UU.type) return !0;
      if ("Pig" === UU.type) return "sitting" === UU.pose;
      if ("Person" !== UU.meshKind || void 0 === UU.meshOpts) return !1;
      let eU = null === jU || void 0 === jU ? void 0 : jU.get(UU.meshOpts);
      if (void 0 === eU) {
        var OU, pU;
        const nU = (0, FU.k)(UU);
        eU = !1, "pig_napoleon" === (null === nU || void 0 === nU || null === (OU = nU.opts.textures) || void 0 === OU ? void 0 : OU.head) ? eU = !0 : "npc_pig_head" === (null === nU || void 0 === nU || null === (pU = nU.opts.textures) || void 0 === pU ? void 0 : pU.head) && (eU = "sitting" === nU.opts.pose || "sitting"), jU && (jU.size >= 256 && jU.clear(), jU.set(UU.meshOpts, eU))
      }
      return "sitting" === eU ? "sitting" === UU.pose : eU
    }(0, OU.i)("skyblock", ((UU, jU) => {
      jU.setFacingTolerance(pU(UU) ? 0 : null)
    }));
    class KU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = UU, this.alsoVisit = jU, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = UU => {
          var jU;
          const eU = this.api.getEntityInfo(UU);
          eU && (pU(eU, this.meshFacingCache) && (this.api.setFacingTolerance(UU, 0), this.nextFacing.add(UU)), null === (jU = this.alsoVisit) || void 0 === jU || jU.call(this, UU, eU))
        }
      }
      yu() {
        const {
          api: UU
        } = this, jU = this.nextFacing;
        UU.forEachEntity(this.visit);
        for (const eU of this.facing) jU.has(eU) || UU.setFacingTolerance(eU, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = jU
      }
      dispose() {
        for (const UU of this.facing) this.api.setFacingTolerance(UU, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);