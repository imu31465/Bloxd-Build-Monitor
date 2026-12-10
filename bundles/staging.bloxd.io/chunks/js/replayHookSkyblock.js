export const id = 66;
export const ids = [66];
export const modules = {
  42695: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      SkyblockEntityFacing: () => Ks,
      needsSkyblockEntityFacing: () => Es
    });
    var us = Gs(692),
      ns = Gs(3603),
      cs = Gs(42704);

    function Es(ss, ws) {
      if (ss.metaInfo === us.d || "Iron Guardian" === ss.type || "Gold Guardian" === ss.type) return !0;
      if ("Pig" === ss.type) return "sitting" === ss.pose;
      if ("Person" !== ss.meshKind || void 0 === ss.meshOpts) return !1;
      let Gs = null === ws || void 0 === ws ? void 0 : ws.get(ss.meshOpts);
      if (void 0 === Gs) {
        var cs, Es;
        const us = (0, ns.i)(ss);
        Gs = !1, "pig_napoleon" === (null === us || void 0 === us || null === (cs = us.opts.textures) || void 0 === cs ? void 0 : cs.head) ? Gs = !0 : "npc_pig_head" === (null === us || void 0 === us || null === (Es = us.opts.textures) || void 0 === Es ? void 0 : Es.head) && (Gs = "sitting" === us.opts.pose || "sitting"), ws && (ws.size >= 256 && ws.clear(), ws.set(ss.meshOpts, Gs))
      }
      return "sitting" === Gs ? "sitting" === ss.pose : Gs
    }(0, cs.f)("skyblock", ((ss, ws) => {
      ws.setFacingTolerance(Es(ss) ? 0 : null)
    }));
    class Ks {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ss, this.alsoVisit = ws, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ss => {
          var ws;
          const Gs = this.api.getEntityInfo(ss);
          Gs && (Es(Gs, this.meshFacingCache) && (this.api.setFacingTolerance(ss, 0), this.nextFacing.add(ss)), null === (ws = this.alsoVisit) || void 0 === ws || ws.call(this, ss, Gs))
        }
      }
      vo() {
        const {
          api: ss
        } = this, ws = this.nextFacing;
        ss.forEachEntity(this.visit);
        for (const Gs of this.facing) ws.has(Gs) || ss.setFacingTolerance(Gs, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = ws
      }
      dispose() {
        for (const ss of this.facing) this.api.setFacingTolerance(ss, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);