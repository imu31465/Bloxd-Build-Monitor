export const id = 63;
export const ids = [63];
export const modules = {
  41064: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      SkyblockEntityFacing: () => tF,
      needsSkyblockEntityFacing: () => WF
    });
    var HF = pF(646),
      oF = pF(3120),
      vF = pF(41067);

    function WF(FF, jF) {
      if (FF.metaInfo === HF.c || "Iron Guardian" === FF.type || "Gold Guardian" === FF.type) return !0;
      if ("Pig" === FF.type) return "sitting" === FF.pose;
      if ("Person" !== FF.meshKind || void 0 === FF.meshOpts) return !1;
      let pF = null === jF || void 0 === jF ? void 0 : jF.get(FF.meshOpts);
      if (void 0 === pF) {
        var vF, WF;
        const HF = (0, oF.i)(FF);
        pF = !1, "pig_napoleon" === (null === HF || void 0 === HF || null === (vF = HF.opts.textures) || void 0 === vF ? void 0 : vF.head) ? pF = !0 : "npc_pig_head" === (null === HF || void 0 === HF || null === (WF = HF.opts.textures) || void 0 === WF ? void 0 : WF.head) && (pF = "sitting" === HF.opts.pose || "sitting"), jF && (jF.size >= 256 && jF.clear(), jF.set(FF.meshOpts, pF))
      }
      return "sitting" === pF ? "sitting" === FF.pose : pF
    }(0, vF.d)("skyblock", ((FF, jF) => {
      jF.setFacingTolerance(WF(FF) ? 0 : null)
    }));
    class tF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = FF, this.alsoVisit = jF, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = FF => {
          var jF;
          const pF = this.api.getEntityInfo(FF);
          pF && (WF(pF, this.meshFacingCache) && (this.api.setFacingTolerance(FF, 0), this.nextFacing.add(FF)), null === (jF = this.alsoVisit) || void 0 === jF || jF.call(this, FF, pF))
        }
      }
      Mq() {
        const {
          api: FF
        } = this, jF = this.nextFacing;
        FF.forEachEntity(this.visit);
        for (const pF of this.facing) jF.has(pF) || FF.setFacingTolerance(pF, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = jF
      }
      dispose() {
        for (const FF of this.facing) this.api.setFacingTolerance(FF, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);