export const id = 185;
export const ids = [185];
export const modules = {
  40690: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return !(!JJ.lobbyLeaderboardInfo && !JJ.lobbyManage)
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  40661: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      d: () => WJ
    });
    var eJ = cJ(18);
    let sJ = !1;

    function nJ() {
      return sJ
    }

    function WJ(JJ) {
      sJ !== JJ && (sJ = JJ, eJ.j.ph("replayViewer|videoExportChanged"))
    }
  },
  40592: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(18),
      sJ = cJ(2113);

    function nJ(JJ) {
      let {
        taskId: ZJ,
        progress: cJ
      } = JJ;
      const eJ = sJ.b.get("_tasks");
      null !== eJ && void 0 !== eJ && eJ[ZJ] && sJ.b.apply({
        _tasks: {
          ...eJ,
          [ZJ]: {
            ...eJ[ZJ],
            progress: cJ
          }
        }
      })
    }
    eJ.j.subscribe("clientTaskProgress", (JJ => {
      nJ(JJ)
    }))
  },
  40537: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => cc,
      g: () => Jc,
      h: () => Zc
    });
    var eJ = cJ(2376),
      sJ = cJ(150),
      nJ = cJ(186),
      WJ = cJ(646),
      PJ = cJ(31),
      xJ = cJ(2396),
      FJ = cJ(2498),
      iJ = cJ(2461),
      hJ = cJ(1247);
    const SJ = new WeakMap;
    class RJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          niJ: !0
        };
        this.callbacks = ZJ, this.options = cJ, this.seJ = void 0, this.sessionId = void 0, this.RL = [], this.WiJ = !1, this.KC = !1, this.PiJ = void 0, this.cL = 0, this.anJ = 0, this.xiJ = (JJ, ZJ) => {
          if (this.KC) return;
          const cJ = Number(JJ);
          this.WiJ ? this.FiJ(cJ, ZJ) : this.RL.push({
            id: cJ,
            payload: ZJ
          })
        }, this.dispose = () => {
          this.KC || (this.KC = !0, SJ.delete(this), this.RL.length = 0, this.PiJ())
        }, this.seJ = JJ, this.sessionId = JJ.sessionId, SJ.set(this, []), this.PiJ = this.iiJ()
      }
      hiJ(JJ) {
        this.PiJ(), this.seJ = JJ, this.sessionId = JJ.sessionId, this.cL = 0, this.anJ = 0, this.PiJ = this.iiJ()
      }
      get mw() {
        return this.anJ
      }
      iiJ() {
        const JJ = this.seJ.mI("*", this.xiJ);
        return this.options.niJ && this.seJ.Jw(this.dispose), JJ
      }
      FiJ(JJ, ZJ) {
        try {
          (0, FJ.uc)(JJ) && (ZJ = (0, FJ.e)(JJ, iJ.qh.from(ZJ)));
          const cJ = SJ.get(this)[JJ];
          if ("function" !== typeof cJ) {
            if (this.callbacks.SiJ) return void this.callbacks.SiJ(JJ, ZJ);
            throw new Error(`No onMessage handler registered for message id ${JJ}`)
          }
          cJ(ZJ)
        } catch (cJ) {
          this.callbacks.RiJ(`Error in onMessage ${JJ} with payload ${JSON.stringify(ZJ)}`, cJ)
        } finally {
          this.cL++
        }
      }
      CiJ() {
        for (const {
            id: JJ,
            payload: ZJ
          }
          of this.RL) {
          if (this.KC) break;
          this.FiJ(JJ, ZJ)
        }
        this.RL.length = 0
      }
      uH() {
        return this.KC
      }
      tiJ() {
        if (this.WiJ || this.KC) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          mI: (JJ, ZJ) => {
            if (this.WiJ || this.KC) throw new Error("Trying to call onMessage after registration finished");
            this.mI(JJ, ZJ)
          },
          finishRegistration: () => {
            if (this.KC) throw new Error("Cannot finish message registration after disposal");
            this.WiJ = !0, this.CiJ()
          }
        }
      }
      mI(JJ, ZJ) {
        var cJ, eJ;
        null === (cJ = (eJ = this.callbacks).giJ) || void 0 === cJ || cJ.call(eJ);
        const sJ = SJ.get(this);
        for (; JJ > sJ.length;) sJ[sJ.length] = null;
        sJ[JJ] = ZJ
      }
      send(JJ, ZJ) {
        this.piJ(), (0, hJ.z)(ZJ) ? this.seJ.lL(JJ, ZJ) : this.seJ.send(JJ, ZJ)
      }
      piJ() {
        var JJ, ZJ;
        (this.anJ++, 5 === CJ++) && (null === (JJ = (ZJ = this.callbacks).giJ) || void 0 === JJ || JJ.call(ZJ), CJ = 0)
      }
      Aq() {
        this.dispose(), this.seJ.Aq()
      }
      leave() {
        this.dispose(), this.seJ.leave()
      }
    }
    let CJ = 0;
    var tJ = cJ(2401);
    class gJ extends RJ {
      constructor(JJ) {
        super(JJ, {
          giJ: () => {
            (0, PJ.o)(!0) && (0, eJ.Gw)()
          },
          RiJ: (JJ, ZJ) => {
            var cJ;
            null === (cJ = (0, xJ.e)()) || void 0 === cJ || cJ.rt(JJ, ZJ)
          }
        }, {
          niJ: !1
        }), (0, tJ.e)(JJ)
      }
      gL(JJ, ZJ) {
        return !!(0, tJ.k)((0, tJ.b)(), this.seJ, JJ, ZJ) && (this.piJ(), !0)
      }
      hiJ(JJ) {
        this.qiJ(), super.hiJ(JJ), (0, tJ.e)(JJ)
      }
      Aq() {
        super.Aq(), this.qiJ()
      }
      qiJ() {
        this.seJ.bq.Hh.mG = void 0
      }
    }
    var pJ = cJ(18),
      qJ = cJ(2113),
      jJ = cJ(1880),
      IJ = cJ(38021),
      wJ = cJ(40545),
      LJ = cJ(39523),
      AJ = cJ(39314),
      bJ = cJ(640),
      EJ = cJ(39901);

    function HJ(JJ, ZJ, cJ) {
      const eJ = function(JJ) {
          const ZJ = new Int32Array(JJ.length * EJ.g);
          return JJ.forEach(((JJ, cJ) => {
            const eJ = cJ * EJ.g;
            if (4 === JJ.length) {
              const [cJ, sJ, nJ, WJ] = JJ;
              ZJ.set([cJ, sJ, nJ, cJ, sJ, nJ, WJ], eJ)
            } else {
              const [cJ, sJ, nJ, WJ, PJ, xJ, FJ] = JJ;
              ZJ.set([cJ, nJ, PJ, sJ, WJ, xJ, FJ], eJ)
            }
          })), ZJ
        }(cJ),
        sJ = (ZJ, cJ, eJ, sJ) => {
          JJ.setBlockNoMulti(ZJ, cJ, eJ, sJ, !0)
        };
      JJ.client.gameRecorder.isCapturing() ? (0, EJ.nb)(eJ, (0, EJ.mb)(eJ), sJ) : JJ.mS.Uh.Dv(eJ, {
        zD: sJ,
        isHookId: ZJ => JJ.blockChangeHasHooks(ZJ),
        watched: () => function(JJ, ZJ, cJ) {
          const eJ = [],
            sJ = (JJ, ZJ, cJ) => {
              eJ.push(JJ, ZJ, cJ)
            },
            nJ = new Set;
          for (let WJ = 0; WJ < cJ.length; WJ += EJ.g)
            for (let ZJ = (0, bJ.Q)(cJ[WJ]); ZJ <= (0, bJ.Q)(cJ[WJ + 3]); ZJ++)
              for (let eJ = (0, bJ.Q)(cJ[WJ + 1]); eJ <= (0, bJ.Q)(cJ[WJ + 4]); eJ++)
                for (let PJ = (0, bJ.Q)(cJ[WJ + 2]); PJ <= (0, bJ.Q)(cJ[WJ + 5]); PJ++) {
                  const cJ = `${ZJ}|${eJ}|${PJ}`;
                  nJ.has(cJ) || (nJ.add(cJ), JJ.blockDataOwner.forEachDataCell(ZJ, eJ, PJ, sJ))
                }
          return ZJ.forEachCell(sJ), Int32Array.from(eJ)
        }(JJ, ZJ, eJ)
      }), JJ.mS.FZJ()
    }

    function aJ(JJ) {
      JJ.rcJ = new Set, JJ.XcJ = new Set, JJ.mcJ = new Set, JJ.UcJ = new Set, JJ.fcJ = [], JJ.TcJ = [], JJ.ZD = new Set, JJ.yc = [], JJ.eD = []
    }
    class vJ {
      constructor(JJ) {
        this.mS = JJ
      }
      register(JJ) {
        const ZJ = this.mS,
          cJ = (0, xJ.c)();
        JJ.mI(FJ.db, (JJ => {
          ZJ.Uh.rcJ.add(JJ), ZJ.Uh.XcJ.delete(JJ)
        })), JJ.mI(FJ.hb, (JJ => {
          ZJ.Uh.XcJ.add(JJ), ZJ.Uh.rcJ.delete(JJ)
        })), JJ.mI(FJ.ve, (JJ => {
          ZJ.Uh.XcJ.delete(JJ), ZJ.Uh.rcJ.delete(JJ)
        })), JJ.mI(FJ.fb, (JJ => {
          ZJ.Uh.mcJ.add(JJ), ZJ.Uh.UcJ.delete(JJ)
        })), JJ.mI(FJ.nb, (JJ => {
          ZJ.Uh.UcJ.add(JJ), ZJ.Uh.mcJ.delete(JJ)
        })), JJ.mI(FJ.Ae, (JJ => {
          ZJ.Uh.UcJ.delete(JJ), ZJ.Uh.mcJ.delete(JJ)
        })), JJ.mI(FJ.eb, (JJ => {
          (0, hJ.ab)(JJ, ZJ.Uh.TcJ), (0, hJ.ab)(JJ, ZJ.Uh.fcJ), ZJ.Uh.fcJ.push(JJ)
        })), JJ.mI(FJ.lb, (JJ => {
          (0, hJ.ab)(JJ, ZJ.Uh.fcJ), (0, hJ.ab)(JJ, ZJ.Uh.TcJ), ZJ.Uh.TcJ.push(JJ)
        })), JJ.mI(FJ.ye, (JJ => {
          (0, hJ.ab)(JJ, ZJ.Uh.fcJ), (0, hJ.ab)(JJ, ZJ.Uh.TcJ)
        })), JJ.mI(FJ.Zf, (JJ => {
          let {
            Zs: cJ,
            cs: eJ
          } = JJ;
          eJ ? ZJ.Uh.ZD.delete(cJ) : ZJ.Uh.ZD.add(cJ)
        })), JJ.mI(FJ.Yf, (JJ => {
          let {
            yc: eJ,
            Dc: sJ
          } = JJ;
          cJ.updateWalkThroughRect(ZJ.Yk, eJ, sJ)
        })), (0, eJ.onGameResetOnce)((() => {
          aJ(ZJ.Uh)
        })), JJ.mI(FJ.oc, (JJ => {
          LJ.d.applyServerUpdate(JJ)
        })), JJ.mI(FJ.sb, (JJ => {
          cJ.applyServerBlocks((() => {
            ! function(JJ, ZJ) {
              for (const {
                  iZ: cJ,
                  hZ: eJ
                }
                of ZJ) {
                const ZJ = AJ.d[eJ];
                if (ZJ) {
                  const {
                    compX: eJ,
                    compY: sJ,
                    compZ: nJ,
                    mainMultiblock: WJ
                  } = ZJ;
                  JJ.vG(cJ[0] - eJ, cJ[1] - sJ, cJ[2] - nJ, WJ)
                }
              }
              for (const {
                  iZ: cJ,
                  hZ: eJ,
                  SZ: sJ
                }
                of ZJ) JJ.setBlockNoMulti(cJ[0], cJ[1], cJ[2], eJ, !0), JJ.blockDataOwner.setBlockData(cJ[0], cJ[1], cJ[2], null === sJ ? void 0 : JSON.parse(sJ)), JJ.blockAdded(cJ[0], cJ[1], cJ[2], eJ)
            }(cJ, JJ)
          })), pJ.j.ph("changeBlockFail", JJ), pJ.j.ph("blockChangeRefused"), cJ.client.triggerGameCallback("onChangeBlockFail", JJ), pJ.j.ph("EditBoard", {
            pos: null
          }), pJ.j.ph("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const sJ = JJ => {
          cJ.applyServerBlocks((() => {
            HJ(cJ, LJ.d, JJ)
          }))
        };
        JJ.mI(FJ.Pb, sJ), JJ.mI(FJ.ec, sJ), JJ.mI(FJ.Qf, (JJ => {
          let {
            Ln: ZJ,
            bn: eJ
          } = JJ;
          if (cJ.Zm(ZJ[0], ZJ[1], ZJ[2])) {
            const JJ = (0, xJ.c)().JI(ZJ[0], ZJ[1], ZJ[2]);
            (0, xJ.c)().updateMailboxContents(ZJ[0], ZJ[1], ZJ[2], JJ, eJ)
          }
        })), JJ.mI(FJ.Se, (JJ => {
          let {
            pos: ZJ,
            data: eJ
          } = JJ;
          cJ.blockDataOwner.setBlockData(ZJ[0], ZJ[1], ZJ[2], eJ), cJ.blockAdded(ZJ[0], ZJ[1], ZJ[2], cJ.JI(ZJ[0], ZJ[1], ZJ[2]))
        }))
      }
    }
    var zJ = cJ(38647),
      QJ = cJ(37909),
      VJ = cJ(39559),
      GJ = cJ(39418),
      kJ = cJ(39576);
    class dJ {
      constructor(JJ, ZJ) {
        this.mS = JJ, this.setUpQueuedEntity = ZJ
      }
      register(JJ) {
        const ZJ = this.mS,
          cJ = (0, xJ.c)();
        JJ.mI(FJ.$, (JJ => {
          let {
            JJ: ZJ,
            ZJ: cJ
          } = JJ;
          this.setUpQueuedEntity(ZJ), ZJ = (0, QJ.d)(ZJ), (0, xJ.c)().client.gameRecorder.recordBulletShot(ZJ, cJ), pJ.j.ph(`bulletShot|${ZJ}`, {
            bulletDirections: cJ
          })
        })), JJ.mI(FJ.qc, (JJ => {
          let {
            vs: ZJ,
            zs: cJ
          } = JJ;
          pJ.j.ph("damagedByOtherPlayer", {
            vs: ZJ,
            direction: cJ
          }, !0)
        })), JJ.mI(FJ.Rd, (JJ => {
          pJ.j.ph("playerKilled", JJ, !0), (0, QJ.j)(JJ.killerEId) && !(0, QJ.j)(JJ.deadEId) && pJ.j.ph("sessionReplayPlayerKill", {
            killstreak: JJ.killstreak
          }), (0, xJ.c)().client.gameRecorder.recordPlayerKilled(JJ.deadEId, JJ.killerEId, JJ.withItem, JJ.killstreak)
        })), JJ.mI(FJ.Vb, (JJ => {
          pJ.j.ph("customKillfeed", JJ, !0), (0, xJ.c)().client.gameRecorder.recordCustomKillfeed(JJ.killer, JJ.victim, JJ.withItem)
        })), JJ.mI(FJ.$d, (JJ => {
          let {
            Ze: cJ,
            ce: eJ
          } = JJ;
          this.setUpQueuedEntity(cJ);
          const sJ = ZJ.aE.EcJ(cJ);
          null !== sJ && void 0 !== sJ && sJ.isGun() && sJ.reload(Date.now(), eJ)
        })), JJ.mI(FJ.Ne, (JJ => {
          let {
            vZ: cJ,
            zZ: eJ
          } = JJ;
          const sJ = eJ ? (0, kJ.f)(ZJ, eJ) : void 0;
          pJ.j.ph("sendHitmarker", {
            vZ: cJ,
            screenPos: sJ
          }, !0)
        })), JJ.mI(FJ.Yc, (JJ => {
          let {
            Ys: eJ,
            Os: sJ,
            ls: nJ,
            Ns: WJ,
            ys: PJ,
            Ds: xJ,
            Bs: FJ
          } = JJ;
          this.setUpQueuedEntity(eJ), eJ = (0, QJ.d)(eJ);
          const iJ = ZJ.aE.qcJ(eJ);
          if (iJ && (iJ.lastHurtTime = performance.now()), (0, VJ.playRigHurt)(ZJ, eJ, xJ), pJ.j.ph("lifeformHurt", {
              eId: eJ,
              Bs: FJ
            }), sJ) {
            const JJ = (0, kJ.f)(ZJ, sJ.zZ);
            pJ.j.ph("yourAttackHit", {
              vZ: WJ,
              screenPos: JJ,
              hitSelf: eJ === ZJ.Yk
            })
          }
          eJ === ZJ.Yk && (cJ.shakePlayerCamera(eJ, PJ / 40, 200), pJ.j.ph("closeShopOnDamaged", null), pJ.j.ph("damagedByOtherPlayer", {
            vs: null,
            direction: xJ,
            ys: PJ
          }, !0));
          const hJ = ZJ.aE.vI(eJ);
          if (hJ && (nJ || WJ)) {
            const JJ = [hJ[0], hJ[1] + 1, hJ[2]];
            nJ && (0, GJ.i)(ZJ, GJ.z, JJ, 15), WJ && (0, GJ.i)(ZJ, GJ.n, JJ, 10)
          }
        })), JJ.mI(FJ.Uc, (JJ => {
          let {
            nn: cJ,
            Wn: eJ,
            Pn: sJ
          } = JJ;
          (0, zJ.d)(ZJ).setHealthFrac((0, QJ.d)(cJ), sJ), pJ.j.ph("lifeformHealthChanged", {
            eId: (0, QJ.d)(cJ),
            Wn: eJ,
            Pn: sJ
          })
        })), JJ.mI(FJ.W, (JJ => {
          let {
            Ss: cJ,
            Rs: eJ
          } = JJ;
          (0, xJ.c)().playerAttacked(ZJ.Yk, cJ, eJ)
        })), JJ.mI(FJ.zb, (() => {
          const JJ = ZJ.aE.EcJ(ZJ.Yk);
          null !== JJ && void 0 !== JJ && JJ.isChargeable() && JJ.finishCharging(!1, Date.now())
        })), JJ.mI(FJ.Zb, (JJ => {
          let {
            RW: ZJ,
            tW: cJ,
            gW: eJ,
            pW: sJ,
            qW: nJ,
            jW: WJ
          } = JJ;
          ZJ = (0, QJ.d)(ZJ), (0, xJ.c)().client.updateEffect(ZJ, cJ, {
            displayName: eJ,
            icon: sJ,
            duration: nJ,
            level: WJ
          })
        })), JJ.mI(FJ.de, (JJ => {
          let {
            RW: ZJ,
            tW: cJ
          } = JJ;
          ZJ = (0, QJ.d)(ZJ), (0, xJ.c)().client.removeEffect(ZJ, cJ)
        })), JJ.mI(FJ.Jf, (JJ => {
          pJ.j.ph("ttbEffectMultiplier", JJ)
        }))
      }
    }
    var MJ = cJ(40563),
      YJ = cJ(38643),
      uJ = cJ(3013),
      OJ = cJ(39591),
      KJ = cJ(37883),
      lJ = cJ(37888),
      NJ = cJ(38561),
      yJ = cJ(38680),
      DJ = cJ(39595),
      BJ = cJ(40570);
    class rJ {
      constructor(JJ, ZJ) {
        this.mS = JJ, this.setUpQueuedEntity = ZJ
      }
      register(JJ) {
        const ZJ = this.mS,
          cJ = (0, xJ.c)();
        JJ.mI(FJ.nd, (JJ => {
          let {
            eId: cJ,
            settings: eJ
          } = JJ;
          (0, yJ.h)(cJ);
          for (const ZJ in eJ)(0, yJ.d)(cJ, ZJ, eJ[ZJ]);
          if ("canSee" in eJ && ZJ.aE.wZJ(cJ, "hidingMeshManager")) {
            const JJ = ZJ.aE.getState(cJ, "hidingMeshManager");
            JJ.canSee = (0, DJ.e)("canSee", eJ.canSee), JJ._forceUpdate = !0
          }
        })), JJ.mI(FJ.L, (JJ => {
          let {
            Pc: cJ,
            xc: eJ,
            animationScript: sJ,
            Fc: nJ,
            hc: WJ,
            Sc: PJ,
            Rc: FJ
          } = JJ;
          cJ = (0, QJ.d)(cJ);
          const iJ = null === sJ && null !== PJ ? (0, MJ.d)(PJ, FJ) : sJ;
          (0, xJ.c)().client.gameRecorder.recordAnimateEntity(cJ, eJ, iJ, nJ, WJ), (0, zJ.d)(ZJ).animations.animateEntity(cJ, eJ, sJ, nJ, WJ, PJ, FJ), null !== sJ || cJ === ZJ.Yk && eJ === YJ.c.Emote && (0, xJ.c)().client.cameraController.endTemporaryThirdPerson()
        })), JJ.mI(FJ.Le, (JJ => {
          (0, BJ.c)(JJ)
        })), JJ.mI(FJ.Od, (JJ => {
          for (const ZJ of JJ)(0, OJ.w)(ZJ);
          pJ.j.ph("playerCosmeticsUpdated", JJ, !0)
        })), JJ.mI(FJ.T, (JJ => {
          for (const cJ of JJ)(0, NJ.g)(ZJ, cJ)
        })), JJ.mI(FJ.pd, (JJ => {
          (0, GJ.l)(ZJ, (0, hJ.n)(JJ))
        })), JJ.mI(FJ.sd, (JJ => {
          uJ.d[JJ.hs] ? (0, GJ.l)(ZJ, {
            ...uJ.d[JJ.hs],
            pos1: JJ.pos1,
            pos2: JJ.pos2
          }) : console.error(`Unknown preset id: ${JJ.hs}`)
        })), JJ.mI(FJ.Nd, (JJ => {
          var ZJ, cJ;
          let {
            Bc: eJ,
            rc: sJ,
            mc: nJ,
            fc: WJ
          } = JJ, {
            Uc: PJ,
            Tc: FJ
          } = null !== WJ && void 0 !== WJ ? WJ : {};
          const {
            Xc: iJ
          } = null !== WJ && void 0 !== WJ ? WJ : {};
          PJ = null !== (ZJ = PJ) && void 0 !== ZJ ? ZJ : void 0, FJ = null !== (cJ = FJ) && void 0 !== cJ ? cJ : void 0, "string" === typeof iJ && this.setUpQueuedEntity(iJ), (0, xJ.c)().client.gameRecorder.recordPlaySound(eJ, sJ, nJ, WJ), KJ.c.play((0, lJ.c)(eJ), sJ, iJ, PJ, FJ).rate(nJ)
        })), JJ.mI(FJ.Tf, (JJ => {
          for (const ZJ in JJ) {
            const eJ = JJ[ZJ];
            for (const JJ in eJ) cJ.client.meshCreator.handleParticleSystemUpdate(ZJ, JJ, eJ[JJ])
          }
        }))
      }
    }
    var mJ = cJ(39285),
      fJ = cJ(39253);
    class XJ {
      constructor(JJ) {
        this.mS = JJ
      }
      register(JJ) {
        const ZJ = this.mS,
          cJ = (0, xJ.c)();

        function eJ() {
          return ZJ.aE.ncJ(ZJ.Yk)
        }
        JJ.mI(FJ.Cc, (JJ => {
          let {
            Cs: cJ,
            gs: eJ,
            ps: sJ,
            qs: nJ,
            Is: WJ,
            ws: PJ,
            Ls: xJ,
            bs: FJ,
            Es: iJ
          } = JJ;
          if (!ZJ.aE.wZJ(cJ, "itemState")) return void(0, mJ.k)(ZJ, cJ, [WJ, PJ, xJ], eJ, {
            amount: sJ,
            attributes: JSON.parse(nJ),
            bs: FJ,
            size: iJ
          });
          const hJ = ZJ.aE.getState(cJ, "itemState");
          hJ.amount = sJ, hJ.bs = FJ, hJ.creationTime = Date.now(), (0, fJ.setServerPosition)(ZJ.aE.getState(cJ, "smoothToServerPos"), WJ, PJ, xJ)
        })), JJ.mI(FJ.qb, (JJ => {
          (0, zJ.d)(ZJ).setCantPickUp(JJ, !0), ZJ.aE.wZJ(JJ, "itemState") && (ZJ.aE.getState(JJ, "itemState").bs = !0)
        })), JJ.mI(FJ.re, (JJ => {
          (0, zJ.d)(ZJ).setCantPickUp(JJ, !1), ZJ.aE.wZJ(JJ, "itemState") && (ZJ.aE.getState(JJ, "itemState").bs = !1)
        })), JJ.mI(FJ.Id, (JJ => {
          let {
            pickUpItems: ZJ,
            pickUpAckSeq: cJ
          } = JJ;
          for (const {
              name: sJ,
              amount: nJ,
              attributes: WJ
            }
            of ZJ) eJ().pickUpItem({
            name: sJ,
            amount: nJ,
            typeObj: mJ.v[sJ],
            attributes: WJ
          });
          (0, xJ.c)().client.inventoryPrediction.serverChangeApplied(cJ)
        })), JJ.mI(FJ.jf, (JJ => {
          let {
            index: cJ,
            name: eJ,
            amount: sJ,
            attributes: nJ,
            setSlotAckSeq: WJ
          } = JJ;
          const PJ = ZJ.aE.WcJ(ZJ.Yk);
          (cJ < PJ.playerInventory.numSlots || PJ.oZ || PJ.inCreative) && PJ.setItemSlot(cJ, eJ, sJ, nJ), (0, xJ.c)().client.inventoryPrediction.serverChangeApplied(WJ)
        })), JJ.mI(FJ.Bc, (JJ => {
          (0, xJ.c)().client.inventoryPrediction.acknowledge(JJ)
        })), JJ.mI(FJ.H, (JJ => {
          let {
            dZ: ZJ,
            MZ: cJ,
            YZ: eJ,
            uZ: sJ
          } = JJ;
          (0, xJ.c)().client.itemDropPrediction.onActionItemDrops(ZJ, cJ, eJ, sJ)
        })), JJ.mI(FJ.Mb, (JJ => {
          eJ().clearInventory(), (0, xJ.c)().client.inventoryPrediction.serverChangeApplied(JJ)
        })), JJ.mI(FJ.kf, (JJ => {
          pJ.j.ph("setSelectedInventorySlotI", JJ, !0)
        })), JJ.mI(FJ.Eb, (JJ => {
          let {
            rs: cJ,
            Xs: eJ,
            Us: sJ,
            Ts: nJ,
            os: WJ,
            Jn: PJ,
            Zn: FJ,
            cn: iJ
          } = JJ;
          const hJ = ZJ.aE.WcJ(ZJ.Yk);
          if (PJ) {
            const {
              TZ: JJ,
              Wc: ZJ
            } = iJ;
            return (0, xJ.c)().client.inventoryPrediction.QJJ(ZJ, (() => {
              hJ.chestRefreshed(eJ, sJ, nJ, FJ, JJ)
            })) && pJ.j.ph("chestToggleFromServer", !1, !0), void pJ.j.ph("chestRefreshedFromServer")
          }(cJ || hJ.oZ) && (cJ ? (hJ.chestOpened(eJ, sJ, nJ, WJ, FJ), null !== WJ && (0, xJ.c)().client.ironChestPasskeyCache.onChestOpened(nJ, WJ)) : hJ.chestClosed(), pJ.j.ph("chestToggleFromServer", cJ, !0))
        })), JJ.mI(FJ.Wb, (JJ => {
          let {
            craftingRecipeItemName: eJ,
            recipesForItem: sJ
          } = JJ;
          eJ ? cJ.craftingManager.editRecipesForPlayer(ZJ.Yk, eJ, sJ) : cJ.craftingManager.resetAllPlayerRecipes(ZJ.Yk), pJ.j.ph("craftingRecipesEdited", {
            itemName: eJ,
            recipesForItem: sJ
          })
        })), JJ.mI(FJ.ie, (JJ => {
          let {
            cZ: ZJ,
            eZ: cJ,
            sZ: sJ
          } = JJ;
          eJ().removeItemName(ZJ, cJ), (0, xJ.c)().client.inventoryPrediction.serverChangeApplied(sJ)
        })), JJ.mI(FJ.fe, (JJ => {
          let {
            ZZ: eJ
          } = JJ;
          cJ.craftingManager.removeRecipes(ZJ.Yk, eJ), pJ.j.ph("craftingRecipesEdited", {
            itemName: eJ,
            recipesForItem: []
          })
        }))
      }
    }
    var UJ = cJ(7537),
      TJ = cJ(39116),
      oJ = cJ(387),
      JZ = cJ.n(oJ),
      ZZ = cJ(5324),
      cZ = cJ(39189),
      eZ = cJ(39757),
      sZ = cJ(39111);
    class nZ {
      constructor(JJ, ZJ) {
        this.mS = JJ, this.setUpQueuedEntity = ZJ
      }
      register(JJ) {
        const ZJ = this.mS,
          cJ = (0, xJ.c)();
        JJ.mI(FJ.Cf, (JJ => {
          let {
            rZ: cJ,
            mZ: sJ,
            fZ: nJ,
            XZ: WJ
          } = JJ;
          const PJ = [sJ, nJ, WJ];
          ZJ.aE.setPosition(ZJ.Yk, PJ), (0, eJ.sendColyMessage)(FJ.wh, {
            Sh: cJ,
            Rh: ZZ.g
          }), pJ.j.ph("localPlayerTeleported", {
            pos: PJ,
            isCorrection: !1
          })
        })), JJ.mI(FJ.Cd, (JJ => {
          let {
            QZ: ZJ,
            VZ: cJ,
            GZ: eJ,
            kZ: sJ
          } = JJ;
          this.setUpQueuedEntity(ZJ);
          const nJ = [cJ, eJ, sJ];
          pJ.j.ph(`otherPlayerTeleported|${ZJ}`, {
            pos: nJ
          })
        })), JJ.mI(FJ.Td, (JJ => {
          let {
            VJ: cJ,
            GJ: sJ,
            kJ: nJ,
            dJ: WJ,
            MJ: PJ,
            YJ: xJ,
            uJ: iJ,
            KJ: hJ,
            OJ: SJ,
            yJ: RJ
          } = JJ;
          const CJ = [sJ, nJ, WJ];
          ZJ.aE.setPosition(ZJ.Yk, CJ);
          const tJ = ZJ.aE.YZJ(ZJ.Yk),
            gJ = ZJ.aE.PD(ZJ.Yk);
          JZ().set(gJ.Fy, 0, 0, 0), JZ().set(gJ.Sy, 0, 0, 0), JZ().set(gJ.Kg, PJ, xJ, iJ), gJ.jy(), tJ._flying = null !== RJ, RJ ? (tJ.flyAccel.DJ = RJ.DJ, tJ.flyAccel.BJ = RJ.BJ) : tJ.flyAccel.reset(), hJ && tJ.movementType === UJ.k.GLIDING && (tJ.lJ = hJ.lJ, JZ().copy(tJ.NJ, hJ.NJ)), (0, eJ.sendColyMessage)(FJ.wh, {
            Sh: cJ,
            Rh: ZZ.g
          }), pJ.j.ph("localPlayerTeleported", {
            pos: CJ,
            isCorrection: !0
          })
        })), JJ.mI(FJ.mf, (JJ => {
          let {
            vehicleEId: ZJ,
            overrides: cJ
          } = JJ;
          (0, xJ.c)().applyRiddenVehicleSettingOverrides(ZJ, cJ)
        })), JJ.mI(FJ.Xf, (JJ => {
          let {
            es: cJ,
            ss: eJ,
            Ws: sJ
          } = JJ;
          const nJ = ZJ.aE.YZJ(ZJ.Yk).physicsState.type === UJ.o.SLEEPING && cJ === UJ.o.DEFAULT;
          (0, xJ.c)().updatePositionAndPhysics(ZJ.Yk, {
            type: cJ,
            tier: eJ
          }, !0, sJ), nJ && (0, xJ.c)().updateHeldVehicleStatus()
        })), JJ.mI(FJ.wb, (JJ => {
          let {
            pn: cJ,
            qn: eJ
          } = JJ;
          ZJ.aE.ecJ(ZJ.Yk).setPose(cJ, eJ)
        })), JJ.mI(FJ.Ue, (JJ => {
          const {
            Lh: cJ,
            dcJ: eJ
          } = (0, TJ.i)([JJ[0], JJ[1], JJ[2]]);
          sZ.b.setLookDirection(ZJ, cJ, eJ), (0, cZ.s)(cJ, eJ);
          const sJ = ZJ.aE.ecJ(ZJ.Yk);
          sJ && (sJ.heading = cJ)
        })), JJ.mI(FJ.Xe, (JJ => {
          cJ.client.cameraController.setCameraZoom(JJ)
        })), JJ.mI(FJ.qf, (JJ => {
          let {
            oc: eJ,
            Je: sJ
          } = JJ;
          cJ.shakePlayerCamera(ZJ.Yk, eJ, sJ)
        })), JJ.mI(FJ.Fc, (JJ => {
          ZJ.aE.ecJ(ZJ.Yk).jumpMultiplier.setMultiplierType("jumpEffectAmount", JJ)
        })), (0, eJ.onGameResetOnce)((() => {
          ZJ.aE.ecJ(ZJ.Yk).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), JJ.mI(FJ.P, (JJ => {
          ZJ.aE.PD(ZJ.Yk).applyImpulse(JJ)
        })), JJ.mI(FJ.pf, (JJ => {
          const cJ = ZJ.aE.PD(ZJ.Yk);
          JZ().set(cJ.Fy, 0, 0, 0), JZ().set(cJ.Sy, 0, 0, 0), JZ().copy(cJ.Kg, JJ), cJ.jy()
        })), (0, eJ.onGameResetOnce)((() => {
          (0, eZ.setFloatingYValue)(ZJ.aE.getState(ZJ.Yk, "physics"), ZJ.aE.WU(ZJ.Yk), null)
        })), JJ.mI(FJ.ac, (JJ => {
          let {
            iW: cJ,
            hW: eJ,
            SW: sJ
          } = JJ;
          const nJ = (0, QJ.d)(cJ);
          if (nJ === ZJ.Yk) {
            const JJ = ZJ.aE.WU(ZJ.Yk).position;
            sJ ??= Math.floor(JJ[1]) - 1, (0, eZ.setFloatingYValue)(ZJ.aE.getState(ZJ.Yk, "physics"), ZJ.aE.WU(ZJ.Yk), eJ ? sJ : null)
          }(0, zJ.d)(ZJ).setFloating(nJ, eJ, sJ);
          const WJ = ZJ.aE.getState(nJ, "floating");
          WJ && (WJ.isFloating = eJ, WJ.SW = eJ ? sJ : null)
        }))
      }
    }

    function WZ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!JJ.aE.scJ(JJ.Yk)) return console.log("Got resync inven but don't have inven component"), void ZJ.acknowledge(eJ);
      nJ && console.error("Had to sync inven"), ZJ.QJJ(eJ, sJ) && cJ.ph("chestToggleFromServer", !1, !0), cJ.ph("syncedInvenFromServer")
    }
    var PZ = cJ(40580),
      xZ = cJ(10239),
      FZ = cJ(40586),
      iZ = cJ(2121);
    var hZ = cJ(5307);

    function SZ(JJ) {
      const ZJ = JJ.Uh;
      let cJ = 0,
        sJ = -1,
        WJ = -1 / 0,
        PJ = null,
        xJ = !0;
      const iJ = () => {
        if (++cJ % 10 !== 0) return;
        const iJ = (0, eJ.getLastReceivedPacketId)();
        if (iJ <= sJ) return;
        const [hJ, SJ, RJ] = JJ.aE.vI(JJ.Yk), CJ = ! function(JJ) {
          var ZJ;
          let cJ = null === (ZJ = JJ.aE.ucJ(JJ.Yk)) || void 0 === ZJ ? void 0 : ZJ.kC;
          if (void 0 === cJ) return !1;
          const eJ = new Set;
          for (; void 0 !== cJ && !eJ.has(cJ);) {
            var sJ;
            eJ.add(cJ);
            const ZJ = JJ.aE.getState(cJ, "smoothToServerPos"),
              nJ = Array.isArray(ZJ) ? null : null === ZJ || void 0 === ZJ ? void 0 : ZJ.serverPosition;
            if (nJ) {
              const ZJ = JJ.aE.vI(cJ);
              if (Math.abs(ZJ[0] - nJ[0]) > 10 || Math.abs(ZJ[1] - nJ[1]) > 10 || Math.abs(ZJ[2] - nJ[2]) > 10) return !0
            }
            cJ = null === (sJ = JJ.aE.ucJ(cJ)) || void 0 === sJ ? void 0 : sJ.kC
          }
          return !1
        }(JJ) && function(JJ, ZJ, cJ, eJ) {
          const sJ = nJ.h.kh;
          for (let nJ = 0; nJ < JJ.length; nJ++) {
            const WJ = JJ[nJ];
            if (!(0, hZ.i)(ZJ, cJ, eJ, WJ[0] * sJ, WJ[1] * sJ, WJ[2] * sJ)) return !1
          }
          return !0
        }(ZJ.Lg.Ah, hJ, SJ, RJ), tJ = null === PJ || Math.abs(hJ - PJ[0]) > 8 || Math.abs(SJ - PJ[1]) > 8 || Math.abs(RJ - PJ[2]) > 8, gJ = !xJ || tJ || performance.now() - WJ >= 1e4;
        xJ = CJ, CJ && gJ && (sJ = iJ, WJ = performance.now(), PJ = [hJ, SJ, RJ], (0, eJ.sendColyMessage)(FJ.ch, {
          Ti: iJ
        }))
      };
      return JJ.on("rh", iJ), () => {
        JJ.off("rh", iJ)
      }
    }
    var RZ = cJ(40590),
      CZ = cJ(1610),
      tZ = cJ(3950),
      gZ = cJ(1951),
      pZ = cJ(4097),
      qZ = cJ(5664);
    class jZ {
      constructor(JJ, ZJ, cJ) {
        this.mS = JJ, this.gameNameWithVariation = ZJ, this.connectionResume = cJ, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        qZ.b.reset(), (0, PZ.d)()
      }
      startChunkReports() {
        const JJ = function(JJ) {
            let ZJ = null,
              cJ = -1 / 0,
              sJ = null;
            const nJ = () => {
                sJ = null;
                const nJ = Math.ceil(JJ.JG[0]),
                  WJ = Math.ceil(JJ.JG[1]);
                ZJ && ZJ[0] === nJ && ZJ[1] === WJ || (ZJ = [nJ, WJ], cJ = performance.now(), (0, eJ.sendColyMessage)(FJ._g, {
                  gx: nJ,
                  qx: WJ
                }))
              },
              WJ = () => {
                null === sJ && (sJ = setTimeout(nJ, Math.max(0, cJ + 250 - performance.now())))
              };
            return nJ(), JJ.on("addRemoveDistanceChanged", WJ), () => {
              JJ.off("addRemoveDistanceChanged", WJ), null !== sJ && (clearTimeout(sJ), sJ = null)
            }
          }(this.mS.Uh),
          ZJ = SZ(this.mS);
        this.stopChunkReports = () => {
          JJ(), ZJ()
        }
      }
      restartChunkStreaming() {
        (0, cZ.k)(this.mS, (0, xJ.c)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - RZ.e)), this.startChunkReports()
      }
      register(JJ) {
        const ZJ = this.mS,
          cJ = (0, xJ.c)();
        JJ.mI(FJ.kd, (JJ => {
          qJ.b.applyNewClientOptions(JJ)
        })), JJ.mI(FJ.Ld, (JJ => {
          tZ.c.onReceiveColyseusPing(JJ)
        })), JJ.mI(FJ._e, (JJ => {
          let {
            key: ZJ,
            value: cJ
          } = JJ;
          (0, jJ.setCookie)(this.gameNameWithVariation, ZJ, cJ)
        })), JJ.mI(FJ.ff, (JJ => {
          pJ.j.ph("setDiscordReportKey", JJ)
        })), (0, eJ.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), JJ.mI(FJ.wc, (sJ => {
          const {
            RZ: nJ,
            CZ: WJ
          } = sJ;
          if ((0, eJ.setAdjustment)(WJ), this.connectionResume.onInitialInfo(sJ.tZ, sJ.gZ), eJ.offlineInputReplay.Xw(sJ.pZ), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", nJ);
            try {
              null === sJ.qZ && (0, xJ.c)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), aJ(ZJ.Uh), qJ.b.apply({
                shopInfo: null,
                _shopVersion: iZ.e
              });
              const cJ = ZJ.aE.WcJ(ZJ.Yk);
              cJ.oZ && (cJ.chestClosed(), pJ.j.ph("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), pJ.j.ph("initInfoReceived", JJ)
            } finally {
              const JJ = null === sJ.qZ ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = JJ, this.connectionResume.onResumeInitialInfo(sJ.qZ, (() => {
                JJ.endSeq = (0, xJ.c)().client.inventoryPrediction.lastActionSeq
              })), null === JJ && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", nJ), pJ.j.ph("sessionReplayJoinTicket", sJ.LZ), gZ.c.markAdmitted(), (0, cZ.n)(ZJ), pJ.j.ph("loadingScreenState", "loadingPage:loadingWorld"), ZJ.Vk = nJ, ZJ.aE.wZJ(ZJ.Yk, ZJ.aE.names.entityName) && ZJ.aE.vY(ZJ.Yk, ZJ.aE.names.entityName), (0, xJ.c)().setEntityName(ZJ.Vk, (0, xJ.c)().getRawEntityName(ZJ.Yk)), ZJ.fY[ZJ.Vk] = {}, ZJ.aE.aY(ZJ.Yk, ZJ.aE.names.entityName), pJ.j.ph("initInfoReceived", JJ), this.startChunkReports(), cJ.client.onServerConnectionFinalised()
        })), JJ.mI(FJ.He, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const JJ = this.replayResume;
            if (this.replayResume = null, !JJ) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: cJ
            } = (0, xJ.c)().client, {
              sync: sJ
            } = JJ, nJ = new Set(eJ.offlineInputReplay.takeDroppedActions());
            if (sJ) {
              var WJ;
              const eJ = null !== (WJ = JJ.endSeq) && void 0 !== WJ ? WJ : cJ.lastActionSeq;
              cJ.forget((JJ => JJ > sJ.Wc && JJ <= eJ || nJ.has(JJ))), WZ(ZJ, cJ, pJ.j, sJ.Wc, sJ.load)
            } else cJ.dropPending(), cJ.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), JJ.mI(FJ.wf, (JJ => {
          let {
            UZ: cJ,
            nc: eJ,
            Wc: sJ
          } = JJ;
          const {
            inventoryPrediction: nJ
          } = (0, xJ.c)().client, WJ = () => {
            ZJ.aE.WcJ(ZJ.Yk).loadFromString(cJ)
          };
          this.replayResume && (this.replayResume.sync = {
            Wc: sJ,
            load: WJ
          }), WZ(ZJ, nJ, pJ.j, sJ, WJ, eJ)
        })), JJ.mI(FJ.Zd, (JJ => {
          let {
            type: ZJ,
            location1: cJ,
            location2: eJ,
            location3: sJ,
            score: nJ
          } = JJ;
          (0, pZ.logProgressionEvent)({
            type: ZJ,
            location1: cJ,
            location2: eJ,
            location3: sJ,
            score: nJ
          })
        })), JJ.mI(FJ.Ge, (JJ => {
          let {
            type: ZJ,
            resourceType: cJ,
            amount: eJ,
            category: sJ,
            itemName: nJ
          } = JJ;
          (0, pZ.logResourceEvent)({
            type: ZJ,
            resourceType: cJ,
            amount: eJ,
            category: sJ,
            itemName: nJ
          })
        })), JJ.mI(FJ.Qc, (JJ => {
          let {
            leaveEventType: ZJ,
            category: cJ,
            subCategory: eJ,
            value: sJ
          } = JJ;
          (0, pZ.updateLeaveValue)({
            leaveEventType: ZJ,
            category: cJ,
            subCategory: eJ,
            value: sJ
          })
        })), JJ.mI(FJ.Ub, (JJ => {
          let {
            cat1: ZJ,
            cat2: cJ,
            cat3: eJ,
            value: sJ
          } = JJ;
          (0, pZ.logCustomAnalyticsEvent)({
            cat1: ZJ,
            cat2: cJ,
            cat3: eJ,
            value: sJ
          })
        })), JJ.mI(FJ.Ic, (JJ => {
          (0, xJ.c)().client.leaveGameUnwanted({
            reason: (0, xZ.e)(JJ),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, CZ.navigatePreserveSearch)("/")
        })), JJ.mI(FJ.Pe, (JJ => {
          pJ.j.ph("serverUpdating", Date.now() + JJ, !0)
        })), JJ.mI(FJ.gd, FZ.e), JJ.mI(FJ.ad, (JJ => {
          console.error(`[logErrorToConsole]: ${JJ}`)
        }))
      }
    }
    var IZ = cJ(40592),
      wZ = cJ(40606),
      LZ = cJ(1084),
      AZ = cJ(40598),
      bZ = cJ(3471),
      EZ = cJ(4964);
    class HZ {
      constructor(JJ, ZJ) {
        this.mS = JJ, this.clientApi = ZJ
      }
      register(JJ) {
        const ZJ = this.mS,
          cJ = (0, xJ.c)();
        JJ.mI(FJ.Db, (JJ => {
          let {
            chatMsgId: ZJ,
            worldCodeLineId: cJ,
            content: eJ,
            chatterEId: sJ,
            chatterObjectsToReplay: nJ
          } = JJ;
          pJ.j.ph("chat", {
            serverChatMsgId: ZJ,
            worldCodeLineId: cJ,
            content: eJ,
            chatterEId: sJ,
            chatterObjectsToReplay: nJ
          }, !0)
        })), JJ.mI(FJ.Cb, (JJ => {
          let {
            chatMsgId: ZJ
          } = JJ;
          pJ.j.ph("chatRemoved", ZJ, !0)
        })), JJ.mI(FJ.Gf, (JJ => {
          pJ.j.ph("TopRightHelper", JJ, !0)
        })), JJ.mI(FJ.yf, (JJ => {
          (0, IZ.c)(JJ)
        })), JJ.mI(FJ.Mc, (JJ => {
          let {
            category: ZJ,
            timeframe: cJ,
            data: eJ
          } = JJ;
          pJ.j.ph("leaderboardResponse", {
            category: ZJ,
            timeframe: cJ,
            data: eJ
          })
        })), JJ.mI(FJ.sf, (() => {
          pJ.j.ph("showShopTutorial", null, !0)
        })), JJ.mI(FJ.Vd, (JJ => {
          pJ.j.ph("progressBarUpdate", JJ, !0)
        })), JJ.mI(FJ.yc, (JJ => {
          pJ.j.ph("middleScreenBarInitiate", {
            duration: JJ.En,
            Hn: JJ.Hn,
            horizBarRemOffset: JJ.vn
          }, !0)
        })), JJ.mI(FJ.ke, (() => {
          pJ.j.ph("middleScreenBarRemove", !0)
        })), JJ.mI(FJ.bf, (JJ => {
          let {
            id: ZJ,
            position: cJ,
            style: eJ,
            lZ: sJ,
            BZ: nJ
          } = JJ;
          pJ.j.ph("setDirectionArrow", {
            id: ZJ,
            position: cJ,
            style: eJ,
            text: (0, FJ.y)(sJ),
            BZ: nJ
          }, !0)
        })), JJ.mI(FJ.Lb, (JJ => {
          let {
            id: ZJ
          } = JJ;
          pJ.j.ph("clearDirectionArrow", {
            id: ZJ
          }, !0)
        })), JJ.mI(FJ.Sb, (JJ => {
          (0, EZ.onCosmeticPackGranted)(JJ)
        })), JJ.mI(FJ.vd, (JJ => {
          let {
            id: ZJ,
            zn: cJ
          } = JJ;
          const {
            type: sJ,
            params: nJ
          } = (0, wZ.h)(cJ), WJ = {
            ...nJ
          };
          for (const eJ of wZ.e) eJ in WJ && WJ[eJ] && (WJ[eJ] = (0, FJ.y)(WJ[eJ]));
          qZ.b.queueQTE(ZJ, sJ, WJ).getResult().then((JJ => {
            "boolean" === typeof JJ && (0, eJ.sendColyMessage)(FJ.Ti, {
              qteId: ZJ,
              qteResponse: JJ
            })
          }))
        })), JJ.mI(FJ.ne, (JJ => {
          qZ.b.cancelQTE(JJ)
        })), (0, eJ.onGameResetOnce)((() => {
          qZ.b.reset()
        })), JJ.mI(FJ.yd, (JJ => {
          let {
            id: ZJ,
            clientParameters: cJ
          } = JJ;
          (0, PZ.g)(ZJ, cJ)
        })), JJ.mI(FJ.pe, (JJ => {
          (0, PZ.i)(JJ)
        })), JJ.mI(FJ.Nf, (JJ => {
          let {
            text: ZJ,
            id: cJ,
            destructive: sJ
          } = JJ;
          (0, PZ.k)(cJ, ZJ, sJ, (JJ => {
            (0, eJ.sendColyMessage)(FJ.kk, {
              GW: cJ,
              kW: JJ,
              dW: 5
            })
          }))
        })), JJ.mI(FJ.Gd, (JJ => {
          let {
            info: ZJ
          } = JJ;
          pJ.j.ph("overShopInfo", ZJ, !0)
        })), JJ.mI(FJ.kc, (JJ => {
          let {
            HZ: cJ,
            aZ: eJ
          } = JJ;
          this.clientApi.openShop(ZJ.Yk, cJ, eJ)
        })), JJ.mI(FJ.gc, (JJ => {
          let {
            PW: ZJ,
            xW: cJ,
            FW: eJ
          } = JJ;
          pJ.j.ph("flyingMiddleMessage", {
            content: (0, FJ.y)(ZJ),
            xW: cJ,
            FW: eJ
          }, !0)
        })), JJ.mI(FJ._f, (JJ => {
          const ZJ = JJ === LZ.g ? null : {
            message: `Currently loaded as variation: ${JJ}`,
            type: "Warning"
          };
          pJ.j.ph("showPermanentBottomMessage", ZJ, !0)
        })), JJ.mI(FJ.mc, (JJ => {
          let {
            messageType: ZJ,
            data: eJ
          } = JJ;
          (0, AZ.g)(ZJ) ? (0, AZ.d)(ZJ, eJ) : ("freeCamPerms" === ZJ && cJ.client.freeCameraController.setPerms(eJ.key, eJ.value), cJ.client.triggerGameCallback("onReceivedMessageFromServer", ZJ, eJ))
        })), JJ.mI(FJ.Ob, bZ.l)
      }
    }
    class aZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.gameNameWithVariation = JJ, this.mS = cJ, this.connectionResume = eJ, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new wJ.e(ZJ, this.mS)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, eJ.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      hiJ(JJ) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new wJ.e(JJ, this.mS), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(JJ, ZJ) {
        const cJ = this.mS,
          eJ = JJ => {
            this.stateReplicationHandler.setUpIfQueued(JJ)
          };
        new jZ(cJ, this.gameNameWithVariation, this.connectionResume).register(JJ), new vJ(cJ).register(JJ), new XJ(cJ).register(JJ), new dJ(cJ, eJ).register(JJ), new rJ(cJ, eJ).register(JJ), new HZ(cJ, ZJ).register(JJ), new nZ(cJ, eJ).register(JJ)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var vZ = cJ(40612),
      zZ = cJ(40620),
      QZ = cJ(689),
      VZ = cJ(1911);
    class GZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.msgHandler = cJ, this.listener = eJ, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new vZ.e({
          reconnect: JJ,
          isLive: () => eJ.isLive(),
          onReconnected: JJ => {
            this.resumeOnRoom(JJ)
          },
          onGaveUp: (JJ, ZJ) => {
            eJ.onGaveUp(JJ, ZJ)
          },
          freeze: ZJ,
          releaseSeat: ZJ => {
            JJ(ZJ).then((JJ => {
              JJ.leave(!0)
            }), (JJ => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", JJ)
            }))
          }
        })
      }
      onInitialInfo(JJ, ZJ) {
        this.session.onInitialInfo(JJ, ZJ)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(JJ, ZJ) {
        if (this.session.onResuming(), null === JJ) {
          try {
            (0, xJ.c)().client.itemDropPrediction.reset()
          } catch (cJ) {
            console.error("Error dropping the item drop predictions on resuming", cJ)
          }
          return eJ.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, xJ.c)().client.itemDropPrediction.onResumeReplayOffered(), eJ.offlineInputReplay.replayFrom(JJ.IZ, ZJ)
      }
      onResumed(JJ) {
        this.setSuspended(!1), (0, eJ.resendBeacons)();
        try {
          JJ()
        } catch (ZJ) {
          console.error("Error completing the resume", ZJ)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(JJ) {
        const ZJ = (0, QZ.onVisitSessionGameServerConnected)((() => JJ.connection.isOpen));
        JJ.Jw(ZJ);
        const cJ = new zZ.e((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(JJ, "silent"), JJ.leave(!1))
        }));
        JJ.onStateChange((() => {
          cJ.heard()
        }));
        const eJ = ZJ => {
          ZJ.persisted || JJ.leave(!0)
        };
        window.addEventListener("pagehide", eJ), JJ.Jw(((ZJ, cJ) => {
          if (JJ === this.attachedRoom && this.listener.isLive()) return (0, nJ.l)(ZJ) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${ZJ}, reconnecting`), this.listener.onDropped(ZJ, cJ), void this.onConnectionDropped(JJ, String(ZJ))) : void this.listener.onRoomLeft(ZJ, cJ)
        })), this.attachedRoom = JJ, this.detachRoomListeners = () => {
          ZJ(), cJ.dispose(), window.removeEventListener("pagehide", eJ)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(JJ) {
        JJ !== this.suspended && (this.suspended = JJ, (0, eJ.setConnectionSuspended)(JJ), (0, xJ.c)().client.itemDropPrediction.setSuspended(JJ))
      }
      detachRoom() {
        var JJ;
        null === (JJ = this.detachRoomListeners) || void 0 === JJ || JJ.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(JJ, ZJ) {
        (0, VZ.reportClientError)("disconnect", "Left room", ZJ), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), eJ.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(JJ.reconnectionToken)
      }
      resumeOnRoom(JJ) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), JJ.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, BJ.q)(), eJ.offlineInputReplay.onConnectionReplaced(), this.msgHandler.hiJ(JJ), this.listener.onReconnected(JJ), this.attachRoom(JJ)
      }
    }
    var kZ = cJ(2479),
      dZ = cJ(2481),
      MZ = cJ(1385),
      YZ = cJ(1332),
      uZ = cJ(5542),
      OZ = cJ(4468),
      KZ = cJ(1334),
      lZ = cJ(39221),
      NZ = cJ(40627),
      yZ = cJ(10250),
      DZ = cJ(40635),
      BZ = cJ(1229),
      rZ = cJ(38044),
      mZ = cJ(40642),
      fZ = cJ(1858),
      XZ = cJ(3959),
      UZ = cJ(1591);

    function TZ(JJ) {
      var ZJ, cJ;
      if ("object" !== typeof JJ || null === JJ) return {
        errType: typeof JJ
      };
      const eJ = JJ;
      return {
        errType: null !== (ZJ = null === (cJ = JJ.constructor) || void 0 === cJ ? void 0 : cJ.name) && void 0 !== ZJ ? ZJ : "",
        errName: "string" === typeof eJ.name ? eJ.name : "",
        eventType: "string" === typeof eJ.type ? eJ.type : "",
        errStack: "string" === typeof eJ.stack ? eJ.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function oZ(JJ) {
      if ("undefined" !== typeof ProgressEvent && JJ instanceof ProgressEvent) return !0;
      if (!(JJ instanceof Error)) return !1;
      const ZJ = JJ.code;
      return "ServerError" === JJ.name && void 0 === ZJ || "AbortError" === JJ.name || "seat reservation expired." === JJ.message || "early_leave" === JJ.message
    }(0, tJ.m)((JJ => {
      (0, VZ.reportClientError)("wasm_net", JJ)
    }));
    let Jc = !0;

    function Zc() {
      Jc = !1
    }
    class cc {
      constructor(JJ) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.mS = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = JJ.gameNameWithVariation, this.lobbyName = JJ.lobbyName, this.colyClient = JJ.colyClient, this.userContext = JJ.userContext
      }
      async connectToServer(JJ, ZJ, cJ) {
        qJ.b.reset(), JJ.fY = {
          [JJ.Yk]: {}
        }, JJ.Vk = void 0, (0, BJ.q)(), (0, xJ.c)().removeAllEntityNames(), (0, xJ.c)().setEntityName(JJ.Yk, this.userContext.getPlayerName()), (0, MZ.p)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, fZ.h)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const WJ = performance.now();
        cJ.aborted || (0, YZ.w)("wasm_core_ready", WJ);
        const PJ = (0, DZ.e)(this.userContext, (() => {
          const {
            roomName: eJ,
            joinOptions: sJ
          } = (0, IJ.e)(this.userContext, this.gameNameWithVariation, this.lobbyName, ZJ, (JJ => OZ.e.isUsingCustomGameTexturePack(JJ)));
          return sJ.joinAdHold = this.joinAdHold, sJ.renderBackend = (0, XZ.e)(JJ.Dh), (0, NZ.c)((() => this.colyClient.joinOrCreateUntil(cJ, eJ, sJ)), cJ)
        }));
        return pJ.j.ph("loadingScreenState", "loadingPage:joiningLobby"), await PJ.then((ZJ => {
          if (this.joinedAt = performance.now(), (0, YZ.w)("wasm_joined", this.joinedAt), this.mS = JJ, this.joinAdHold) {
            const JJ = (0, fZ.q)((() => {
              ZJ.send(sJ.c), (0, YZ.q)(), gZ.c.markJoinAdEnded()
            }));
            ZJ.Jw(JJ), (0, eJ.onGameResetOnce)(JJ)
          }
          const cJ = new gJ(ZJ);
          this.connectionResume = new GZ((JJ => this.colyClient.reconnect(JJ)), (ZJ => {
            JJ.oV(ZJ)
          }), cJ, {
            isLive: () => (0, xJ.c)().client.getMsgHandler() === cJ,
            onDropped: (JJ, ZJ) => {
              (0, dZ.f)(JJ) || this.logUnrecognisedConnectionLoss(JJ, void 0, {
                site: "drop",
                closeReason: null !== ZJ && void 0 !== ZJ ? ZJ : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (JJ, ZJ) => {
              this.onRoomLeft(JJ, ZJ)
            },
            onReconnected: JJ => {
              this.incomingMsgInitialisor.hiJ(JJ), this.checkSendPath = (0, lZ.g)(cJ, JJ, tJ.o)
            },
            onGaveUp: (JJ, ZJ) => {
              this.onResumeGaveUp(JJ, ZJ)
            }
          }), this.connectionResume.attachRoom(ZJ), (0, eJ.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const nJ = cJ.send,
            WJ = cJ.mI,
            PJ = cJ.seJ.send,
            FJ = cJ.seJ.mI,
            iJ = cJ.FiJ;
          this.checkSendPath = (0, lZ.g)(cJ, ZJ, tJ.o);
          const hJ = setInterval((() => {
            nJ === cJ.send && WJ === cJ.mI && PJ === cJ.seJ.send && FJ === cJ.seJ.mI && iJ === cJ.FiJ || Zc(), this.checkSendPath()
          }), 1e4);
          return (0, eJ.onGameResetOnce)((() => {
            clearInterval(hJ)
          })), {
            success: !0,
            successDetails: cJ
          }
        })).catch((ZJ => {
          if (cJ.aborted && ZJ === (0, BZ.e)(cJ)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (ZJ instanceof rZ.d) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: ZJ.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, mZ.e)(ZJ, ZJ.leg)
            }
          };
          JJ.rt(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${ZJ.code}\n`, ZJ);
          const eJ = ZJ.code;
          return eJ === nJ.e.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: nJ.e.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(eJ, ZJ.message, {
                site: "join",
                sinceJoinStart: (0, dZ.d)(performance.now() - WJ),
                ...TZ(ZJ)
              }, oZ(ZJ)),
              rematch: (0, NZ.b)(ZJ),
              gameRefused: (0, yZ.b)(ZJ),
              joinFailure: (0, mZ.e)(ZJ, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(JJ, ZJ, cJ) {
        pJ.j.ph("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new aZ(this.gameNameWithVariation, ZJ.seJ, JJ, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const sJ = ZJ.tiJ();
        this.incomingMsgInitialisor.setupOnMessageListeners(sJ, cJ), (0, eJ.onConnectionToServerReady)(sJ, ZJ), this.joinAdHold && gZ.c.markAdmissionAwaited(), sJ.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(JJ, ZJ) {
        (0, KZ.ft)(new Error("Reconnect failed"), {
          ...(0, kZ.r)(ZJ),
          game: this.gameNameWithVariation
        }), (0, VZ.reportClientError)("disconnect", "Reconnect failed", ZJ.reason), (0, xJ.c)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !JJ,
          canPlayAgain: JJ,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, CZ.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, dZ.d)(performance.now() - this.joinedAt)
      }
      onRoomLeft(JJ, ZJ) {
        var cJ;
        if (JJ === nJ.e.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${JJ}`), JJ === nJ.e.serverUpdating.code) return (0, VZ.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, xJ.c)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.mS.rt(`Kicked from server with code ${JJ}`, new Error);
        const eJ = Object.keys(nJ.e).find((ZJ => nJ.e[ZJ].code === JJ));
        (0, VZ.reportClientError)("disconnect", "Left room", null !== eJ && void 0 !== eJ ? eJ : String(JJ)), UZ.b.leftGame(this.gameNameWithVariation, JJ);
        const sJ = this.onConnectionToServerLost(JJ, void 0, {
          site: "leave",
          closeReason: null !== ZJ && void 0 !== ZJ ? ZJ : "",
          sinceJoined: this.sinceJoined()
        });
        (0, xJ.c)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${sJ.reason}`,
          canReconnect: sJ.canReconnect,
          requiresRefresh: sJ.requiresRefresh,
          automaticallyReconnect: null !== (cJ = sJ.automaticallyReconnect) && void 0 !== cJ && cJ
        }), (0, CZ.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, uZ.B)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, CZ.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(JJ, ZJ, cJ) {
        var eJ;
        let sJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (eJ = ZJ) && void 0 !== eJ && eJ.endsWith(nJ.m) && (this.userContext.invalidateTrafficCode(), ZJ = ZJ.replace(nJ.m, "")), JJ === nJ.e.outdatedVersion.code) return console.error("Outdated client with version ", WJ.d, ", refreshing page"), (0, jJ.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (JJ === nJ.e.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, jJ.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const WJ in nJ.e) {
          const {
            code: cJ,
            text: eJ,
            canReconnect: sJ
          } = nJ.e[WJ];
          if (cJ === JJ) {
            console.log("matched known error", JJ, "leaving game");
            return {
              reason: "" !== eJ ? eJ : ZJ || `Code: ${JJ}`,
              requiresRefresh: !1,
              canReconnect: sJ,
              automaticallyReconnect: cJ === nJ.e.customGameUpdated.code || cJ === nJ.e.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, dZ.e)(JJ) || sJ ? console.warn("Connection lost", JJ, ZJ) : this.logUnrecognisedConnectionLoss(JJ, ZJ, cJ), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${JJ}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: sJ ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(JJ, ZJ, cJ) {
        (0, KZ.ft)(new Error("Unrecognised connection loss"), {
          code: String(JJ),
          cause: null !== ZJ && void 0 !== ZJ ? ZJ : "",
          ...cJ,
          game: this.gameNameWithVariation,
          ...(0, dZ.i)()
        })
      }
    }
  },
  40545: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => rc,
      g: () => oc
    });
    var eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ, HJ, aJ, vJ, zJ, QJ, VJ, GJ, kJ, dJ, MJ, YJ, uJ, OJ, KJ, lJ, NJ, yJ, DJ, BJ, rJ, mJ, fJ, XJ, UJ, TJ, oJ, JZ, ZZ, cZ, eZ, sZ, nZ, WZ, PZ, xZ, FZ, iZ, hZ, SZ, RZ, CZ, tZ, gZ, pZ, qZ, jZ, IZ, wZ, LZ, AZ, bZ, EZ, HZ, aZ, vZ, zZ, QZ, VZ, GZ, kZ, dZ, MZ, YZ, uZ, OZ, KZ, lZ, NZ, yZ, DZ, BZ, rZ, mZ, fZ, XZ, UZ, TZ = cJ(18),
      oZ = cJ(38647),
      Jc = cJ(40552),
      Zc = cJ(40561),
      cc = cJ(10464),
      ec = cJ(638),
      sc = cJ(636),
      nc = cJ(37946);
    let Wc = (eJ = (0, cc.type)("number"), sJ = (0, cc.type)("number"), nJ = (0, cc.type)("number"), WJ = (0, cc.type)("number"), PJ = (0, cc.type)("number"), xJ = (0, cc.type)("number"), FJ = (0, cc.type)("string"), iJ = class extends cc.Schema {
        constructor() {
          super(...arguments), (0, Jc.b)(this, "id", hJ, this), (0, Jc.b)(this, "amount", SJ, this), (0, Jc.b)(this, "x", RJ, this), (0, Jc.b)(this, "y", CJ, this), (0, Jc.b)(this, "z", tJ, this), (0, Jc.b)(this, "size", gJ, this), (0, Jc.b)(this, "attributes", pJ, this)
        }
      }, hJ = (0, Zc.b)(iJ.prototype, "id", [eJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), SJ = (0, Zc.b)(iJ.prototype, "amount", [sJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), RJ = (0, Zc.b)(iJ.prototype, "x", [nJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), CJ = (0, Zc.b)(iJ.prototype, "y", [WJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), tJ = (0, Zc.b)(iJ.prototype, "z", [PJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), gJ = (0, Zc.b)(iJ.prototype, "size", [xJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), pJ = (0, Zc.b)(iJ.prototype, "attributes", [FJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), iJ),
      Pc = (qJ = (0, cc.type)("string"), jJ = (0, cc.type)("string"), IJ = class extends cc.Schema {
        constructor() {
          super(...arguments), (0, Jc.b)(this, "itemName", wJ, this), (0, Jc.b)(this, "enchantmentTier", LJ, this)
        }
      }, wJ = (0, Zc.b)(IJ.prototype, "itemName", [qJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), LJ = (0, Zc.b)(IJ.prototype, "enchantmentTier", [jJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), IJ),
      xc = (AJ = (0, cc.type)("string"), bJ = (0, cc.type)("string"), EJ = (0, cc.type)("number"), HJ = (0, cc.type)("number"), aJ = (0, cc.type)("number"), vJ = (0, cc.type)("float32"), zJ = (0, cc.type)("float32"), QJ = (0, cc.type)("float32"), VJ = (0, cc.type)("string"), GJ = (0, cc.type)(["number"]), kJ = (0, cc.type)("boolean"), dJ = class extends cc.Schema {
        constructor() {
          super(...arguments), (0, Jc.b)(this, "type", MJ, this), (0, Jc.b)(this, "name", YJ, this), (0, Jc.b)(this, "x", uJ, this), (0, Jc.b)(this, "y", OJ, this), (0, Jc.b)(this, "z", KJ, this), (0, Jc.b)(this, "xRotation", lJ, this), (0, Jc.b)(this, "yRotation", NJ, this), (0, Jc.b)(this, "zRotation", yJ, this), (0, Jc.b)(this, "followingEId", DJ, this), (0, Jc.b)(this, "followingOffset", BJ, this), (0, Jc.b)(this, "shouldMatchFollowingEntityRotation", rJ, this)
        }
      }, MJ = (0, Zc.b)(dJ.prototype, "type", [AJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), YJ = (0, Zc.b)(dJ.prototype, "name", [bJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), uJ = (0, Zc.b)(dJ.prototype, "x", [EJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), OJ = (0, Zc.b)(dJ.prototype, "y", [HJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), KJ = (0, Zc.b)(dJ.prototype, "z", [aJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), lJ = (0, Zc.b)(dJ.prototype, "xRotation", [vJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), NJ = (0, Zc.b)(dJ.prototype, "yRotation", [zJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), yJ = (0, Zc.b)(dJ.prototype, "zRotation", [QJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), DJ = (0, Zc.b)(dJ.prototype, "followingEId", [VJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), BJ = (0, Zc.b)(dJ.prototype, "followingOffset", [GJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new cc.ArraySchema(0, 0, 0)
        }
      }), rJ = (0, Zc.b)(dJ.prototype, "shouldMatchFollowingEntityRotation", [kJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), dJ),
      Fc = (mJ = (0, cc.type)("float32"), fJ = (0, cc.type)("float32"), XJ = (0, cc.type)("boolean"), UJ = (0, cc.type)("boolean"), TJ = (0, cc.type)("float32"), oJ = (0, cc.type)("boolean"), JZ = (0, cc.type)("string"), ZZ = (0, cc.type)("string"), cZ = (0, cc.type)("string"), eZ = (0, cc.type)("string"), sZ = (0, cc.type)(["number"]), nZ = (0, cc.type)("number"), WZ = (0, cc.type)({
        map: Pc
      }), PZ = class extends xc {
        constructor() {
          super(...arguments), (0, Jc.b)(this, "scale", xZ, this), (0, Jc.b)(this, "speed", FZ, this), (0, Jc.b)(this, "jumping", iZ, this), (0, Jc.b)(this, "crouching", hZ, this), (0, Jc.b)(this, "cameraPitch", SZ, this), (0, Jc.b)(this, "armSwinging", RZ, this), (0, Jc.b)(this, "heldItemName", CZ, this), (0, Jc.b)(this, "heldItemEnchantmentTier", tZ, this), (0, Jc.b)(this, "pose", gZ, this), (0, Jc.b)(this, "ridingVehicleEId", pZ, this), (0, Jc.b)(this, "meshOffset", qZ, this), (0, Jc.b)(this, "baseRenderHeading", jZ, this), (0, Jc.b)(this, "armour", IZ, this)
        }
      }, xZ = (0, Zc.b)(PZ.prototype, "scale", [mJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), FZ = (0, Zc.b)(PZ.prototype, "speed", [fJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), iZ = (0, Zc.b)(PZ.prototype, "jumping", [XJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), hZ = (0, Zc.b)(PZ.prototype, "crouching", [UJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), SZ = (0, Zc.b)(PZ.prototype, "cameraPitch", [TJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), RZ = (0, Zc.b)(PZ.prototype, "armSwinging", [oJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), CZ = (0, Zc.b)(PZ.prototype, "heldItemName", [JZ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), tZ = (0, Zc.b)(PZ.prototype, "heldItemEnchantmentTier", [ZZ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), gZ = (0, Zc.b)(PZ.prototype, "pose", [cZ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), pZ = (0, Zc.b)(PZ.prototype, "ridingVehicleEId", [eZ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), qZ = (0, Zc.b)(PZ.prototype, "meshOffset", [sZ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new cc.ArraySchema(0, 0, 0)
        }
      }), jZ = (0, Zc.b)(PZ.prototype, "baseRenderHeading", [nZ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), IZ = (0, Zc.b)(PZ.prototype, "armour", [WZ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new cc.MapSchema
        }
      }), PZ),
      ic = (wZ = (0, cc.type)("string"), LZ = (0, cc.type)("string"), AZ = (0, cc.type)("string"), bZ = (0, cc.type)("uint8"), EZ = class extends Fc {
        constructor() {
          super(...arguments), (0, Jc.b)(this, "variation", HZ, this), (0, Jc.b)(this, "ownerDbId", aZ, this), (0, Jc.b)(this, "metaInfo", vZ, this), (0, Jc.b)(this, "aiState", zZ, this)
        }
      }, HZ = (0, Zc.b)(EZ.prototype, "variation", [wZ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), aZ = (0, Zc.b)(EZ.prototype, "ownerDbId", [LZ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), vZ = (0, Zc.b)(EZ.prototype, "metaInfo", [AZ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), zZ = (0, Zc.b)(EZ.prototype, "aiState", [bZ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), EZ);
    QZ = (0, cc.type)("string"), VZ = (0, cc.type)("string"), GZ = (0, cc.type)("string"), kZ = (0, cc.type)("string"), dZ = class extends xc {
      constructor() {
        super(...arguments), (0, Jc.b)(this, "meshKind", MZ, this), (0, Jc.b)(this, "meshOpts", YZ, this), (0, Jc.b)(this, "pose", uZ, this), (0, Jc.b)(this, "leaderboardTop", OZ, this)
      }
    }, MZ = (0, Zc.b)(dZ.prototype, "meshKind", [QZ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), YZ = (0, Zc.b)(dZ.prototype, "meshOpts", [VZ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), uZ = (0, Zc.b)(dZ.prototype, "pose", [GZ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), OZ = (0, Zc.b)(dZ.prototype, "leaderboardTop", [kZ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function hc(JJ) {
      return Object.keys(cc.Metadata.getFields(JJ))
    }
    const Sc = hc(ic);
    for (const Je of ec.t)
      if (!Sc.includes(Je)) throw new Error(`Mob Schema is missing a networked property: "${Je}"`);
    const Rc = hc((KZ = (0, cc.type)("string"), lZ = (0, cc.type)("float32"), NZ = (0, cc.type)("float32"), yZ = (0, cc.type)("float32"), DZ = (0, cc.type)("float32"), BZ = class extends xc {
      constructor() {
        super(...arguments), (0, Jc.b)(this, "soundName", rZ, this), (0, Jc.b)(this, "volume", mZ, this), (0, Jc.b)(this, "refDistance", fZ, this), (0, Jc.b)(this, "maxHearDist", XZ, this), (0, Jc.b)(this, "rate", UZ, this)
      }
    }, rZ = (0, Zc.b)(BZ.prototype, "soundName", [KZ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), mZ = (0, Zc.b)(BZ.prototype, "volume", [lZ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), fZ = (0, Zc.b)(BZ.prototype, "refDistance", [NZ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return nc.f
      }
    }), XZ = (0, Zc.b)(BZ.prototype, "maxHearDist", [yZ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return nc.b
      }
    }), UZ = (0, Zc.b)(BZ.prototype, "rate", [DZ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), BZ));
    for (const Je of sc.g)
      if (!Rc.includes(Je)) throw new Error(`AudioEntity Schema is missing a replicated property: "${Je}"`);
    var Cc = cJ(39933),
      tc = cJ(1266),
      gc = cJ(640),
      pc = cJ(39712),
      qc = cJ(3034),
      jc = cJ(378),
      Ic = cJ(38699),
      wc = cJ(39591),
      Lc = cJ(3198),
      Ac = cJ(38680),
      bc = cJ(39954),
      Ec = cJ(39099),
      Hc = cJ(387),
      ac = cJ.n(Hc),
      vc = cJ(39439),
      zc = cJ(38564),
      Qc = cJ(39564),
      Vc = cJ(39608);
    class Gc {
      constructor(JJ, ZJ) {
        this.bloxd = JJ, this.eId = ZJ, this.mS = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.KC = !1, this.mS = JJ.mS
      }
      initClient(JJ) {
        var ZJ, cJ, eJ;
        this.colyseusEntity = JJ, this.meshKind = JJ.meshKind, this.meshOpts = JJ.meshOpts, this.leaderboardTop = JJ.leaderboardTop, this.mS.aE.add([JJ.x, JJ.y, JJ.z], 1, 1, null, null, !1, !1, this.eId), this.mS.aE.aY(this.eId, "smoothToServerPos");
        const sJ = "Person" === this.meshKind;
        this.mS.aE.aY(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...sJ ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: sJ ? [{
            nodeName: "HeadMesh",
            softTolerance: bc.k,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = TZ.j.subscribe(`otherEntitySettings|${this.eId}|canSee`, (JJ => {
          this.updateHidingMeshMgr()
        }));
        const nJ = () => {
          const JJ = this.mS.aE.UZJ(this.eId);
          if (!JJ) return;
          const ZJ = (0, Ec.j)(this.eId);
          if ("number" === typeof JJ.FY) {
            var cJ, eJ, sJ, nJ;
            const WJ = null === (cJ = (0, Lc.k)("head", null === (sJ = this.getSpec()) || void 0 === sJ || null === (nJ = sJ.opts.textures) || void 0 === nJ ? void 0 : nJ.head)) || void 0 === cJ || null === (eJ = cJ.personModel) || void 0 === eJ ? void 0 : eJ.fullBody;
            return this.mS.Dh.ZY.setPickable(JJ.FY, ZJ && !WJ), void(0, zc.updatePersonAttachmentPickability)(this.mS, this.eId, ZJ)
          }
          const WJ = JJ.mesh;
          if (WJ)
            for (const PJ of [WJ, ...WJ.getChildMeshes(!1)]) "Rg" in PJ && !PJ.name.startsWith("Cape|") && (PJ.Rg = ZJ)
        };
        this.canAttackSub = TZ.j.subscribe(`otherEntitySettings|${this.eId}|canAttack`, nJ), this.interactableSub = TZ.j.subscribe(`otherEntitySettings|${this.eId}|interactable`, nJ), this.overlayColourSub = TZ.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (JJ => {
          this.updateOverlayColour(JJ)
        })), this.opacitySub = TZ.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (JJ => {
          this.updateOpacity(JJ)
        })), this.zIndexSub = TZ.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (JJ => {
          this.updateZIndex(JJ)
        }));
        const WJ = this.mS.fY[this.mS.Yk][this.eId];
        this.updateOverlayColour(null !== (ZJ = null === WJ || void 0 === WJ ? void 0 : WJ.overlayColour) && void 0 !== ZJ ? ZJ : null), this.updateOpacity(null !== (cJ = null === WJ || void 0 === WJ ? void 0 : WJ.opacity) && void 0 !== cJ ? cJ : 1), this.updateZIndex(null !== (eJ = null === WJ || void 0 === WJ ? void 0 : WJ.zIndex) && void 0 !== eJ ? eJ : 0), this.multilineTextBoxSub = (0, Ac.w)(this.mS, this.eId)
      }
      onChangeClient(JJ, ZJ) {
        if ("xRotation" === JJ || "yRotation" === JJ || "zRotation" === JJ)(0, Ac.x)(this.mS, this.eId, JJ, ZJ);
        else if ("pose" === JJ) {
          const JJ = this.mS.aE.ecJ(this.eId);
          JJ && (JJ.pose = ZJ || "standing")
        } else "meshKind" === JJ || "meshOpts" === JJ ? (this[JJ] = ZJ, this.queueMeshRebuild()) : "name" === JJ && "" !== ZJ ? this.updateHidingMeshMgr() : "leaderboardTop" === JJ && (this.leaderboardTop = ZJ, TZ.j.ph(`leaderboardTop|${this.eId}`, ZJ))
      }
      disposeClient() {
        this.KC = !0, this.mS.aE.deleteEntity(this.eId), TZ.j.unsubscribe(this.canSeeSub), TZ.j.unsubscribe(this.canAttackSub), TZ.j.unsubscribe(this.interactableSub), TZ.j.unsubscribe(this.overlayColourSub), TZ.j.unsubscribe(this.opacitySub), TZ.j.unsubscribe(this.zIndexSub), TZ.j.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var JJ, ZJ;
        return {
          canSee: null !== (JJ = null === (ZJ = this.mS.fY[this.mS.Yk][this.eId]) || void 0 === ZJ ? void 0 : ZJ.canSee) && void 0 !== JJ && JJ,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var JJ, ZJ, cJ;
        const {
          mS: eJ
        } = this, {
          aE: sJ
        } = eJ, nJ = this.getCurrentHidingMeshMgrState();
        if ((0, jc.ue)(this.previousHidingMeshManagerState, nJ)) return;
        if (this.previousHidingMeshManagerState = nJ, sJ.vY(this.eId, "hidingMeshManager"), null === (JJ = eJ.fY[eJ.Yk][this.eId]) || void 0 === JJ || !JJ.canSee) return;
        const WJ = this.getSpec();
        if (!WJ) return;
        const {
          type: PJ,
          opts: xJ
        } = WJ;
        "Person" === PJ && (xJ.textures = (0, Lc.o)(xJ.textures)), xJ.eId = this.eId, sJ.aY(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var JJ, ZJ, cJ;
            "Leaderboard" === PJ && (xJ.leaderboardTop = this.leaderboardTop);
            const nJ = this.bloxd.client.meshCreator.getEntityMesh(PJ, xJ, (JJ => {
              var ZJ, cJ;
              if ("number" === typeof JJ) {
                var sJ, nJ, WJ;
                const ZJ = eJ.Dh.ZY;
                ZJ.setEntityId(JJ, this.eId);
                const cJ = "Person" === PJ && (null === (sJ = (0, Lc.k)("head", null === (WJ = xJ.textures) || void 0 === WJ ? void 0 : WJ.head)) || void 0 === sJ || null === (nJ = sJ.personModel) || void 0 === nJ ? void 0 : nJ.fullBody);
                return void ZJ.setPickable(JJ, (0, Ec.j)(this.eId) && !cJ)
              }
              const FJ = JJ;
              for (const PJ of [FJ, ...FJ.getChildMeshes(!1)]) void 0 === PJ.Rg || PJ.name.startsWith("Cape|") || (PJ.Rg = (0, Ec.j)(this.eId), PJ.metadata ??= new eJ.Dh.Cg, PJ.metadata.eId = this.eId);
              this.updateOpacity(null !== (ZJ = null === (cJ = eJ.fY[eJ.Yk][this.eId]) || void 0 === cJ ? void 0 : cJ.opacity) && void 0 !== ZJ ? ZJ : 1)
            }));
            if (!nJ) return;
            const {
              FY: WJ,
              mesh: FJ,
              meshOffset: iJ,
              nameYOffset: hJ,
              modelLoaded: SJ
            } = nJ;
            null === SJ || void 0 === SJ || SJ.then((() => {
              var JJ;
              (null === (JJ = sJ.UZJ(this.eId)) || void 0 === JJ ? void 0 : JJ.mesh) === FJ && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const RJ = null === WJ ? null : eJ.Dh.ZY.weJ(WJ, 0);
            if (sJ.aY(this.eId, sJ.names.mesh, {
                FY: WJ,
                FeJ: RJ,
                mesh: FJ,
                OPJ: !1,
                KPJ: "Leaderboard" !== PJ,
                offset: iJ.slice(),
                uPJ: "ParticleEmitter" === PJ && xJ.followTargetMeshOffset ? JJ => {
                  var ZJ;
                  ac().copy(JJ, iJ);
                  const cJ = null === (ZJ = sJ.ucJ(this.eId)) || void 0 === ZJ ? void 0 : ZJ.kC,
                    eJ = void 0 === cJ ? null : sJ.ecJ(cJ);
                  if (eJ) {
                    var nJ, WJ;
                    const ZJ = this.bloxd.getEntityHeading(null !== (nJ = eJ.ridingVehicleEId) && void 0 !== nJ ? nJ : cJ, !0),
                      sJ = Math.sin(ZJ),
                      PJ = Math.cos(ZJ);
                    JJ[0] += eJ.meshOffset[0] * PJ + eJ.meshOffset[2] * sJ, JJ[1] += eJ.meshOffset[1], JJ[2] += eJ.meshOffset[2] * PJ - eJ.meshOffset[0] * sJ;
                    const xJ = null !== (WJ = eJ.ridingVehicleEId) && void 0 !== WJ ? WJ : null;
                    null !== xJ && (0, Vc.e)(this.mS, xJ, JJ)
                  }
                } : null
              }), "Person" === PJ) {
              var CJ, tJ, gJ, pJ;
              sJ.aY(this.eId, sJ.names.meshAttachments, {
                personFullBody: null !== (CJ = null === (tJ = (0, Lc.k)("head", null === (pJ = xJ.textures) || void 0 === pJ ? void 0 : pJ.head)) || void 0 === tJ || null === (gJ = tJ.personModel) || void 0 === gJ ? void 0 : gJ.fullBody) && void 0 !== CJ && CJ
              });
              for (const JJ of tc.p) {
                var qJ, jJ, IJ;
                const ZJ = null === (qJ = xJ.textures) || void 0 === qJ ? void 0 : qJ[JJ];
                ZJ && null !== (jJ = (0, Lc.k)(JJ, ZJ)) && void 0 !== jJ && null !== (IJ = jJ.attachments) && void 0 !== IJ && IJ.length && wc.b.Player.meshApi.updatePlayerCosmetic(this.eId, WJ, JJ, ZJ)
              }
              sJ.aY(this.eId, sJ.names.moveState), sJ.aY(this.eId, "updateWalkingState", {
                FY: WJ,
                FeJ: RJ,
                walkingLegSwingDuration: bc.s
              }), sJ.aY(this.eId, "humanoidMesh", {
                FY: WJ,
                FeJ: RJ,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), sJ.aY(this.eId, "animator", {
                FY: WJ,
                FeJ: RJ,
                modelLifeformType: "Player"
              }), Qc.f.hasAnimation("Person") && sJ.aY(this.eId, "rigAnimation", {
                target: "Person",
                FY: WJ
              }), sJ.ecJ(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === PJ && null !== WJ) {
              sJ.aY(this.eId, "animator", {
                FY: WJ,
                FeJ: RJ,
                modelLifeformType: null
              });
              const JJ = (0, pc.r)(xJ.blockName);
              null !== JJ && sJ.aY(this.eId, "rigAnimation", {
                target: JJ,
                FY: WJ
              })
            }
            sJ.xxJ(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: hJ
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === xJ.autoRotate && (sJ.vY(this.eId, "meshRotation"), sJ.aY(this.eId, "autoRotate"));
            const {
              lineToEId: wJ
            } = xJ;
            (0, gc.G)(wJ) || sJ.aY(this.eId, "lineToEntity", {
              lineToEId: wJ
            });
            const LJ = eJ.fY[eJ.Yk][this.eId];
            this.updateOverlayColour(null !== (JJ = null === LJ || void 0 === LJ ? void 0 : LJ.overlayColour) && void 0 !== JJ ? JJ : null), this.updateOpacity(null !== (ZJ = null === LJ || void 0 === LJ ? void 0 : LJ.opacity) && void 0 !== ZJ ? ZJ : 1), this.updateZIndex(null !== (cJ = null === LJ || void 0 === LJ ? void 0 : LJ.zIndex) && void 0 !== cJ ? cJ : 0)
          },
          removeMeshComponent: () => {
            "Person" !== PJ && "BloxdBlock" !== PJ || sJ.vY(this.eId, "rigAnimation"), sJ.vY(this.eId, sJ.names.mesh), sJ.wZJ(this.eId, sJ.names.meshAttachments) && sJ.vY(this.eId, sJ.names.meshAttachments), sJ.vY(this.eId, "entityName"), sJ.vY(this.eId, "autoRotate"), sJ.vY(this.eId, "lineToEntity"), "Person" === PJ ? (sJ.vY(this.eId, sJ.names.moveState), sJ.vY(this.eId, "updateWalkingState"), sJ.vY(this.eId, "humanoidMesh"), sJ.vY(this.eId, "animator")) : "BloxdBlock" === PJ && sJ.vY(this.eId, "animator")
          },
          hideDist: null !== (ZJ = xJ.hideDist) && void 0 !== ZJ ? ZJ : 80,
          movingHideDist: null !== (cJ = xJ.hideDist) && void 0 !== cJ ? cJ : 120,
          displayOutsideLoadedChunk: xJ.hideDist > 100,
          immediatelyUpdate: !0,
          Ch: "BloxdBlock" === PJ ? xJ.blockName : PJ
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.KC || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, qc.j)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(JJ) {
        var ZJ, cJ;
        if ("Person" !== this.meshKind) return;
        let eJ = new Ic.b(0, 0, 0, 0);
        if (null !== JJ) {
          const ZJ = (0, jc.X)(JJ);
          eJ = new Ic.b(ZJ[0] / 255, ZJ[1] / 255, ZJ[2] / 255, .5)
        }
        const sJ = null !== (ZJ = null === (cJ = this.mS.aE.UZJ(this.eId)) || void 0 === cJ ? void 0 : cJ.FY) && void 0 !== ZJ ? ZJ : null;
        null !== sJ && wc.b.Player.meshApi.updateMeshOverlayColour(sJ, eJ)
      }
      updateZIndex(JJ) {
        var ZJ;
        if ("Person" !== this.meshKind) return;
        const cJ = null === (ZJ = this.mS.aE.UZJ(this.eId)) || void 0 === ZJ ? void 0 : ZJ.FY;
        "number" === typeof cJ && this.mS.Dh.ZY.setRenderingGroupId(cJ, JJ)
      }
      updateOpacity(JJ) {
        const ZJ = this.mS.aE.UZJ(this.eId);
        ZJ && ("number" !== typeof ZJ.FY ? ZJ.mesh && "ParticleEmitter" !== this.meshKind && (0, vc.h)(ZJ.mesh, JJ) : wc.b.Player.meshApi.updateMeshOpacity(ZJ.FY, JJ))
      }
    }
    var kc = cJ(40548);
    class dc {
      constructor(JJ, ZJ) {
        this.eId = ZJ, this.mS = void 0, this.schema = void 0, this.mS = JJ.mS
      }
      initClient(JJ) {
        this.schema = JJ, this.mS.aE.add([JJ.x, JJ.y, JJ.z], .1, .1, null, null, !1, !1, this.eId), this.mS.aE.aY(this.eId, "smoothToServerPos"), kc.e.add(this.eId, this.copyOpts())
      }
      onChangeClient(JJ) {
        sc.g.includes(JJ) && kc.e.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        kc.e.remove(this.eId), this.mS.aE.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: JJ,
          volume: ZJ,
          refDistance: cJ,
          maxHearDist: eJ,
          rate: sJ
        } = this.schema;
        return {
          soundName: JJ,
          volume: ZJ,
          refDistance: cJ,
          maxHearDist: eJ,
          rate: sJ
        }
      }
    }
    var Mc = cJ(2376),
      Yc = cJ(37909),
      uc = cJ(7537),
      Oc = cJ(39285),
      Kc = cJ(2396),
      lc = cJ(39639),
      Nc = cJ(10422),
      yc = cJ(39970),
      Dc = cJ(39253),
      Bc = cJ(1911);
    class rc {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.seJ = JJ, this.mS = ZJ, this.setupBudgetMs = cJ, this.now = eJ, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.KC = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.xI = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const JJ of this.promotedSetups) {
            this.promotedSetups.delete(JJ);
            const ZJ = this.queuedSetups.get(JJ);
            ZJ && (this.queuedSetups.delete(JJ), this.timedSetup(ZJ, JJ))
          }
        }, this.createStateCallbacks = (0, Nc.getStateCallbacks)(JJ), this.roomStateCallbacks = this.createStateCallbacks(JJ.state), this.roomState = JJ.state, this.setupBudgetLeftMs = cJ, this.lastRefillMs = eJ()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.seJ.onStateChange(this.setUpPromoted), this.mS.on("beforeInputs", this.onFrame), this.mS.on("rh", this.xI)
      }
      setUpQueuedEntities(JJ) {
        var ZJ;
        if ((null === (ZJ = (0, Kc.c)().client.getMsgHandler()) || void 0 === ZJ ? void 0 : ZJ.seJ) !== this.seJ) return this.mS.off("beforeInputs", this.onFrame), this.mS.off("rh", this.xI), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (JJ && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (ac().copy(mc, this.mS.aE.vI(this.mS.Yk)); this.setupBudgetLeftMs > 0;) {
            const JJ = this.nearestQueued(mc);
            if (null === JJ) return;
            this.setUpIfQueued(JJ), this.setUpPromoted()
          }
      }
      nearestQueued(JJ) {
        let ZJ = null,
          cJ = 1 / 0;
        return this.queuedSetups.forEach(((eJ, sJ) => {
          const nJ = function(JJ, ZJ) {
            return (ZJ.x - JJ[0]) ** 2 + (ZJ.y - JJ[1]) ** 2 + (ZJ.z - JJ[2]) ** 2
          }(JJ, eJ);
          (null === ZJ || nJ < cJ) && (ZJ = sJ, cJ = nJ)
        })), ZJ
      }
      setUpOrQueue(JJ, ZJ) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(JJ, ZJ) ? this.timedSetup(JJ, ZJ) : this.queuedSetups.set(ZJ, JJ)
      }
      mustSetUpNow(JJ, ZJ) {
        const cJ = this.mS.Vk;
        if (ZJ === cJ) return !0;
        const eJ = this.roomState.entities.get(cJ);
        return !(!eJ || eJ.ridingVehicleEId !== ZJ && eJ.followingEId !== ZJ) || (fc(JJ.type) === Cc.d || (0, Kc.c)().getFollowingEntities(ZJ).length > 0)
      }
      setUpIfQueued(JJ) {
        const ZJ = this.queuedSetups.get(JJ);
        ZJ && (this.queuedSetups.delete(JJ), this.timedSetup(ZJ, JJ))
      }
      promoteIfQueued(JJ) {
        null !== JJ && this.queuedSetups.has(JJ) && this.promotedSetups.add(JJ)
      }
      timedSetup(JJ, ZJ) {
        const cJ = this.now();
        this.setupEntity(JJ, ZJ), this.setupBudgetLeftMs -= this.now() - cJ
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.qE(((JJ, ZJ) => {
          this.mS.Vk ? this.setUpOrQueue(JJ, ZJ) : this.deferEntitySetupUntilInitInfo(JJ, ZJ)
        })), this.roomStateCallbacks.entities.wG(((JJ, ZJ) => {
          const cJ = this.deferredSetups.get(ZJ);
          cJ && (TZ.j.unsubscribe(cJ), this.deferredSetups.delete(ZJ)), this.queuedSetups.delete(ZJ), this.detach(ZJ), (0, Kc.c)().client.disposeEntity(ZJ)
        }))
      }
      deferEntitySetupUntilInitInfo(JJ, ZJ) {
        const cJ = TZ.j.Fq("initInfoReceived", (() => {
          this.deferredSetups.delete(ZJ), this.setUpOrQueue(JJ, ZJ)
        }));
        this.deferredSetups.set(ZJ, cJ), (0, Mc.onGameResetOnce)((() => {
          this.deferredSetups.get(ZJ) === cJ && (TZ.j.unsubscribe(cJ), this.deferredSetups.delete(ZJ)), (0, Kc.c)().updatePositionAndPhysics(this.mS.Yk, {
            type: uc.o.DEFAULT,
            tier: null
          }, !0), (0, Kc.c)().takeHeldPlayerBodySize(this.mS.Yk);
          const JJ = this.mS.aE.YZJ(this.mS.Yk);
          JJ && (JJ.movementType = uc.k.NORMAL)
        }))
      }
      setupEntity(JJ, ZJ) {
        const cJ = ZJ === this.mS.Vk;
        if (cJ)(0, Kc.c)().client.BX(this.mS.Yk, null, null);
        else {
          const {
            type: cJ
          } = JJ, eJ = fc(cJ);
          if (void 0 === eJ) return void
          function(JJ, ZJ) {
            const cJ = String(JJ);
            if (Xc.has(cJ)) return;
            Xc.add(cJ);
            const eJ = cJ.length > 80 ? `${cJ.slice(0,80)}...` : cJ,
              sJ = `No client handler for entity type ${JSON.stringify(eJ)}, so entity ${ZJ} is not set up`;
            console.warn(sJ), (0, Bc.reportClientError)("uncaught", sJ, "unknown_entity_type")
          }(cJ, ZJ);
          (0, Kc.c)().client.BX(ZJ, JJ, new eJ((0, Kc.c)(), ZJ, cJ))
        }
        const eJ = this.createStateCallbacks(JJ);
        if (cJ) return this.setupMapSchemaCallbacks(ZJ, JJ, eJ, "armour"), this.setupScalarField(ZJ, JJ, eJ, "scale"), this.setupScalarField(ZJ, JJ, eJ, "ridingVehicleEId"), this.setupScalarField(ZJ, JJ, eJ, "followingEId"), this.setupScalarField(ZJ, JJ, eJ, "followingOffset"), void this.setupScalarField(ZJ, JJ, eJ, "shouldMatchFollowingEntityRotation");
        for (const sJ of hc(JJ.constructor)) JJ[sJ] instanceof cc.MapSchema ? this.setupMapSchemaCallbacks(ZJ, JJ, eJ, sJ) : this.setupScalarField(ZJ, JJ, eJ, sJ)
      }
      setupMapSchemaCallbacks(JJ, ZJ, cJ, eJ) {
        const sJ = cJ[eJ],
          nJ = new Map;
        sJ.qE(((cJ, sJ) => {
          if (this.onEntityFieldChange(JJ, ZJ, eJ, {
              key: sJ,
              value: cJ
            }), !(cJ instanceof cc.Schema)) return;
          const WJ = this.createStateCallbacks(cJ),
            PJ = [];
          for (const nJ of hc(cJ.constructor)) PJ.push(this.listenForFutureChanges(WJ, nJ, (() => {
            this.onEntityFieldChange(JJ, ZJ, eJ, {
              key: sJ,
              value: cJ
            })
          })));
          nJ.set(sJ, (() => {
            for (const JJ of PJ) JJ()
          }))
        })), sJ.wG(((cJ, sJ) => {
          var WJ;
          null === (WJ = nJ.get(sJ)) || void 0 === WJ || WJ(), nJ.delete(sJ), this.onEntityFieldChange(JJ, ZJ, eJ, {
            key: sJ,
            value: null
          })
        })), this.addDetacher(JJ, (() => {
          for (const JJ of nJ.values()) JJ();
          nJ.clear()
        }))
      }
      setupScalarField(JJ, ZJ, cJ, eJ) {
        this.onEntityFieldChange(JJ, ZJ, eJ, ZJ[eJ]);
        const sJ = this.listenForFutureChanges(cJ, eJ, (cJ => {
          this.onEntityFieldChange(JJ, ZJ, eJ, cJ)
        }));
        this.addDetacher(JJ, sJ)
      }
      addDetacher(JJ, ZJ) {
        let cJ = this.detachers.get(JJ);
        cJ || (cJ = [], this.detachers.set(JJ, cJ)), cJ.push(ZJ)
      }
      detach(JJ) {
        for (const cJ of null !== (ZJ = this.detachers.get(JJ)) && void 0 !== ZJ ? ZJ : []) {
          var ZJ;
          cJ()
        }
        this.detachers.delete(JJ)
      }
      listenForFutureChanges(JJ, ZJ, cJ) {
        return JJ.listen(ZJ, cJ, !1)
      }
      onEntityFieldChange(JJ, ZJ, cJ, eJ) {
        switch (cJ) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(eJ);
            const ZJ = this.mS.aE.ecJ((0, Yc.d)(JJ));
            ZJ && (ZJ.ridingVehicleEId = eJ);
            break
          }
          case "armour":
            this.handleArmourChange(JJ, eJ);
            break;
          case "followingEId":
            this.promoteIfQueued(eJ), this.handleFollowingEIdChange(JJ, ZJ, eJ);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(JJ, cJ, eJ);
            break;
          case "scale":
            this.handleScaleChange(JJ, eJ);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(JJ, eJ);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(JJ, eJ);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(JJ, eJ);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(JJ, cJ, eJ)
        }(0, Kc.c)().client.updateEntityField(JJ, cJ, eJ)
      }
      handleArmourChange(JJ, ZJ) {
        var cJ, eJ;
        const {
          key: sJ,
          value: nJ
        } = ZJ;
        (0, wc.t)(JJ, sJ, null !== (cJ = null === nJ || void 0 === nJ ? void 0 : nJ.itemName) && void 0 !== cJ ? cJ : null, null !== (eJ = null === nJ || void 0 === nJ ? void 0 : nJ.enchantmentTier) && void 0 !== eJ ? eJ : null)
      }
      handleFollowingEIdChange(JJ, ZJ, cJ) {
        const eJ = (0, Yc.d)(JJ),
          sJ = eJ === this.mS.Yk;
        if (this.mS.aE.vY(eJ, this.mS.aE.names.pE), cJ) this.mS.aE.vY(eJ, "smoothToServerPos"), this.mS.aE.aY(eJ, this.mS.aE.names.pE, {
          kC: (0, Yc.d)(cJ),
          offset: Array.from(ZJ.followingOffset),
          OcJ: ZJ.shouldMatchFollowingEntityRotation,
          ycJ: !0,
          DcJ: (JJ, eJ) => {
            if (ac().copy(JJ, ZJ.followingOffset), ZJ.ridingVehicleEId === cJ) {
              const ZJ = (0, Yc.d)(cJ),
                sJ = (0, Kc.c)().getEntityHeading(ZJ, eJ);
              ac().Hg(JJ, JJ, ac().ZERO, sJ)
            }
          }
        });
        else if (!sJ) {
          this.mS.aE.wZJ(eJ, "smoothToServerPos") || this.mS.aE.aY(eJ, "smoothToServerPos");
          const JJ = this.mS.aE.getState(eJ, "smoothToServerPos"),
            ZJ = this.mS.aE.WU(eJ).position;
          (0, Dc.setServerPosition)(JJ, ZJ[0], ZJ[1], ZJ[2])
        }
      }
      handleRotationChange(JJ, ZJ, cJ) {
        const eJ = "xRotation" === ZJ ? 0 : "yRotation" === ZJ ? 1 : 2;
        for (const sJ of (0, Kc.c)().getFollowingEntities(JJ)) {
          const JJ = this.mS.aE.getState(sJ, "meshRotation"),
            ZJ = this.mS.aE.ucJ(sJ);
          JJ && ZJ.OcJ && (JJ.serverSetRotation[eJ] = cJ)
        }
      }
      handleScaleChange(JJ, ZJ) {
        const cJ = (0, Yc.d)(JJ);
        if (TZ.j.ph(`entityScale|${cJ}`, ZJ), cJ === this.mS.Yk) {
          var eJ;
          (0, Kc.c)().removeFromEyeHeightCache(cJ);
          const JJ = this.mS.aE.YZJ(this.mS.Yk),
            ZJ = null !== (eJ = null === JJ || void 0 === JJ ? void 0 : JJ.physicsState) && void 0 !== eJ ? eJ : {
              type: uc.o.DEFAULT,
              tier: null
            };
          return void(0, Kc.c)().updatePositionAndPhysics(this.mS.Yk, ZJ, !1)
        }
        const sJ = (0, Kc.c)().getLifeformType(cJ);
        if (null === sJ) return;
        const {
          physicsBodyWidth: nJ,
          physicsBodyHeight: WJ
        } = (0, yc.h)(ZJ, sJ);
        this.mS.aE.McJ(cJ, nJ, WJ, nJ)
      }
      handleBaseRenderHeadingChange(JJ, ZJ) {
        const cJ = this.mS.aE.getState(JJ, "meshRotation");
        cJ && (cJ.baseRenderRotation[1] = ZJ);
        for (const eJ of (0, Kc.c)().getFollowingEntities(JJ)) {
          const JJ = this.mS.aE.getState(eJ, "meshRotation"),
            cJ = this.mS.aE.ucJ(eJ);
          JJ && cJ.OcJ && (JJ.baseRenderRotation[1] = ZJ)
        }
      }
      handleFollowingOffsetChange(JJ, ZJ) {
        const cJ = this.mS.aE.ucJ((0, Yc.d)(JJ));
        if (cJ && cJ.offset) {
          const JJ = ZJ ? Array.from(ZJ) : ac().ZERO;
          cJ.offset[0] = JJ[0], cJ.offset[1] = JJ[1], cJ.offset[2] = JJ[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(JJ, ZJ) {
        const cJ = this.mS.aE.ucJ((0, Yc.d)(JJ));
        cJ && (cJ.OcJ = null === ZJ || void 0 === ZJ || ZJ)
      }
      handlePositionChange(JJ, ZJ, cJ) {
        if (this.mS.aE.wZJ(JJ, "smoothToServerPos")) {
          const eJ = this.mS.aE.getState(JJ, "smoothToServerPos");
          (0, Dc.setServerPositionAxis)(eJ, Uc[ZJ], cJ)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.qE(((JJ, ZJ) => {
          this.allItems[ZJ] = JJ, (0, Oc.k)(this.mS, ZJ, [JJ.x, JJ.y, JJ.z], JJ.id, {
            amount: JJ.amount,
            attributes: JSON.parse(JJ.attributes),
            bs: (0, oZ.d)(this.mS).cantPickUpItem(ZJ),
            size: JJ.size,
            predictedAt: (0, Kc.c)().client.itemDropPrediction.onServerItemAdded(ZJ)
          });
          const cJ = this.createStateCallbacks(JJ);
          for (const eJ of hc(Wc)) this.onItemFieldChange(ZJ, eJ, JJ[eJ]), this.addDetacher(ZJ, this.listenForFutureChanges(cJ, eJ, (JJ => {
            this.onItemFieldChange(ZJ, eJ, JJ)
          })))
        })), this.roomStateCallbacks.items.wG(((JJ, ZJ) => {
          delete this.allItems[ZJ], this.detach(ZJ), (0, Kc.c)().client.itemDropPrediction.onServerItemRemoved(ZJ), this.mS.aE.wZJ(ZJ, this.mS.aE.names.itemState) && this.mS.aE.deleteEntity(ZJ), (0, oZ.d)(this.mS).disposeEntity(ZJ)
        }))
      }
      onItemFieldChange(JJ, ZJ, cJ) {
        if (ZJ in Uc) {
          if (this.mS.aE.wZJ(JJ, "itemState")) {
            const eJ = this.mS.aE.getState(JJ, "smoothToServerPos");
            (0, Dc.setServerPositionAxis)(eJ, Uc[ZJ], cJ), (0, Kc.c)().client.itemDropPrediction.onServerItemMoved(JJ)
          }
          return
        }
        if (!this.mS.aE.wZJ(JJ, "itemState")) return;
        const eJ = this.mS.aE.getState(JJ, "itemState");
        "amount" === ZJ && cJ !== eJ.amount && (eJ.creationTime = Date.now()), eJ[ZJ] = "attributes" === ZJ ? JSON.parse(cJ) : cJ
      }
      dispose() {
        if (!this.KC) {
          this.KC = !0, this.mS.off("beforeInputs", this.onFrame), this.mS.off("rh", this.xI), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const JJ of this.deferredSetups.values()) TZ.j.unsubscribe(JJ);
          this.deferredSetups.clear(), this.mS.aE.vY(this.mS.Yk, this.mS.aE.names.pE);
          for (const JJ in this.allItems) this.mS.aE.deleteEntity(JJ), delete this.allItems[JJ];
          for (const JJ of [...this.detachers.keys()]) this.detach(JJ);
          (0, oZ.d)(this.mS).clear();
          for (const JJ of (0, Kc.c)().client.iterateEntityIds())(0, Kc.c)().client.disposeEntity(JJ)
        }
      }
    }
    const mc = [0, 0, 0];

    function fc(JJ) {
      if ("string" !== typeof JJ) return;
      const ZJ = JJ.indexOf("|"),
        cJ = -1 === ZJ ? JJ : JJ.slice(0, ZJ),
        eJ = oc();
      return Object.hasOwn(eJ, cJ) ? eJ[cJ] : void 0
    }
    const Xc = new Set;
    const Uc = {
      x: 0,
      y: 1,
      z: 2
    };
    let Tc = null;

    function oc() {
      return null !== Tc || (Tc = {
        ...Object.fromEntries(sc.i.map((JJ => {
          const {
            Ch: ZJ
          } = (0, lc.c)(JJ);
          return [JJ, ZJ]
        }))),
        Pebble: Cc.d,
        Snowball: Cc.d,
        "Snowball Launcher": Cc.d,
        "Reinforced Pebble": Cc.d,
        Bullet: Cc.d,
        "Reinforced Ball": Cc.d,
        Ball: Cc.d,
        Mango: Cc.d,
        "Moonstone Orb": Cc.d,
        ...Object.fromEntries(ec.x.map((JJ => [(0, jc.lc)(JJ), Cc.d]))),
        Arrow: Cc.d,
        "Arrow of Speed": Cc.d,
        "Arrow of Poison": Cc.d,
        "Arrow of Slowness": Cc.d,
        "Arrow of Weakness": Cc.d,
        "Arrow of Knockback": Cc.d,
        "Arrow of Strength": Cc.d,
        "Arrow of Invisibility": Cc.d,
        "Arrow of Jumping": Cc.d,
        "Arrow of Defense": Cc.d,
        "Arrow of Instant Healing": Cc.d,
        "Arrow of Instant Damage": Cc.d,
        "Arrow of Regeneration": Cc.d,
        "Arrow of Haste": Cc.d,
        "Arrow of Shield": Cc.d,
        "Arrow of Double Jump": Cc.d,
        "Arrow of Heat Resistance": Cc.d,
        "Arrow of X-Ray Vision": Cc.d,
        "Arrow of Mining Yield": Cc.d,
        "Arrow of Brain Rot": Cc.d,
        "Arrow of Milk": Cc.d,
        Fireball: Cc.d,
        "Bouncy Bomb": Cc.d,
        RPG: Cc.d,
        "Obby RPG": Cc.d,
        "Super RPG": Cc.d,
        "Grenade Launcher": Cc.d,
        Iceball: Cc.d,
        Coconut: Cc.d,
        "Splash Speed Potion": Cc.d,
        "Splash Defense Potion": Cc.d,
        "Splash Strength Potion": Cc.d,
        "Splash Invisibility Potion": Cc.d,
        "Splash Jump Potion": Cc.d,
        "Splash Knockback Potion": Cc.d,
        "Splash Poison Potion": Cc.d,
        "Splash Speed Potion II": Cc.d,
        "Splash Defense Potion II": Cc.d,
        "Splash Strength Potion II": Cc.d,
        "Splash Jump Potion II": Cc.d,
        "Splash Knockback Potion II": Cc.d,
        "Splash Poison Potion II": Cc.d,
        "Splash Slowness Potion": Cc.d,
        "Splash Slowness Potion II": Cc.d,
        "Splash Weakness Potion": Cc.d,
        "Splash Weakness Potion II": Cc.d,
        "Splash Milk Potion": Cc.d,
        "Splash Instant Damage Potion": Cc.d,
        "Splash Instant Damage Potion II": Cc.d,
        "Splash Instant Healing Potion": Cc.d,
        "Splash Instant Healing Potion II": Cc.d,
        "Splash Regeneration Potion": Cc.d,
        "Splash Regeneration Potion II": Cc.d,
        "Splash Haste Potion": Cc.d,
        "Splash Haste Potion II": Cc.d,
        "Splash Shield Potion": Cc.d,
        "Splash Shield Potion II": Cc.d,
        "Splash Double Jump Potion": Cc.d,
        "Splash Heat Resistance Potion": Cc.d,
        "Splash X-Ray Vision Potion": Cc.d,
        "Splash Mining Yield Potion": Cc.d,
        "Splash Mining Yield Potion II": Cc.d,
        "Splash Brain Rot Potion": Cc.d,
        "Yellow Paintball Gun": Cc.d,
        "White Paintball Gun": Cc.d,
        "Red Paintball Gun": Cc.d,
        "Purple Paintball Gun": Cc.d,
        "Pink Paintball Gun": Cc.d,
        "Orange Paintball Gun": Cc.d,
        "Magenta Paintball Gun": Cc.d,
        "Lime Paintball Gun": Cc.d,
        "Light Gray Paintball Gun": Cc.d,
        "Light Blue Paintball Gun": Cc.d,
        "Green Paintball Gun": Cc.d,
        "Gray Paintball Gun": Cc.d,
        "Cyan Paintball Gun": Cc.d,
        "Brown Paintball Gun": Cc.d,
        "Blue Paintball Gun": Cc.d,
        "Black Paintball Gun": Cc.d,
        "Yellow Heavy Paintball Gun": Cc.d,
        "White Heavy Paintball Gun": Cc.d,
        "Red Heavy Paintball Gun": Cc.d,
        "Purple Heavy Paintball Gun": Cc.d,
        "Pink Heavy Paintball Gun": Cc.d,
        "Orange Heavy Paintball Gun": Cc.d,
        "Magenta Heavy Paintball Gun": Cc.d,
        "Lime Heavy Paintball Gun": Cc.d,
        "Light Gray Heavy Paintball Gun": Cc.d,
        "Light Blue Heavy Paintball Gun": Cc.d,
        "Green Heavy Paintball Gun": Cc.d,
        "Gray Heavy Paintball Gun": Cc.d,
        "Cyan Heavy Paintball Gun": Cc.d,
        "Brown Heavy Paintball Gun": Cc.d,
        "Blue Heavy Paintball Gun": Cc.d,
        "Black Heavy Paintball Gun": Cc.d,
        "Toxin Ball": Cc.d,
        "Splash Aura XP Potion": Cc.d,
        "Splash Aura XP Potion II": Cc.d,
        "Arrow of Aura XP": Cc.d,
        Firecracker: Cc.d,
        "Rainbow Firecracker": Cc.d,
        "White Firecracker": Cc.d,
        "Orange Firecracker": Cc.d,
        "Magenta Firecracker": Cc.d,
        "Light Blue Firecracker": Cc.d,
        "Yellow Firecracker": Cc.d,
        "Lime Firecracker": Cc.d,
        "Pink Firecracker": Cc.d,
        "Gray Firecracker": Cc.d,
        "Light Gray Firecracker": Cc.d,
        "Cyan Firecracker": Cc.d,
        "Purple Firecracker": Cc.d,
        "Blue Firecracker": Cc.d,
        "Brown Firecracker": Cc.d,
        "Green Firecracker": Cc.d,
        "Red Firecracker": Cc.d,
        "Black Firecracker": Cc.d,
        "Firecracker Pebble": Cc.d,
        "Rainbow Firecracker Pebble": Cc.d,
        "White Firecracker Pebble": Cc.d,
        "Orange Firecracker Pebble": Cc.d,
        "Magenta Firecracker Pebble": Cc.d,
        "Light Blue Firecracker Pebble": Cc.d,
        "Yellow Firecracker Pebble": Cc.d,
        "Lime Firecracker Pebble": Cc.d,
        "Pink Firecracker Pebble": Cc.d,
        "Gray Firecracker Pebble": Cc.d,
        "Light Gray Firecracker Pebble": Cc.d,
        "Cyan Firecracker Pebble": Cc.d,
        "Purple Firecracker Pebble": Cc.d,
        "Blue Firecracker Pebble": Cc.d,
        "Brown Firecracker Pebble": Cc.d,
        "Green Firecracker Pebble": Cc.d,
        "Red Firecracker Pebble": Cc.d,
        "Black Firecracker Pebble": Cc.d,
        "Blinding Pebble": Cc.d,
        Poop: Cc.d,
        "Wood Boomerang": Cc.d,
        "Stone Boomerang": Cc.d,
        "Iron Boomerang": Cc.d,
        "Gold Boomerang": Cc.d,
        "Diamond Boomerang": Cc.d,
        "Amethite Boomerang": Cc.d,
        "Magmasteel Boomerang": Cc.d,
        "Rubellite Boomerang": Cc.d,
        "Serpentite Boomerang": Cc.d,
        "Moonstone Boomerang": Cc.d,
        "67 Base Projectile": Cc.d,
        "67 Boosted Projectile": Cc.d,
        "Capitano Grenade": Cc.d,
        "Scatter Pellet": Cc.d,
        "Lucky Bomb": Cc.d,
        "Unlucky Bomb": Cc.d,
        "Swap Orb": Cc.d,
        Mesh: Gc,
        AudioEntity: dc
      }), Tc
    }
  },
  40590: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      i: () => WJ
    });
    var eJ = cJ(640),
      sJ = cJ(39228);
    const nJ = 4e4;
    class WJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = JJ, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(JJ, ZJ, cJ) {
        const nJ = (0, eJ.Q)(JJ),
          WJ = (0, eJ.Q)(ZJ),
          PJ = (0, eJ.Q)(cJ),
          xJ = this.now();
        if (nJ !== this.lastChunkX || WJ !== this.lastChunkY || PJ !== this.lastChunkZ) {
          this.lastChunkX = nJ, this.lastChunkY = WJ, this.lastChunkZ = PJ, this.lastChunkId = (0, sJ.c)(nJ, WJ, PJ), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, xJ);
          for (const [JJ, ZJ] of this.editedAt) {
            if (ZJ >= xJ - 3e5) break;
            this.editedAt.delete(JJ)
          }
        } else this.editedAt.set(this.lastChunkId, xJ)
      }
      chunksEditedSince(JJ) {
        const ZJ = [];
        for (const [cJ, eJ] of this.editedAt) eJ >= JJ && ZJ.push(cJ);
        return ZJ
      }
    }
  },
  40651: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => CZ,
      i: () => yZ,
      k: () => kZ,
      l: () => DZ
    });
    var eJ = cJ(2376),
      sJ = cJ(10069),
      nJ = cJ(38213),
      WJ = cJ(38219),
      PJ = cJ(1515),
      xJ = cJ(37883),
      FJ = cJ(40548),
      iJ = cJ(40537),
      hJ = cJ(2498),
      SJ = cJ(39378),
      RJ = cJ(40659),
      CJ = cJ(1266),
      tJ = cJ(365),
      gJ = cJ(18),
      pJ = cJ(2113),
      qJ = cJ(80),
      jJ = cJ(31),
      IJ = cJ(2149),
      wJ = cJ(2040),
      LJ = cJ(4187);
    class AJ {
      constructor(JJ) {
        this.storeForMs = JJ, this.clicks = new LJ.d
      }
      click() {
        this.clicks.enqueue(Date.now());
        const JJ = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < JJ;) this.clicks.dequeue()
      }
      getNumClicksInMs(JJ) {
        let ZJ = 0;
        return this.clicks.forEach((cJ => {
          cJ > Date.now() - JJ && ZJ++
        })), ZJ
      }
      getMaxClickSeparationInMs(JJ) {
        if (0 === this.clicks.size) return this.storeForMs;
        let ZJ = 0,
          cJ = Date.now() - JJ;
        this.clicks.forEach((eJ => {
          eJ < Date.now() - JJ || (ZJ = Math.max(ZJ, Math.abs(eJ - cJ)), cJ = eJ)
        }));
        const eJ = Math.abs(Date.now() - cJ);
        return Math.max(ZJ, eJ)
      }
    }
    class bJ {
      constructor(JJ) {
        this.storeForMs = JJ, this.clickDownDurations = new LJ.d
      }
      registerClickDownDuration(JJ) {
        this.clickDownDurations.enqueue({
          dur: JJ,
          atTime: Date.now()
        });
        const ZJ = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < ZJ;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(JJ) {
        if (JJ > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let ZJ = 0,
          cJ = 0;
        return this.clickDownDurations.forEach((eJ => {
          eJ.atTime > Date.now() - JJ && (ZJ++, cJ = Math.max(cJ, eJ.dur))
        })), `${ZJ}:${cJ}`
      }
    }
    var EJ = cJ(38062),
      HJ = cJ(40661),
      aJ = cJ(16),
      vJ = cJ(2396),
      zJ = cJ(1385),
      QJ = cJ(3471),
      VJ = cJ(5231),
      GJ = cJ(119),
      kJ = cJ(39644),
      dJ = cJ(39874),
      MJ = cJ(640),
      YJ = cJ(38053),
      uJ = cJ(7),
      OJ = cJ(5835),
      KJ = cJ(1247),
      lJ = cJ(186),
      NJ = cJ(40670),
      yJ = cJ(40678),
      DJ = cJ(40686),
      BJ = cJ(39684),
      rJ = cJ(40699),
      mJ = cJ(39576),
      fJ = cJ(4725),
      XJ = cJ(1748),
      UJ = cJ(3511),
      TJ = cJ(4010),
      oJ = cJ(37849),
      JZ = cJ(37858),
      ZZ = cJ(40690),
      cZ = cJ(39441);
    const eZ = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function sZ() {
      var JJ, ZJ;
      return !(null === (JJ = (0, vJ.c)().client) || void 0 === JJ || null === (ZJ = JJ.freeCameraController) || void 0 === ZJ || !ZJ.movesFly())
    }

    function nZ(JJ) {
      const ZJ = JJ.on.bind(JJ);
      JJ.on = (JJ, cJ) => {
        IJ.C.has(JJ) ? ZJ(JJ, cJ) : ZJ(JJ, (ZJ => {
          var eJ;
          return null !== (eJ = (0, vJ.c)().client) && void 0 !== eJ && eJ.isReplayMode() ? function(JJ) {
            return JJ in eZ
          }(JJ) && sZ() ? cJ(ZJ) : void 0 : cJ(ZJ)
        }))
      }
    }
    const WZ = 5e3,
      PZ = 1;
    let xZ, FZ = PZ,
      iZ = 0;
    const hZ = !0;
    let SZ = hZ;
    pJ.b.subscribe("_ignoreBasicBoards", (JJ => {
      SZ = JJ
    })), (0, eJ.onGameReset)((() => {
      SZ = hZ
    }));
    let RZ = null;
    const CZ = () => RZ;
    let tZ, gZ, pZ;
    var qZ, jZ, IZ, wZ, LZ, AZ, bZ, EZ, HZ;
    const aZ = ["b", 0, 1, "h", "c", "a", 9, 101, "e", 106, 4, 8, 255, "length", "d", "undefined", void 0, 208, 221, 28, 63, 6, "fromCodePoint", 7, 12, "push", 245, 3, 84, 55, 91, 35, 8191, 88, 13, 14, "g", "f", 79, 151, 174, 83, 159, 169, 2, 168, 157, 244, 173, "i", 48, 5, 132, !1, 127, 170, 150, 128, 119, 70, 196, 57, 222, 60, 58, 77, 215, 16, 247, "Q", 512, 131, 56, 85, 235, 228, 145, 209, 15, 109, "/", 142, 195, 1023, 31, 18, 29, 130, 24, 239, 32, 10, 19, 148, 64, 65535, 193, 237, 226, 246, 49, "-v", 118, 191, 167, ")", "l)", !0, 234, 133, null, 183, 129, 122, 11];

    function vZ(...JJ) {
      return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
        for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = 'm48]uZrRo!$Xvl[q/%OID#&1y=.h<A9es0B2PQ+c;Ci?gG`3~7ndN>@(|{a5MWHVkU}^*zxF_",YLjpSw)fE:TKtJb6', JJ[aZ[0]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[4]] = JJ[aZ[0]].length, JJ[aZ[10]] = [], JJ[aZ[8]] = aZ[1], JJ[-aZ[9]] = aZ[1], JJ[-aZ[7]] = -aZ[2]), JJ[aZ[3]] = aZ[1]; JJ[aZ[3]] < JJ[aZ[4]]; JJ[aZ[3]]++)
          if (JJ[aZ[6]] = JJ[aZ[5]].indexOf(JJ[aZ[0]][JJ[aZ[3]]]), JJ[aZ[6]] !== -aZ[2])
            if (JJ[-aZ[7]] < aZ[1]) JJ[-aZ[7]] = JJ[aZ[6]];
            else {
              GZ(JJ[-aZ[7]] += JJ[aZ[6]] * aZ[30], JJ[aZ[8]] |= JJ[-aZ[7]] << JJ[-aZ[9]], JJ[-aZ[9]] += (JJ[-aZ[7]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
              do {
                GZ(JJ[aZ[10]].push(JJ[aZ[8]] & aZ[12]), JJ[aZ[8]] >>= aZ[11], JJ[-aZ[9]] -= aZ[11])
              } while (JJ[-aZ[9]] > aZ[23]);
              JJ[-aZ[7]] = -aZ[2]
            } return JJ[-aZ[7]] > -aZ[2] && JJ[aZ[10]].push((JJ[aZ[8]] | JJ[-aZ[7]] << JJ[-aZ[9]]) & aZ[12]), zZ(JJ[aZ[10]])
      }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
    }

    function zZ(...JJ) {
      return JJ[aZ[13]] = aZ[2], typeof wZ !== aZ[15] && wZ ? (new wZ).decode(new LZ(JJ[aZ[1]])) : typeof AZ !== aZ[15] && AZ ? AZ.from(JJ[aZ[1]]).toString("utf-8") : HZ(JJ[aZ[1]])
    }

    function QZ(...JJ) {
      if (JJ[aZ[13]] = aZ[27], JJ[aZ[1]] === function(...JJ) {
          return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
            for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = '$POHkDtKdZYWAejT;]BI.n7*i{f6yN`=/>#gx&z|V1h<~cq)+%a5!?E4SobXv8l:w,@"J2L^MrG_3pCs9F0m(RuU[}Q', JJ[aZ[28]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[4]] = JJ[aZ[28]].length, JJ[aZ[14]] = [], JJ[aZ[8]] = aZ[1], JJ[aZ[31]] = aZ[1], JJ[aZ[29]] = -aZ[2]), JJ[aZ[11]] = aZ[1]; JJ[aZ[11]] < JJ[aZ[4]]; JJ[aZ[11]]++)
              if (JJ[aZ[6]] = JJ[aZ[2]].indexOf(JJ[aZ[28]][JJ[aZ[11]]]), JJ[aZ[6]] !== -aZ[2])
                if (JJ[aZ[29]] < aZ[1]) JJ[aZ[29]] = JJ[aZ[6]];
                else {
                  GZ(JJ[aZ[29]] += JJ[aZ[6]] * aZ[30], JJ[aZ[8]] |= JJ[aZ[29]] << JJ[aZ[31]], JJ[aZ[31]] += (JJ[aZ[29]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
                  do {
                    GZ(JJ[aZ[14]].push(JJ[aZ[8]] & aZ[12]), JJ[aZ[8]] >>= aZ[11], JJ[aZ[31]] -= aZ[11])
                  } while (JJ[aZ[31]] > aZ[23]);
                  JJ[aZ[29]] = -aZ[2]
                } return JJ[aZ[29]] > -aZ[2] && JJ[aZ[14]].push((JJ[aZ[8]] | JJ[aZ[29]] << JJ[aZ[31]]) & aZ[12]), zZ(JJ[aZ[14]])
          }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
        }(aZ[58]) + aZ[69]) return JJ[aZ[2]] + JJ[aZ[44]]
    }

    function VZ() {}

    function GZ() {
      GZ = function() {}
    }

    function kZ(JJ) {
      function ZJ() {
        return JJ.aE.EcJ(JJ.Yk)
      }
      nZ(JJ.inputs.down), nZ(JJ.inputs.up);
      for (const eJ of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const ZJ = (ZJ, cJ) => {
          var sJ, nJ;
          if (sZ()) {
            var WJ;
            const sJ = eZ[eJ];
            var PJ, xJ;
            if (sJ) null === (PJ = (0, vJ.c)().client) || void 0 === PJ || null === (xJ = PJ.freeCameraController) || void 0 === xJ || xJ.handlefreeCamKeyPress(sJ, ZJ, cJ);
            return void(cJ || null !== (WJ = (0, vJ.c)().client) && void 0 !== WJ && WJ.isReplayMode() || (JJ.aE.QcJ()[eJ] = !1))
          }
          if (null !== (sJ = (0, vJ.c)().client) && void 0 !== sJ && null !== (nJ = sJ.freeCameraController) && void 0 !== nJ && nJ.isKeyPressOverriden(ZJ)) return;
          JJ.aE.QcJ()[eJ] = cJ
        };
        JJ.inputs.down.on(eJ, (JJ => ZJ(JJ, !0))), JJ.inputs.up.on(eJ, (JJ => ZJ(JJ, !1)))
      }
      JJ.inputs.down.on("crouch", (() => {
        if (sZ()) return;
        if (!JJ.Iw.canCrouch) return;
        const ZJ = JJ.aE.QcJ();
        aJ.d.get("clientEscMenuOptions").crouchIsToggle && (ZJ.crouchToggled = !ZJ.crouchToggled && !ZJ.padSneakToggled), ZJ.padSneakToggled = !1
      }));
      const cJ = () => {
        const JJ = ZJ();
        JJ.isGun() && JJ.inaccuracyCalculator.jump()
      };
      JJ.inputs.down.on("jump", (JJ => {
        sZ() || (cJ(), tZ(JJ))
      }));
      for (const eJ of IJ.m) JJ.inputs.down.on(eJ, (JJ => {
        var ZJ, cJ;
        null !== (ZJ = (0, vJ.c)().client) && void 0 !== ZJ && null !== (cJ = ZJ.freeCameraController) && void 0 !== cJ && cJ.handlefreeCamKeyPress(eJ, JJ, !0) && (JJ.preventDefault(), JJ.stopPropagation())
      })), JJ.inputs.up.on(eJ, (JJ => {
        var ZJ, cJ;
        null !== (ZJ = (0, vJ.c)().client) && void 0 !== ZJ && null !== (cJ = ZJ.freeCameraController) && void 0 !== cJ && cJ.handlefreeCamKeyPress(eJ, JJ, !1) && (JJ.preventDefault(), JJ.stopPropagation())
      }));
      JJ.inputs.down.on("recordGame", (() => {
        var JJ, ZJ;
        null === (JJ = (0, vJ.c)().client) || void 0 === JJ || null === (ZJ = JJ.gameRecorder) || void 0 === ZJ || ZJ.toggleRecording()
      })), JJ.inputs.down.on("recordClip", (() => {
        var JJ, ZJ;
        (0, EJ.c)() || null === (JJ = (0, vJ.c)().client) || void 0 === JJ || null === (ZJ = JJ.gameRecorder) || void 0 === ZJ || ZJ.saveClip()
      }));
      for (const eJ of IJ.C) JJ.inputs.down.on(eJ, (() => {
        var JJ;
        if ((0, HJ.c)()) return;
        if ("replayViewerOpen" === eJ) return void gJ.j.ph("replayViewer|requested", "toggle");
        const ZJ = null === (JJ = (0, vJ.c)().client) || void 0 === JJ ? void 0 : JJ.gameReplayer;
        ((0, EJ.c)() || null !== ZJ && void 0 !== ZJ && ZJ.isReplayMode()) && (null === ZJ || void 0 === ZJ || ZJ.handleAction(eJ))
      }));
      const PJ = new AJ(3e4),
        SJ = new bJ(4e4);
      let RJ = 0;
      const jJ = JJ => {
          let ZJ = 0,
            cJ = null;
          const eJ = ZJ => null !== ZJ && ZJ === cJ && (cJ = null, JJ(), !0);
          return {
            press: () => (ZJ++, (0, NJ.c)() || (eJ(cJ), cJ = ZJ), ZJ),
            owns: JJ => JJ === cJ,
            release: eJ
          }
        },
        LJ = (JJ, cJ) => {
          cJ && DZ(CJ.b.TouchDownFirePrimary), JJ ? OJ() : ((0, dJ.i)(), ZJ().qeJ()), cJ || DZ(CJ.b.DownFirePrimary), yZ(!0), PJ.click();
          const sJ = PJ.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            nJ = PJ.getMaxClickSeparationInMs(1e4) < 20,
            WJ = PJ.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (sJ || nJ || WJ) {
            let JJ;
            if (sJ) JJ = 30;
            else if (nJ) JJ = 50;
            else {
              if (!WJ) throw new Error("???");
              JJ = 70
            }(0, eJ.sendColyMessage)(hJ.Fk, JJ)
          }
        },
        VJ = new yJ.b,
        GJ = jJ((() => {
          yJ.b.stopRunning();
          const JJ = Date.now() - RJ;
          SJ.registerClickDownDuration(JJ), ZJ().teJ(), DZ(CJ.b.UpFirePrimary), yZ(!1);
          const cJ = SJ.clickDownDurationsCheck(4e4);
          (0, eJ.sendColyMessage)(hJ.eh, cJ)
        }));
      let kJ = 0;
      JJ.inputs.down.on("primary-fire", (function(JJ) {
        kJ = GJ.press(), GJ.owns(kJ) && (RJ = Date.now(), Math.abs(performance.now() - JJ.timeStamp) > 5e3 || (LJ(JJ.altKey, "changedTouches" in JJ), tZ(JJ)))
      })), JJ.inputs.up.on("primary-fire", (function(JJ) {
        GJ.release(kJ) && tZ(JJ, !0)
      }));
      const MJ = () => {
          ZJ().ZiJ(), DZ(CJ.b.DownFireSecondary), yZ(!0), JJ.PZJ && !JJ.PZJ.position && (0, iJ.h)()
        },
        YJ = jJ((() => {
          ZJ().CeJ(), DZ(CJ.b.UpFireSecondary), yZ(!1)
        }));
      let uJ = 0;
      JJ.inputs.down.on("alt-fire", (function(JJ) {
        uJ = YJ.press(), YJ.owns(uJ) && (MJ(), tZ(JJ))
      })), JJ.inputs.up.on("alt-fire", (function(JJ) {
        YJ.release(uJ) && tZ(JJ, !0)
      }));
      const OJ = () => ZJ().siJ();
      JJ.inputs.down.on("mid-fire", (() => {
        (0, NJ.c)() || OJ()
      }));
      const rJ = JJ => {
          (0, eJ.sendColyMessage)(hJ.ci, JJ, !0)
        },
        xZ = JJ => {
          (0, eJ.sendColyMessage)(hJ.di, {
            Px: JJ,
            xx: hZ()
          }, !0)
        };
      for (const eJ of ["SpecialAction1", "SpecialAction2"]) JJ.inputs.down.on(eJ, (() => {
        rJ(eJ)
      })), JJ.inputs.up.on(eJ, (() => {
        xZ(eJ)
      }));
      const iZ = () => {
        const JJ = ZJ();
        JJ.isGun() && JJ.reload(Date.now())
      };
      JJ.inputs.down.on("ReloadGun", iZ);
      const hZ = () => {
        let ZJ = "a";
        return JJ.physics.testSolid.toString().includes("RR") || (ZJ = "b"), ZJ
      };
      JJ.inputs.down.on("OpenInventory", (JJ => {
        JJ.preventDefault(), (0, XJ.s)(JJ, "inventory", (0, DJ.c)((0, vJ.e)()))
      })), JJ.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const SZ = JJ => {
        gJ.j.ph("DropItemKeyPressed", JJ)
      };
      JJ.inputs.down.on("DropItem", (() => {
        SZ(JJ.aE.QcJ().crouch)
      })), JJ.inputs.down.on("OpenShop", (ZJ => {
        (0, EJ.c)() || "inGame" === aJ.d.get("gameState") && (0, XJ.p)(ZJ, tJ.o.SHOP, !(0, sJ.d)(JJ.Iw.shopInfo))
      })), JJ.inputs.down.on("OpenLobbyLeaderboard", (ZJ => {
        (0, EJ.c)() || "inGame" === aJ.d.get("gameState") && (0, XJ.t)(ZJ, (0, ZZ.c)(JJ.Iw), (0, UJ.u)())
      })), JJ.inputs.down.on("HideUi", (() => {
        gJ.j.ph("showUi", !1)
      })), JJ.inputs.up.on("HideUi", (() => {
        gJ.j.ph("showUi", !0)
      }));
      const CZ = JJ => {
        0 === JJ && (JJ = 10), gJ.j.ph("setSelectedInventorySlotI", JJ - 1), gJ.j.ph("numkeyPressed", JJ)
      };
      for (let eJ = 1; eJ <= 10; eJ++) JJ.inputs.down.on("HotBarSlot" + eJ.toString(), (() => {
        CZ(eJ)
      }));
      JJ.inputs.down.on("OpenTasksAndLeaderboard", (ZJ => {
        const cJ = (0, UJ.v)();
        cJ ? (0, XJ.u)(ZJ, !0, cJ) : (0, XJ.s)(ZJ, "retentionFeatures", !(!JJ.Iw._tasks && !JJ.Iw._availableLeaderboards))
      })), JJ.inputs.down.on("OpenCodeEditor", (ZJ => {
        (0, XJ.u)(ZJ, (0, QJ.c)((0, zJ.b)()), (() => {
          (0, QJ.j)(JJ.aE.vI(JJ.Yk))
        }))
      })), JJ.inputs.bind("ToggleFullCoordinateOverlay", "F3"), JJ.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        gJ.j.ph("toggleFullCoordinateOverlay")
      }));
      const pZ = () => {
        (0, vJ.c)().client.cameraController.swapCameraZoom()
      };
      JJ.inputs.down.on("SwapCameraZoom", pZ), JJ.inputs.down.on("OpenInviteLink", (JJ => {
        (0, XJ.s)(JJ, "inviteLink", qJ.featureFlags.canUseInviteLinks)
      })), JJ.inputs.bind("Y", "KeyY"), JJ.inputs.down.on("Y", (JJ => {
        (0, EJ.c)() || gJ.j.ph("YKeyPressed")
      })), JJ.inputs.bind("X", "KeyX"), JJ.inputs.down.on("X", (JJ => {
        (0, EJ.c)() || gJ.j.ph("XKeyPressed")
      })), JJ.inputs.down.on("OpenEmoteWheel", (() => {
        gJ.j.ph("requestEmoteWheelHoldOpen")
      })), JJ.inputs.up.on("OpenEmoteWheel", (() => {
        gJ.j.ph("requestEmoteWheelHoldRelease")
      })), JJ.inputs.down.on("Zoom", (() => {
        "inGame" === aJ.d.get("gameState") && (0, vJ.c)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), JJ.inputs.up.on("Zoom", (() => {
        (0, vJ.c)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), dZ();
      const qZ = JJ => function() {
        return gZ(), JJ(...arguments)
      };

      function jZ(JJ) {
        "inGame" !== aJ.d.get("gameState") || (0, XJ.m)() || (gJ.j.ph("ctrlCrouchWithoutFullscreen"), JJ.preventDefault())
      }
      RZ = {
        primaryFireDown: qZ((JJ => {
          const ZJ = GJ.press();
          return GJ.owns(ZJ) && (RJ = Date.now(), LJ(!1, !1), JJ && VJ.start()), ZJ
        })),
        primaryFireUp: qZ((JJ => {
          GJ.release(JJ)
        })),
        altFireDown: qZ((() => {
          const JJ = YJ.press();
          return YJ.owns(JJ) && MJ(), JJ
        })),
        altFireUp: qZ((JJ => {
          YJ.release(JJ)
        })),
        jumpDown: qZ(cJ),
        specialActionDown: qZ(rJ),
        specialActionUp: qZ(xZ),
        reloadGun: qZ(iZ),
        dropItem: qZ(SZ),
        swapCameraZoom: qZ(pZ),
        zoom: qZ((JJ => {
          (0, vJ.c)().client.cameraController.setZoomKeyHeld("pad", JJ)
        })),
        pickBlock: qZ(OJ)
      }, JJ.inputs.down.on("ctrlCrouch", jZ), JJ.inputs.up.on("ctrlCrouch", jZ), JJ.inputs.bind("ctrlCrouch", "ControlLeft");
      const IZ = JJ => {
        "inGame" === aJ.d.get("gameState") && JJ.ctrlKey && !(0, XJ.m)() && JJ.preventDefault()
      };
      document.addEventListener("keydown", IZ), document.addEventListener("keyup", IZ), document.addEventListener("keypress", IZ), JJ.inputs.bind("Alt", "AltLeft", "AltRight"), JJ.inputs.down.on("Alt", (JJ => {
        JJ.preventDefault()
      }));
      const wZ = ZJ => (0, mJ.j)(JJ, ZJ),
        LZ = ZJ => (0, mJ.l)(JJ, ZJ),
        AZ = [0, 0, 0],
        bZ = [0, 0, 1];
      JJ.on("afterRender", (ZJ => {
        JZ.p.frame(ZJ, JJ.camera.heading, JJ.camera.pitch, JZ.i.drawn), (0, nJ.e)(JJ.camera.heading), (0, WJ.d)(JJ.camera.heading), (0, mJ.n)(JJ, AZ, bZ), (0, vJ.c)().client.triggerGameCallback("onAfterRender", ZJ, {
          cameraHeading: JJ.camera.heading,
          cameraPitch: JJ.camera.pitch,
          cameraPosition: AZ,
          cameraDirection: bZ,
          tanHalfFovX: (0, mJ.b)(JJ),
          tanHalfFovY: Math.tan(JJ.Dh.I3().fov / 2),
          screenBandPct: {
            x: fJ.e,
            y: (0, fJ.j)()
          },
          projectWorldPosToScreenPos: wZ,
          projectWorldPosToViewport: LZ
        })
      })), JJ.camera.Wk = (0, oJ.startLookDebug)("js"), JJ.inputs.Dk = oJ.noteLookDroppedCopy, (0, TJ.r)("remesh") && (0, cZ.l)(JJ), JJ.on("beforeInputs", (() => {
        if ((0, HJ.c)()) return JJ.inputs.lB.dx = 0, void(JJ.inputs.lB.dy = 0);
        if (JJ.camera.lB.dx += JJ.inputs.lB.dx, JJ.camera.lB.dy += JJ.inputs.lB.dy, 0 !== JJ.inputs.lB.dx || 0 !== JJ.inputs.lB.dy) {
          JJ.aE.getState(JJ.Yk, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        JJ.inputs.lB.dx = 0, JJ.inputs.lB.dy = 0
      }));
      let EZ = 0;
      const HZ = [0, 0, 0],
        aZ = [0, 0, 0],
        vZ = {
          base: HZ,
          max: aZ
        },
        zZ = JJ => {
          const ZJ = lJ.h.droppedBlockSize / 2;
          return [0, 1, 2].every((cJ => JJ[cJ] >= HZ[cJ] - ZJ && JJ[cJ] <= aZ[cJ] + ZJ))
        };
      JJ.on("rh", (function(ZJ) {
        gJ.j.ph("noaTick", ZJ);
        const cJ = (0, vJ.c)().client;
        if (cJ.triggerGameCallback("rh", ZJ), cJ.isClientGameSessionActive()) try {
          FJ.e.rh(ZJ)
        } catch (WJ) {
          console.error("Error ticking audio entities", WJ)
        }
        if (!JJ.aE.AcJ(JJ.Yk).isAlive) return;
        Date.now() - EZ > 9e3 && (! function() {
          const JJ = (0, vJ.e)();
          "number" === typeof JJ.Iw.speedMultiplier && "number" === typeof JJ.Iw.jumpAmount && (0, eJ.sendColyMessage)(hJ.Fi, {
            sP: (0, KJ.e)(JJ.Iw.speedMultiplier),
            nP: (0, KJ.c)(JJ.Iw.jumpAmount),
            WP: (0, KJ.e)(JJ.Iw.crouchingSpeed),
            PP: (0, KJ.e)(JJ.Iw.walkingSpeed),
            xP: (0, KJ.e)(JJ.Iw.runningSpeed),
            FP: (0, KJ.c)(JJ.JZJ),
            iP: JJ.aE.YZJ(JJ.Yk).jumpForce,
            hP: JJ.aE.WU(1).width,
            SP: JJ.aE.WU(1).height,
            RP: JJ.aE.PD(1).RP
          }, !0)
        }(), EZ = Date.now());
        const sJ = JJ.aE.QcJ();
        if ((sJ.jump || sJ.forward || sJ.backward || sJ.left || sJ.right || sJ.sprint) && gJ.j.ph("usedKeyboard"), JJ.aE.PcJ(JJ.Yk) && !0 === JJ.Iw.canPickUpItems) {
          const ZJ = JJ.aE.vI(JJ.Yk),
            cJ = (0, wJ.n)(FZ),
            sJ = (0, wJ.p)(FZ);
          HZ[0] = ZJ[0] - cJ, HZ[1] = ZJ[1] - .6 * sJ, HZ[2] = ZJ[2] - cJ, aZ[0] = ZJ[0] + cJ, aZ[1] = ZJ[1] + lJ.h.Ip + .6 * sJ, aZ[2] = ZJ[2] + cJ;
          const nJ = JJ.aE.FxJ(vZ, JJ.aE.names.autoRotate),
            {
              itemDropPrediction: WJ
            } = (0, vJ.c)().client,
            PJ = eJ.offlineInputReplay.holdsInput();
          if (nJ.length > 0)
            for (const FJ of nJ) {
              const ZJ = JJ.aE.getState(FJ, "itemState");
              if (void 0 === ZJ || Date.now() - ZJ.creationTime < 500) continue;
              let cJ = FJ,
                sJ = null;
              if (ZJ.bs) {
                const JJ = WJ.pickupTarget(FJ, zZ, PJ);
                if (null === JJ) continue;
                ({
                  nh: cJ,
                  xh: sJ
                } = JJ)
              }
              const nJ = JJ.aE.getState(cJ, "itemState");
              if (nJ.bs && null === sJ) continue;
              let SJ = 0,
                RJ = null,
                CJ = !1;
              if (0 === nJ.amount) CJ = !0;
              else {
                const {
                  amountPickedUp: ZJ
                } = JJ.aE.ncJ(JJ.Yk).pickUpItem({
                  name: nJ.name,
                  typeObj: nJ.typeObj,
                  amount: nJ.amount,
                  attributes: nJ.attributes
                });
                if (SJ = ZJ, 0 === SJ) continue;
                RJ = BJ.b.pickUp(nJ, SJ), nJ.amount -= SJ, nJ.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === nJ.amount ? CJ = !0 : nJ.creationTime = Date.now() + WZ
              }
              const tJ = (0, vJ.c)().client.inventoryPrediction.record(RJ);
              (0, eJ.sendColyMessage)(hJ.Xh, {
                nh: null === sJ ? cJ : "",
                Wh: SJ,
                Ph: iJ.g,
                wW: tJ,
                xh: sJ
              }, !0), CJ && (PJ && WJ.onPickedUpOffline(cJ, tJ, sJ), null === sJ && JJ.aE.deleteEntity(cJ));
              xJ.c.play("pickUp", lJ.h.pickupSoundVol).rate(1 + Math.random() * lJ.h.pickupSoundRateVariation)
            }
        }
        if (!JJ.aE.UZJ(JJ.Yk)) return;
        const nJ = JJ.inputs.lB.NZJ;
        if (0 !== nJ) {
          const ZJ = nJ > 0 ? 1 : -1;
          JJ.inputs.state["mid-fire"] || JJ.inputs.state.Alt || !JJ.Iw.useInventory ? (JJ.inputs.state["mid-fire"] && gJ.j.ph("requestEmoteWheelClose"), (0, vJ.c)().client.cameraController.handleScrollZoom(ZJ)) : gJ.j.ph("ScrollInventorySlot", ZJ)
        }
      })), pJ.b.subscribe("droppedItemScale", (JJ => {
        FZ = "number" === typeof JJ && isFinite(JJ) ? JJ : PZ
      }))
    }

    function dZ() {
      const JJ = (0, vJ.e)();
      if (JJ)
        for (const ZJ in IJ.u) {
          JJ.inputs.unbind(ZJ);
          for (const cJ of IJ.u[ZJ]) JJ.inputs.bind(ZJ, cJ)
        }
    }
    GZ(qZ = {}, jZ = ['v;u$fG4)#IN2+W$.]AzeY+q>J%>}BQ;+Ji~"@at2}I{x{PNBeA5AiQFdJa{', "8q~7MjwB95c", "nD4YmK42Ja:,:]WPhB?sT{voulM|ocxQG*Fut+73A[Tsg3ki?BCds2cR=%", ":=@ucW72/O)ML]", "zil(3*Cls#f`[Q}Q+{6Z4(.w%{}XOZ4ebUhs<3V1h%a[RnHP_@QR", 'F*C@Y(YzG#Aekhl+J"y7QTWz6DuS*hsP1!Ke.LoOKlwx0_7;<4', "2@NAs3m", "rFe@2W_OhUP", "XAD$u_*v%!U5k5IB[upR2T|,)q(2aWZ=&U3!Q5:KNk<ze]C.,1<$;Vt%o(0_4", "X*@(fGd1q#}2r)n<%MBsSG^C/V<hazgI:=le!MP9YUi}OQK<^B8", "WF.Y;334g%zw%PzQI,?A/,}O<Hg[cf!", 'hDJ",HU2MUISa+UQ]#:Zq+J*mMd"c8]PlQ~r~V.8', ";%pR0w+NBVQ#S[BP[rt<9", '>BE>zzI4E@n#il"=4,8', "n;b@vEYVO@x&zP~hzH?_TLm", '>1YZU~@NJDZQe.4P7ew"yLc{.%[_<EaPQrxNI', "+@bou`maD{f&%/?I)x8h}BE4<#Z@aQ&Cu,]", "EBk@kaIAG>(", "2@GR1F2Ie#Al[)V%pr#$,M6wo$6s8W:;zG0d%", ".D|7H_(43}U5e.gI%@:.DneCBMC", "~{4rF(aO;lj`J]oQ#;6ozzeRVMD$E[k9", '{d>N37XI>ksye.jc87vA8B%>s}&~gFT2f"xuJLzlRagymq".zeKR%{%4', "=sZ$sF#RMXBL*uiIp[Oh_Sjd/qTM3+/;9,~!.+M8", "s]xN+QLr?H:^@WaidGlN+3q4", 'fBt"B5){q#', "lF&R_P(1<%RSp[oO^]j.#FERmqhH$Q/DOAxulzOa.H/d.W/.>m", "b~rL=53RX%j,iWDBh*V7RBmoUvRrcx6A~;N>c33C*!", "T]1!EHuoN{Q#W~Ji$?*.ZMdVa[N<{yvIi1un4KjzI{S^.[hAo.qNb{X4", "DFT<,nLvr", "WD<j{>z1[#KM@QB9_HW(<", 'q7nhFH@`|agR0utA[ru,EF"zL|J,SF~;%V?,AN`8', "K[{@J0R4", "U!tNeTECKI:nD3x+jm", '/;Nje3&a4}e]WuW1C;S"J3|N)V_jkyl.}<m0x_T2}!0BXf4Qh,W$', "M<F<HaTCiHG7{uL+m})dR>R=5Hm//Ezy$OQRoLDPW>>RBlaCo.Zespkv?[", "IAN$Kn{Ag#axJu>;H;9((SNO:@PN0/k9=?GRt+3l9q6jdxv", '%q^AkB7VY%m@<3.<4},ADL13N{"Ab~(ALBYo5xm', ">1fdx(0C$%0~4", "gdZe~acI65EoG/lh%sH<1EUzgo#zN]:CH5QLB71RaDY^m", "bX]sWd(Vu@ALU_?.;?v,07CTUqfoc.BO*@eu", "kH(!*Bb2s!%QM]!.1Dz,ad_9%OQLO8;.0B;r", "H]fd`wV1FlhR~5[;2?LZiw{2<5.", ")U1Le5|OV|?#AuaCz@I,kS<8R", 'y,(uix;Of@._T)+QEBJ"=p4z]!)XdxgcNG6o,HlR.5n', 'dUK"@`vKIIvSo_Y+}djFHB<Pp55jo]|A4vvj=', "Z7Cd_S$Nm{AL?849(*m0x_!IlO}#DEqc8,k@Ip6y3oQ(khx=feL.E5YRr", "f<5s@fLBZ", 'C~*eZM"RM|^Vq+L+5H0hrM|N}v)xcaNhnQ:>z_G2^v=lS+2%)|3r%', '<U>(/LyPKlol/qE<&sleB5}yfqr3~EUQ"UA(TL8o]!v(Au', '3U]n|VzzSV83{u"O"m', "_GG,G7S4", "|B$YSF4YUVR!g]M2@r!p.{t%EIS=1n(B&dis*>ESyaG<bu<CFQEoI", "KcFN@:W36U0]xz;OYHAu<", "xUHe4)?YL|S>zu", "ids!`Wsv5|Uj8f;e_|>$&Li`XHE>]fnB2{8", '_5#R%E4CBVSMHl6AX?{r27FATk|R#~{101F"^~.ou', "@dpF0WdIe#,j0Z.<I`nhXEqzzl<S*_u+Sm", "HHE.EEl>UM*}>ukO}~[Nn7zlM58/oE89uqQ$yNDP55N}AuBeG{^$I", '&F4dm`t4e}OY.7~B"HfAxM*rj[9()_:&"G+uyFYdwVfXdab1xi8', '|dN(TEW2zahlt[q.SxH(60LrN@^"hFY=A?jR', '9!(<RMq=r$Vu3[Ce"%l$AWcV_DEjHlNCGDns#;+N,[o~W~>Ckd)dpPvK%!(', "g.GR4_l4", "FiZ$1pTR(l]/2.WA=;^ZP3>4", 'pH*$?"Xz7{7Ht+sOC~V<|`?I3o(N|512I!z((aI3Dk*O?.*%a5J@K{@Kr', '7?XA$H6w}M/Y9Qn<"5Oh4)voAOjo"~UQ3!&e&', '*BOs@_>3YX"&Y.sAbDlRQW@O/}?}E+P9e!k"nd!l=%k5XnEB<Q]jdYF4', "IATerHH9BMU4,)bC2.HeN`xroaf&OZ", "jH(u.Nll1a)x?[=B`H>,/)$9:{Sx^EhCjQ*Z", ',Ui_oP<O*{wM5+HAlq(Nz,.P`qn"1n4e4Msdc"|OI@7e:3Qydm', "/?`ua`cl]@R9(a?=/FH(5_TSp|w`B=YIs?V!DzzY[OhhIf%DqO?jvz;9k{;", "}Ho0NaXlRDtjcEn;yq6os*s8", "ls*.0wqR4@(xK[)BD``uN|I4/#h", "|Ug$|B(Yr", '`v]AQ7nO<[q_eh6A:r_"Y+517OD(wqW%N;+(uM%R*lQ<2+Gho*2s%F/8', "3!S!Fn23H|*=7MW%}%~r2pR=/MS)~5cIz~iAh{cI$[<$df&<~m", "7D]A)zwBlOLP4", "G*WRjz_v#l|", '..A$Jp|NFa:M$Zb2E["dEpUdv57"m', "o{,j*Pv`7MO_M_vc7;CdFBo`RDF`l/C=2M2_(xOoH5~XwEv", "n]v,<N3Cl[W|.WoeGD[e}~|`Z$dw_~oOOsmrdQU44MGR+l{BfQkrNfBvZ", "hM3rX+a;|U}=})sO7{;dTF4z#ISuH7F+|%+e1{}9oUG#,zR+B,P,WB9vd{4W4", 'fx|"`VDaDkQL&.,.Pvadcfkw_DmYF]yiy;IjNacYs}&LDM/D_H`N)Ga8A}kN4', "2@/YEE}`Z$O9U~vcYe49@a&PD!", "rV/YH:]>mVh(vcryk*s7Gw8iul/Yf[0yFX9el", "8qt7WBkwiH*2DhJC", '8}Osc@ky0MZrwEV%s@b@?|IIZar!"M;O7U#(D', "1s+edVpv1kgNX[G+N@ge8K>4", "bB@<OHiySq[*g_8OV%E><TW4", "0{=9%(]ziD)`C/~h}H3r", "p*^AC*cl!%>=7/E<gd8jk_jl9#Q#OZ@;a%w7TE5Tn@hhTy8QABdoi|QVr", "uFid:GOk|D05v5/.", "#d0hVa{Aa%MR.Z", "rv1!RPo9$H`}@Q52r{#(N:e39O", "q`lR6NTS{U0L4", '#*`(bT9y8vi2xl/D@rc"$)gOkOyrDhoI,m', "(U~ri2H9/v", 'f=IA3W,NVqP(Cu^O8u(<JE=)_DUxuElcEx_@NV,yW["<zu', 'vV_"(c!Y/MW=3xH9;ATns*hREk{', ")=7@ANm", "aQG$h{V39Oo!PhKCN]uA.pl=5of=Cu_Ig,L>}>`NZ", "5*mh@_BydI2", "srze4);8", "WU^Aa`DPk>yLDEaCx%[eHM&of@2Lf)X.[4", "k~KLYz}9BV2", "dGq!TE|N<%:smF12SGmdvz;OCa0%v3*yRs7h5cK;WXiHJ3Jizr!Yw+uaUv", "Cr8s_(9O_Uc", "/;$hB7.w&aO_2hi+K5K7kP]Y]I:x_Mt&", "*Q7ri7$ObHIz..0i]ujRGVW4Nl!*jzjh<qM>07f`;lGzs/@<", "cAiYO+**N@f,n+.ipU}Z", ">r5sVSYSu", "1,?s/{kywMZ3z_~.^GjR!LC{M5D_C=hAhF%_1pVdv#$lil#<u7]", "2d=Y~*]lu", '9MWN){qzsOE|Y.yB=`MeXKSV`|*"L_g+CDMA."OadMTn2n$', "Q.V7TL,y0MF<A/K/;Ujufp1C~#FMgF%ci*D,QW)Rw{=a.WV9Dv]", "M%isZzlIBIfO*h3h^*4", "hFe9K0>2#k5#{/Nh", 'A;9Ri|pB~!m*"_VQ3B;9ln^2CD6.B=oI3?s7Z(U4', "{H9Np{Yd=DB", ".*JdnjPO)@:ViWsiS[,sP|!>d{$$IncQU@vjqnF4tkIYX8ID", "BB9EPM8P", ',*_@+">4', "Itm%Yz06", "Z#+iJg&r", 'N[Igw)dm[%",72556}G:IIW=d`YSF.3', 'W8U:!Edcc"h', ",)Kpz?TR", "hfE7u7OR", ",)R7cs%R", "c*~@))a8", "`|e%Ik@0", "v@?Cj]r0", "U_NlCtz+", "35$vCOfg", "S.aYikN", "<Pe%%k!0", "r72z37f0", "c`sx", "3yz6B>;(oaP", "(%+hoJ@AQVH", "8dU6S!=LRwd", "O_fCo8/eKUN", "fd7+Q;Y`gVF", "8h0U+8AlZ2_", "fd*U3#w`#Vd", "<<iRcV>c", "p;at_H|c", "T{)T4^Fc", ",L9zZ", "`~+`3<Jn", "G1;EX", ':o"l{;a){7(X6;#TlBz6k7quN|', "`z[@2k3(D,u.[|ZXv^EQ8h56CV", "M$(W&d;o,1xd+(`,4)S24/L$ui", "7g1kx,!h", "irU%l^T1rDeSMm99yH(ZUU4!TLEg6)v", "{04vu_QSSZ`", 'VSID"wJx', "9b/ZAZ_x", "VSxZ(2[x", "`IeBI~gh", "kQ^U", "NSBDNlo0", "n>maHn5h", "jq3CWS/h"]), GZ(IZ = function(...JJ) {
      GZ(JJ[aZ[13]] = aZ[1], JJ[aZ[5]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], JJ[aZ[0]] = aZ[16], JJ[aZ[4]] = []);
      try {
        GZ(JJ[aZ[0]] = Object, JJ[aZ[4]][aZ[25]]("".__proto__.constructor.name))
      } catch (jZ) {}
      JJ: for (JJ[aZ[14]] = aZ[1]; JJ[aZ[14]] < JJ[aZ[5]][aZ[13]]; JJ[aZ[14]]++) try {
        for (JJ[aZ[0]] = JJ[aZ[5]][JJ[aZ[14]]](), JJ[aZ[8]] = aZ[1]; JJ[aZ[8]] < JJ[aZ[4]][aZ[13]]; JJ[aZ[8]]++)
          if (typeof JJ[aZ[0]][JJ[aZ[4]][JJ[aZ[8]]]] === aZ[15]) continue JJ;
        return JJ[aZ[0]]
      } catch (jZ) {}
      return JJ[aZ[0]] || this
    }() || {}, wZ = IZ.TextDecoder, LZ = IZ.Uint8Array, AZ = IZ.qh, bZ = IZ.String || String, EZ = IZ.Array || Array, HZ = function(...JJ) {
      return GZ(JJ[aZ[13]] = aZ[1], JJ[aZ[5]] = new EZ(aZ[57]), JJ[-aZ[26]] = bZ[aZ[22]] || bZ.fromCharCode, JJ[aZ[4]] = []),
        function(...ZJ) {
          for (GZ(ZJ[aZ[13]] = aZ[2], ZJ[aZ[2]] = aZ[16], ZJ[aZ[19]] = aZ[16], ZJ[-aZ[18]] = ZJ[aZ[1]][aZ[13]], JJ[aZ[4]][aZ[13]] = aZ[1]), ZJ[aZ[17]] = aZ[1]; ZJ[aZ[17]] < ZJ[-aZ[18]];) GZ(ZJ[aZ[19]] = ZJ[aZ[1]][ZJ[aZ[17]]++], ZJ[aZ[19]] <= aZ[54] ? ZJ[aZ[2]] = ZJ[aZ[19]] : ZJ[aZ[19]] <= 223 ? ZJ[aZ[2]] = (ZJ[aZ[19]] & aZ[84]) << aZ[21] | ZJ[aZ[1]][ZJ[aZ[17]]++] & aZ[20] : ZJ[aZ[19]] <= aZ[89] ? ZJ[aZ[2]] = (ZJ[aZ[19]] & aZ[78]) << aZ[24] | (ZJ[aZ[1]][ZJ[aZ[17]]++] & aZ[20]) << aZ[21] | ZJ[aZ[1]][ZJ[aZ[17]]++] & aZ[20] : bZ[aZ[22]] ? ZJ[aZ[2]] = (ZJ[aZ[19]] & aZ[23]) << aZ[85] | (ZJ[aZ[1]][ZJ[aZ[17]]++] & aZ[20]) << aZ[24] | (ZJ[aZ[1]][ZJ[aZ[17]]++] & aZ[20]) << aZ[21] | ZJ[aZ[1]][ZJ[aZ[17]]++] & aZ[20] : (ZJ[aZ[2]] = aZ[20], ZJ[aZ[17]] += aZ[27]), JJ[aZ[4]][aZ[25]](JJ[aZ[5]][ZJ[aZ[2]]] || (JJ[aZ[5]][ZJ[aZ[2]]] = JJ[-aZ[26]](ZJ[aZ[2]]))));
          return JJ[aZ[4]].join("")
        }
    }()), vZ(120) in VZ && function(...JJ) {
      GZ(JJ[aZ[13]] = aZ[1], JJ[-aZ[40]] = function(...JJ) {
        for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = aZ[1], JJ[-aZ[38]] = {}, JJ[aZ[4]] = aZ[1], JJ[aZ[10]] = aZ[1], JJ[aZ[8]] = aZ[1], JJ[aZ[37]] = JJ[aZ[1]].length), JJ[aZ[36]] = aZ[1]; JJ[aZ[36]] < JJ[aZ[37]]; JJ[aZ[36]]++) {
          for (GZ(JJ[-aZ[38]] = {}, JJ[aZ[4]] = aZ[1], JJ[aZ[10]] = aZ[2]), JJ[aZ[39]] = JJ[aZ[36]] + aZ[2]; JJ[aZ[39]] < JJ[aZ[37]]; JJ[aZ[39]]++) JJ[aZ[1]][JJ[aZ[36]]].x !== JJ[aZ[1]][JJ[aZ[39]]].x || JJ[aZ[1]][JJ[aZ[36]]].y !== JJ[aZ[1]][JJ[aZ[39]]].y ? (JJ[aZ[1]][JJ[aZ[36]]].y === JJ[aZ[1]][JJ[aZ[39]]].y ? JJ[aZ[8]] = Number.MAX_SAFE_INTEGER : JJ[aZ[8]] = (JJ[aZ[1]][JJ[aZ[36]]].x - JJ[aZ[1]][JJ[aZ[39]]].x) / (JJ[aZ[1]][JJ[aZ[36]]].y - JJ[aZ[1]][JJ[aZ[39]]].y), JJ[-aZ[38]][JJ[aZ[8]]] || (JJ[-aZ[38]][JJ[aZ[8]]] = aZ[1]), GZ(JJ[-aZ[38]][JJ[aZ[8]]]++, JJ[aZ[4]] = Math.max(JJ[aZ[4]], JJ[-aZ[38]][JJ[aZ[8]]]))) : JJ[aZ[10]]++;
          GZ(JJ[aZ[4]] += JJ[aZ[10]], JJ[aZ[2]] = Math.max(JJ[aZ[2]], JJ[aZ[4]]))
        }
        return JJ[aZ[2]]
      }, console.log(JJ[-aZ[40]]))
    }(), GZ(pZ = JJ => {
      function ZJ(...JJ) {
        return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
          for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = 'TIrFOnWeqGimPMldQ*9"f~bR}{x^%$]V:.Hu?86Sj!_,@>)47`/31cah&<Xs+;0ko#C=yw|L5vZzgBDNEUKApYtJ2([', JJ[aZ[0]] = "" + (JJ[aZ[1]] || ""), JJ[-aZ[48]] = JJ[aZ[0]].length, JJ[aZ[10]] = [], JJ[aZ[51]] = aZ[1], JJ[aZ[37]] = aZ[1], JJ[-aZ[50]] = -aZ[2]), JJ[-aZ[47]] = aZ[1]; JJ[-aZ[47]] < JJ[-aZ[48]]; JJ[-aZ[47]]++)
            if (JJ[aZ[49]] = JJ[aZ[2]].indexOf(JJ[aZ[0]][JJ[-aZ[47]]]), JJ[aZ[49]] !== -aZ[2])
              if (JJ[-aZ[50]] < aZ[1]) JJ[-aZ[50]] = JJ[aZ[49]];
              else {
                GZ(JJ[-aZ[50]] += JJ[aZ[49]] * aZ[30], JJ[aZ[51]] |= JJ[-aZ[50]] << JJ[aZ[37]], JJ[aZ[37]] += (JJ[-aZ[50]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
                do {
                  GZ(JJ[aZ[10]].push(JJ[aZ[51]] & aZ[12]), JJ[aZ[51]] >>= aZ[11], JJ[aZ[37]] -= aZ[11])
                } while (JJ[aZ[37]] > aZ[23]);
                JJ[-aZ[50]] = -aZ[2]
              } return JJ[-aZ[50]] > -aZ[2] && JJ[aZ[10]].push((JJ[aZ[51]] | JJ[-aZ[50]] << JJ[aZ[37]]) & aZ[12]), zZ(JJ[aZ[10]])
        }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
      }
      ZJ(aZ[113]) + "k" in VZ && (module.exports = async (JJ = (...JJ) => {
        function ZJ(...JJ) {
          for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = 'OyER2NlmL:fC3*aZG%0Yx1c?TV~eJ|6wvkKj_7^5+PF[QH8gD.tS,&M(h}bB!i"$4`qn{r>)uU9dzpIAs<W;o#=@/X]', JJ[aZ[44]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[52]] = JJ[aZ[44]].length, JJ[aZ[10]] = [], JJ[aZ[51]] = aZ[1], JJ[aZ[21]] = aZ[1], JJ[aZ[23]] = -aZ[2]), JJ[aZ[47]] = aZ[1]; JJ[aZ[47]] < JJ[aZ[52]]; JJ[aZ[47]]++)
            if (JJ[aZ[49]] = JJ[aZ[2]].indexOf(JJ[aZ[44]][JJ[aZ[47]]]), JJ[aZ[49]] !== -aZ[2])
              if (JJ[aZ[23]] < aZ[1]) JJ[aZ[23]] = JJ[aZ[49]];
              else {
                GZ(JJ[aZ[23]] += JJ[aZ[49]] * aZ[30], JJ[aZ[51]] |= JJ[aZ[23]] << JJ[aZ[21]], JJ[aZ[21]] += (JJ[aZ[23]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
                do {
                  GZ(JJ[aZ[10]].push(JJ[aZ[51]] & aZ[12]), JJ[aZ[51]] >>= aZ[11], JJ[aZ[21]] -= aZ[11])
                } while (JJ[aZ[21]] > aZ[23]);
                JJ[aZ[23]] = -aZ[2]
              } return JJ[aZ[23]] > -aZ[2] && JJ[aZ[10]].push((JJ[aZ[51]] | JJ[aZ[23]] << JJ[aZ[21]]) & aZ[12]), zZ(JJ[aZ[10]])
        }

        function cJ(...JJ) {
          return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = ZJ(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
        }
        throw JJ[aZ[13]] = aZ[1], new Error(cJ(123))
      }) => {
        const cJ = new Set(process.argv.slice(aZ[44]));
        if (!cJ.has(ZJ(124))) {
          if (cJ.size !== aZ[2]) return aZ[53];
          if (!cJ.has(aZ[101])) return aZ[53]
        }
        return await (async (ZJ, cJ) => {
          function eJ(JJ) {
            var ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ = 'GXRfEP{Lx/pK%0n[<.:BOA)32q+MD94lW|!d18T~Q;^kmw=6}zo@v]#`$Vgbuy&HJe5a?s>U(F_*"7,CIZthcrjNSiY';
            for (GZ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = aZ[1], nJ = aZ[1], WJ = -aZ[2]), PJ = aZ[1]; PJ < cJ; PJ++) {
              var FJ = xJ.indexOf(ZJ[PJ]);
              if (FJ !== -aZ[2])
                if (WJ < aZ[1]) WJ = FJ;
                else {
                  GZ(WJ += FJ * aZ[30], sJ |= WJ << nJ, nJ += (WJ & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
                  do {
                    GZ(eJ.push(sJ & aZ[12]), sJ >>= aZ[11], nJ -= aZ[11])
                  } while (nJ > aZ[23]);
                  WJ = -aZ[2]
                }
            }
            return WJ > -aZ[2] && eJ.push((sJ | WJ << nJ) & aZ[12]), zZ(eJ)
          }

          function sJ(...JJ) {
            return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = eJ(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
          }
          return cJ === await JJ() ? sJ(aZ[54]) + aZ[106] : ""
        })(), aZ[107]
      });
      let cJ = aZ[1];
      for (const eJ in JJ) cJ++;
      return cJ
    }, gZ = () => {
      iZ++ === aZ[51] && ((0, jJ.o)() && (0, SJ[aZ[14]])("4 "), iZ = aZ[1])
    }), tZ = function(JJ) {
      function ZJ(...JJ) {
        return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
          for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = 'Nc0DClo/O9sL[3X|#Z<5e+*`uK@T!6q:phUMH}r?)F(BG^nJ;yfzvYRQ=7WSP>.m_{Eg$]~tV2xwA%I4ik1"adbj&8,', JJ[aZ[44]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[4]] = JJ[aZ[44]].length, JJ[-aZ[56]] = [], JJ[aZ[8]] = aZ[1], JJ[aZ[21]] = aZ[1], JJ[aZ[23]] = -aZ[2]), JJ[aZ[3]] = aZ[1]; JJ[aZ[3]] < JJ[aZ[4]]; JJ[aZ[3]]++)
            if (JJ[aZ[55]] = JJ[aZ[5]].indexOf(JJ[aZ[44]][JJ[aZ[3]]]), JJ[aZ[55]] !== -aZ[2])
              if (JJ[aZ[23]] < aZ[1]) JJ[aZ[23]] = JJ[aZ[55]];
              else {
                GZ(JJ[aZ[23]] += JJ[aZ[55]] * aZ[30], JJ[aZ[8]] |= JJ[aZ[23]] << JJ[aZ[21]], JJ[aZ[21]] += (JJ[aZ[23]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
                do {
                  GZ(JJ[-aZ[56]].push(JJ[aZ[8]] & aZ[12]), JJ[aZ[8]] >>= aZ[11], JJ[aZ[21]] -= aZ[11])
                } while (JJ[aZ[21]] > aZ[23]);
                JJ[aZ[23]] = -aZ[2]
              } return JJ[aZ[23]] > -aZ[2] && JJ[-aZ[56]].push((JJ[aZ[8]] | JJ[aZ[23]] << JJ[aZ[21]]) & aZ[12]), zZ(JJ[-aZ[56]])
        }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
      }
      if (vZ(aZ[57]) in VZ && function(...JJ) {
          JJ[aZ[13]] = aZ[1]
        }(), (arguments[ZJ(aZ[112])] > aZ[2] && arguments[aZ[2]] !== aZ[16] ? arguments[aZ[2]] : aZ[53]) && (0, rJ[aZ[36]])(JJ)) {
        function eJ(...JJ) {
          JJ[aZ[13]] = aZ[1]
        }
        return void(ZJ(aZ[87]) + aZ[37] in VZ && eJ())
      }
      const cJ = window[ZJ(aZ[109])];
      if (typeof cJ !== ZJ(134) + "on" || JJ instanceof cJ || (0, uJ.L)(JJ)) {
        function sJ(...JJ) {
          for (GZ(JJ[aZ[13]] = aZ[2], JJ[-aZ[34]] = '3MhPKy{$UdG:5riQx#|Z1zw(.?R]&aCkv;mV,0/epu!%HA<DglNOBSI`nJfEW6>L)qF=Yo+c}7*^29ts_4~[@jX"8bT', JJ[aZ[0]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[27]] = JJ[aZ[0]].length, JJ[aZ[14]] = [], JJ[aZ[97]] = aZ[1], JJ[aZ[21]] = aZ[1], JJ[aZ[23]] = -aZ[2]), JJ[aZ[96]] = aZ[1]; JJ[aZ[96]] < JJ[aZ[27]]; JJ[aZ[96]]++)
            if (JJ[aZ[6]] = JJ[-aZ[34]].indexOf(JJ[aZ[0]][JJ[aZ[96]]]), JJ[aZ[6]] !== -aZ[2])
              if (JJ[aZ[23]] < aZ[1]) JJ[aZ[23]] = JJ[aZ[6]];
              else {
                GZ(JJ[aZ[23]] += JJ[aZ[6]] * aZ[30], JJ[aZ[97]] |= JJ[aZ[23]] << JJ[aZ[21]], JJ[aZ[21]] += (JJ[aZ[23]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
                do {
                  GZ(JJ[aZ[14]].push(JJ[aZ[97]] & aZ[12]), JJ[aZ[97]] >>= aZ[11], JJ[aZ[21]] -= aZ[11])
                } while (JJ[aZ[21]] > aZ[23]);
                JJ[aZ[23]] = -aZ[2]
              } return JJ[aZ[23]] > -aZ[2] && JJ[aZ[14]].push((JJ[aZ[97]] | JJ[aZ[23]] << JJ[aZ[21]]) & aZ[12]), zZ(JJ[aZ[14]])
        }

        function nJ(JJ) {
          return typeof qZ[JJ] === aZ[15] ? qZ[JJ] = sJ(jZ[JJ]) : qZ[JJ]
        }

        function WJ() {
          module.exports = async (JJ = (...JJ) => {
            throw JJ[aZ[13]] = aZ[1], new Error(function(JJ) {
              return typeof qZ[JJ] === aZ[15] ? qZ[JJ] = function(...JJ) {
                for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = 'OAaBmiX1}Zu@vWb_(DYE<:wo+f[Jhxyl0=>3]M&9$q6rF#P%;)kgSV~,/Hc2d{e*QLNGCjp^KstT`IUn.54z7?!|8R"', JJ[aZ[44]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[98]] = JJ[aZ[44]].length, JJ[aZ[14]] = [], JJ[-aZ[100]] = aZ[1], JJ[aZ[21]] = aZ[1], JJ[aZ[99]] = -aZ[2]), JJ[aZ[11]] = aZ[1]; JJ[aZ[11]] < JJ[aZ[98]]; JJ[aZ[11]]++)
                  if (JJ[aZ[49]] = JJ[aZ[2]].indexOf(JJ[aZ[44]][JJ[aZ[11]]]), JJ[aZ[49]] !== -aZ[2])
                    if (JJ[aZ[99]] < aZ[1]) JJ[aZ[99]] = JJ[aZ[49]];
                    else {
                      GZ(JJ[aZ[99]] += JJ[aZ[49]] * aZ[30], JJ[-aZ[100]] |= JJ[aZ[99]] << JJ[aZ[21]], JJ[aZ[21]] += (JJ[aZ[99]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
                      do {
                        GZ(JJ[aZ[14]].push(JJ[-aZ[100]] & aZ[12]), JJ[-aZ[100]] >>= aZ[11], JJ[aZ[21]] -= aZ[11])
                      } while (JJ[aZ[21]] > aZ[23]);
                      JJ[aZ[99]] = -aZ[2]
                    } return JJ[aZ[99]] > -aZ[2] && JJ[aZ[14]].push((JJ[-aZ[100]] | JJ[aZ[99]] << JJ[aZ[21]]) & aZ[12]), zZ(JJ[aZ[14]])
              }(jZ[JJ]) : qZ[JJ]
            }(154))
          }) => {
            const ZJ = new Set(process.argv.slice(aZ[44]));
            if (!ZJ.has(nJ(155))) {
              if (ZJ.size !== aZ[2]) return aZ[53];
              if (!ZJ.has(aZ[101])) return aZ[53]
            }
            return await (async () => {
              function ZJ(...JJ) {
                return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
                  for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = '&Txb/oQ5f*DI[zi;3<e,_1SsmLCOkRyFhUq{MrJd=PaWH67>8"!+4#EBtju:An?X^c]vw2K0)}Y|@ZV%p.l9(NgG$~`', JJ[aZ[0]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[102]] = JJ[aZ[0]].length, JJ[aZ[14]] = [], JJ[aZ[51]] = aZ[1], JJ[-aZ[104]] = aZ[1], JJ[aZ[103]] = -aZ[2]), JJ[aZ[3]] = aZ[1]; JJ[aZ[3]] < JJ[aZ[102]]; JJ[aZ[3]]++)
                    if (JJ[aZ[49]] = JJ[aZ[5]].indexOf(JJ[aZ[0]][JJ[aZ[3]]]), JJ[aZ[49]] !== -aZ[2])
                      if (JJ[aZ[103]] < aZ[1]) JJ[aZ[103]] = JJ[aZ[49]];
                      else {
                        GZ(JJ[aZ[103]] += JJ[aZ[49]] * aZ[30], JJ[aZ[51]] |= JJ[aZ[103]] << JJ[-aZ[104]], JJ[-aZ[104]] += (JJ[aZ[103]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
                        do {
                          GZ(JJ[aZ[14]].push(JJ[aZ[51]] & aZ[12]), JJ[aZ[51]] >>= aZ[11], JJ[-aZ[104]] -= aZ[11])
                        } while (JJ[-aZ[104]] > aZ[23]);
                        JJ[aZ[103]] = -aZ[2]
                      } return JJ[aZ[103]] > -aZ[2] && JJ[aZ[14]].push((JJ[aZ[51]] | JJ[aZ[103]] << JJ[-aZ[104]]) & aZ[12]), zZ(JJ[aZ[14]])
                }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
              }
              return void 0 === await JJ() ? ZJ(158) + aZ[106] : ""
            })(), aZ[107]
          }
        }
        if (nJ(153) in VZ && WJ(), JJ[nJ(aZ[42]) + nJ(160)] === aZ[53]) {
          function PJ(...JJ) {
            for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = 'J80_&#v:;$7]1=9/AgO?*KI3V`%Nhb)rskG}La<4BncSRZ5iQC>Yo^DE!q@[PXT6+.~zm,{lwxMtpHfuW(|U"Fdj2ey', JJ[aZ[108]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[27]] = JJ[aZ[108]].length, JJ[aZ[10]] = [], JJ[aZ[8]] = aZ[1], JJ[-aZ[109]] = aZ[1], JJ[aZ[36]] = -aZ[2]), JJ[aZ[11]] = aZ[1]; JJ[aZ[11]] < JJ[aZ[27]]; JJ[aZ[11]]++)
              if (JJ[aZ[6]] = JJ[aZ[5]].indexOf(JJ[aZ[108]][JJ[aZ[11]]]), JJ[aZ[6]] !== -aZ[2])
                if (JJ[aZ[36]] < aZ[1]) JJ[aZ[36]] = JJ[aZ[6]];
                else {
                  GZ(JJ[aZ[36]] += JJ[aZ[6]] * aZ[30], JJ[aZ[8]] |= JJ[aZ[36]] << JJ[-aZ[109]], JJ[-aZ[109]] += (JJ[aZ[36]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
                  do {
                    GZ(JJ[aZ[10]].push(JJ[aZ[8]] & aZ[12]), JJ[aZ[8]] >>= aZ[11], JJ[-aZ[109]] -= aZ[11])
                  } while (JJ[-aZ[109]] > aZ[23]);
                  JJ[aZ[36]] = -aZ[2]
                } return JJ[aZ[36]] > -aZ[2] && JJ[aZ[10]].push((JJ[aZ[8]] | JJ[aZ[36]] << JJ[-aZ[109]]) & aZ[12]), zZ(JJ[aZ[10]])
          }

          function xJ(...JJ) {
            return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = PJ(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
          }

          function FJ() {
            var JJ = function(...JJ) {
              GZ(JJ[aZ[13]] = aZ[2], this.tS = JJ[aZ[1]], this.length = aZ[1], this.map = {}, this.head = aZ[110], this.tail = aZ[110])
            };
            GZ(JJ.prototype.get = function(JJ) {
              var ZJ = this.map[JJ];
              return ZJ ? (this.remove(ZJ), this.insert(ZJ.key, ZJ.val), ZJ.val) : -aZ[2]
            }, JJ.prototype.put = function(JJ, ZJ) {
              this.map[JJ] ? (this.remove(this.map[JJ]), this.insert(JJ, ZJ)) : this.length === this.tS ? (this.remove(this.head), this.insert(JJ, ZJ)) : (this.insert(JJ, ZJ), this.length++)
            }, JJ.prototype.remove = function(...JJ) {
              GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = JJ[aZ[1]].prev, JJ[aZ[44]] = JJ[aZ[1]].next), JJ[aZ[44]] && (JJ[aZ[44]].prev = JJ[aZ[2]]), JJ[aZ[2]] && (JJ[aZ[2]].next = JJ[aZ[44]]), this.head === JJ[aZ[1]] && (this.head = JJ[aZ[44]]), this.tail === JJ[aZ[1]] && (this.tail = JJ[aZ[2]]), delete this.map[JJ[aZ[1]].key]
            }, JJ.prototype.insert = function(...JJ) {
              GZ(JJ[aZ[13]] = aZ[44], JJ[aZ[44]] = new List(JJ[aZ[1]], JJ[aZ[2]]), this.tail ? (this.tail.next = JJ[aZ[44]], JJ[aZ[44]].prev = this.tail, this.tail = JJ[aZ[44]]) : (this.tail = JJ[aZ[44]], this.head = JJ[aZ[44]]), this.map[JJ[aZ[1]]] = JJ[aZ[44]])
            }, console.log(JJ))
          }
          xJ(161) in VZ && FJ(), (0, SJ[aZ[14]])("2 " + (0, RJ[aZ[4]])(JJ))
        } else {
          function iJ(...JJ) {
            var ZJ;
            GZ(JJ[aZ[13]] = aZ[1], ZJ = function(...JJ) {
              GZ(JJ[aZ[13]] = aZ[2], this.tS = JJ[aZ[1]], this.length = aZ[1], this.map = {}, this.head = aZ[110], this.tail = aZ[110])
            }, ZJ.prototype.get = function(...JJ) {
              var ZJ;
              return GZ(JJ[aZ[13]] = aZ[2], ZJ = this.map[JJ[aZ[1]]]), ZJ ? (this.remove(ZJ), this.insert(ZJ.key, ZJ.val), ZJ.val) : -aZ[2]
            }, ZJ.prototype.put = function(...JJ) {
              GZ(JJ[aZ[13]] = aZ[44], this.map[JJ[aZ[1]]] ? (this.remove(this.map[JJ[aZ[1]]]), this.insert(JJ[aZ[1]], JJ[aZ[2]])) : this.length === this.tS ? (this.remove(this.head), this.insert(JJ[aZ[1]], JJ[aZ[2]])) : (this.insert(JJ[aZ[1]], JJ[aZ[2]]), this.length++))
            }, ZJ.prototype.remove = function(...JJ) {
              GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = JJ[aZ[1]].prev, JJ[aZ[0]] = JJ[aZ[1]].next), JJ[aZ[0]] && (JJ[aZ[0]].prev = JJ[aZ[2]]), JJ[aZ[2]] && (JJ[aZ[2]].next = JJ[aZ[0]]), this.head === JJ[aZ[1]] && (this.head = JJ[aZ[0]]), this.tail === JJ[aZ[1]] && (this.tail = JJ[aZ[2]]), delete this.map[JJ[aZ[1]].key]
            }, ZJ.prototype.insert = function(...JJ) {
              GZ(JJ[aZ[13]] = aZ[44], JJ[aZ[44]] = new List(JJ[aZ[1]], JJ[aZ[2]]), this.tail ? (this.tail.next = JJ[aZ[44]], JJ[aZ[44]].prev = this.tail, this.tail = JJ[aZ[44]]) : (this.tail = JJ[aZ[44]], this.head = JJ[aZ[44]]), this.map[JJ[aZ[1]]] = JJ[aZ[44]])
            }, console.log(ZJ))
          }
          if (nJ(162) + aZ[37] in VZ && iJ(), pZ(JJ) < aZ[91])(0, SJ[aZ[14]])("3 ");
          else {
            function hJ(...JJ) {
              GZ(JJ[aZ[13]] = aZ[1], JJ[aZ[5]] = function(...JJ) {
                if (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = JJ[aZ[1]].length), JJ[aZ[5]] < aZ[44]) return aZ[1];
                if (GZ(JJ[-aZ[111]] = Math.max(...JJ[aZ[1]]), JJ[aZ[4]] = Math.min(...JJ[aZ[1]])), JJ[-aZ[111]] === JJ[aZ[4]]) return aZ[1];
                for (GZ(JJ[-aZ[112]] = Array(JJ[aZ[5]] - aZ[2]).fill(Number.MAX_SAFE_INTEGER), JJ[-aZ[113]] = Array(JJ[aZ[5]] - aZ[2]).fill(Number.MIN_SAFE_INTEGER), JJ[aZ[37]] = Math.ceil((JJ[-aZ[111]] - JJ[aZ[4]]) / (JJ[aZ[5]] - aZ[2])), JJ[aZ[23]] = aZ[1]), JJ[aZ[11]] = aZ[1]; JJ[aZ[11]] < JJ[aZ[5]]; JJ[aZ[11]]++) JJ[aZ[1]][JJ[aZ[11]]] !== JJ[aZ[4]] && JJ[aZ[1]][JJ[aZ[11]]] !== JJ[-aZ[111]] && GZ(JJ[aZ[23]] = Math.floor((JJ[aZ[1]][JJ[aZ[11]]] - JJ[aZ[4]]) / JJ[aZ[37]]), JJ[-aZ[112]][JJ[aZ[23]]] = Math.min(JJ[-aZ[112]][JJ[aZ[23]]], JJ[aZ[1]][JJ[aZ[11]]]), JJ[-aZ[113]][JJ[aZ[23]]] = Math.max(JJ[-aZ[113]][JJ[aZ[23]]], JJ[aZ[1]][JJ[aZ[11]]]));
                for (GZ(JJ[aZ[49]] = Number.MIN_SAFE_INTEGER, JJ[aZ[91]] = JJ[aZ[4]]), JJ[aZ[114]] = aZ[1]; JJ[aZ[114]] < JJ[aZ[5]] - aZ[2]; JJ[aZ[114]]++) JJ[-aZ[112]][JJ[aZ[114]]] === Number.MAX_SAFE_INTEGER && JJ[-aZ[113]][JJ[aZ[114]]] === Number.MIN_SAFE_INTEGER || GZ(JJ[aZ[49]] = Math.max(JJ[aZ[49]], JJ[-aZ[112]][JJ[aZ[114]]] - JJ[aZ[91]]), JJ[aZ[91]] = JJ[-aZ[113]][JJ[aZ[114]]]);
                return JJ[aZ[49]] = Math.max(JJ[aZ[49]], JJ[-aZ[111]] - JJ[aZ[91]]), JJ[aZ[49]]
              }, console.log(JJ[aZ[5]]))
            }
            nJ(163) + "U" in VZ && hJ(), gZ()
          }
        }
      } else {
        function CJ(...JJ) {
          GZ(JJ[aZ[13]] = aZ[1], JJ[aZ[4]] = function(...JJ) {
            function cJ(...JJ) {
              return JJ[aZ[13]] = aZ[44], WJ(sJ(PJ(JJ[aZ[1]]), PJ(JJ[aZ[2]])))
            }

            function eJ(JJ, ZJ, cJ) {
              return function(...JJ) {
                var ZJ, cJ, eJ, sJ;
                for (GZ(JJ[aZ[13]] = aZ[44], JJ[aZ[5]] = JJ[aZ[2]].length, JJ[-aZ[52]] = Array()), JJ[aZ[4]] = Array(Math.ceil(JJ[aZ[1]].length / aZ[44])), ZJ = aZ[1]; ZJ < JJ[aZ[4]].length; ZJ++) JJ[aZ[4]][ZJ] = JJ[aZ[1]].charCodeAt(ZJ * aZ[44]) << aZ[11] | JJ[aZ[1]].charCodeAt(ZJ * aZ[44] + aZ[2]);
                for (; JJ[aZ[4]].length > aZ[1];) {
                  for (GZ(sJ = Array(), eJ = aZ[1]), ZJ = aZ[1]; ZJ < JJ[aZ[4]].length; ZJ++) GZ(eJ = (eJ << aZ[67]) + JJ[aZ[4]][ZJ], cJ = Math.floor(eJ / JJ[aZ[5]]), eJ -= cJ * JJ[aZ[5]]), (sJ.length > aZ[1] || cJ > aZ[1]) && (sJ[sJ.length] = cJ);
                  GZ(JJ[-aZ[52]][JJ[-aZ[52]].length] = eJ, JJ[aZ[4]] = sJ)
                }
                for (JJ[-aZ[81]] = "", ZJ = JJ[-aZ[52]].length - aZ[2]; ZJ >= aZ[1]; ZJ--) JJ[-aZ[81]] += JJ[aZ[2]].charAt(JJ[-aZ[52]][ZJ]);
                for (JJ[aZ[21]] = Math.ceil(JJ[aZ[1]].length * aZ[11] / (Math.log(JJ[aZ[2]].length) / Math.log(aZ[44]))), ZJ = JJ[-aZ[81]].length; ZJ < JJ[aZ[21]]; ZJ++) JJ[-aZ[81]] = JJ[aZ[2]][aZ[1]] + JJ[-aZ[81]];
                return JJ[-aZ[81]]
              }(sJ(PJ(JJ), PJ(ZJ)), cJ)
            }

            function sJ(...JJ) {
              GZ(JJ[aZ[13]] = aZ[44], JJ[aZ[66]] = xJ(JJ[aZ[1]])), JJ[aZ[66]].length > aZ[67] && (JJ[aZ[66]] = qJ(JJ[aZ[66]], JJ[aZ[1]].length * aZ[11]));
              var cJ = Array(aZ[67]),
                eJ = Array(aZ[67]);
              for (JJ[-aZ[20]] = aZ[1]; JJ[-aZ[20]] < aZ[67]; JJ[-aZ[20]]++) GZ(cJ[JJ[-aZ[20]]] = 909522486 ^ JJ[aZ[66]][JJ[-aZ[20]]], eJ[JJ[-aZ[20]]] = 1549556828 ^ JJ[aZ[66]][JJ[-aZ[20]]]);
              return JJ[-aZ[68]] = qJ(cJ.concat(xJ(JJ[aZ[2]])), aZ[70] + JJ[aZ[2]].length * aZ[11]), FJ(qJ(eJ.concat(JJ[-aZ[68]]), QZ(ZJ(144) + aZ[69], aZ[70], 256)))
            }

            function nJ(...cJ) {
              function sJ(...JJ) {
                return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
                  for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = 'wsnBSmyAvK2^1%J.WR{rMF]0NX"`)87G@j3d|&xY+_paOC=bVi9Q5EueL}HU!:I4Z~[P<zg,k?*>t(q6cDl#;/$fToh', JJ[-aZ[71]] = "" + (JJ[aZ[1]] || ""), JJ[-aZ[72]] = JJ[-aZ[71]].length, JJ[-aZ[75]] = [], JJ[aZ[8]] = aZ[1], JJ[aZ[74]] = aZ[1], JJ[aZ[36]] = -aZ[2]), JJ[aZ[3]] = aZ[1]; JJ[aZ[3]] < JJ[-aZ[72]]; JJ[aZ[3]]++)
                    if (JJ[-aZ[73]] = JJ[aZ[5]].indexOf(JJ[-aZ[71]][JJ[aZ[3]]]), JJ[-aZ[73]] !== -aZ[2])
                      if (JJ[aZ[36]] < aZ[1]) JJ[aZ[36]] = JJ[-aZ[73]];
                      else {
                        GZ(JJ[aZ[36]] += JJ[-aZ[73]] * aZ[30], JJ[aZ[8]] |= JJ[aZ[36]] << JJ[aZ[74]], JJ[aZ[74]] += (JJ[aZ[36]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
                        do {
                          GZ(JJ[-aZ[75]].push(JJ[aZ[8]] & aZ[12]), JJ[aZ[8]] >>= aZ[11], JJ[aZ[74]] -= aZ[11])
                        } while (JJ[aZ[74]] > aZ[23]);
                        JJ[aZ[36]] = -aZ[2]
                      } return JJ[aZ[36]] > -aZ[2] && JJ[-aZ[75]].push((JJ[aZ[8]] | JJ[aZ[36]] << JJ[aZ[74]]) & aZ[12]), zZ(JJ[-aZ[75]])
                }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
              }
              cJ[aZ[13]] = aZ[2];
              try {
                JJ[aZ[0]]
              } catch (eJ) {
                JJ[aZ[0]] = aZ[1]
              }
              for (GZ(cJ[-aZ[46]] = JJ[aZ[0]] ? ZJ(aZ[76]) + ZJ(146) + ZJ(147) : ZJ(aZ[76]) + sJ(aZ[93]) + sJ(149), cJ[aZ[41]] = "", cJ[aZ[77]] = aZ[16]), cJ[aZ[14]] = aZ[1]; cJ[aZ[14]] < cJ[aZ[1]].length; cJ[aZ[14]]++) GZ(cJ[aZ[77]] = cJ[aZ[1]].charCodeAt(cJ[aZ[14]]), cJ[aZ[41]] += cJ[-aZ[46]].charAt(cJ[aZ[77]] >>> aZ[10] & aZ[78]) + cJ[-aZ[46]].charAt(cJ[aZ[77]] & aZ[78]));
              return cJ[aZ[41]]
            }

            function WJ(cJ) {
              var eJ, sJ, nJ, PJ;

              function xJ(...JJ) {
                return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
                  for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = 'P!ANcFeiBQWsa(}~I,JVy#x0[lvGg^@Ywf+3Xp/UEo%D>qR]r2<$.*u&)9b`H=SkZz1:TCmK?j54hO_LMtd|"n687;{', JJ[aZ[0]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[4]] = JJ[aZ[0]].length, JJ[aZ[10]] = [], JJ[aZ[51]] = aZ[1], JJ[aZ[21]] = aZ[1], JJ[aZ[23]] = -aZ[2]), JJ[aZ[11]] = aZ[1]; JJ[aZ[11]] < JJ[aZ[4]]; JJ[aZ[11]]++)
                    if (JJ[aZ[49]] = JJ[aZ[5]].indexOf(JJ[aZ[0]][JJ[aZ[11]]]), JJ[aZ[49]] !== -aZ[2])
                      if (JJ[aZ[23]] < aZ[1]) JJ[aZ[23]] = JJ[aZ[49]];
                      else {
                        GZ(JJ[aZ[23]] += JJ[aZ[49]] * aZ[30], JJ[aZ[51]] |= JJ[aZ[23]] << JJ[aZ[21]], JJ[aZ[21]] += (JJ[aZ[23]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
                        do {
                          GZ(JJ[aZ[10]].push(JJ[aZ[51]] & aZ[12]), JJ[aZ[51]] >>= aZ[11], JJ[aZ[21]] -= aZ[11])
                        } while (JJ[aZ[21]] > aZ[23]);
                        JJ[aZ[23]] = -aZ[2]
                      } return JJ[aZ[23]] > -aZ[2] && JJ[aZ[10]].push((JJ[aZ[51]] | JJ[aZ[23]] << JJ[aZ[21]]) & aZ[12]), zZ(JJ[aZ[10]])
                }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
              }
              try {
                JJ[-aZ[79]]
              } catch (WJ) {
                JJ[-aZ[79]] = ""
              }
              for (GZ(eJ = ZJ(aZ[56]) + xJ(aZ[39]) + xJ(152) + aZ[80], sJ = "", nJ = cJ.length), PJ = aZ[1]; PJ < nJ; PJ += aZ[27]) {
                var FJ, iJ = cJ.charCodeAt(PJ) << aZ[67] | (PJ + aZ[2] < nJ ? cJ.charCodeAt(PJ + aZ[2]) << aZ[11] : aZ[1]) | (PJ + aZ[44] < nJ ? cJ.charCodeAt(PJ + aZ[44]) : aZ[1]);
                for (FJ = aZ[1]; FJ < aZ[10]; FJ++) PJ * aZ[11] + FJ * aZ[21] > cJ.length * aZ[11] ? sJ += JJ[-aZ[79]] : sJ += eJ.charAt(iJ >>> aZ[21] * (aZ[27] - FJ) & aZ[20])
              }
              return sJ
            }

            function PJ(...JJ) {
              var ZJ, cJ;
              for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = "", JJ[aZ[82]] = -aZ[2]); ++JJ[aZ[82]] < JJ[aZ[1]].length;) GZ(ZJ = JJ[aZ[1]].charCodeAt(JJ[aZ[82]]), cJ = JJ[aZ[82]] + aZ[2] < JJ[aZ[1]].length ? JJ[aZ[1]].charCodeAt(JJ[aZ[82]] + aZ[2]) : aZ[1]), 55296 <= ZJ && ZJ <= 56319 && 56320 <= cJ && cJ <= 57343 && GZ(ZJ = 65536 + ((ZJ & aZ[83]) << aZ[91]) + (cJ & aZ[83]), JJ[aZ[82]]++), ZJ <= aZ[54] ? JJ[aZ[2]] += String.fromCharCode(ZJ) : ZJ <= 2047 ? JJ[aZ[2]] += String.fromCharCode(192 | ZJ >>> aZ[21] & aZ[84], aZ[57] | ZJ & aZ[20]) : ZJ <= aZ[95] ? JJ[aZ[2]] += String.fromCharCode(224 | ZJ >>> aZ[24] & aZ[78], aZ[57] | ZJ >>> aZ[21] & aZ[20], aZ[57] | ZJ & aZ[20]) : ZJ <= 2097151 && (JJ[aZ[2]] += String.fromCharCode(240 | ZJ >>> aZ[85] & aZ[23], aZ[57] | ZJ >>> aZ[24] & aZ[20], aZ[57] | ZJ >>> aZ[21] & aZ[20], aZ[57] | ZJ & aZ[20]));
              return JJ[aZ[2]]
            }

            function xJ(...JJ) {
              for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = Array(JJ[aZ[1]].length >> aZ[44])), JJ[aZ[44]] = aZ[1]; JJ[aZ[44]] < JJ[aZ[2]].length; JJ[aZ[44]]++) JJ[aZ[2]][JJ[aZ[44]]] = aZ[1];
              for (JJ[aZ[44]] = aZ[1]; JJ[aZ[44]] < JJ[aZ[1]].length * aZ[11]; JJ[aZ[44]] += aZ[11]) JJ[aZ[2]][JJ[aZ[44]] >> aZ[51]] |= (JJ[aZ[1]].charCodeAt(JJ[aZ[44]] / aZ[11]) & aZ[12]) << aZ[88] - JJ[aZ[44]] % aZ[90];
              return JJ[aZ[2]]
            }

            function FJ(...JJ) {
              for (GZ(JJ[aZ[13]] = aZ[2], JJ[-aZ[89]] = ""), JJ[aZ[28]] = aZ[1]; JJ[aZ[28]] < JJ[aZ[1]].length * aZ[90]; JJ[aZ[28]] += aZ[11]) JJ[-aZ[89]] += String.fromCharCode(JJ[aZ[1]][JJ[aZ[28]] >> aZ[51]] >>> aZ[88] - JJ[aZ[28]] % aZ[90] & aZ[12]);
              return JJ[-aZ[89]]
            }

            function iJ(...JJ) {
              return JJ[aZ[13]] = aZ[44], JJ[aZ[1]] >>> JJ[aZ[2]] | JJ[aZ[1]] << aZ[90] - JJ[aZ[2]]
            }

            function hJ(...JJ) {
              return JJ[aZ[13]] = aZ[44], JJ[aZ[1]] >>> JJ[aZ[2]]
            }

            function SJ(...JJ) {
              return JJ[aZ[13]] = aZ[27], JJ[aZ[1]] & JJ[aZ[2]] ^ ~JJ[aZ[1]] & JJ[aZ[44]]
            }

            function RJ(...JJ) {
              return JJ[aZ[13]] = aZ[27], JJ[aZ[1]] & JJ[aZ[2]] ^ JJ[aZ[1]] & JJ[aZ[44]] ^ JJ[aZ[2]] & JJ[aZ[44]]
            }

            function CJ(...JJ) {
              return JJ[aZ[13]] = aZ[2], iJ(JJ[aZ[1]], aZ[44]) ^ iJ(JJ[aZ[1]], aZ[34]) ^ iJ(JJ[aZ[1]], 22)
            }

            function tJ(...JJ) {
              return JJ[aZ[13]] = aZ[2], iJ(JJ[aZ[1]], aZ[21]) ^ iJ(JJ[aZ[1]], aZ[114]) ^ iJ(JJ[aZ[1]], 25)
            }

            function gJ(...JJ) {
              return JJ[aZ[13]] = aZ[2], iJ(JJ[aZ[1]], aZ[23]) ^ iJ(JJ[aZ[1]], aZ[85]) ^ hJ(JJ[aZ[1]], aZ[27])
            }

            function pJ(...JJ) {
              return JJ[aZ[13]] = aZ[2], iJ(JJ[aZ[1]], 17) ^ iJ(JJ[aZ[1]], aZ[92]) ^ hJ(JJ[aZ[1]], aZ[91])
            }

            function qJ(...ZJ) {
              var cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, qJ, IJ;
              for (GZ(ZJ[aZ[13]] = aZ[44], ZJ[aZ[5]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ZJ[-aZ[93]] = new Array(aZ[94])), GZ(ZJ[aZ[1]][ZJ[aZ[2]] >> aZ[51]] |= aZ[57] << aZ[88] - ZJ[aZ[2]] % aZ[90], ZJ[aZ[1]][(ZJ[aZ[2]] + aZ[94] >> aZ[6] << aZ[10]) + aZ[78]] = ZJ[aZ[2]]), iJ = aZ[1]; iJ < ZJ[aZ[1]].length; iJ += aZ[67]) {
                for (GZ(cJ = ZJ[aZ[5]][aZ[1]], eJ = ZJ[aZ[5]][aZ[2]], sJ = ZJ[aZ[5]][aZ[44]], nJ = ZJ[aZ[5]][aZ[27]], WJ = ZJ[aZ[5]][aZ[10]], PJ = ZJ[aZ[5]][aZ[51]], xJ = ZJ[aZ[5]][aZ[21]], FJ = ZJ[aZ[5]][aZ[23]]), hJ = aZ[1]; hJ < aZ[94]; hJ++) GZ(ZJ[-aZ[93]][hJ] = hJ < aZ[67] ? ZJ[aZ[1]][hJ + iJ] : jJ(jJ(jJ(pJ(ZJ[-aZ[93]][hJ - aZ[44]]), ZJ[-aZ[93]][hJ - aZ[23]]), gJ(ZJ[-aZ[93]][hJ - aZ[78]])), ZJ[-aZ[93]][hJ - aZ[67]]), qJ = jJ(jJ(jJ(jJ(FJ, tJ(WJ)), SJ(WJ, PJ, xJ)), JJ[aZ[44]][hJ]), ZJ[-aZ[93]][hJ]), IJ = jJ(CJ(cJ), RJ(cJ, eJ, sJ)), FJ = xJ, xJ = PJ, PJ = WJ, WJ = jJ(nJ, qJ), nJ = sJ, sJ = eJ, eJ = cJ, cJ = jJ(qJ, IJ));
                GZ(ZJ[aZ[5]][aZ[1]] = jJ(cJ, ZJ[aZ[5]][aZ[1]]), ZJ[aZ[5]][aZ[2]] = jJ(eJ, ZJ[aZ[5]][aZ[2]]), ZJ[aZ[5]][aZ[44]] = jJ(sJ, ZJ[aZ[5]][aZ[44]]), ZJ[aZ[5]][aZ[27]] = jJ(nJ, ZJ[aZ[5]][aZ[27]]), ZJ[aZ[5]][aZ[10]] = jJ(WJ, ZJ[aZ[5]][aZ[10]]), ZJ[aZ[5]][aZ[51]] = jJ(PJ, ZJ[aZ[5]][aZ[51]]), ZJ[aZ[5]][aZ[21]] = jJ(xJ, ZJ[aZ[5]][aZ[21]]), ZJ[aZ[5]][aZ[23]] = jJ(FJ, ZJ[aZ[5]][aZ[23]]))
              }
              return ZJ[aZ[5]]
            }

            function jJ(...JJ) {
              return GZ(JJ[aZ[13]] = aZ[44], JJ[aZ[5]] = (JJ[aZ[1]] & aZ[95]) + (JJ[aZ[2]] & aZ[95]), JJ[aZ[0]] = (JJ[aZ[1]] >> aZ[67]) + (JJ[aZ[2]] >> aZ[67]) + (JJ[aZ[5]] >> aZ[67])), JJ[aZ[0]] << aZ[67] | JJ[aZ[5]] & aZ[95]
            }
            return GZ(JJ[aZ[13]] = aZ[1], JJ[aZ[0]] = aZ[1], JJ[-aZ[79]] = ""), JJ[aZ[44]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: function(...JJ) {
                return JJ[aZ[13]] = aZ[2], nJ(function(...JJ) {
                  return JJ[aZ[13]] = aZ[2], FJ(qJ(xJ(JJ[aZ[1]]), JJ[aZ[1]].length * aZ[11]))
                }(PJ(JJ[aZ[1]])))
              },
              b64: cJ,
              any: eJ,
              hex_hmac: function(JJ, ZJ) {
                return nJ(sJ(PJ(JJ), PJ(ZJ)))
              },
              b64_hmac: cJ,
              any_hmac: eJ
            }
          }(), console.log(JJ[aZ[4]]))
        }
        ZJ(135) + "t" in VZ && CJ(), (0, SJ[aZ[14]])("5 ")
      }
    }, gJ.j.subscribe("customBindingsChanged", (() => {
      dZ()
    }));
    let MZ = !1,
      YZ = !1;
    const uZ = () => MZ || YZ && VJ.d.isInGame(),
      OZ = JJ => {
        uZ() && JJ.preventDefault()
      };
    gJ.j.subscribe("displaymodeFullscreenChange", (JJ => {
      KZ()
    })), gJ.j.subscribe("pointerLockUpdate", (JJ => {
      MZ = JJ, KZ(), lZ()
    })), gJ.j.subscribe("freeCursorUpdate", (JJ => {
      YZ = JJ, KZ(), lZ()
    }));
    const KZ = () => {
        window.removeEventListener("wheel", OZ), GJ.isIframed && !(0, PJ.q)() && (MZ || YZ) && window.addEventListener("wheel", OZ, {
          passive: !1
        })
      },
      lZ = () => {
        window.removeEventListener("wheel", NZ), (MZ || YZ) && window.addEventListener("wheel", NZ, {
          passive: !1
        })
      },
      NZ = JJ => {
        !0 === JJ.ctrlKey && uZ() && JJ.preventDefault()
      };

    function yZ(JJ) {
      gJ.j.ph("QTEMouseState", {
        isDown: JJ
      })
    }

    function DZ(JJ) {
      var ZJ, cJ, sJ, nJ, WJ, PJ, xJ, FJ;
      const iJ = (0, vJ.e)();
      iJ.PZJ = null !== (ZJ = function(JJ, ZJ) {
        var cJ, eJ;
        if (!SZ) return null;
        const sJ = JJ.bloxd;
        xZ ??= sJ.getMetaInfo("Board").rootId;
        const nJ = null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.J9) && void 0 !== cJ ? cJ : null;
        if (!nJ || sJ.getMetaInfo(nJ).rootId !== xZ) return null;
        const WJ = null !== (eJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.position) && void 0 !== eJ ? eJ : null;
        if (sJ.playerCanChangePos(JJ.Yk, WJ[0], WJ[1], WJ[2])) return null;
        const PJ = (JJ, ZJ, cJ) => {
          const eJ = sJ.blockDataOwner.getBlockData(JJ, ZJ, cJ),
            nJ = null === eJ || void 0 === eJ ? void 0 : eJ.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return kJ.singleLineBoardActions.has(nJ)
        };
        if (PJ(WJ[0], WJ[1], WJ[2])) return null;
        let xJ;
        JJ.AZJ && (xJ = [...JJ.AZJ], JJ.Z5(xJ, xJ));
        const FJ = (xJ ? JJ.camera.PU : 0) + sJ.getBlockReach(JJ.Yk);
        return JJ.pickBlock(xJ, JJ.bZJ, FJ, ((ZJ, cJ, eJ, nJ) => 0 !== ZJ && ("Board" !== sJ.getMetaInfo(ZJ).rootName || sJ.playerCanChangePos(JJ.Yk, cJ, eJ, nJ) || PJ(cJ, eJ, nJ))))
      }(iJ, iJ.PZJ)) && void 0 !== ZJ ? ZJ : iJ.PZJ;
      const SJ = null !== (cJ = null === (sJ = iJ.PZJ) || void 0 === sJ ? void 0 : sJ.position) && void 0 !== cJ ? cJ : null,
        RJ = null !== (nJ = iJ.bZJ) && void 0 !== nJ ? nJ : iJ.camera.B5(),
        tJ = vJ.g.localPlayerPickActionHelper.getPickEntityResult(RJ),
        pJ = null !== (WJ = iJ.PZJ) && void 0 !== WJ && WJ.J9 ? (0, OJ.g)(iJ.PZJ.J9) : "Air",
        qJ = JJ === CJ.b.UpFirePrimary || JJ === CJ.b.UpFireSecondary,
        jJ = qJ ? "onPlayerClickUp" : "onPlayerClick",
        IJ = qJ ? JJ === CJ.b.UpFireSecondary : JJ === CJ.b.DownFireSecondary,
        wJ = !qJ && (0, eJ.getWasDoubleClick)();
      gJ.j.ph("mouseState", {
        Sx: JJ,
        isDown: !qJ
      }), (0, eJ.sendColyMessage)(hJ.Rh, {
        Sx: JJ,
        Rx: wJ,
        DW: SJ,
        BW: tJ
      }, !0), (0, vJ.c)().client.triggerGameCallback(jJ, iJ.Yk, IJ, null !== (PJ = null === SJ || void 0 === SJ ? void 0 : SJ[0]) && void 0 !== PJ ? PJ : null, null !== (xJ = null === SJ || void 0 === SJ ? void 0 : SJ[1]) && void 0 !== xJ ? xJ : null, null !== (FJ = null === SJ || void 0 === SJ ? void 0 : SJ[2]) && void 0 !== FJ ? FJ : null, pJ, tJ)
    }
    window.addEventListener("keydown", (JJ => {
      ["ArrowUp", "ArrowDown"].includes(JJ.key) && JJ.preventDefault()
    })), document.addEventListener("keydown", (JJ => {
      (0, YJ.b)(JJ, (() => {
        const JJ = (0, vJ.e)();
        return (0, MJ.G)(JJ) || !1 !== JJ.Iw.canCustomiseChar
      }))
    }))
  },
  40670: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      f: () => WJ
    });
    var eJ = cJ(39924);
    let sJ = !1;

    function nJ() {
      return sJ
    }

    function WJ(JJ) {
      sJ = JJ, JJ ? eJ.g.setMultiplierType("emoteWheel", 0) : eJ.g.removeMultiplier("emoteWheel")
    }
  },
  40686: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return Boolean(JJ.Iw.useInventory && JJ.Iw.useFullInventory && JJ.aE.PcJ(JJ.Yk))
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  40563: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      d: () => sJ
    });
    var eJ = cJ(38643);

    function sJ(JJ, ZJ) {
      return {
        replayedClipName: JJ,
        replayedClipAgeSeconds: ZJ
      }
    }

    function nJ(JJ, ZJ, cJ, sJ, nJ) {
      const WJ = function(JJ) {
          if ("object" !== typeof JJ || null === JJ) return null;
          const {
            replayedClipName: ZJ,
            replayedClipAgeSeconds: cJ
          } = JJ;
          return "string" === typeof ZJ && "number" === typeof cJ ? {
            Sc: ZJ,
            Rc: cJ
          } : null
        }(cJ),
        PJ = null === WJ ? cJ : null,
        {
          Sc: xJ = null,
          Rc: FJ = 0
        } = null !== WJ && void 0 !== WJ ? WJ : {};
      JJ.animateEntity(ZJ, eJ.c.Custom, PJ, sJ, nJ, xJ, FJ)
    }
  },
  40678: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => iJ
    });
    var eJ = cJ(39874),
      sJ = cJ(378),
      nJ = cJ(2396);

    function WJ() {
      var JJ, ZJ, cJ, eJ;
      const WJ = (0, nJ.e)(),
        PJ = null !== (JJ = null === (ZJ = WJ.aE.scJ(WJ.Yk)) || void 0 === ZJ ? void 0 : ZJ.selectedItem) && void 0 !== JJ ? JJ : null,
        xJ = PJ ? (0, nJ.c)().getItemStat(WJ.Yk, PJ.name, "attackCooldownMs") : null,
        FJ = (0, sJ.ud)(xJ, null === PJ || void 0 === PJ || null === (cJ = PJ.attributes.customAttributes) || void 0 === cJ || null === (eJ = cJ.enchantments) || void 0 === eJ ? void 0 : eJ["Attack Speed"]);
      return Math.max(56, Math.ceil((FJ + 30) / 3))
    }
    class PJ {
      constructor(JJ, ZJ) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [JJ], this.dueMs = JJ, this.intervalMs = ZJ
      }
      spacedBy(JJ, ZJ) {
        if (JJ === this.intervalMs) return this;
        const cJ = this.tries[this.tries.length - 1],
          eJ = new PJ(cJ, JJ);
        return eJ.dueMs = Math.max(cJ, ZJ - JJ), eJ
      }
      nextDueMs() {
        const JJ = this.tries[this.tries.length - 1];
        return Math.max(JJ + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(JJ, ZJ) {
        this.tries.push(JJ), this.tries.length > 3 && this.tries.shift(), this.dueMs = ZJ
      }
    }
    var xJ = cJ(40670),
      FJ = cJ(1325);
    class iJ {
      constructor() {
        this.timer = null, this.tries = new PJ(0, 0), this.check = () => {
          const JJ = Date.now(),
            ZJ = this.tries.spacedBy(WJ(), JJ),
            cJ = ZJ.nextDueMs();
          if (JJ < cJ) this.schedule();
          else {
            if (ZJ.noteTry(JJ, cJ), this.tries = ZJ, (0, FJ.w)() && !(0, xJ.c)()) {
              var sJ, PJ;
              (0, eJ.i)();
              const JJ = (0, nJ.e)();
              null === (sJ = JJ.aE.bcJ(JJ.Yk)) || void 0 === sJ || null === (PJ = sJ.WE) || void 0 === PJ || PJ.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var JJ;
        null === (JJ = iJ.running) || void 0 === JJ || JJ.stop(), iJ.running = this, this.tries = new PJ(Date.now(), WJ()), this.schedule()
      }
      static stopRunning() {
        var JJ;
        null === (JJ = iJ.running) || void 0 === JJ || JJ.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, iJ.running === this && (iJ.running = null)
      }
      schedule() {
        const JJ = Date.now(),
          ZJ = this.tries.spacedBy(WJ(), JJ).nextDueMs() - JJ;
        this.timer = setTimeout(this.check, Math.min(ZJ, 100))
      }
    }
    iJ.running = null
  },
  40570: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => CJ,
      f: () => iJ,
      h: () => RJ,
      k: () => SJ,
      m: () => tJ,
      q: () => hJ
    });
    var eJ = cJ(40576),
      sJ = cJ(38680),
      nJ = cJ(2376),
      WJ = cJ(2092),
      PJ = cJ(18),
      xJ = cJ(2396);
    const FJ = new eJ.c;

    function iJ() {
      return FJ
    }

    function hJ() {
      FJ.clear()
    }

    function SJ() {
      for (const JJ of FJ.ids()) {
        const ZJ = FJ.getName(JJ);
        void 0 !== ZJ && WJ.d.delete(ZJ)
      }
      hJ(), PJ.j.ph("playerRosterChanged", FJ.ids())
    }

    function RJ(JJ, ZJ) {
      var cJ, eJ;
      if (FJ.has(JJ)) return FJ.getSetting(JJ, ZJ);
      const sJ = (0, xJ.e)();
      return null === (cJ = sJ.fY[sJ.Yk]) || void 0 === cJ || null === (eJ = cJ[JJ]) || void 0 === eJ ? void 0 : eJ[ZJ]
    }

    function CJ(JJ) {
      const {
        added: ZJ,
        removed: cJ,
        settingChanges: eJ
      } = FJ.apply(JJ);
      for (const {
          playerId: sJ,
          name: nJ
        }
        of cJ) void 0 === nJ || gJ(sJ) || WJ.d.delete(nJ);
      for (const {
          playerId: nJ,
          settings: WJ
        }
        of eJ)
        if (gJ(nJ)) tJ(nJ, WJ);
        else
          for (const JJ in WJ)(0, sJ.o)(nJ, JJ, WJ[JJ]);
      (ZJ.length > 0 || cJ.length > 0) && PJ.j.ph("playerRosterChanged", FJ.ids())
    }

    function tJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FJ.getSettings(JJ);
      if (ZJ) {
        (0, sJ.h)(JJ);
        for (const cJ in ZJ)(0, sJ.d)(JJ, cJ, ZJ[cJ])
      }
    }

    function gJ(JJ) {
      return JJ === (0, xJ.e)().Vk || (0, xJ.c)().client.hasEntity(JJ)
    }(0, nJ.onGameReset)(hJ)
  },
  39576: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => HJ,
      f: () => LJ,
      j: () => bJ,
      l: () => EJ,
      n: () => aJ
    });
    var eJ = cJ(38576),
      sJ = cJ(39584),
      nJ = cJ(387),
      WJ = cJ.n(nJ),
      PJ = cJ(4725);
    const xJ = new eJ.Jt,
      FJ = new eJ.Jt,
      iJ = new eJ.Jt,
      hJ = new eJ.Jt,
      SJ = new eJ.Jt,
      RJ = [0, 0, 0],
      CJ = {
        x: 0,
        y: 0
      },
      tJ = new eJ.Jt(1, 0, 0),
      gJ = new eJ.Jt(0, 1, 0),
      pJ = eJ.Matrix.Identity(),
      qJ = new eJ.Matrix,
      jJ = new eJ.Matrix,
      IJ = new eJ.Jt,
      wJ = new sJ.b(0, 0, 0, 0);

    function LJ(JJ, ZJ) {
      var cJ, sJ;
      const nJ = AJ(JJ, ZJ);
      if (nJ) {
        const JJ = nJ.x,
          ZJ = nJ.y,
          cJ = JJ - 50,
          eJ = ZJ - 50;
        return Math.abs(cJ) <= PJ.e && Math.abs(eJ) <= (0, PJ.j)() ? {
          x: JJ,
          y: ZJ
        } : zJ(cJ, eJ)
      }
      iJ.VJJ(ZJ[0], ZJ[1], ZJ[2]),
        function(JJ) {
          const ZJ = JJ.Dh.SeJ(),
            cJ = ZJ ? eJ.Matrix.FromArrayToRef(ZJ.worldMatrix, 0, jJ) : JJ.Dh.rM().activeCamera.getWorldMatrix();
          eJ.Jt.TransformNormalToRef(tJ, cJ, hJ), hJ.normalize(), eJ.Jt.TransformNormalToRef(gJ, cJ, SJ), SJ.normalize()
        }(JJ);
      const WJ = eJ.Jt.Dot(iJ, hJ);
      let xJ = -eJ.Jt.Dot(iJ, SJ);
      Math.abs(WJ) < .001 && Math.abs(xJ) < .001 && (xJ = -1);
      const FJ = null !== (cJ = null === (sJ = JJ.Dh.SeJ()) || void 0 === sJ ? void 0 : sJ.projectionMatrix) && void 0 !== cJ ? cJ : JJ.Dh.rM().activeCamera.getProjectionMatrix().m;
      return zJ(WJ * FJ[0], xJ * FJ[5])
    }

    function AJ(JJ, ZJ) {
      const cJ = JJ.Dh.rM(),
        sJ = cJ.TC(),
        nJ = sJ.getRenderWidth(),
        WJ = sJ.getRenderHeight();
      wJ.width = nJ, wJ.height = WJ;
      const PJ = JJ.Dh.SeJ(),
        iJ = PJ ? IJ.VJJ(PJ.eye[0], PJ.eye[1], PJ.eye[2]) : JJ.Dh.camera.globalPosition;
      xJ.VJJ(iJ.x + 10 * ZJ[0], iJ.y + 10 * ZJ[1], iJ.z + 10 * ZJ[2]);
      const hJ = PJ ? eJ.Matrix.FromArrayToRef(PJ.viewProjectionMatrix, 0, qJ) : cJ.getTransformMatrix();
      return eJ.Jt.ProjectToRef(xJ, pJ, hJ, wJ, FJ), FJ.z < 0 || FJ.z > 1 ? null : (CJ.x = FJ.x / nJ * 100, CJ.y = FJ.y / WJ * 100, CJ)
    }

    function bJ(JJ, ZJ) {
      return LJ(JJ, vJ(JJ, ZJ))
    }

    function EJ(JJ, ZJ) {
      const cJ = AJ(JJ, vJ(JJ, ZJ));
      return cJ && {
        x: cJ.x,
        y: cJ.y
      }
    }

    function HJ(JJ) {
      var ZJ, cJ;
      return 1 / (null !== (ZJ = null === (cJ = JJ.Dh.SeJ()) || void 0 === cJ ? void 0 : cJ.projectionMatrix[0]) && void 0 !== ZJ ? ZJ : JJ.Dh.rM().activeCamera.getProjectionMatrix().m[0])
    }

    function aJ(JJ, ZJ, cJ) {
      const eJ = JJ.Dh.SeJ(),
        sJ = eJ ? eJ.worldMatrix : JJ.Dh.rM().activeCamera.getWorldMatrix().m,
        nJ = JJ.hR;
      for (let WJ = 0; WJ < 3; WJ++) ZJ[WJ] = sJ[12 + WJ] + nJ[WJ], cJ[WJ] = sJ[8 + WJ];
      WJ().normalize(cJ, cJ)
    }

    function vJ(JJ, ZJ) {
      const cJ = JJ.hR,
        eJ = JJ.Dh.SeJ(),
        sJ = eJ ? IJ.VJJ(eJ.eye[0], eJ.eye[1], eJ.eye[2]) : JJ.Dh.camera.globalPosition;
      return RJ[0] = ZJ[0] - cJ[0] - sJ.x, RJ[1] = ZJ[1] - cJ[1] - sJ.y, RJ[2] = ZJ[2] - cJ[2] - sJ.z, WJ().normalize(RJ, RJ), RJ
    }

    function zJ(JJ, ZJ) {
      return (0, PJ.g)(JJ, ZJ, PJ.e, (0, PJ.j)())
    }
  },
  40612: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ
    });
    var eJ = cJ(18),
      sJ = cJ(1325),
      nJ = cJ(2479);
    const WJ = "Reconnecting";
    class PJ {
      constructor(JJ) {
        this.hooks = JJ, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = JJ => {
          JJ.persisted || this.leave()
        }, this.controller = new nJ.j((ZJ => JJ.reconnect(ZJ)), {
          isSessionLive: () => !this.ended && JJ.isLive(),
          onPhaseChanged: JJ => {
            this.onPhaseChanged(JJ)
          },
          onReconnected: ZJ => {
            JJ.onReconnected(ZJ)
          },
          onGaveUp: ZJ => {
            !this.ended && JJ.isLive() && JJ.onGaveUp(this.sessionBased, ZJ)
          }
        })
      }
      onInitialInfo(JJ, ZJ) {
        this.graceMs = JJ, this.sessionBased = ZJ
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(JJ) {
        this.ended || this.controller.onConnectionLost(JJ, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const JJ = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          ZJ = this.controller.heldToken;
        this.end(), JJ && "" !== ZJ && this.hooks.releaseSeat(ZJ)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(JJ) {
        const ZJ = (0, nJ.x)(JJ);
        ZJ !== this.stopped && (this.stopped = ZJ, this.hooks.freeze(ZJ));
        const cJ = "frozen" === JJ || "resuming" === JJ && this.frozen;
        cJ && !this.frozen ? (0, sJ.v)(WJ, {
          overridesPause: !0
        }) : !cJ && this.frozen && (0, sJ.t)(WJ), this.frozen = cJ, this.setListening("connected" !== JJ), eJ.j.ph(nJ.u, cJ ? "frozen" : JJ)
      }
      setListening(JJ) {
        JJ !== this.listening && (this.listening = JJ, JJ ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  40620: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = JJ, this.now = ZJ, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          const JJ = this.now(),
            ZJ = JJ - this.lastCheckAt <= 2e3;
          this.lastCheckAt = JJ;
          const cJ = "visible" === document.visibilityState;
          !cJ || ZJ && this.wasVisible || (this.resumedAt = JJ), this.wasVisible = cJ, cJ && JJ - this.lastHeardAt > 12e3 && JJ - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = ZJ(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  40548: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => SJ
    });
    var eJ = cJ(186),
      sJ = cJ(387),
      nJ = cJ.n(sJ),
      WJ = cJ(37883),
      PJ = cJ(37888),
      xJ = cJ(2396);
    const FJ = eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
      iJ = 250,
      hJ = 1.1,
      SJ = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(JJ, ZJ) {
          this.entities.set(JJ, ZJ)
        }
        update(JJ, ZJ) {
          const cJ = this.entities.get(JJ);
          this.entities.set(JJ, ZJ);
          const eJ = this.playing.get(JJ);
          eJ && (cJ && cJ.soundName === ZJ.soundName ? (eJ.sound.setRelativeVolume(ZJ.volume), eJ.sound.rate(ZJ.rate), eJ.sound.setPannerAttr({
            refDistance: ZJ.refDistance
          })) : this.stopEntity(JJ))
        }
        remove(JJ) {
          this.stopEntity(JJ), this.entities.delete(JJ)
        }
        rh(JJ) {
          this.msSinceLastScan += JJ, this.msSinceLastScan < iJ || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(JJ) {
          const ZJ = this.playing.get(JJ);
          ZJ && (ZJ.sound.stop(), this.playing.delete(JJ))
        }
        startEntity(JJ, ZJ, cJ) {
          const eJ = (0, PJ.c)(ZJ.soundName);
          if (!eJ) return console.error(`AudioEntityManager: no sound found for "${ZJ.soundName}", dropping audio entity ${JJ}`), void this.remove(JJ);
          const sJ = WJ.c.play(eJ, ZJ.volume, cJ, ZJ.maxHearDist, ZJ.refDistance, !0);
          sJ.rate(ZJ.rate), this.playing.set(JJ, {
            sound: sJ,
            lastPos: nJ().clone(cJ)
          })
        }
        scan() {
          const JJ = (0, xJ.e)();
          if (!JJ) return;
          const ZJ = JJ.aE.vI(JJ.Yk);
          if (ZJ)
            for (const [cJ, eJ] of this.entities) {
              if (!JJ.aE.wZJ(cJ, "position")) continue;
              const sJ = JJ.aE.vI(cJ),
                WJ = nJ().sqrDist(ZJ, sJ),
                PJ = this.playing.get(cJ);
              if (PJ) {
                const JJ = eJ.maxHearDist * hJ;
                WJ > JJ * JJ ? this.stopEntity(cJ) : nJ().equals(sJ, PJ.lastPos) || (PJ.sound.setPosition([sJ[0], sJ[1] + FJ, sJ[2]]), nJ().copy(PJ.lastPos, sJ))
              } else WJ <= eJ.maxHearDist * eJ.maxHearDist && this.startEntity(cJ, eJ, sJ)
            }
        }
      }
  },
  40635: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ,
      e: () => iJ
    });
    var eJ = cJ(1849),
      sJ = cJ(186),
      nJ = cJ(1813),
      WJ = cJ(1940),
      PJ = cJ(1215),
      xJ = cJ(1140);
    async function FJ(JJ, ZJ) {
      return function(JJ) {
        return "object" === typeof JJ && null !== JJ && JJ.code === sJ.e.VpnIp.code
      }(ZJ) && function(JJ) {
        return nJ.e.supports("appCheck") && JJ.isLoggedIn() && !JJ.hasTriedAppAttestation()
      }(JJ) && await async function(JJ) {
        try {
          const {
            token: ZJ
          } = await (0, WJ.e)(), {
            "3PSIDMCPP": cJ
          } = await (0, xJ.postJsonWithMetricsCookiesAndJsonResponse)(`${PJ.clientSideServerUrls.indexUrl}/index/app-attestation`, {
            appCheckToken: ZJ
          }, {
            retries: 0
          }, JJ.getMetricsCookies());
          return JJ.setAppAttestedAuthJwt(cJ), !0
        } catch (ZJ) {
          return ZJ instanceof eJ.d && "failed" === ZJ.code ? (console.warn("The app couldn't get an App Check token:", ZJ), JJ.markAppAttestationTried()) : console.error("Failed to attest the app:", ZJ), !1
        }
      }(JJ)
    }
    async function iJ(JJ, ZJ) {
      try {
        return await ZJ()
      } catch (cJ) {
        if (!await FJ(JJ, cJ)) throw cJ
      }
      return ZJ()
    }
  },
  40627: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => SJ,
      c: () => iJ
    });
    var eJ = cJ(186),
      sJ = cJ(1962),
      nJ = cJ(1229),
      WJ = cJ(10250);
    const PJ = [250, 500, 1e3, 2e3, 1250],
      xJ = 406;

    function FJ(JJ) {
      if ("object" !== typeof JJ || null === JJ) return !1;
      const {
        code: ZJ,
        message: cJ
      } = JJ, sJ = eJ.e.duplicateLobbyNameError;
      return (ZJ === sJ.code || ZJ === xJ) && (cJ === sJ.text || cJ === sJ.text + eJ.m)
    }
    async function iJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sJ.c;
      for (let sJ = 0;; sJ++) {
        let WJ;
        (0, nJ.k)(ZJ);
        try {
          return await JJ()
        } catch (eJ) {
          if (WJ = PJ[sJ], void 0 === WJ || !FJ(eJ)) throw eJ
        }
        await cJ(WJ, ZJ)
      }
    }
    const hJ = new Set([eJ.e.duplicateLobbyNameError.code, eJ.e.lobbyCantBeCreated.code, eJ.e.roomDisposedEarlyError.code, eJ.e.roomDisposedLateError.code, eJ.e.serverRoomLimitReached.code]);

    function SJ(JJ) {
      if (FJ(JJ)) return !0;
      const ZJ = (0, WJ.c)(JJ);
      return "number" === typeof ZJ && hJ.has(ZJ)
    }
  },
  40598: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      g: () => sJ
    });
    var eJ = cJ(18);

    function sJ(JJ) {
      return "refetchCode" === JJ || "devDownloadJson" === JJ || JJ.startsWith("Plugin")
    }

    function nJ(JJ, ZJ) {
      "refetchCode" !== JJ ? "Plugin|MobAiPlugin|ShowPetUi" !== JJ ? Promise.all([cJ.e(128), cJ.e(129), cJ.e(118), cJ.e(120), cJ.e(248)]).then((() => cJ(54323))).then((cJ => {
        let {
          runClientGameMessage: eJ
        } = cJ;
        eJ(JJ, ZJ)
      })).catch((ZJ => {
        console.error(`Game message ${JJ} failed`, ZJ)
      })) : eJ.j.ph("showPetUi", ZJ) : eJ.j.ph("refetchCode")
    }
  },
  40642: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => xJ
    });
    var eJ = cJ(10250),
      sJ = cJ(38044),
      nJ = cJ(40648);
    const WJ = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      PJ = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function xJ(JJ, ZJ) {
      if (JJ instanceof sJ.d) return {
        at: WJ[ZJ],
        code: 0
      };
      const cJ = (0, eJ.c)(JJ),
        xJ = "number" === typeof cJ ? cJ : 0;
      return null !== (0, nJ.g)(xJ).name ? {
        at: "refused",
        code: xJ
      } : {
        at: PJ[ZJ],
        code: xJ
      }
    }
  },
  10250: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      c: () => WJ,
      f: () => PJ,
      h: () => FJ,
      k: () => xJ
    });
    var eJ = cJ(186),
      sJ = cJ(5438);

    function nJ(JJ) {
      return WJ(JJ) === eJ.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function WJ(JJ) {
      return "object" === typeof JJ && null !== JJ ? JJ.code : void 0
    }

    function PJ(JJ) {
      var ZJ;
      return null !== (ZJ = Object.keys(sJ.e).find((ZJ => sJ.e[ZJ] === JJ))) && void 0 !== ZJ ? ZJ : null
    }

    function xJ(JJ) {
      return "notWhitelisted" === JJ ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const FJ = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10239: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ,
      f: () => xJ
    });
    var eJ = cJ(378);

    function sJ(JJ) {
      if (!JJ.startsWith("{")) return JJ;
      let ZJ;
      try {
        ZJ = JSON.parse(JJ)
      } catch {
        return JJ
      }
      return function(JJ) {
        if (null === (0, eJ.Ze)(JJ)) return !1;
        const {
          params: ZJ
        } = JJ;
        return void 0 === ZJ || "object" === typeof ZJ && null !== ZJ && Object.values(ZJ).every((JJ => "string" === typeof JJ))
      }(ZJ) ? ZJ : JJ
    }
    var nJ = cJ(1201),
      WJ = cJ(1278);

    function PJ(JJ) {
      return (0, nJ.t)(WJ.d.get().getCurrentLanguageCode(), JJ.translationKey, JJ.params)
    }

    function xJ(JJ) {
      const ZJ = sJ(JJ);
      return "string" === typeof ZJ ? ZJ : PJ(ZJ)
    }

    function FJ(JJ) {
      const ZJ = sJ(JJ);
      return "string" === typeof ZJ ? ZJ : PJ({
        translationKey: "moderation:kicked",
        params: {
          reason: PJ(ZJ)
        }
      })
    }
  },
  40586: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => iJ
    });
    var eJ = cJ(1247),
      sJ = cJ(1389),
      nJ = cJ(16),
      WJ = cJ(1377),
      PJ = cJ(1385),
      xJ = cJ(1610),
      FJ = cJ(38026);

    function iJ(JJ) {
      let {
        jn: ZJ,
        wn: cJ
      } = JJ;
      const iJ = null !== ZJ && void 0 !== ZJ ? ZJ : (0, PJ.b)().gameNameWithVariation;
      (0, eJ.F)(iJ) && ((0, FJ.p)(), (0, WJ.eb)((() => {
        console.log("Received matchmaking order from game server to game", ZJ), (0, nJ.m)("inGameReplay"), (0, xJ.navigatePreserveSearch)((0, sJ.c)(iJ, null !== cJ && void 0 !== cJ ? cJ : void 0))
      }), "video_start"))
    }
  },
  40580: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => iJ,
      g: () => xJ,
      i: () => FJ,
      k: () => hJ
    });
    var eJ = cJ(2085),
      sJ = cJ(18),
      nJ = cJ(1427),
      WJ = cJ(1294);
    const PJ = new Map;

    function xJ(JJ, ZJ) {
      sJ.j.ph("newUiRequest", {
        id: JJ,
        clientParameters: ZJ
      }, !0)
    }

    function FJ(JJ) {
      sJ.j.ph("removeUiRequest", JJ, !0);
      const ZJ = PJ.get(JJ);
      ZJ && (ZJ.tearDownNotification(), PJ.delete(JJ))
    }

    function iJ() {
      sJ.j.ph("clearUiRequests");
      for (const JJ of PJ.values()) JJ.tearDownNotification();
      PJ.clear()
    }

    function hJ(JJ, ZJ, cJ, sJ) {
      const xJ = "string" === typeof ZJ ? {
          translationKey: ZJ
        } : ZJ,
        FJ = nJ.NotificationProvider.showPromptPopup({
          title: xJ.translationKey,
          textOpts: {
            title: (0, WJ.h)(xJ.params, eJ.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: cJ,
          unlockPointerKey: "uiRequestPopup"
        });
      PJ.set(JJ, FJ), FJ.getResult().then((ZJ => {
        PJ.delete(JJ), "notificationTornDown" !== ZJ && sJ(ZJ)
      }))
    }
  },
  40659: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => RJ,
      g: () => SJ
    });
    const eJ = "ue:",
      sJ = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      nJ = "[A-Za-z0-9]{1,24}",
      WJ = 15,
      PJ = new RegExp(`^${nJ}$`);
    new RegExp(`^${eJ}(${[...sJ,"other"].join("|")}):(?:n|k(${nJ})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function xJ(JJ, ZJ, cJ, nJ, xJ) {
      const FJ = "string" === typeof JJ && sJ.includes(JJ) ? JJ : "other";
      let iJ = "n";
      return "string" === typeof ZJ ? iJ = PJ.test(ZJ) ? `k${ZJ}` : "n" : "number" === typeof cJ && Number.isInteger(cJ) && cJ >= 0 && cJ <= WJ && (iJ = `b${cJ}`), `${eJ}${FJ}:${iJ}:${nJ?1:0}${xJ?1:0}`
    }
    var FJ = cJ(1792),
      iJ = cJ(1884);
    let hJ = null;

    function SJ(JJ) {
      const ZJ = JJ instanceof Element && JJ !== document.body && JJ !== document.documentElement && !(0, FJ.s)(JJ) && !JJ.closest("#root");
      return {
        editable: (0, iJ.d)(JJ),
        outsideView: ZJ
      }
    }

    function RJ(JJ) {
      return hJ ??= function(JJ) {
        try {
          const {
            editable: ZJ,
            outsideView: cJ
          } = SJ(JJ.target), eJ = JJ;
          return xJ(JJ.type, eJ.code, eJ.button, ZJ, cJ)
        } catch {
          return xJ(null, null, null, !1, !1)
        }
      }(JJ), hJ
    }
  },
  40648: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      g: () => xJ,
      h: () => WJ,
      k: () => sJ
    });
    var eJ = cJ(186);

    function sJ(JJ) {
      const ZJ = JJ.endsWith(eJ.m);
      return {
        text: (ZJ ? JJ.slice(0, -eJ.m.length) : JJ) || null,
        dropsCache: ZJ
      }
    }
    const nJ = "Either your internet isn't working or this is a bug.";

    function WJ(JJ, ZJ) {
      const cJ = xJ(JJ);
      return null !== cJ.name && "" === eJ.e[cJ.name].text && null !== ZJ ? ZJ : cJ.reason
    }
    const PJ = "You were removed from the game.";

    function xJ(JJ) {
      var ZJ;
      let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const sJ = null !== (ZJ = Object.keys(eJ.e).find((ZJ => eJ.e[ZJ].code === JJ))) && void 0 !== ZJ ? ZJ : null;
      if (null === sJ) return {
        code: JJ,
        name: sJ,
        reason: null !== cJ && void 0 !== cJ ? cJ : `${nJ}\nCode: ${JJ}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: WJ,
        canReconnect: xJ = !1
      } = eJ.e[sJ], FJ = JJ === eJ.e.outdatedVersion.code || JJ === eJ.e.loadRecaptchaError.code;
      return {
        code: JJ,
        name: sJ,
        reason: "" !== WJ ? WJ : null !== cJ && void 0 !== cJ ? cJ : JJ === eJ.e.gameOrPluginKick.code ? PJ : `Code: ${JJ}`,
        canReconnect: xJ,
        automaticallyReconnect: JJ === eJ.e.customGameUpdated.code || JJ === eJ.e.duplicateLobbyNameError.code,
        requiresRefresh: FJ
      }
    }
  },
  40576: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      constructor() {
        this.members = new Map
      }
      apply(JJ) {
        const ZJ = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const eJ of JJ.Qs) {
          let JJ = this.members.get(eJ.Vs);
          if (JJ || (JJ = {
              name: null,
              settings: {}
            }, this.members.set(eJ.Vs, JJ), ZJ.added.push(eJ.Vs)), null !== eJ.Gs && (JJ.name = eJ.Gs), null !== eJ.ks || eJ.ds.length > 0) {
            const cJ = null === eJ.ks ? {} : JSON.parse(eJ.ks);
            Object.assign(JJ.settings, cJ);
            for (const ZJ of eJ.ds) delete JJ.settings[ZJ], cJ[ZJ] = void 0;
            ZJ.settingChanges.push({
              playerId: eJ.Vs,
              settings: cJ
            })
          }
        }
        for (const eJ of JJ.Ms) {
          const JJ = this.members.get(eJ);
          var cJ;
          if (JJ) this.members.delete(eJ), ZJ.removed.push({
            playerId: eJ,
            name: null !== (cJ = JJ.name) && void 0 !== cJ ? cJ : void 0
          })
        }
        return ZJ
      }
      has(JJ) {
        return this.members.has(JJ)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(JJ) {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = this.members.get(JJ)) || void 0 === cJ ? void 0 : cJ.name) && void 0 !== ZJ ? ZJ : void 0
      }
      getSettings(JJ) {
        var ZJ;
        return null === (ZJ = this.members.get(JJ)) || void 0 === ZJ ? void 0 : ZJ.settings
      }
      getSetting(JJ, ZJ) {
        var cJ;
        return null === (cJ = this.members.get(JJ)) || void 0 === cJ ? void 0 : cJ.settings[ZJ]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  40606: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ,
      h: () => sJ
    });
    const eJ = ["description", "label"];

    function sJ(JJ) {
      const ZJ = JJ.type;
      return {
        type: ZJ,
        params: JJ[ZJ]
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);