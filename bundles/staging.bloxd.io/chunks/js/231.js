export const id = 231;
export const ids = [231];
export const modules = {
  45418: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      f: () => SP
    });
    var AP = RP(2419);
    let fP = !1;

    function sP() {
      fP = !0
    }

    function SP() {
      fP && (fP = !1, (0, AP.d)())
    }
  },
  45248: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => bP,
      E: () => FP,
      G: () => OP,
      H: () => cP,
      J: () => mP,
      M: () => QP,
      P: () => BP,
      Q: () => XP,
      c: () => CP,
      d: () => qP,
      h: () => iP,
      i: () => MP,
      k: () => WP,
      n: () => YP,
      q: () => kP,
      s: () => rP,
      w: () => NP,
      y: () => oP
    });
    var AP = RP(1725),
      fP = RP(23),
      sP = RP(1548),
      SP = RP(3827),
      GP = RP(6872),
      lP = RP(6833),
      wP = RP(5615);
    let IP, gP = !1,
      jP = !1,
      vP = !1,
      yP = !1;
    const zP = 1300,
      pP = 3e3;
    let xP = 0,
      LP = !1,
      HP = !1,
      ZP = 0;
    const nP = 2;
    let DP = !1,
      TP = !1;
    const hP = new Set,
      aP = new Set;

    function YP() {
      return gP
    }

    function iP() {
      return HP
    }

    function WP() {
      return TP
    }

    function mP() {
      return (0, sP.r)() && !TP
    }

    function OP(PP) {
      let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (PP !== TP) {
        TP = PP;
        for (const PP of [...aP]) PP(TP);
        JP && BP()
      }
    }

    function rP(PP) {
      return aP.add(PP), () => {
        aP.delete(PP)
      }
    }

    function XP() {
      (0, GP.f)(SP.q.Menu, (0, sP.r)() ? 0 : SP.q.Menu)
    }

    function oP() {
      HP = !1, ZP = 0, XP(), BP()
    }

    function NP(PP) {
      return hP.add(PP), () => {
        hP.delete(PP)
      }
    }

    function cP(PP) {
      jP = !1, PP !== gP && (gP = PP, yP = !1, clearTimeout(IP), vP = !gP && DP, gP ? (LP = !1, HP = !1, ZP = 0) : mP() && !DP && (HP = !0), DP = !1, gP && !mP() && tP(), VP(), vP && BP())
    }

    function FP(PP) {
      PP !== LP && (LP = PP, PP || BP())
    }

    function kP() {
      jP = !1, yP || !0 !== (0, wP.f)() || (yP = !0, clearTimeout(IP), IP = setTimeout(eP, zP))
    }

    function qP() {
      return (!jP || performance.now() - xP > pP) && (jP = (0, lP.L)().lockPointer(), xP = performance.now()), jP
    }

    function eP() {
      dP() && KP() && qP()
    }

    function dP() {
      return mP() && !gP && !LP && !(0, AP.m)()
    }

    function KP() {
      return vP && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, wP.d)()
    }

    function BP() {
      mP() ? dP() && !HP && KP() && qP() : gP && !DP && tP()
    }

    function QP() {
      HP ? (0, wP.e)() ? UP() : ZP = nP : BP()
    }

    function CP() {
      ZP > 0 && 0 === --ZP && UP()
    }

    function MP() {
      ZP = 0
    }

    function UP() {
      dP() && !0 === (0, wP.f)() && qP()
    }

    function tP() {
      DP = !0, (0, lP.L)().unlockPointer()
    }

    function bP() {
      jP = !1, vP = !1, yP = !1, clearTimeout(IP), LP = !1, HP = !1, ZP = 0, DP = !1;
      const PP = gP;
      gP = !1, PP && VP()
    }

    function VP() {
      for (const PP of [...hP]) PP(gP);
      fP.m.lg("pointerLockUpdate", gP)
    }
  },
  44041: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP,
      h: () => GP,
      i: () => gP,
      k: () => wP,
      o: () => SP,
      p: () => IP,
      t: () => lP
    });
    let AP = null,
      fP = null,
      sP = null;

    function SP(PP) {
      AP = PP
    }

    function GP() {
      return AP
    }

    function lP(PP) {
      fP = PP
    }

    function wP() {
      return fP
    }

    function IP(PP) {
      sP = PP
    }

    function gP() {
      return sP
    }

    function jP() {
      var PP, JP;
      return !0 === (null === (PP = fP) || void 0 === PP || null === (JP = PP.currentViewer) || void 0 === JP ? void 0 : JP.inPlayback)
    }
  },
  45411: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      h: () => sP,
      l: () => GP
    });
    var AP = RP(45122),
      fP = RP(39781);

    function sP(PP) {
      if (PP.queries.drawCensus() < AP.wb.BYTES) return null;
      const JP = PP.memoryData(PP.scratch(), AP.wb.BYTES, 4, "the draw census");
      return null === JP ? null : {
        terrainOpaque: AP.wb.terrainOpaque(JP, 0),
        terrainTransparent: AP.wb.terrainTransparent(JP, 0),
        terrainPack: AP.wb.terrainPack(JP, 0),
        earthSky: AP.wb.earthSky(JP, 0),
        skyMeshes: AP.wb.skyMeshes(JP, 0),
        regular: AP.wb.regular(JP, 0),
        thin: AP.wb.thin(JP, 0),
        line: AP.wb.line(JP, 0),
        text: AP.wb.text(JP, 0),
        particles: AP.wb.particles(JP, 0),
        terrainParts: AP.wb.terrainParts(JP, 0),
        terrainCompiling: AP.wb.terrainCompiling(JP, 0),
        ringCopiesMax: AP.wb.ringCopiesMax(JP, 0),
        ringBusyWrites: AP.wb.ringBusyWrites(JP, 0),
        glCalls: AP.wb.glCalls(JP, 0),
        glDraws: AP.wb.glDraws(JP, 0),
        glBufferBinds: AP.wb.glBufferBinds(JP, 0),
        glRangeBinds: AP.wb.glRangeBinds(JP, 0),
        glAttributes: AP.wb.glAttributes(JP, 0),
        glUniforms: AP.wb.glUniforms(JP, 0),
        glBufferWrites: AP.wb.glBufferWrites(JP, 0),
        glBufferBytes: AP.wb.glBufferBytes(JP, 0),
        glTextureUploads: AP.wb.glTextureUploads(JP, 0),
        glTextureBytes: AP.wb.glTextureBytes(JP, 0),
        glPrograms: AP.wb.glPrograms(JP, 0),
        glTextureBinds: AP.wb.glTextureBinds(JP, 0)
      }
    }

    function SP(PP) {
      const {
        terrainOpaque: JP,
        terrainTransparent: RP,
        earthSky: AP,
        skyMeshes: fP,
        regular: sP,
        thin: SP,
        line: GP,
        text: lP,
        particles: wP
      } = PP;
      return JP + RP + AP + fP + sP + SP + GP + lP + wP
    }

    function GP() {
      const PP = (0, fP.h)();
      return !0 === (null === PP || void 0 === PP ? void 0 : PP.isCoreRunning) ? function(PP) {
        const JP = sP(PP);
        if (null === JP) return [];
        const {
          terrainOpaque: RP,
          terrainTransparent: AP,
          terrainPack: fP,
          earthSky: GP,
          skyMeshes: lP,
          regular: wP,
          thin: IP,
          line: gP,
          text: jP,
          particles: vP
        } = JP;
        return [{
          label: "Drawn",
          value: `${SP(JP)}`
        }, {
          label: "Terrain",
          value: `${RP} opaque / ${AP} transparent (${fP} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${wP} / ${IP}`
        }, {
          label: "Text / Lines",
          value: `${jP} / ${gP}`
        }, {
          label: "Sky / Particles",
          value: `${GP+lP} / ${vP}`
        }]
      }(PP.api) : []
    }
  },
  45392: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => zP,
      e: () => vP,
      h: () => yP
    });
    var AP = RP(2423),
      fP = RP(11063),
      sP = RP(1551),
      SP = RP(39781),
      GP = RP(45149),
      lP = RP(45156),
      wP = RP(45168);
    const IP = new sP.e;
    let gP = !1;

    function jP(PP) {
      const JP = (0, SP.h)();
      return null !== JP && +PP === JP.api.localId
    }

    function vP() {
      gP || (gP = !0, (0, wP.k)(GP.k, (PP => {
        var JP, RP;
        const AP = (0, lP.d)(GP.k, PP);
        if (!(0, lP.b)(AP)) return;
        const sP = AP;
        (0, fP.d)(sP.BJ, jP) && yP(sP.QJ, {
          icon: sP.MJ,
          level: sP.tJ,
          displayName: null !== (JP = sP.CJ) && void 0 !== JP ? JP : null,
          durationMs: null !== (RP = sP.UJ) && void 0 !== RP ? RP : null
        })
      })), (0, wP.k)(GP.M, (PP => {
        const JP = (0, lP.d)(GP.M, PP);
        if (!(0, lP.b)(JP)) return;
        const RP = JP;
        (0, fP.d)(RP.BJ, jP) && AP.d.remove(RP.QJ)
      })), (0, wP.f)((() => {
        AP.d.clear()
      })), (0, fP.l)((() => {
        AP.d.clear()
      })))
    }

    function yP(PP, JP) {
      AP.d.update(PP, JP), IP.forEach((JP => {
        JP(PP)
      }))
    }
    const zP = {
      localEffectUpdated: {
        watch: PP => IP.add(PP)
      }
    }
  },
  45398: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP
    });
    var AP = RP(6854),
      fP = RP(6846),
      sP = RP(45159),
      SP = RP(45168);
    const GP = new Set(AP.O),
      lP = AP.O.map((PP => (new TextEncoder).encode(PP))),
      wP = new Map;

    function IP(PP, JP) {
      var RP;
      return null === (RP = wP.get(PP)) || void 0 === RP ? void 0 : RP[JP]
    }(0, SP.k)(AP.pc.NewOtherEntitySettings, (PP => {
      PP.payloadKind === fP.gc.Msgpack && lP.some((JP => function(PP, JP) {
        const RP = JP[0];
        for (let AP = PP.indexOf(RP); - 1 !== AP && AP + JP.length <= PP.length; AP = PP.indexOf(RP, AP + 1)) {
          let RP = 1;
          for (; RP < JP.length && PP[AP + RP] === JP[RP];) RP++;
          if (RP === JP.length) return !0
        }
        return !1
      }(PP.payload, JP))) && function(PP) {
        if (null === PP || "object" !== typeof PP || null === PP.settings || "object" !== typeof PP.settings) return;
        const JP = String(PP.eId),
          RP = PP.settings;
        let AP = wP.get(JP);
        for (const fP in RP) {
          if (!GP.has(fP)) continue;
          const PP = RP[fP];
          null === PP || void 0 === PP ? AP && delete AP[fP] : (AP ??= {}, AP[fP] = PP)
        }
        AP && wP.set(JP, AP)
      }((0, sP.e)(PP.payload))
    })), (0, SP.f)((() => {
      wP.clear()
    }))
  },
  45387: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => vP,
      i: () => wP,
      m: () => gP
    });
    var AP = RP(43070),
      fP = RP(2412),
      sP = RP(1551),
      SP = RP(45149),
      GP = RP(45156),
      lP = RP(45168);
    const wP = new AP.e;
    let IP = {};

    function gP(PP) {
      return IP[PP]
    }
    const jP = new sP.e;

    function vP(PP) {
      return jP.add(PP)
    }

    function yP(PP) {
      jP.callEach(PP, "a roster listener")
    }(0, lP.k)(SP.S, (PP => {
      const JP = (0, GP.d)(SP.S, PP);
      if (void 0 === JP) return;
      const RP = JP.GP.some((PP => {
          let {
            lP: JP,
            wP: RP
          } = PP;
          return null !== RP && wP.has(JP) && wP.getName(JP) !== RP
        })),
        {
          added: AP,
          removed: sP,
          settingChanges: lP
        } = wP.apply(JP),
        IP = new Set;
      for (const fP of lP)
        for (const PP in fP.settings) IP.add(PP);
      const gP = RP || AP.length > 0 || sP.length > 0;
      (gP || IP.has("hideNameSeed")) && function() {
        const PP = new Map;
        for (const JP of wP.ids()) {
          const RP = wP.getName(JP),
            AP = wP.getSetting(JP, "hideNameSeed");
          void 0 !== RP && void 0 !== AP && null !== AP && PP.set(RP, AP)
        }
        fP.b.replaceAll(PP)
      }(), yP({
        kind: "roster",
        members: gP,
        settings: IP
      })
    })), (0, lP.k)(SP.K, (PP => {
      const JP = (0, GP.d)(SP.K, PP);
      if (void 0 !== JP) {
        for (const {
            aA: PP,
            YA: RP,
            iA: AP
          }
          of JP) IP[PP] = {
          ...IP[PP],
          [RP]: AP
        };
        yP({
          kind: "cosmetics",
          updates: JP
        })
      }
    })), (0, lP.f)((() => {
      wP.clear(), IP = {}, fP.b.clear(), yP({
        kind: "reset",
        resume: !1
      })
    })), (0, lP.j)((() => {
      wP.clear(), yP({
        kind: "reset",
        resume: !0
      })
    }))
  },
  45405: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => iP,
      f: () => pP,
      h: () => rP,
      k: () => XP
    });
    var AP = RP(1509),
      fP = RP(759),
      sP = RP(115),
      SP = RP(6854),
      GP = RP(45122),
      lP = RP(45144),
      wP = RP(39781),
      IP = RP(45398),
      gP = RP(45387),
      jP = RP(45156),
      vP = RP(45168);

    function yP(PP) {
      let {
        deadEId: JP,
        killerEId: RP,
        killerLifeformType: AP,
        withItem: fP,
        killstreak: sP
      } = PP;
      return {
        killer: ZP({
          eId: RP,
          lifeformType: AP
        }),
        victim: ZP({
          eId: JP
        }),
        withItem: fP,
        killstreak: sP
      }
    }

    function zP(PP) {
      let {
        killer: JP,
        victim: RP,
        withItem: AP
      } = PP;
      return {
        killer: ZP(JP),
        victim: ZP(RP),
        withItem: AP,
        killstreak: 0
      }
    }

    function pP(PP) {
      hP && YP((() => "killed" === PP.kind ? yP(PP.body) : zP(PP.body)))
    }
    const xP = "#2727f1",
      LP = "#912c2c";

    function HP(PP, JP) {
      var RP;
      return gP.i.has(PP) ? null === (RP = gP.i.getSettings(PP)) || void 0 === RP ? void 0 : RP[JP] : (0, IP.c)(PP, JP)
    }

    function ZP(PP) {
      var JP, RP, SP, GP, IP;
      let {
        eId: jP,
        name: vP,
        colour: yP,
        lifeformType: zP
      } = PP;
      if (void 0 === jP || null === jP || "" === jP) {
        const PP = vP || null;
        return {
          id: null,
          shownName: PP,
          lifeformType: null === PP && null !== zP && void 0 !== zP ? zP : null,
          colour: yP || null,
          local: !1,
          realName: null
        }
      }
      const pP = String(jP),
        ZP = null === (JP = (0, wP.h)()) || void 0 === JP ? void 0 : JP.api,
        nP = void 0 !== ZP && String(ZP.localId) === pP,
        DP = null !== (RP = gP.i.getName(pP)) && void 0 !== RP ? RP : null,
        TP = null !== (SP = HP(pP, "hideNameSeed")) && void 0 !== SP ? SP : null;
      let hP = null === DP ? null : (0, AP.c)(DP, !sP.featureFlags.canSeeRealPlayerNames, TP) || null,
        aP = null;
      if (null === hP && void 0 !== ZP) {
        const PP = ZP.getEntityType(pP);
        "Player" !== PP && (hP = (0, lP.l)(ZP, +pP) || null), aP = fP.f.includes(PP) ? PP : null
      }
      return {
        id: pP,
        shownName: hP,
        lifeformType: null === hP && null !== (GP = null !== (IP = aP) && void 0 !== IP ? IP : zP) && void 0 !== GP ? GP : null,
        colour: yP || HP(pP, "killfeedColour") || (nP ? xP : LP),
        local: nP,
        realName: DP
      }
    }
    const nP = 32;
    let DP = [],
      TP = null,
      hP = !1,
      aP = !1;

    function YP(PP) {
      null === TP ? (DP.length === nP && DP.shift(), DP.push(PP)) : TP(PP())
    }

    function iP() {
      aP || (aP = !0, (0, vP.k)(SP.pc.PlayerKilled, (PP => {
        const JP = (0, jP.f)(PP);
        (0, jP.b)(JP) && YP((() => yP(JP)))
      })), (0, vP.k)(SP.pc.CustomKillfeed, (PP => {
        const JP = (0, jP.f)(PP);
        (0, jP.b)(JP) && (0, jP.b)(JP.killer) && (0, jP.b)(JP.victim) && YP((() => zP(JP)))
      })), (0, vP.f)((() => {
        DP = []
      })))
    }
    const WP = Object.freeze([0, 0, 0]),
      mP = [0, 0, 0],
      OP = [0, 0, 0],
      rP = {
        kill: {
          watch(PP) {
            if (hP = !0, 0 === DP.length) return TP = PP, () => {
              hP = !1, TP = null
            };
            const JP = setTimeout((() => {
              const JP = DP;
              DP = [], TP = PP;
              for (const AP of JP) try {
                PP(AP())
              } catch (RP) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", RP)
              }
            }), 0);
            return () => {
              clearTimeout(JP), hP = !1, TP = null
            }
          }
        }
      },
      XP = {
        localPos() {
          const PP = (0, wP.h)();
          if (null === PP) return WP;
          const JP = PP.api.apiView;
          for (let RP = 0; RP < 3; RP++) mP[RP] = GP.t.localPos(JP, 0, RP);
          return mP
        },
        targetedBlockPos() {
          const PP = (0, wP.h)();
          if (null === PP || GP.t.targetBlockId(PP.api.apiView, 0) === GP._c) return null;
          for (let JP = 0; JP < 3; JP++) OP[JP] = GP.t.targetBlock(PP.api.apiView, 0, JP);
          return OP
        }
      }
  },
  45144: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP,
      h: () => lP,
      l: () => GP
    });
    var AP = RP(1509),
      fP = RP(45122);
    const sP = new TextDecoder,
      SP = new TextEncoder;

    function GP(PP, JP) {
      const RP = PP.queries.entityName(JP);
      if (RP === fP.Gc) return;
      const SP = PP.memoryData(PP.scratch(), 4 + RP, 4, "entity_name's answer");
      if (!SP) return;
      const GP = SP.getUint32(0, !0),
        lP = sP.decode(new Uint8Array(SP.buffer, SP.byteOffset + 4, RP));
      return (0, AP.c)(lP, !1, GP === fP.Sd ? null : GP)
    }

    function lP(PP, JP, RP) {
      const AP = SP.encode(RP);
      if (AP.length > fP.yb) return !1;
      const sP = PP.memoryView(Uint8Array, PP.scratch(), AP.length, "has_effect's name");
      return !!sP && (sP.set(AP), 1 === PP.queries.hasEffect(JP, AP.length))
    }

    function wP(PP, JP, RP, AP) {
      const SP = PP.queries.blockData(JP, RP, AP);
      if (SP === fP.Gc) return;
      const GP = PP.memoryView(Uint8Array, PP.scratch(), SP, "block_data's answer");
      return GP ? JSON.parse(sP.decode(GP)) : void 0
    }
  },
  45128: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => NP,
      E: () => iP,
      F: () => aP,
      H: () => TP,
      K: () => mP,
      L: () => ZP,
      P: () => nP,
      Q: () => pP,
      R: () => YP,
      V: () => rP,
      Y: () => yP,
      _: () => cP,
      cb: () => LP,
      e: () => fP,
      fb: () => xP,
      gb: () => HP,
      h: () => oP,
      hb: () => DP,
      i: () => XP,
      k: () => OP,
      o: () => vP,
      s: () => zP,
      u: () => WP,
      w: () => hP
    });
    var AP = RP(3547);
    const fP = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function sP(PP, JP) {
      return !ArrayBuffer.isView(PP) || PP instanceof DataView ? Array.isArray(PP) ? PP.map((PP => JP(PP))) : PP : Array.from(PP, (PP => JP(PP)))
    }

    function SP(PP) {
      if ("string" !== typeof PP) return PP;
      for (let JP = 0; JP < PP.length; JP++) {
        const RP = PP.charCodeAt(JP);
        if (RP >= 55296 && RP <= 57343) return lP.decode(GP.encode(PP))
      }
      return PP
    }
    const GP = new TextEncoder,
      lP = new TextDecoder;

    function wP(PP) {
      return PP
    }
    let IP;

    function gP(PP) {
      return null === PP || "object" !== typeof PP ? PP : [SP(PP.policy), SP(PP.RI)]
    }

    function jP(PP) {
      return null === PP || "object" !== typeof PP ? PP : [sP(PP.Ks, wP), sP(PP.jG, wP)]
    }

    function vP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [SP(JP.GI), SP(JP.lI)];
      var JP
    }

    function yP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [JP.id, JP.VG];
      var JP
    }

    function zP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [JP.vR, SP(JP.yR), JP.zR, SP(JP.LR), JP.DR, JP.hR, JP.LI, SP(JP.HI), SP(JP.ZI)];
      var JP
    }

    function pP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [sP(JP.GG, wP), JP.lG];
      var JP
    }

    function xP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [sP(JP.cI, (PP => SP(PP))), SP(JP.FI), JP.kI];
      var JP
    }

    function LP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [sP(JP.Vw, wP), SP(JP.Ew), SP(JP.uw), JP.JI];
      var JP
    }

    function HP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [SP(JP.YA), SP(JP.iA)];
      var JP
    }

    function ZP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [SP(JP.JG)];
      var JP
    }

    function nP(PP) {
      return SP(PP)
    }

    function DP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [SP(JP.vI), SP(JP.yI), SP(JP.policy), SP(JP.RI), sP(JP.zI, (PP => SP(PP)))];
      var JP
    }

    function TP(PP) {
      return gP(PP)
    }

    function hP(PP) {
      return gP(PP)
    }

    function aP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [SP(JP.nI)];
      var JP
    }

    function YP(PP) {
      return PP
    }

    function iP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [SP(JP.AI), SP(JP.fI)];
      var JP
    }

    function WP(PP) {
      return SP(PP)
    }

    function mP(PP) {
      return jP(PP)
    }

    function OP(PP) {
      return jP(PP)
    }

    function rP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [SP(JP.pI)];
      var JP
    }

    function XP(PP) {
      return (IP ??= (0, AP.d)().map((PP => PP.name)), IP).map((JP => {
        return "string" === typeof(RP = PP[JP]) ? SP(RP) : sP(RP, wP);
        var RP
      }))
    }

    function oP(PP) {
      return SP(PP)
    }

    function NP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [SP(JP.KI), SP(JP.BI)];
      var JP
    }

    function cP(PP) {
      return null === (JP = PP) || "object" !== typeof JP ? JP : [JP.hI, JP.aI, JP.YI];
      var JP
    }
  },
  11763: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => sP
    });
    var AP = RP(11693);
    const fP = "Air",
      sP = Object.freeze(new AP.f(fP, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43070: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      constructor() {
        this.members = new Map
      }
      apply(PP) {
        const JP = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const AP of PP.GP) {
          let PP = this.members.get(AP.lP);
          if (PP || (PP = {
              name: null,
              settings: {}
            }, this.members.set(AP.lP, PP), JP.added.push(AP.lP)), null !== AP.wP && (PP.name = AP.wP), null !== AP.IP || AP.gP.length > 0) {
            const RP = null === AP.IP ? {} : JSON.parse(AP.IP);
            Object.assign(PP.settings, RP);
            for (const JP of AP.gP) delete PP.settings[JP], RP[JP] = void 0;
            JP.settingChanges.push({
              playerId: AP.lP,
              settings: RP
            })
          }
        }
        for (const AP of PP.jP) {
          const PP = this.members.get(AP);
          var RP;
          if (PP) this.members.delete(AP), JP.removed.push({
            playerId: AP,
            name: null !== (RP = PP.name) && void 0 !== RP ? RP : void 0
          })
        }
        return JP
      }
      has(PP) {
        return this.members.has(PP)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(PP) {
        var JP, RP;
        return null !== (JP = null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : void 0
      }
      getSettings(PP) {
        var JP;
        return null === (JP = this.members.get(PP)) || void 0 === JP ? void 0 : JP.settings
      }
      getSetting(PP, JP) {
        var RP;
        return null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.settings[JP]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);