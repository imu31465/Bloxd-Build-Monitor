export const id = 66;
export const ids = [66];
export const modules = {
  42968: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      SkyblockEntityFacing: () => KN,
      needsSkyblockEntityFacing: () => uN
    });
    var tN = eN(740),
      ON = eN(3723),
      VN = eN(42972);

    function uN(NN, nN) {
      if (NN.metaInfo === tN.d || "Iron Guardian" === NN.type || "Gold Guardian" === NN.type) return !0;
      if ("Pig" === NN.type) return "sitting" === NN.pose;
      if ("Person" !== NN.meshKind || void 0 === NN.meshOpts) return !1;
      let eN = null === nN || void 0 === nN ? void 0 : nN.get(NN.meshOpts);
      if (void 0 === eN) {
        var VN, uN;
        const tN = (0, ON.i)(NN);
        eN = !1, "pig_napoleon" === (null === tN || void 0 === tN || null === (VN = tN.opts.textures) || void 0 === VN ? void 0 : VN.head) ? eN = !0 : "npc_pig_head" === (null === tN || void 0 === tN || null === (uN = tN.opts.textures) || void 0 === uN ? void 0 : uN.head) && (eN = "sitting" === tN.opts.pose || "sitting"), nN && (nN.size >= 256 && nN.clear(), nN.set(NN.meshOpts, eN))
      }
      return "sitting" === eN ? "sitting" === NN.pose : eN
    }(0, VN.e)("skyblock", ((NN, nN) => {
      nN.setFacingTolerance(uN(NN) ? 0 : null)
    }));
    class KN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = NN, this.alsoVisit = nN, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = NN => {
          var nN;
          const eN = this.api.getEntityInfo(NN);
          eN && (uN(eN, this.meshFacingCache) && (this.api.setFacingTolerance(NN, 0), this.nextFacing.add(NN)), null === (nN = this.alsoVisit) || void 0 === nN || nN.call(this, NN, eN))
        }
      }
      kr() {
        const {
          api: NN
        } = this, nN = this.nextFacing;
        NN.forEachEntity(this.visit);
        for (const eN of this.facing) nN.has(eN) || NN.setFacingTolerance(eN, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = nN
      }
      dispose() {
        for (const NN of this.facing) this.api.setFacingTolerance(NN, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);