export const id = 89;
export const ids = [89];
export const modules = {
  39867: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      noteJsEngine: () => Cb,
      noteJsJoin: () => cb,
      noteWasmJoin: () => yb,
      noteWasmPick: () => qb,
      noteWebGpuLoss: () => Wb,
      startWebGpuLossDebug: () => tb
    });
    var Yb = Qb(430),
      Vb = Qb(23),
      Hb = Qb(4839),
      Sb = Qb(4884),
      rb = Qb(1050),
      fb = Qb(111),
      mb = Qb(116),
      Ab = Qb(4844),
      Fb = Qb(40),
      wb = Qb(789),
      Xb = Qb(1005),
      Gb = Qb(1014),
      Tb = Qb(1037),
      kb = Qb(4419),
      ib = Qb(445),
      ab = Qb(1024),
      lb = Qb(36706);
    const Nb = 40,
      sb = 160;

    function xb(bb, Lb) {
      return `"${(bb.length>Lb?`${bb.slice(0,Lb)}...`:bb).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function zb(bb) {
      return bb ? "yes" : "no"
    }

    function Pb(bb) {
      var Lb;
      const Qb = bb.storedRenderer;
      return [`loss holds ${zb(bb.lossHolds)}`, `stops packs ${zb(bb.lossStopsPack)}`, `any loss ${zb(bb.anyLoss)}`, `old intel ${zb(bb.oldIntelDriver)}`, `few wasm memories ${zb(bb.fewWasmMemories)}`, `default off for packs ${zb(bb.defaultOffForPacks)}`, `default off reason ${null!==(Lb=bb.defaultOffReason)&&void 0!==Lb?Lb:"none"}`, `setting ${bb.setting?"on":"off"} (stored ${null===bb.settingStored?"unset":bb.settingStored?"on":"off"})`, `renderer url ${null===bb.urlRenderer?"none":xb(bb.urlRenderer,12)}, stored ${null===Qb||void 0===Qb?"none":xb(String(Qb),12)}`].join(", ")
    }

    function gb(bb) {
      if (null === bb) return "no renderer settled";
      const {
        requested: Lb,
        choice: Qb,
        source: Yb,
        fallbackReason: Vb
      } = bb;
      return `renderer requested ${Lb}, runs ${Qb}, from ${Yb}${null===Vb?"":`, fell back: ${xb(Vb,80)}`}`
    }

    function Jb(bb, Lb) {
      return bb ? `stopping packs: iOS, ${null!==Lb&&void 0!==Lb?Lb:1} losses in a row within a day` : "stopping packs"
    }

    function eb(bb) {
      var Lb, Qb, Yb;
      return `pick (wasm): backend ${null!==(Lb=bb.backend)&&void 0!==Lb?Lb:"none"}, webgpu fallback ${null!==(Qb=bb.reason)&&void 0!==Qb?Qb:"none"}, from ${null!==(Yb=bb.source)&&void 0!==Yb?Yb:"none"}, storage pull breaks ${zb(bb.storagePullBreaks)}; packs run ${zb("webgpu"===bb.backend)}, else ${bb.noWebGpu}`
    }

    function Kb(bb, Lb, Qb) {
      return `pack ${null===bb?"(name not read)":xb(bb,Nb)} ${Lb}${null===Qb?"":`, ${Qb} variants`}`
    }
    const pb = "shaderPack:failedWebGpuOff",
      Mb = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const bb = !this.noPackSaid;
          return this.noPackSaid = !0, bb
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let ob = null,
      jb = null,
      Ib = 0;

    function Eb(bb) {
      (0, kb.j)("webgpuloss", bb)
    }

    function Ob() {
      return {
        lossHolds: (0, Gb.H)(),
        lossStopsPack: (0, Gb.O)(),
        anyLoss: (0, Gb.m)(),
        oldIntelDriver: !0 === Fb.j.getItem(wb.S),
        fewWasmMemories: (0, Xb.f)(),
        defaultOffForPacks: Vb.c.isWebGpuDefaultOff(),
        defaultOffReason: Vb.c.webGpuDefaultOffReason(),
        settingStored: Fb.j.getItem(Yb.qc),
        setting: Vb.c.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: mb.currentUrl.getSearchParam(Ab.e),
        storedRenderer: Fb.j.getItem(Ab.f)
      }
    }

    function Bb(bb) {
      return function(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === bb || void 0 === bb) return "none";
        if ("object" !== typeof bb) return `unreadable (${typeof bb})`;
        const Vb = bb,
          Hb = "number" === typeof Vb.at ? Vb.at : null,
          Sb = ["browser " + (Lb ? "this one" : "another"), null === Hb ? "no time" : `set ${((Qb-Hb)/ib.j).toFixed(1)} h ago`, `losses ${"number"===typeof Vb.losses?Vb.losses:"unset (1)"}${null!==Hb&&Qb-Hb<ib.f?", the last within a day":""}`, `first page ${"hidden"===Vb.firstPage||"visible"===Vb.firstPage?Vb.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Vb.holdStep?Vb.holdStep:"unset (1)"}${Yb?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Vb.reason || void 0 !== Vb.message) {
          const bb = "string" === typeof Vb.reason ? xb(Vb.reason, ab.e) : "no reason";
          Sb.push(`cause ${bb} ${!0===Vb.causeSent?"reported":"unreported"}`)
        }
        return Sb.join(", ")
      }(bb, function(bb) {
        try {
          return "object" === typeof bb && null !== bb && bb.browser === (0, Gb.k)()
        } catch {
          return !1
        }
      }(bb), Date.now(), "ios" === (0, fb.getOperatingSystem)())
    }

    function hb() {
      const bb = (0, Gb.t)().now;
      return "number" === typeof(null === bb || void 0 === bb ? void 0 : bb.losses) ? bb.losses : null
    }

    function tb() {
      const {
        atLoad: bb,
        now: Lb,
        unreported: Qb
      } = (0, Gb.t)(), Yb = JSON.stringify(bb) === JSON.stringify(Lb) ? "SF" : `now ${Bb(Lb)}`;
      Eb(`load (${rb.I?"wasm":"js"}, os ${(0,fb.getOperatingSystem)()}): stored loss ${Bb(bb)}; ${Yb}; cause kept apart ${function(bb,Lb){if(null===bb||void 0===bb)return"none";const{reason:Qb,at:Yb}="object"===typeof bb?bb:{},Vb="number"===typeof Yb?`
        set $ {
          ((Lb - Yb) / ib.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Qb ? xb(Qb, ab.e) : "no reason"
        }, $ {
          Vb
        }
        `}((0,Tb.g)(),Date.now())}; unreported ${function(bb,Lb){if(null===bb||void 0===bb||"object"!==typeof bb)return"none";const Qb=bb;return Lb.map((bb=>`${bb} ${"number"===typeof Qb[bb]?Qb[bb]:0}`)).join(", ")}(Qb,Gb.h)}; webgpu_loss_page ${Gb.K}`), Eb(`load: ${Pb(Ob())}; pack expected ${(0,Sb.g)(fb.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Cb(bb) {
      ob = bb, Eb(function(bb, Lb, Qb) {
        const Yb = bb.setting ? "the setting is on" : (0, lb.b)(bb.packActive, bb.defaultOffForPacks) ? "the pack forces it" : bb.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${zb(bb.useWebGpu)} (${Yb}); ${gb(Lb)}; webgpu fallback ${null!==Qb&&void 0!==Qb?Qb:"unset"}`
      }(bb, (0, Hb.f)(), (0, fb.getWebGpuFallbackReason)()))
    }

    function qb(bb) {
      jb = bb, Eb(eb(bb))
    }
    async function ub(bb, Lb, Yb, Vb) {
      const Hb = ++Ib,
        Sb = await async function(bb) {
          var Lb, Yb;
          const [{
            shaderPackPage: Vb,
            harnessShaderPackMode: Hb
          }, {
            getShaderPackPolicy: Sb
          }, {
            packRunsIn: rb
          }] = await Promise.all([Promise.resolve().then((() => Qb(4848))), Qb.e(121).then((() => Qb(54649))), Qb.e(166).then((() => Qb(56716)))]), fb = await Vb.load();
          if ("none" === fb.status) return null;
          const mb = null !== (Lb = Hb()) && void 0 !== Lb ? Lb : Sb(bb),
            Ab = "active" === fb.status ? fb.pack.variants : fb.variants,
            Fb = rb(Ab, mb);
          return {
            text: `${"active"===fb.status?Kb(fb.pack.name,"active",Ab.length):Kb(null,`blocked (${fb.messageKey})`,null!==(Yb=null===Ab||void 0===Ab?void 0:Ab.length)&&void 0!==Yb?Yb:null)}; game policy ${mb}, runs in it ${Fb?"yes":"no"}`,
            runs: Fb
          }
        }(bb);
      if (null === Sb) return void(Mb.noPack() && Eb(`join ${Hb}: no shader pack on this page (further joins without one not logged)`));
      const rb = Mb.join();
      if ("none" === rb) return;
      if ("cap" === rb) return void Eb(`join ${Hb}: further joins not logged`);
      const fb = function(bb) {
          switch (bb.status) {
            case "ok":
              return void 0 === bb.couldntRun ? "joined" : `joined without the pack: ${bb.couldntRun}`;
            case "Hb":
              return "Hb";
            case "failed":
              return `failed: ${bb.messageKey}`
          }
        }(Lb),
        mb = ("ok" === Lb.status ? Lb.couldntRun : "failed" === Lb.status ? Lb.messageKey : void 0) === pb ? `; cause: ${Vb()}` : "";
      "outcome" !== rb ? (Eb(`join ${Hb}: ${Sb.text}`), Sb.runs && (Eb(`join ${Hb}: needs WebGPU; ${Yb()}`), Eb(`join ${Hb}: ${Pb(Ob())}`)), Eb(`join ${Hb}: ${fb}${mb}`)) : Eb(`join ${Hb}: ${fb}${mb}`)
    }

    function cb(bb, Lb, Qb) {
      var Yb;
      const Vb = null !== (Yb = null === Lb || void 0 === Lb ? void 0 : Lb.isRunning()) && void 0 !== Yb && Yb;
      return ub(bb, Qb, (() => `Lite runtime ${null===Lb?"no":"yes, running "+(Vb?"yes":"no")}; ${gb((0,Hb.f)())}`), (() => function(bb, Lb, Qb, Yb) {
        if (null === bb) return "engine choice not seen";
        if (!bb.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Lb.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, lb.b)(bb.packActive, bb.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Lb.lossStopsPack) return (Lb.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${Jb(Qb,Yb)}`
      }(ob, Ob(), "ios" === (0, fb.getOperatingSystem)(), hb())))
    }

    function yb(bb, Lb, Qb) {
      return ub(bb, null !== Lb ? {
        status: "failed",
        messageKey: Lb
      } : {
        status: "ok",
        couldntRun: null !== Qb && void 0 !== Qb ? Qb : void 0
      }, (() => null === jb ? "pick not seen" : eb(jb)), (() => function(bb, Lb, Qb, Yb) {
        var Vb, Hb, Sb, rb;
        return null === bb ? "pick not seen" : "off_after_loss" === bb.reason ? `off after a loss, ${"pack"===bb.source?Jb(Qb,Yb):`from ${null!==(rb=bb.source)&&void 0!==rb?rb:"none"}`}` : "not_requested" === bb.reason ? `not requested, from ${null!==(Sb=bb.source)&&void 0!==Sb?Sb:"none"} (setting ${Lb.setting?"on":"off"})` : `${null!==(Vb=bb.reason)&&void 0!==Vb?Vb:"none"}, from ${null!==(Hb=bb.source)&&void 0!==Hb?Hb:"none"}`
      }(jb, Ob(), "ios" === (0, fb.getOperatingSystem)(), hb())))
    }

    function Wb(bb, Lb, Qb) {
      const Yb = Mb.loss();
      if ("none" === Yb) return;
      if ("cap" === Yb) return void Eb("further losses not logged");
      const Vb = Ob();
      Eb(function(bb, Lb, Qb, Yb) {
        return `loss (${bb}): ${Lb}${null===Qb?"":` ${xb(Qb,sb)}`}; ${Yb}`
      }(bb, Lb, Qb, `stored ${Bb((0,Gb.t)().now)}; holds ${Vb.lossHolds?"yes":"no"}, stops packs ${Vb.lossStopsPack?"yes":"no"}`))
    }
  },
  36706: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return bb && !Lb
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);