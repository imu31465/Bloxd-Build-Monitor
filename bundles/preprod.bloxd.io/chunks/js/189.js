export const id = 189;
export const ids = [189];
export const modules = {
  42313: (II, RI, sI) => {
    function WI(II) {
      return !(!II.lobbyLeaderboardInfo && !II.lobbyManage)
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  42250: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(35),
      QI = sI(2473);

    function TI(II) {
      let {
        taskId: RI,
        progress: sI
      } = II;
      const WI = QI.c.get("_tasks");
      null !== WI && void 0 !== WI && WI[RI] && QI.c.apply({
        _tasks: {
          ...WI,
          [RI]: {
            ...WI[RI],
            progress: sI
          }
        }
      })
    }
    WI.m.subscribe("clientTaskProgress", (II => {
      TI(II)
    }))
  },
  42194: (II, RI, sI) => {
    sI.d(RI, {
      e: () => Ws,
      h: () => Rs,
      j: () => ss
    });
    var WI = sI(2835),
      QI = sI(197),
      TI = sI(237),
      eI = sI(747),
      gI = sI(43),
      MI = sI(2854),
      OI = sI(2944),
      lI = sI(2909),
      AI = sI(1498);
    const cI = new WeakMap;
    class zI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          pcI: !0
        };
        this.callbacks = RI, this.options = sI, this.wTI = void 0, this.sessionId = void 0, this.nH = [], this.vcI = !1, this.pJ = !1, this.KcI = void 0, this.jH = 0, this.wMI = 0, this.rcI = (II, RI) => {
          if (this.pJ) return;
          const sI = Number(II);
          this.vcI ? this.dcI(sI, RI) : this.nH.push({
            id: sI,
            payload: RI
          })
        }, this.dispose = () => {
          this.pJ || (this.pJ = !0, cI.delete(this), this.nH.length = 0, this.KcI())
        }, this.wTI = II, this.sessionId = II.sessionId, cI.set(this, []), this.KcI = this.jcI()
      }
      ncI(II) {
        this.KcI(), this.wTI = II, this.sessionId = II.sessionId, this.jH = 0, this.wMI = 0, this.KcI = this.jcI()
      }
      get IH() {
        return this.wMI
      }
      jcI() {
        const II = this.wTI.mX("*", this.rcI);
        return this.options.pcI && this.wTI.Nk(this.dispose), II
      }
      dcI(II, RI) {
        try {
          (0, OI.ec)(II) && (RI = (0, OI.b)(II, lI.TA.from(RI)));
          const sI = cI.get(this)[II];
          if ("function" !== typeof sI) {
            if (this.callbacks.ZcI) return void this.callbacks.ZcI(II, RI);
            throw new Error(`No onMessage handler registered for message id ${II}`)
          }
          sI(RI)
        } catch (sI) {
          this.callbacks.LcI(`Error in onMessage ${II} with payload ${JSON.stringify(RI)}`, sI)
        } finally {
          this.jH++
        }
      }
      CcI() {
        for (const {
            id: II,
            payload: RI
          }
          of this.nH) {
          if (this.pJ) break;
          this.dcI(II, RI)
        }
        this.nH.length = 0
      }
      rC() {
        return this.pJ
      }
      FcI() {
        if (this.vcI || this.pJ) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          mX: (II, RI) => {
            if (this.vcI || this.pJ) throw new Error("Trying to call onMessage after registration finished");
            this.mX(II, RI)
          },
          finishRegistration: () => {
            if (this.pJ) throw new Error("Cannot finish message registration after disposal");
            this.vcI = !0, this.CcI()
          }
        }
      }
      mX(II, RI) {
        var sI, WI;
        null === (sI = (WI = this.callbacks).icI) || void 0 === sI || sI.call(WI);
        const QI = cI.get(this);
        for (; II > QI.length;) QI[QI.length] = null;
        QI[II] = RI
      }
      send(II, RI) {
        this.mcI(), (0, AI.D)(RI) ? this.wTI.uH(II, RI) : this.wTI.send(II, RI)
      }
      mcI() {
        var II, RI;
        (this.wMI++, 5 === JI++) && (!1 !== (null === (II = (RI = this.callbacks).icI) || void 0 === II ? void 0 : II.call(RI)) && (JI = 0))
      }
      VX() {
        this.dispose(), this.wTI.VX()
      }
      leave() {
        this.dispose(), this.wTI.leave()
      }
    }
    let JI = 0;
    var qI = sI(2858);
    class XI extends zI {
      constructor(II) {
        super(II, {
          icI: () => ((0, gI.r)(!0) && (0, WI.Bx)(), !gI.o),
          LcI: (II, RI) => {
            var sI;
            null === (sI = (0, MI.h)()) || void 0 === sI || sI.Kq(II, RI)
          }
        }, {
          pcI: !1
        }), (0, qI.c)(II)
      }
      ZH(II, RI) {
        return !!(0, qI.h)((0, qI.b)(), this.wTI, II, RI) && (this.mcI(), !0)
      }
      ncI(II) {
        this.VcI(), super.ncI(II), (0, qI.c)(II)
      }
      VX() {
        super.VX(), this.VcI()
      }
      VcI() {
        this.wTI.lE.zA.JY = void 0
      }
    }
    var wI = sI(35),
      EI = sI(2473),
      kI = sI(2200),
      bI = sI(39593),
      xI = sI(42200),
      SI = sI(41209),
      HI = sI(40977),
      pI = sI(744),
      vI = sI(41590);

    function KI(II, RI, sI) {
      const WI = function(II) {
          const RI = new Int32Array(II.length * vI.d);
          return II.forEach(((II, sI) => {
            const WI = sI * vI.d;
            if (4 === II.length) {
              const [sI, QI, TI, eI] = II;
              RI.set([sI, QI, TI, sI, QI, TI, eI], WI)
            } else {
              const [sI, QI, TI, eI, gI, MI, OI] = II;
              RI.set([sI, TI, gI, QI, eI, MI, OI], WI)
            }
          })), RI
        }(sI),
        QI = (RI, sI, WI, QI) => {
          II.setBlockNoMulti(RI, sI, WI, QI, !0)
        };
      II.client.gameRecorder.isCapturing() ? (0, vI.tb)(WI, (0, vI.rb)(WI), QI) : II.dc.FA.JF(WI, {
        N9: QI,
        isHookId: RI => II.blockChangeHasHooks(RI),
        watched: () => function(II, RI, sI) {
          const WI = [],
            QI = (II, RI, sI) => {
              WI.push(II, RI, sI)
            },
            TI = new Set;
          for (let eI = 0; eI < sI.length; eI += vI.d)
            for (let RI = (0, pI.Y)(sI[eI]); RI <= (0, pI.Y)(sI[eI + 3]); RI++)
              for (let WI = (0, pI.Y)(sI[eI + 1]); WI <= (0, pI.Y)(sI[eI + 4]); WI++)
                for (let gI = (0, pI.Y)(sI[eI + 2]); gI <= (0, pI.Y)(sI[eI + 5]); gI++) {
                  const sI = `${RI}|${WI}|${gI}`;
                  TI.has(sI) || (TI.add(sI), II.blockDataOwner.forEachDataCell(RI, WI, gI, QI))
                }
          return RI.forEachCell(QI), Int32Array.from(WI)
        }(II, RI, WI)
      }), II.dc.bWI()
    }

    function rI(II) {
      II.gTI = new Set, II.lTI = new Set, II.MTI = new Set, II.ATI = new Set, II.OTI = [], II.cTI = [], II.Z2 = new Set, II.bT = [], II.I5 = []
    }
    class dI {
      constructor(II) {
        this.dc = II
      }
      register(II) {
        const RI = this.dc,
          sI = (0, MI.d)();
        II.mX(OI.O, (II => {
          RI.FA.gTI.add(II), RI.FA.lTI.delete(II)
        })), II.mX(OI.W, (II => {
          RI.FA.lTI.add(II), RI.FA.gTI.delete(II)
        })), II.mX(OI.$d, (II => {
          RI.FA.lTI.delete(II), RI.FA.gTI.delete(II)
        })), II.mX(OI.T, (II => {
          RI.FA.MTI.add(II), RI.FA.ATI.delete(II)
        })), II.mX(OI.bb, (II => {
          RI.FA.ATI.add(II), RI.FA.MTI.delete(II)
        })), II.mX(OI.be, (II => {
          RI.FA.ATI.delete(II), RI.FA.MTI.delete(II)
        })), II.mX(OI.Q, (II => {
          (0, AI.eb)(II, RI.FA.cTI), (0, AI.eb)(II, RI.FA.OTI), RI.FA.OTI.push(II)
        })), II.mX(OI._, (II => {
          (0, AI.eb)(II, RI.FA.OTI), (0, AI.eb)(II, RI.FA.cTI), RI.FA.cTI.push(II)
        })), II.mX(OI.ae, (II => {
          (0, AI.eb)(II, RI.FA.OTI), (0, AI.eb)(II, RI.FA.cTI)
        })), II.mX(OI.uf, (II => {
          let {
            WW: sI,
            QW: WI
          } = II;
          WI ? RI.FA.Z2.delete(sI) : RI.FA.Z2.add(sI)
        })), II.mX(OI.tf, (II => {
          let {
            bT: WI,
            xT: QI
          } = II;
          sI.updateWalkThroughRect(RI.pU, WI, QI)
        })), (0, WI.onGameResetOnce)((() => {
          rI(RI.FA)
        })), II.mX(OI.$b, (II => {
          SI.d.applyServerUpdate(II)
        })), II.mX(OI.gb, (II => {
          sI.applyServerBlocks((() => {
            ! function(II, RI) {
              for (const {
                  wW: sI,
                  EW: WI
                }
                of RI) {
                const RI = HI.e[WI];
                if (RI) {
                  const {
                    compX: WI,
                    compY: QI,
                    compZ: TI,
                    mainMultiblock: eI
                  } = RI;
                  II.BX(sI[0] - WI, sI[1] - QI, sI[2] - TI, eI)
                }
              }
              for (const {
                  wW: sI,
                  EW: WI,
                  kW: QI
                }
                of RI) II.setBlockNoMulti(sI[0], sI[1], sI[2], WI, !0), II.blockDataOwner.setBlockData(sI[0], sI[1], sI[2], null === QI ? void 0 : JSON.parse(QI)), II.blockAdded(sI[0], sI[1], sI[2], WI)
            }(sI, II)
          })), wI.m.QA("changeBlockFail", II), wI.m.QA("blockChangeRefused"), sI.client.triggerGameCallback("onChangeBlockFail", II), wI.m.QA("EditBoard", {
            pos: null
          }), wI.m.QA("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const QI = II => {
          sI.applyServerBlocks((() => {
            KI(sI, SI.d, II)
          }))
        };
        II.mX(OI.Fb, QI), II.mX(OI.Rb, QI), II.mX(OI.kf, (II => {
          let {
            LR: RI,
            CR: WI
          } = II;
          if (sI.QII(RI[0], RI[1], RI[2])) {
            const II = (0, MI.d)().Wk(RI[0], RI[1], RI[2]);
            (0, MI.d)().updateMailboxContents(RI[0], RI[1], RI[2], II, WI)
          }
        })), II.mX(OI.se, (II => {
          let {
            pos: RI,
            data: WI
          } = II;
          sI.blockDataOwner.setBlockData(RI[0], RI[1], RI[2], WI), sI.blockAdded(RI[0], RI[1], RI[2], sI.Wk(RI[0], RI[1], RI[2]))
        }))
      }
    }
    var jI = sI(40296),
      nI = sI(39459),
      ZI = sI(41249),
      LI = sI(41095),
      CI = sI(41266);
    class FI {
      constructor(II, RI) {
        this.dc = II, this.setUpQueuedEntity = RI
      }
      register(II) {
        const RI = this.dc,
          sI = (0, MI.d)();
        II.mX(OI.M, (II => {
          let {
            ST: RI,
            HT: sI
          } = II;
          this.setUpQueuedEntity(RI), RI = (0, nI.d)(RI), (0, MI.d)().client.gameRecorder.recordBulletShot(RI, sI), wI.m.QA(`bulletShot|${RI}`, {
            bulletDirections: sI
          })
        })), II.mX(OI.ac, (II => {
          let {
            hR: RI,
            Is: sI
          } = II;
          wI.m.QA("damagedByOtherPlayer", {
            hR: RI,
            direction: sI
          }, !0)
        })), II.mX(OI.wd, (II => {
          wI.m.QA("playerKilled", II, !0), (0, nI.n)(II.killerEId) && !(0, nI.n)(II.deadEId) && wI.m.QA("sessionReplayPlayerKill", {
            killstreak: II.killstreak
          }), (0, MI.d)().client.gameRecorder.recordPlayerKilled(II.deadEId, II.killerEId, II.withItem, II.killstreak)
        })), II.mX(OI.Kb, (II => {
          wI.m.QA("customKillfeed", II, !0), (0, MI.d)().client.gameRecorder.recordCustomKillfeed(II.killer, II.victim, II.withItem)
        })), II.mX(OI.Id, (II => {
          let {
            lR: sI,
            AR: WI
          } = II;
          this.setUpQueuedEntity(sI);
          const QI = RI.zK.VQI(sI);
          null !== QI && void 0 !== QI && QI.isGun() && QI.reload(Date.now(), WI)
        })), II.mX(OI.oe, (II => {
          let {
            PR: sI,
            sR: WI
          } = II;
          const QI = WI ? (0, CI.i)(RI, WI) : void 0;
          wI.m.QA("sendHitmarker", {
            PR: sI,
            screenPos: QI
          }, !0)
        })), II.mX(OI.Mc, (II => {
          let {
            hI: WI,
            IR: QI,
            WR: TI,
            QR: eI,
            eR: gI,
            gR: MI,
            MR: OI
          } = II;
          this.setUpQueuedEntity(WI), WI = (0, nI.d)(WI);
          const lI = RI.zK.nQI(WI);
          if (lI && (lI.lastHurtTime = performance.now()), (0, ZI.playRigHurt)(RI, WI, MI), wI.m.QA("lifeformHurt", {
              eId: WI,
              MR: OI
            }), QI) {
            const II = (0, CI.i)(RI, QI.sR);
            wI.m.QA("yourAttackHit", {
              PR: eI,
              screenPos: II,
              hitSelf: WI === RI.pU
            })
          }
          WI === RI.pU && (sI.shakePlayerCamera(WI, gI / 40, 200), wI.m.QA("closeShopOnDamaged", null), wI.m.QA("damagedByOtherPlayer", {
            hR: null,
            direction: MI,
            eR: gI
          }, !0));
          const AI = RI.zK.Fk(WI);
          if (AI && (TI || eI)) {
            const II = [AI[0], AI[1] + 1, AI[2]];
            TI && (0, LI.m)(RI, LI.B, II, 15), eI && (0, LI.m)(RI, LI.p, II, 10)
          }
        })), II.mX(OI.Jc, (II => {
          let {
            wT: sI,
            ET: WI,
            kT: QI
          } = II;
          (0, jI.b)(RI).setHealthFrac((0, nI.d)(sI), QI), wI.m.QA("lifeformHealthChanged", {
            eId: (0, nI.d)(sI),
            ET: WI,
            kT: QI
          })
        })), II.mX(OI.J, (II => {
          let {
            oI: sI,
            yI: WI
          } = II;
          (0, MI.d)().playerAttacked(RI.pU, sI, WI)
        })), II.mX(OI.lb, (() => {
          const II = RI.zK.VQI(RI.pU);
          null !== II && void 0 !== II && II.isChargeable() && II.finishCharging(!1, Date.now())
        })), II.mX(OI.Nb, (II => {
          let {
            UR: RI,
            GR: sI,
            uR: WI,
            NR: QI,
            aR: TI,
            oR: eI
          } = II;
          RI = (0, nI.d)(RI), (0, MI.d)().client.updateEffect(RI, sI, {
            displayName: WI,
            icon: QI,
            duration: TI,
            level: eI
          })
        })), II.mX(OI.Md, (II => {
          let {
            UR: RI,
            GR: sI
          } = II;
          RI = (0, nI.d)(RI), (0, MI.d)().client.removeEffect(RI, sI)
        })), II.mX(OI.ff, (II => {
          wI.m.QA("ttbEffectMultiplier", II)
        }))
      }
    }
    var iI = sI(42219),
      mI = sI(40288),
      VI = sI(3416),
      DI = sI(41276),
      BI = sI(39442),
      tI = sI(39444),
      fI = sI(40226),
      YI = sI(40321),
      UI = sI(41278),
      GI = sI(42226);
    class uI {
      constructor(II, RI) {
        this.dc = II, this.setUpQueuedEntity = RI
      }
      register(II) {
        const RI = this.dc,
          sI = (0, MI.d)();
        II.mX(OI.Xc, (II => {
          let {
            eId: sI,
            settings: WI
          } = II;
          (0, YI.f)(sI);
          for (const RI in WI)(0, YI.c)(sI, RI, WI[RI]);
          if ("canSee" in WI && RI.zK.LWI(sI, "hidingMeshManager")) {
            const II = RI.zK.getState(sI, "hidingMeshManager");
            II.canSee = (0, UI.d)("canSee", WI.canSee), II._forceUpdate = !0
          }
        })), II.mX(OI.F, (II => {
          let {
            rI: sI,
            dI: WI,
            animationScript: QI,
            jI: TI,
            nI: eI,
            ZI: gI,
            LI: OI
          } = II;
          sI = (0, nI.d)(sI);
          const lI = null === QI && null !== gI ? (0, iI.e)(gI, OI) : QI;
          (0, MI.d)().client.gameRecorder.recordAnimateEntity(sI, WI, lI, TI, eI), (0, jI.b)(RI).animations.animateEntity(sI, WI, QI, TI, eI, gI, OI), null !== QI || sI === RI.pU && WI === mI.e.Emote && (0, MI.d)().client.cameraController.endTemporaryThirdPerson()
        })), II.mX(OI.ne, (II => {
          (0, GI.e)(II)
        })), II.mX(OI.ud, (II => {
          for (const RI of II)(0, DI.D)(RI);
          wI.m.QA("playerCosmeticsUpdated", II, !0)
        })), II.mX(OI.H, (II => {
          for (const sI of II)(0, fI.e)(RI, sI)
        })), II.mX(OI.Zc, (II => {
          (0, LI.n)(RI, (0, AI.o)(II))
        })), II.mX(OI.bd, (II => {
          VI.g[II.nW] ? (0, LI.n)(RI, {
            ...VI.g[II.nW],
            pos1: II.pos1,
            pos2: II.pos2
          }) : console.error(`Unknown preset id: ${II.nW}`)
        })), II.mX(OI.rd, (II => {
          var RI, sI;
          let {
            oT: WI,
            PT: QI,
            yT: TI,
            hT: eI
          } = II, {
            Re: gI,
            se: OI
          } = null !== eI && void 0 !== eI ? eI : {};
          const {
            Ie: lI
          } = null !== eI && void 0 !== eI ? eI : {};
          gI = null !== (RI = gI) && void 0 !== RI ? RI : void 0, OI = null !== (sI = OI) && void 0 !== sI ? sI : void 0, "string" === typeof lI && this.setUpQueuedEntity(lI), (0, MI.d)().client.gameRecorder.recordPlaySound(WI, QI, TI, eI), BI.e.play((0, tI.i)(WI), QI, lI, gI, OI).rate(TI)
        })), II.mX(OI.of, (II => {
          for (const RI in II) {
            const WI = II[RI];
            for (const II in WI) sI.client.meshCreator.handleParticleSystemUpdate(RI, II, WI[II])
          }
        }))
      }
    }
    var NI = sI(40955),
      aI = sI(40927);
    class oI {
      constructor(II) {
        this.dc = II
      }
      register(II) {
        const RI = this.dc,
          sI = (0, MI.d)();

        function WI() {
          return RI.zK.XQI(RI.pU)
        }
        II.mX(OI.sc, (II => {
          let {
            MW: sI,
            OW: WI,
            lW: QI,
            AW: TI,
            cW: eI,
            zW: gI,
            JW: MI,
            qW: OI,
            XW: lI
          } = II;
          if (!RI.zK.LWI(sI, "itemState")) return void(0, NI.m)(RI, sI, [eI, gI, MI], WI, {
            amount: QI,
            attributes: JSON.parse(TI),
            qW: OI,
            size: lI
          });
          const AI = RI.zK.getState(sI, "itemState");
          AI.amount = QI, AI.qW = OI, AI.creationTime = Date.now(), (0, aI.setServerPosition)(RI.zK.getState(sI, "smoothToServerPos"), eI, gI, MI)
        })), II.mX(OI.db, (II => {
          (0, jI.b)(RI).setCantPickUp(II, !0), RI.zK.LWI(II, "itemState") && (RI.zK.getState(II, "itemState").qW = !0)
        })), II.mX(OI._d, (II => {
          (0, jI.b)(RI).setCantPickUp(II, !1), RI.zK.LWI(II, "itemState") && (RI.zK.getState(II, "itemState").qW = !1)
        })), II.mX(OI.od, (II => {
          let {
            pickUpItems: RI,
            pickUpAckSeq: sI
          } = II;
          for (const {
              name: QI,
              amount: TI,
              attributes: eI
            }
            of RI) WI().pickUpItem({
            name: QI,
            amount: TI,
            typeObj: NI.x[QI],
            attributes: eI
          });
          (0, MI.d)().client.inventoryPrediction.serverChangeApplied(sI)
        })), II.mX(OI.Ke, (II => {
          let {
            index: sI,
            name: WI,
            amount: QI,
            attributes: TI,
            setSlotAckSeq: eI
          } = II;
          const gI = RI.zK.wQI(RI.pU);
          (sI < gI.playerInventory.numSlots || gI.VT || gI.inCreative) && gI.setItemSlot(sI, WI, QI, TI), (0, MI.d)().client.inventoryPrediction.serverChangeApplied(eI)
        })), II.mX(OI.oc, (II => {
          (0, MI.d)().client.inventoryPrediction.acknowledge(II)
        })), II.mX(OI.B, (II => {
          let {
            dR: RI,
            jR: sI,
            nR: WI,
            ZR: QI
          } = II;
          (0, MI.d)().client.itemDropPrediction.onActionItemDrops(RI, sI, WI, QI)
        })), II.mX(OI.Cb, (II => {
          WI().clearInventory(), (0, MI.d)().client.inventoryPrediction.serverChangeApplied(II)
        })), II.mX(OI.Ne, (II => {
          wI.m.QA("setSelectedInventorySlotI", II, !0)
        })), II.mX(OI.vb, (II => {
          let {
            pT: sI,
            vT: WI,
            KT: QI,
            rT: TI,
            dT: eI,
            jT: gI,
            nT: OI,
            ZT: lI
          } = II;
          const AI = RI.zK.wQI(RI.pU);
          if (gI) {
            const {
              FT: II,
              iT: RI
            } = lI;
            return (0, MI.d)().client.inventoryPrediction.UsI(RI, (() => {
              AI.chestRefreshed(WI, QI, TI, OI, II)
            })) && wI.m.QA("chestToggleFromServer", !1, !0), void wI.m.QA("chestRefreshedFromServer")
          }(sI || AI.VT) && (sI ? (AI.chestOpened(WI, QI, TI, eI, OI), null !== eI && (0, MI.d)().client.ironChestPasskeyCache.onChestOpened(TI, eI)) : AI.chestClosed(), wI.m.QA("chestToggleFromServer", sI, !0))
        })), II.mX(OI.Lb, (II => {
          let {
            craftingRecipeItemName: WI,
            recipesForItem: QI
          } = II;
          WI ? sI.craftingManager.editRecipesForPlayer(RI.pU, WI, QI) : sI.craftingManager.resetAllPlayerRecipes(RI.pU), wI.m.QA("craftingRecipesEdited", {
            itemName: WI,
            recipesForItem: QI
          })
        })), II.mX(OI.Qd, (II => {
          let {
            TW: RI,
            eW: sI,
            gW: QI
          } = II;
          WI().removeItemName(RI, sI), (0, MI.d)().client.inventoryPrediction.serverChangeApplied(QI)
        })), II.mX(OI.Pd, (II => {
          let {
            cR: WI
          } = II;
          sI.craftingManager.removeRecipes(RI.pU, WI), wI.m.QA("craftingRecipesEdited", {
            itemName: WI,
            recipesForItem: []
          })
        }))
      }
    }
    var PI = sI(8205),
      yI = sI(40775),
      hI = sI(437),
      IR = sI.n(hI),
      RR = sI(6017),
      sR = sI(40862),
      WR = sI(41432),
      QR = sI(40771);
    class TR {
      constructor(II, RI) {
        this.dc = II, this.setUpQueuedEntity = RI
      }
      register(II) {
        const RI = this.dc,
          sI = (0, MI.d)();
        II.mX(OI.$e, (II => {
          let {
            qI: sI,
            XI: QI,
            wI: TI,
            EI: eI
          } = II;
          const gI = [QI, TI, eI];
          RI.zK.setPosition(RI.pU, gI), (0, WI.sendColyMessage)(OI.Rg, {
            FM: sI,
            iM: RR.f
          }), wI.m.QA("localPlayerTeleported", {
            pos: gI,
            isCorrection: !1
          })
        })), II.mX(OI.id, (II => {
          let {
            bW: RI,
            xW: sI,
            SW: WI,
            HW: QI
          } = II;
          this.setUpQueuedEntity(RI);
          const TI = [sI, WI, QI];
          wI.m.QA(`otherPlayerTeleported|${RI}`, {
            pos: TI
          })
        })), II.mX(OI.Ad, (II => {
          let {
            VW: sI,
            DW: QI,
            BW: TI,
            tW: eI,
            fW: gI,
            YW: MI,
            UW: lI,
            uW: AI,
            GW: cI,
            oW: zI
          } = II;
          const JI = [QI, TI, eI];
          RI.zK.setPosition(RI.pU, JI);
          const qI = RI.zK.aWI(RI.pU),
            XI = RI.zK.Y5(RI.pU);
          IR().set(XI.m_, 0, 0, 0), IR().set(XI.B_, 0, 0, 0), IR().set(XI.qX, gI, MI, lI), XI.f_(), qI._flying = null !== zI, zI ? (qI.flyAccel.PW = zI.PW, qI.flyAccel.yW = zI.yW) : qI.flyAccel.reset(), AI && qI.movementType === PI.m.GLIDING && (qI.NW = AI.NW, IR().copy(qI.aW, AI.aW)), (0, WI.sendColyMessage)(OI.Rg, {
            FM: sI,
            iM: RR.f
          }), wI.m.QA("localPlayerTeleported", {
            pos: JI,
            isCorrection: !0
          })
        })), II.mX(OI.Qe, (II => {
          let {
            vehicleEId: RI,
            overrides: sI
          } = II;
          (0, MI.d)().applyRiddenVehicleSettingOverrides(RI, sI)
        })), II.mX(OI.pf, (II => {
          let {
            uI: sI,
            NI: WI,
            aI: QI
          } = II;
          const TI = RI.zK.aWI(RI.pU).physicsState.type === PI.q.SLEEPING && sI === PI.q.DEFAULT;
          (0, MI.d)().updatePositionAndPhysics(RI.pU, {
            type: sI,
            tier: WI
          }, !0, QI), TI && (0, MI.d)().updateHeldVehicleStatus()
        })), II.mX(OI.ib, (II => {
          let {
            UQ: sI,
            GQ: WI
          } = II;
          RI.zK.JQI(RI.pU).setPose(sI, WI)
        })), II.mX(OI.we, (II => {
          const {
            OA: sI,
            NQI: WI
          } = (0, yI.c)([II[0], II[1], II[2]]);
          QR.e.setLookDirection(RI, sI, WI), (0, sR.x)(sI, WI);
          const QI = RI.zK.JQI(RI.pU);
          QI && (QI.heading = sI)
        })), II.mX(OI.Ae, (II => {
          sI.client.cameraController.setCameraZoom(II)
        })), II.mX(OI.Te, (II => {
          let {
            DQ: WI,
            BQ: QI
          } = II;
          sI.shakePlayerCamera(RI.pU, WI, QI)
        })), II.mX(OI.wc, (II => {
          RI.zK.JQI(RI.pU).jumpMultiplier.setMultiplierType("jumpEffectAmount", II)
        })), (0, WI.onGameResetOnce)((() => {
          RI.zK.JQI(RI.pU).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), II.mX(OI.G, (II => {
          RI.zK.Y5(RI.pU).applyImpulse(II)
        })), II.mX(OI.Se, (II => {
          const sI = RI.zK.Y5(RI.pU);
          IR().set(sI.m_, 0, 0, 0), IR().set(sI.B_, 0, 0, 0), IR().copy(sI.qX, II), sI.f_()
        })), (0, WI.onGameResetOnce)((() => {
          (0, WR.setFloatingYValue)(RI.zK.getState(RI.pU, "physics"), RI.zK.bII(RI.pU), null)
        })), II.mX(OI.Qb, (II => {
          let {
            Qe: sI,
            Te: WI,
            ee: QI
          } = II;
          const TI = (0, nI.d)(sI);
          if (TI === RI.pU) {
            const II = RI.zK.bII(RI.pU).position;
            QI ??= Math.floor(II[1]) - 1, (0, WR.setFloatingYValue)(RI.zK.getState(RI.pU, "physics"), RI.zK.bII(RI.pU), WI ? QI : null)
          }(0, jI.b)(RI).setFloating(TI, WI, QI);
          const eI = RI.zK.getState(TI, "floating");
          eI && (eI.isFloating = WI, eI.ee = WI ? QI : null)
        }))
      }
    }

    function eR(II, RI, sI, WI, QI) {
      let TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!II.zK.qQI(II.pU)) return console.log("Got resync inven but don't have inven component"), void RI.acknowledge(WI);
      TI && console.error("Had to sync inven"), RI.UsI(WI, QI) && sI.QA("chestToggleFromServer", !1, !0), sI.QA("syncedInvenFromServer")
    }
    var gR = sI(42237),
      MR = sI(10947),
      OR = sI(42242),
      lR = sI(2475);
    var AR = sI(6005);

    function cR(II) {
      const RI = II.FA;
      let sI = 0,
        QI = -1,
        eI = -1 / 0,
        gI = null,
        MI = !0;
      const lI = () => {
        if (++sI % 10 !== 0) return;
        const lI = (0, WI.getLastReceivedPacketId)();
        if (lI <= QI) return;
        const [AI, cI, zI] = II.zK.Fk(II.pU), JI = ! function(II) {
          var RI;
          let sI = null === (RI = II.zK.hQI(II.pU)) || void 0 === RI ? void 0 : RI.EJ;
          if (void 0 === sI) return !1;
          const WI = new Set;
          for (; void 0 !== sI && !WI.has(sI);) {
            var QI;
            WI.add(sI);
            const RI = II.zK.getState(sI, "smoothToServerPos"),
              TI = Array.isArray(RI) ? null : null === RI || void 0 === RI ? void 0 : RI.serverPosition;
            if (TI) {
              const RI = II.zK.Fk(sI);
              if (Math.abs(RI[0] - TI[0]) > 10 || Math.abs(RI[1] - TI[1]) > 10 || Math.abs(RI[2] - TI[2]) > 10) return !0
            }
            sI = null === (QI = II.zK.hQI(sI)) || void 0 === QI ? void 0 : QI.EJ
          }
          return !1
        }(II) && function(II, RI, sI, WI) {
          const QI = TI.i.kA;
          for (let TI = 0; TI < II.length; TI++) {
            const eI = II[TI];
            if (!(0, AR.h)(RI, sI, WI, eI[0] * QI, eI[1] * QI, eI[2] * QI)) return !1
          }
          return !0
        }(RI.RX.lA, AI, cI, zI), qI = null === gI || Math.abs(AI - gI[0]) > 8 || Math.abs(cI - gI[1]) > 8 || Math.abs(zI - gI[2]) > 8, XI = !MI || qI || performance.now() - eI >= 1e4;
        MI = JI, JI && XI && (QI = lI, eI = performance.now(), gI = [AI, cI, zI], (0, WI.sendColyMessage)(OI.vg, {
          wO: lI
        }))
      };
      return II.on("nA", lI), () => {
        II.off("nA", lI)
      }
    }
    var zR = sI(42244),
      JR = sI(1918),
      qR = sI(4480),
      XR = sI(2309),
      wR = sI(4653),
      ER = sI(6423);
    class kR {
      constructor(II, RI, sI) {
        this.dc = II, this.gameNameWithVariation = RI, this.connectionResume = sI, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        ER.d.reset(), (0, gR.e)()
      }
      startChunkReports() {
        const II = function(II) {
            let RI = null,
              sI = -1 / 0,
              QI = null;
            const TI = () => {
                QI = null;
                const TI = Math.ceil(II.yV[0]),
                  eI = Math.ceil(II.yV[1]);
                RI && RI[0] === TI && RI[1] === eI || (RI = [TI, eI], sI = performance.now(), (0, WI.sendColyMessage)(OI.sg, {
                  vO: TI,
                  KO: eI
                }))
              },
              eI = () => {
                null === QI && (QI = setTimeout(TI, Math.max(0, sI + 250 - performance.now())))
              };
            return TI(), II.on("addRemoveDistanceChanged", eI), () => {
              II.off("addRemoveDistanceChanged", eI), null !== QI && (clearTimeout(QI), QI = null)
            }
          }(this.dc.FA),
          RI = cR(this.dc);
        this.stopChunkReports = () => {
          II(), RI()
        }
      }
      restartChunkStreaming() {
        (0, sR.n)(this.dc, (0, MI.d)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - zR.d)), this.startChunkReports()
      }
      register(II) {
        const RI = this.dc,
          sI = (0, MI.d)();
        II.mX(OI.Tc, (II => {
          EI.c.applyNewClientOptions(II)
        })), II.mX(OI.pd, (II => {
          qR.c.onReceiveColyseusPing(II)
        })), II.mX(OI.Be, (II => {
          let {
            key: RI,
            value: sI
          } = II;
          (0, kI.setCookie)(this.gameNameWithVariation, RI, sI)
        })), II.mX(OI.He, (II => {
          wI.m.QA("setDiscordReportKey", II)
        })), (0, WI.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), II.mX(OI.ic, (QI => {
          const {
            II: TI,
            RI: eI
          } = QI;
          if ((0, WI.setAdjustment)(eI), this.connectionResume.onInitialInfo(QI.sI, QI.WI), WI.offlineInputReplay.lH(QI.QI), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", TI);
            try {
              null === QI.TI && (0, MI.d)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), rI(RI.FA), EI.c.apply({
                shopInfo: null,
                _shopVersion: lR.b
              });
              const sI = RI.zK.wQI(RI.pU);
              sI.VT && (sI.chestClosed(), wI.m.QA("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), wI.m.QA("initInfoReceived", II)
            } finally {
              const II = null === QI.TI ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = II, this.connectionResume.onResumeInitialInfo(QI.TI, (() => {
                II.endSeq = (0, MI.d)().client.inventoryPrediction.lastActionSeq
              })), null === II && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", TI), wI.m.QA("sessionReplayJoinTicket", QI.OI), XR.e.markAdmitted(), (0, sR.q)(RI), wI.m.QA("loadingScreenState", "loadingPage:loadingWorld"), RI.WU = TI, RI.zK.LWI(RI.pU, RI.zK.names.entityName) && RI.zK.rG(RI.pU, RI.zK.names.entityName), (0, MI.d)().setEntityName(RI.WU, (0, MI.d)().getRawEntityName(RI.pU)), RI.DX[RI.WU] = {}, RI.zK.vG(RI.pU, RI.zK.names.entityName), wI.m.QA("initInfoReceived", II), this.startChunkReports(), sI.client.onServerConnectionFinalised()
        })), II.mX(OI.le, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const II = this.replayResume;
            if (this.replayResume = null, !II) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: sI
            } = (0, MI.d)().client, {
              sync: QI
            } = II, TI = new Set(WI.offlineInputReplay.takeDroppedActions());
            if (QI) {
              var eI;
              const WI = null !== (eI = II.endSeq) && void 0 !== eI ? eI : sI.lastActionSeq;
              sI.forget((II => II > QI.iT && II <= WI || TI.has(II))), eR(RI, sI, wI.m, QI.iT, QI.load)
            } else sI.dropPending(), sI.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), II.mX(OI.Ye, (II => {
          let {
            mT: sI,
            YT: WI,
            iT: QI
          } = II;
          const {
            inventoryPrediction: TI
          } = (0, MI.d)().client, eI = () => {
            RI.zK.wQI(RI.pU).loadFromString(sI)
          };
          this.replayResume && (this.replayResume.sync = {
            iT: QI,
            load: eI
          }), eR(RI, TI, wI.m, QI, eI, WI)
        })), II.mX(OI.Fd, (II => {
          let {
            type: RI,
            location1: sI,
            location2: WI,
            location3: QI,
            score: TI
          } = II;
          (0, wR.logProgressionEvent)({
            type: RI,
            location1: sI,
            location2: WI,
            location3: QI,
            score: TI
          })
        })), II.mX(OI.ie, (II => {
          let {
            type: RI,
            resourceType: sI,
            amount: WI,
            category: QI,
            itemName: TI
          } = II;
          (0, wR.logResourceEvent)({
            type: RI,
            resourceType: sI,
            amount: WI,
            category: QI,
            itemName: TI
          })
        })), II.mX(OI.Fc, (II => {
          let {
            leaveEventType: RI,
            category: sI,
            subCategory: WI,
            value: QI
          } = II;
          (0, wR.updateLeaveValue)({
            leaveEventType: RI,
            category: sI,
            subCategory: WI,
            value: QI
          })
        })), II.mX(OI.Ib, (II => {
          let {
            cat1: RI,
            cat2: sI,
            cat3: WI,
            value: QI
          } = II;
          (0, wR.logCustomAnalyticsEvent)({
            cat1: RI,
            cat2: sI,
            cat3: WI,
            value: QI
          })
        })), II.mX(OI.yc, (II => {
          (0, MI.d)().client.leaveGameUnwanted({
            reason: (0, MR.b)(II),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, JR.navigatePreserveSearch)("/")
        })), II.mX(OI.qe, (II => {
          wI.m.QA("serverUpdating", Date.now() + II, !0)
        })), II.mX(OI.Sc, OR.e), II.mX(OI.Oc, (II => {
          console.error(`[logErrorToConsole]: ${II}`)
        }))
      }
    }
    var bR = sI(42250),
      xR = sI(42256),
      SR = sI(1326),
      HR = sI(39962),
      pR = sI(3839),
      vR = sI(5594);
    class KR {
      constructor(II, RI) {
        this.dc = II, this.clientApi = RI
      }
      register(II) {
        const RI = this.dc,
          sI = (0, MI.d)();
        II.mX(OI.sb, (II => {
          let {
            chatMsgId: RI,
            worldCodeLineId: sI,
            content: WI,
            chatterEId: QI,
            chatterObjectsToReplay: TI
          } = II;
          wI.m.QA("chat", {
            serverChatMsgId: RI,
            worldCodeLineId: sI,
            content: WI,
            chatterEId: QI,
            chatterObjectsToReplay: TI
          }, !0)
        })), II.mX(OI.pb, (II => {
          let {
            chatMsgId: RI
          } = II;
          wI.m.QA("chatRemoved", RI, !0)
        })), II.mX(OI.cf, (II => {
          wI.m.QA("TopRightHelper", II, !0)
        })), II.mX(OI.Ze, (II => {
          (0, bR.e)(II)
        })), II.mX(OI.Cc, (II => {
          let {
            category: RI,
            timeframe: sI,
            data: WI
          } = II;
          wI.m.QA("leaderboardResponse", {
            category: RI,
            timeframe: sI,
            data: WI
          })
        })), II.mX(OI.Xe, (() => {
          wI.m.QA("showShopTutorial", null, !0)
        })), II.mX(OI.Bd, (II => {
          wI.m.QA("progressBarUpdate", II, !0)
        })), II.mX(OI.lc, (II => {
          wI.m.QA("middleScreenBarInitiate", {
            duration: II.FW,
            iW: II.iW,
            horizBarRemOffset: II.mW
          }, !0)
        })), II.mX(OI.Ud, (() => {
          wI.m.QA("middleScreenBarRemove", !0)
        })), II.mX(OI.De, (II => {
          let {
            id: RI,
            position: sI,
            style: WI,
            ge: QI,
            Oe: TI
          } = II;
          wI.m.QA("setDirectionArrow", {
            id: RI,
            position: sI,
            style: WI,
            text: (0, OI.n)(QI),
            Oe: TI
          }, !0)
        })), II.mX(OI.Ab, (II => {
          let {
            id: RI
          } = II;
          wI.m.QA("clearDirectionArrow", {
            id: RI
          }, !0)
        })), II.mX(OI.Gb, (II => {
          (0, vR.onCosmeticPackGranted)(II)
        })), II.mX(OI.cd, (II => {
          let {
            id: RI,
            hW: sI
          } = II;
          const {
            type: QI,
            params: TI
          } = (0, xR.f)(sI), eI = {
            ...TI
          };
          for (const WI of xR.e) WI in eI && eI[WI] && (eI[WI] = (0, OI.n)(eI[WI]));
          ER.d.queueQTE(RI, QI, eI).getResult().then((II => {
            "boolean" === typeof II && (0, WI.sendColyMessage)(OI.zi, {
              qteId: RI,
              qteResponse: II
            })
          }))
        })), II.mX(OI.Wd, (II => {
          ER.d.cancelQTE(II)
        })), (0, WI.onGameResetOnce)((() => {
          ER.d.reset()
        })), II.mX(OI.gd, (II => {
          let {
            id: RI,
            clientParameters: sI
          } = II;
          (0, gR.i)(RI, sI)
        })), II.mX(OI.Yd, (II => {
          (0, gR.k)(II)
        })), II.mX(OI.hf, (II => {
          let {
            text: RI,
            id: sI,
            destructive: QI
          } = II;
          (0, gR.o)(sI, RI, QI, (II => {
            (0, WI.sendColyMessage)(OI.Sj, {
              Vl: sI,
              Dl: II,
              Bl: 5
            })
          }))
        })), II.mX(OI.ld, (II => {
          let {
            info: RI
          } = II;
          wI.m.QA("overShopInfo", RI, !0)
        })), II.mX(OI.Wb, (II => {
          let {
            ZW: sI,
            LW: WI
          } = II;
          this.clientApi.openShop(RI.pU, sI, WI)
        })), II.mX(OI.Vb, (II => {
          let {
            tQ: RI,
            fQ: sI,
            YQ: WI
          } = II;
          wI.m.QA("flyingMiddleMessage", {
            content: (0, OI.n)(RI),
            fQ: sI,
            YQ: WI
          }, !0)
        })), II.mX(OI.yf, (II => {
          const RI = II === SR.e ? null : {
            message: `Currently loaded as variation: ${II}`,
            type: "Warning"
          };
          wI.m.QA("showPermanentBottomMessage", RI, !0)
        })), II.mX(OI._b, (II => {
          let {
            messageType: RI,
            data: WI
          } = II;
          (0, HR.g)(RI) ? (0, HR.e)(RI, WI) : ("freeCamPerms" === RI && sI.client.freeCameraController.setPerms(WI.key, WI.value), sI.client.triggerGameCallback("onReceivedMessageFromServer", RI, WI))
        })), II.mX(OI.Eb, pR.l)
      }
    }
    class rR {
      constructor(II, RI, sI, WI) {
        this.gameNameWithVariation = II, this.dc = sI, this.connectionResume = WI, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new xI.e(RI, this.dc)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, WI.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      ncI(II) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new xI.e(II, this.dc), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(II, RI) {
        const sI = this.dc,
          WI = II => {
            this.stateReplicationHandler.setUpIfQueued(II)
          };
        new kR(sI, this.gameNameWithVariation, this.connectionResume).register(II), new dI(sI).register(II), new oI(sI).register(II), new FI(sI, WI).register(II), new uI(sI, WI).register(II), new KR(sI, RI).register(II), new TR(sI, WI).register(II)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var dR = sI(42258),
      jR = sI(42265),
      nR = sI(795),
      ZR = sI(2254);
    class LR {
      constructor(II, RI, sI, WI) {
        this.msgHandler = sI, this.listener = WI, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new dR.e({
          reconnect: II,
          isLive: () => WI.isLive(),
          onReconnected: II => {
            this.resumeOnRoom(II)
          },
          onGaveUp: (II, RI) => {
            WI.onGaveUp(II, RI)
          },
          freeze: RI,
          releaseSeat: RI => {
            II(RI).then((II => {
              II.leave(!0)
            }), (II => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", II)
            }))
          }
        })
      }
      onInitialInfo(II, RI) {
        this.session.onInitialInfo(II, RI)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(II, RI) {
        if (this.session.onResuming(), null === II) {
          try {
            (0, MI.d)().client.itemDropPrediction.reset()
          } catch (sI) {
            console.error("Error dropping the item drop predictions on resuming", sI)
          }
          return WI.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, MI.d)().client.itemDropPrediction.onResumeReplayOffered(), WI.offlineInputReplay.replayFrom(II.gI, RI)
      }
      onResumed(II) {
        this.setSuspended(!1), (0, WI.resendBeacons)();
        try {
          II()
        } catch (RI) {
          console.error("Error completing the resume", RI)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(II) {
        const RI = (0, nR.onVisitSessionGameServerConnected)((() => II.connection.isOpen));
        II.Nk(RI);
        const sI = new jR.b((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(II, "silent"), II.leave(!1))
        }));
        II.onStateChange((() => {
          sI.heard()
        }));
        const WI = RI => {
          RI.persisted || II.leave(!0)
        };
        window.addEventListener("pagehide", WI), II.Nk(((RI, sI) => {
          if (II === this.attachedRoom && this.listener.isLive()) return (0, TI.m)(RI) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${RI}, reconnecting`), this.listener.onDropped(RI, sI), void this.onConnectionDropped(II, String(RI))) : void this.listener.onRoomLeft(RI, sI)
        })), this.attachedRoom = II, this.detachRoomListeners = () => {
          RI(), sI.dispose(), window.removeEventListener("pagehide", WI)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(II) {
        II !== this.suspended && (this.suspended = II, (0, WI.setConnectionSuspended)(II), (0, MI.d)().client.itemDropPrediction.setSuspended(II))
      }
      detachRoom() {
        var II;
        null === (II = this.detachRoomListeners) || void 0 === II || II.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(II, RI) {
        (0, ZR.reportClientError)("disconnect", "Left room", RI), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), WI.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(II.reconnectionToken)
      }
      resumeOnRoom(II) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), II.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, GI.q)(), WI.offlineInputReplay.onConnectionReplaced(), this.msgHandler.ncI(II), this.listener.onReconnected(II), this.attachRoom(II)
      }
    }
    var CR = sI(2925),
      FR = sI(2931),
      iR = sI(1686),
      mR = sI(1605),
      VR = sI(6250),
      DR = sI(5109),
      BR = sI(1611),
      tR = sI(40890),
      fR = sI(42273),
      YR = sI(10959),
      UR = sI(42275),
      GR = sI(1485),
      uR = sI(8238),
      NR = sI(39256),
      aR = sI(2173),
      oR = sI(4483),
      PR = sI(1688),
      yR = sI(1895);

    function hR(II) {
      var RI, sI;
      if ("object" !== typeof II || null === II) return {
        errType: typeof II
      };
      const WI = II;
      return {
        errType: null !== (RI = null === (sI = II.constructor) || void 0 === sI ? void 0 : sI.name) && void 0 !== RI ? RI : "",
        errName: "string" === typeof WI.name ? WI.name : "",
        eventType: "string" === typeof WI.type ? WI.type : "",
        errStack: "string" === typeof WI.stack ? WI.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function Is(II) {
      if ("undefined" !== typeof ProgressEvent && II instanceof ProgressEvent) return !0;
      if (!(II instanceof Error)) return !1;
      const RI = II.code;
      return "ServerError" === II.name && void 0 === RI || "AbortError" === II.name || "seat reservation expired." === II.message || "early_leave" === II.message
    }(0, qI.k)((II => {
      (0, ZR.reportClientError)("wasm_net", II)
    }));
    let Rs = !0;

    function ss() {
      Rs = !1
    }
    class Ws {
      constructor(II) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.dc = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = II.gameNameWithVariation, this.lobbyName = II.lobbyName, this.colyClient = II.colyClient, this.userContext = II.userContext
      }
      async connectToServer(II, RI, sI) {
        EI.c.reset(), II.DX = {
          [II.pU]: {}
        }, II.WU = void 0, (0, GI.q)(), (0, MI.d)().removeAllEntityNames(), (0, MI.d)().setEntityName(II.pU, this.userContext.getPlayerName()), (0, iR.n)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, aR.f)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const eI = performance.now();
        sI.aborted || (0, mR.I)("wasm_core_ready", eI);
        const gI = (0, UR.g)(this.userContext, (() => {
          const {
            roomName: WI,
            joinOptions: QI
          } = (0, bI.g)(this.userContext, this.gameNameWithVariation, this.lobbyName, RI, (II => DR.c.isUsingCustomGameTexturePack(II)));
          return QI.joinAdHold = this.joinAdHold, QI.renderBackend = (0, oR.e)(II.dA), (0, PR.p)((() => (0, oR.e)(II.dA))), (0, fR.h)((() => this.colyClient.joinOrCreateUntil(sI, WI, QI)), sI)
        }));
        return wI.m.QA("loadingScreenState", "loadingPage:joiningLobby"), await gI.then((RI => {
          if (this.joinedAt = performance.now(), (0, mR.I)("wasm_joined", this.joinedAt), this.dc = II, this.joinAdHold) {
            const II = (0, aR.q)((() => {
              RI.send(QI.f), (0, mR.D)(), XR.e.markJoinAdEnded()
            }));
            RI.Nk(II), (0, WI.onGameResetOnce)(II)
          }
          const sI = new XI(RI);
          this.connectionResume = new LR((II => this.colyClient.reconnect(II)), (RI => {
            II.oV(RI)
          }), sI, {
            isLive: () => (0, MI.d)().client.getMsgHandler() === sI,
            onDropped: (II, RI) => {
              (0, FR.l)(II) || this.logUnrecognisedConnectionLoss(II, void 0, {
                site: "drop",
                closeReason: null !== RI && void 0 !== RI ? RI : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (II, RI) => {
              this.onRoomLeft(II, RI)
            },
            onReconnected: II => {
              this.incomingMsgInitialisor.ncI(II), this.checkSendPath = (0, tR.d)(sI, II, qI.m)
            },
            onGaveUp: (II, RI) => {
              this.onResumeGaveUp(II, RI)
            }
          }), this.connectionResume.attachRoom(RI), (0, WI.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const TI = sI.send,
            eI = sI.mX,
            gI = sI.wTI.send,
            OI = sI.wTI.mX,
            lI = sI.dcI;
          this.checkSendPath = (0, tR.d)(sI, RI, qI.m);
          const AI = setInterval((() => {
            TI === sI.send && eI === sI.mX && gI === sI.wTI.send && OI === sI.wTI.mX && lI === sI.dcI || ss(), this.checkSendPath()
          }), 1e4);
          return (0, WI.onGameResetOnce)((() => {
            clearInterval(AI)
          })), {
            success: !0,
            successDetails: sI
          }
        })).catch((RI => {
          if (sI.aborted && RI === (0, GR.i)(sI)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (RI instanceof uR.h) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: RI.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, NR.b)(RI, RI.leg)
            }
          };
          II.Kq(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${RI.code}\n`, RI);
          const WI = RI.code;
          return WI === TI.e.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: TI.e.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(WI, RI.message, {
                site: "join",
                sinceJoinStart: (0, FR.e)(performance.now() - eI),
                ...hR(RI)
              }, Is(RI)),
              rematch: (0, fR.e)(RI),
              gameRefused: (0, YR.d)(RI),
              joinFailure: (0, NR.b)(RI, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(II, RI, sI) {
        wI.m.QA("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new rR(this.gameNameWithVariation, RI.wTI, II, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const QI = RI.FcI();
        this.incomingMsgInitialisor.setupOnMessageListeners(QI, sI), (0, WI.onConnectionToServerReady)(QI, RI), this.joinAdHold && XR.e.markAdmissionAwaited(), QI.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(II, RI) {
        (0, BR.rq)(new Error("Reconnect failed"), {
          ...(0, CR.n)(RI),
          game: this.gameNameWithVariation
        }), (0, ZR.reportClientError)("disconnect", "Reconnect failed", RI.reason), (0, MI.d)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !II,
          canPlayAgain: II,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, JR.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, FR.e)(performance.now() - this.joinedAt)
      }
      onRoomLeft(II, RI) {
        var sI;
        if (II === TI.e.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${II}`), II === TI.e.serverUpdating.code) return (0, ZR.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, MI.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.dc.Kq(`Kicked from server with code ${II}`, new Error);
        const WI = Object.keys(TI.e).find((RI => TI.e[RI].code === II));
        (0, ZR.reportClientError)("disconnect", "Left room", null !== WI && void 0 !== WI ? WI : String(II)), yR.c.leftGame(this.gameNameWithVariation, II);
        const QI = this.onConnectionToServerLost(II, void 0, {
          site: "leave",
          closeReason: null !== RI && void 0 !== RI ? RI : "",
          sinceJoined: this.sinceJoined()
        });
        (0, MI.d)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${QI.reason}`,
          canReconnect: QI.canReconnect,
          requiresRefresh: QI.requiresRefresh,
          automaticallyReconnect: null !== (sI = QI.automaticallyReconnect) && void 0 !== sI && sI
        }), (0, JR.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, VR.t)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, JR.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(II, RI, sI) {
        var WI;
        let QI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (WI = RI) && void 0 !== WI && WI.endsWith(TI.q) && (this.userContext.invalidateTrafficCode(), RI = RI.replace(TI.q, "")), II === TI.e.outdatedVersion.code) return console.error("Outdated client with version ", eI.e, ", refreshing page"), (0, kI.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (II === TI.e.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, kI.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const eI in TI.e) {
          const {
            code: sI,
            text: WI,
            canReconnect: QI
          } = TI.e[eI];
          if (sI === II) {
            console.log("matched known error", II, "leaving game");
            return {
              reason: "" !== WI ? WI : RI || `Code: ${II}`,
              requiresRefresh: !1,
              canReconnect: QI,
              automaticallyReconnect: sI === TI.e.customGameUpdated.code || sI === TI.e.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, FR.h)(II) || QI ? console.warn("Connection lost", II, RI) : this.logUnrecognisedConnectionLoss(II, RI, sI), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${II}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: QI ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(II, RI, sI) {
        (0, BR.rq)(new Error("Unrecognised connection loss"), {
          code: String(II),
          cause: null !== RI && void 0 !== RI ? RI : "",
          ...sI,
          game: this.gameNameWithVariation,
          ...(0, FR.n)()
        })
      }
    }
  },
  42200: (II, RI, sI) => {
    sI.d(RI, {
      e: () => as,
      g: () => RW
    });
    var WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI, EI, kI, bI, xI, SI, HI, pI, vI, KI, rI, dI, jI, nI, ZI, LI, CI, FI, iI, mI, VI, DI, BI, tI, fI, YI, UI, GI, uI, NI, aI, oI, PI, yI, hI, IR, RR, sR, WR, QR, TR, eR, gR, MR, OR, lR, AR, cR, zR, JR, qR, XR, wR, ER, kR, bR, xR, SR, HR, pR, vR, KR, rR, dR, jR, nR, ZR, LR, CR, FR, iR, mR, VR, DR, BR, tR, fR, YR, UR, GR, uR, NR, aR, oR, PR, yR = sI(35),
      hR = sI(40296),
      Is = sI(42209),
      Rs = sI(42213),
      ss = sI(11185),
      Ws = sI(735),
      Qs = sI(727),
      Ts = sI(39498);
    let es = (WI = (0, ss.type)("number"), QI = (0, ss.type)("number"), TI = (0, ss.type)("number"), eI = (0, ss.type)("number"), gI = (0, ss.type)("number"), MI = (0, ss.type)("number"), OI = (0, ss.type)("string"), lI = class extends ss.Schema {
        constructor() {
          super(...arguments), (0, Is.b)(this, "id", AI, this), (0, Is.b)(this, "amount", cI, this), (0, Is.b)(this, "x", zI, this), (0, Is.b)(this, "y", JI, this), (0, Is.b)(this, "z", qI, this), (0, Is.b)(this, "size", XI, this), (0, Is.b)(this, "attributes", wI, this)
        }
      }, AI = (0, Rs.b)(lI.prototype, "id", [WI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), cI = (0, Rs.b)(lI.prototype, "amount", [QI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), zI = (0, Rs.b)(lI.prototype, "x", [TI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), JI = (0, Rs.b)(lI.prototype, "y", [eI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qI = (0, Rs.b)(lI.prototype, "z", [gI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), XI = (0, Rs.b)(lI.prototype, "size", [MI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), wI = (0, Rs.b)(lI.prototype, "attributes", [OI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), lI),
      gs = (EI = (0, ss.type)("string"), kI = (0, ss.type)("string"), bI = class extends ss.Schema {
        constructor() {
          super(...arguments), (0, Is.b)(this, "itemName", xI, this), (0, Is.b)(this, "enchantmentTier", SI, this)
        }
      }, xI = (0, Rs.b)(bI.prototype, "itemName", [EI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), SI = (0, Rs.b)(bI.prototype, "enchantmentTier", [kI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), bI),
      Ms = (HI = (0, ss.type)("string"), pI = (0, ss.type)("string"), vI = (0, ss.type)("number"), KI = (0, ss.type)("number"), rI = (0, ss.type)("number"), dI = (0, ss.type)("float32"), jI = (0, ss.type)("float32"), nI = (0, ss.type)("float32"), ZI = (0, ss.type)("string"), LI = (0, ss.type)(["number"]), CI = (0, ss.type)("boolean"), FI = class extends ss.Schema {
        constructor() {
          super(...arguments), (0, Is.b)(this, "type", iI, this), (0, Is.b)(this, "name", mI, this), (0, Is.b)(this, "x", VI, this), (0, Is.b)(this, "y", DI, this), (0, Is.b)(this, "z", BI, this), (0, Is.b)(this, "xRotation", tI, this), (0, Is.b)(this, "yRotation", fI, this), (0, Is.b)(this, "zRotation", YI, this), (0, Is.b)(this, "followingEId", UI, this), (0, Is.b)(this, "followingOffset", GI, this), (0, Is.b)(this, "shouldMatchFollowingEntityRotation", uI, this)
        }
      }, iI = (0, Rs.b)(FI.prototype, "type", [HI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), mI = (0, Rs.b)(FI.prototype, "name", [pI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), VI = (0, Rs.b)(FI.prototype, "x", [vI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), DI = (0, Rs.b)(FI.prototype, "y", [KI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), BI = (0, Rs.b)(FI.prototype, "z", [rI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), tI = (0, Rs.b)(FI.prototype, "xRotation", [dI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), fI = (0, Rs.b)(FI.prototype, "yRotation", [jI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), YI = (0, Rs.b)(FI.prototype, "zRotation", [nI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), UI = (0, Rs.b)(FI.prototype, "followingEId", [ZI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), GI = (0, Rs.b)(FI.prototype, "followingOffset", [LI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new ss.ArraySchema(0, 0, 0)
        }
      }), uI = (0, Rs.b)(FI.prototype, "shouldMatchFollowingEntityRotation", [CI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), FI),
      Os = (NI = (0, ss.type)("float32"), aI = (0, ss.type)("float32"), oI = (0, ss.type)("boolean"), PI = (0, ss.type)("boolean"), yI = (0, ss.type)("float32"), hI = (0, ss.type)("boolean"), IR = (0, ss.type)("string"), RR = (0, ss.type)("string"), sR = (0, ss.type)("string"), WR = (0, ss.type)("string"), QR = (0, ss.type)(["number"]), TR = (0, ss.type)("number"), eR = (0, ss.type)({
        map: gs
      }), gR = class extends Ms {
        constructor() {
          super(...arguments), (0, Is.b)(this, "scale", MR, this), (0, Is.b)(this, "speed", OR, this), (0, Is.b)(this, "jumping", lR, this), (0, Is.b)(this, "crouching", AR, this), (0, Is.b)(this, "cameraPitch", cR, this), (0, Is.b)(this, "armSwinging", zR, this), (0, Is.b)(this, "heldItemName", JR, this), (0, Is.b)(this, "heldItemEnchantmentTier", qR, this), (0, Is.b)(this, "pose", XR, this), (0, Is.b)(this, "ridingVehicleEId", wR, this), (0, Is.b)(this, "meshOffset", ER, this), (0, Is.b)(this, "baseRenderHeading", kR, this), (0, Is.b)(this, "armour", bR, this)
        }
      }, MR = (0, Rs.b)(gR.prototype, "scale", [NI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), OR = (0, Rs.b)(gR.prototype, "speed", [aI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), lR = (0, Rs.b)(gR.prototype, "jumping", [oI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), AR = (0, Rs.b)(gR.prototype, "crouching", [PI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), cR = (0, Rs.b)(gR.prototype, "cameraPitch", [yI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), zR = (0, Rs.b)(gR.prototype, "armSwinging", [hI], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), JR = (0, Rs.b)(gR.prototype, "heldItemName", [IR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), qR = (0, Rs.b)(gR.prototype, "heldItemEnchantmentTier", [RR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), XR = (0, Rs.b)(gR.prototype, "pose", [sR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), wR = (0, Rs.b)(gR.prototype, "ridingVehicleEId", [WR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ER = (0, Rs.b)(gR.prototype, "meshOffset", [QR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new ss.ArraySchema(0, 0, 0)
        }
      }), kR = (0, Rs.b)(gR.prototype, "baseRenderHeading", [TR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), bR = (0, Rs.b)(gR.prototype, "armour", [eR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new ss.MapSchema
        }
      }), gR),
      ls = (xR = (0, ss.type)("string"), SR = (0, ss.type)("string"), HR = (0, ss.type)("string"), pR = (0, ss.type)("uint8"), vR = class extends Os {
        constructor() {
          super(...arguments), (0, Is.b)(this, "variation", KR, this), (0, Is.b)(this, "ownerDbId", rR, this), (0, Is.b)(this, "metaInfo", dR, this), (0, Is.b)(this, "aiState", jR, this)
        }
      }, KR = (0, Rs.b)(vR.prototype, "variation", [xR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), rR = (0, Rs.b)(vR.prototype, "ownerDbId", [SR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), dR = (0, Rs.b)(vR.prototype, "metaInfo", [HR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), jR = (0, Rs.b)(vR.prototype, "aiState", [pR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), vR);
    nR = (0, ss.type)("string"), ZR = (0, ss.type)("string"), LR = (0, ss.type)("string"), CR = (0, ss.type)("string"), FR = class extends Ms {
      constructor() {
        super(...arguments), (0, Is.b)(this, "meshKind", iR, this), (0, Is.b)(this, "meshOpts", mR, this), (0, Is.b)(this, "pose", VR, this), (0, Is.b)(this, "leaderboardTop", DR, this)
      }
    }, iR = (0, Rs.b)(FR.prototype, "meshKind", [nR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), mR = (0, Rs.b)(FR.prototype, "meshOpts", [ZR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), VR = (0, Rs.b)(FR.prototype, "pose", [LR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), DR = (0, Rs.b)(FR.prototype, "leaderboardTop", [CR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function As(II) {
      return Object.keys(ss.Metadata.getFields(II))
    }
    const cs = As(ls);
    for (const sW of Ws.n)
      if (!cs.includes(sW)) throw new Error(`Mob Schema is missing a networked property: "${sW}"`);
    const zs = As((BR = (0, ss.type)("string"), tR = (0, ss.type)("float32"), fR = (0, ss.type)("float32"), YR = (0, ss.type)("float32"), UR = (0, ss.type)("float32"), GR = class extends Ms {
      constructor() {
        super(...arguments), (0, Is.b)(this, "soundName", uR, this), (0, Is.b)(this, "volume", NR, this), (0, Is.b)(this, "refDistance", aR, this), (0, Is.b)(this, "maxHearDist", oR, this), (0, Is.b)(this, "rate", PR, this)
      }
    }, uR = (0, Rs.b)(GR.prototype, "soundName", [BR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), NR = (0, Rs.b)(GR.prototype, "volume", [tR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), aR = (0, Rs.b)(GR.prototype, "refDistance", [fR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Ts.g
      }
    }), oR = (0, Rs.b)(GR.prototype, "maxHearDist", [YR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Ts.b
      }
    }), PR = (0, Rs.b)(GR.prototype, "rate", [UR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), GR));
    for (const sW of Qs.j)
      if (!zs.includes(sW)) throw new Error(`AudioEntity Schema is missing a replicated property: "${sW}"`);
    var qs = sI(41620),
      Xs = sI(1511),
      ws = sI(744),
      Es = sI(41391),
      ks = sI(3432),
      bs = sI(421),
      xs = sI(40346),
      Ss = sI(41276),
      Hs = sI(3506),
      ps = sI(40321),
      vs = sI(41653),
      Ks = sI(40764),
      rs = sI(437),
      ds = sI.n(rs),
      ns = sI(41111),
      Zs = sI(40233),
      Ls = sI(41258),
      Cs = sI(41292);
    class Fs {
      constructor(II, RI) {
        this.bloxd = II, this.eId = RI, this.dc = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.pJ = !1, this.dc = II.dc
      }
      initClient(II) {
        var RI, sI, WI;
        this.colyseusEntity = II, this.meshKind = II.meshKind, this.meshOpts = II.meshOpts, this.leaderboardTop = II.leaderboardTop, this.dc.zK.add([II.x, II.y, II.z], 1, 1, null, null, !1, !1, this.eId), this.dc.zK.vG(this.eId, "smoothToServerPos");
        const QI = "Person" === this.meshKind;
        this.dc.zK.vG(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...QI ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: QI ? [{
            nodeName: "HeadMesh",
            softTolerance: vs.n,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = yR.m.subscribe(`otherEntitySettings|${this.eId}|canSee`, (II => {
          this.updateHidingMeshMgr()
        }));
        const TI = () => {
          const II = this.dc.zK.MQI(this.eId);
          if (!II) return;
          const RI = (0, Ks.j)(this.eId);
          if ("number" === typeof II.sG) {
            var sI, WI, QI, TI;
            const eI = null === (sI = (0, Hs.m)("head", null === (QI = this.getSpec()) || void 0 === QI || null === (TI = QI.opts.textures) || void 0 === TI ? void 0 : TI.head)) || void 0 === sI || null === (WI = sI.personModel) || void 0 === WI ? void 0 : WI.fullBody;
            return this.dc.dA.hU.setPickable(II.sG, RI && !eI), void(0, Zs.updatePersonAttachmentPickability)(this.dc, this.eId, RI)
          }
          const eI = II.mesh;
          if (eI)
            for (const gI of [eI, ...eI.getChildMeshes(!1)]) "uq" in gI && !gI.name.startsWith("Cape|") && (gI.uq = RI)
        };
        this.canAttackSub = yR.m.subscribe(`otherEntitySettings|${this.eId}|canAttack`, TI), this.interactableSub = yR.m.subscribe(`otherEntitySettings|${this.eId}|interactable`, TI), this.overlayColourSub = yR.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (II => {
          this.updateOverlayColour(II)
        })), this.opacitySub = yR.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (II => {
          this.updateOpacity(II)
        })), this.zIndexSub = yR.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (II => {
          this.updateZIndex(II)
        }));
        const eI = this.dc.DX[this.dc.pU][this.eId];
        this.updateOverlayColour(null !== (RI = null === eI || void 0 === eI ? void 0 : eI.overlayColour) && void 0 !== RI ? RI : null), this.updateOpacity(null !== (sI = null === eI || void 0 === eI ? void 0 : eI.opacity) && void 0 !== sI ? sI : 1), this.updateZIndex(null !== (WI = null === eI || void 0 === eI ? void 0 : eI.zIndex) && void 0 !== WI ? WI : 0), this.multilineTextBoxSub = (0, ps.u)(this.dc, this.eId)
      }
      onChangeClient(II, RI) {
        if ("xRotation" === II || "yRotation" === II || "zRotation" === II)(0, ps.y)(this.dc, this.eId, II, RI);
        else if ("pose" === II) {
          const II = this.dc.zK.JQI(this.eId);
          II && (II.pose = RI || "standing")
        } else "meshKind" === II || "meshOpts" === II ? (this[II] = RI, this.queueMeshRebuild()) : "name" === II && "" !== RI ? this.updateHidingMeshMgr() : "leaderboardTop" === II && (this.leaderboardTop = RI, yR.m.QA(`leaderboardTop|${this.eId}`, RI))
      }
      disposeClient() {
        this.pJ = !0, this.dc.zK.deleteEntity(this.eId), yR.m.unsubscribe(this.canSeeSub), yR.m.unsubscribe(this.canAttackSub), yR.m.unsubscribe(this.interactableSub), yR.m.unsubscribe(this.overlayColourSub), yR.m.unsubscribe(this.opacitySub), yR.m.unsubscribe(this.zIndexSub), yR.m.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var II, RI;
        return {
          canSee: null !== (II = null === (RI = this.dc.DX[this.dc.pU][this.eId]) || void 0 === RI ? void 0 : RI.canSee) && void 0 !== II && II,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var II, RI, sI;
        const {
          dc: WI
        } = this, {
          zK: QI
        } = WI, TI = this.getCurrentHidingMeshMgrState();
        if ((0, bs.Be)(this.previousHidingMeshManagerState, TI)) return;
        if (this.previousHidingMeshManagerState = TI, QI.rG(this.eId, "hidingMeshManager"), null === (II = WI.DX[WI.pU][this.eId]) || void 0 === II || !II.canSee) return;
        const eI = this.getSpec();
        if (!eI) return;
        const {
          type: gI,
          opts: MI
        } = eI;
        "Person" === gI && (MI.textures = (0, Hs.q)(MI.textures)), MI.eId = this.eId, QI.vG(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var II, RI, sI;
            "Leaderboard" === gI && (MI.leaderboardTop = this.leaderboardTop);
            const TI = this.bloxd.client.meshCreator.getEntityMesh(gI, MI, (II => {
              var RI, sI;
              if ("number" === typeof II) {
                var QI, TI, eI;
                const RI = WI.dA.hU;
                RI.setEntityId(II, this.eId);
                const sI = "Person" === gI && (null === (QI = (0, Hs.m)("head", null === (eI = MI.textures) || void 0 === eI ? void 0 : eI.head)) || void 0 === QI || null === (TI = QI.personModel) || void 0 === TI ? void 0 : TI.fullBody);
                return void RI.setPickable(II, (0, Ks.j)(this.eId) && !sI)
              }
              const OI = II;
              for (const gI of [OI, ...OI.getChildMeshes(!1)]) void 0 === gI.uq || gI.name.startsWith("Cape|") || (gI.uq = (0, Ks.j)(this.eId), gI.metadata ??= new WI.dA.Nq, gI.metadata.eId = this.eId);
              this.updateOpacity(null !== (RI = null === (sI = WI.DX[WI.pU][this.eId]) || void 0 === sI ? void 0 : sI.opacity) && void 0 !== RI ? RI : 1)
            }));
            if (!TI) return;
            const {
              sG: eI,
              mesh: OI,
              meshOffset: lI,
              nameYOffset: AI,
              modelLoaded: cI
            } = TI;
            null === cI || void 0 === cI || cI.then((() => {
              var II;
              (null === (II = QI.MQI(this.eId)) || void 0 === II ? void 0 : II.mesh) === OI && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const zI = null === eI ? null : WI.dA.hU.mTI(eI, 0);
            if (QI.vG(this.eId, QI.names.mesh, {
                sG: eI,
                STI: zI,
                mesh: OI,
                slI: !1,
                WlI: "Leaderboard" !== gI,
                offset: lI.slice(),
                RlI: "ParticleEmitter" === gI && MI.followTargetMeshOffset ? II => {
                  var RI;
                  ds().copy(II, lI);
                  const sI = null === (RI = QI.hQI(this.eId)) || void 0 === RI ? void 0 : RI.EJ,
                    WI = void 0 === sI ? null : QI.JQI(sI);
                  if (WI) {
                    var TI, eI;
                    const RI = this.bloxd.getEntityHeading(null !== (TI = WI.ridingVehicleEId) && void 0 !== TI ? TI : sI, !0),
                      QI = Math.sin(RI),
                      gI = Math.cos(RI);
                    II[0] += WI.meshOffset[0] * gI + WI.meshOffset[2] * QI, II[1] += WI.meshOffset[1], II[2] += WI.meshOffset[2] * gI - WI.meshOffset[0] * QI;
                    const MI = null !== (eI = WI.ridingVehicleEId) && void 0 !== eI ? eI : null;
                    null !== MI && (0, Cs.e)(this.dc, MI, II)
                  }
                } : null
              }), "Person" === gI) {
              var JI, qI, XI, wI;
              QI.vG(this.eId, QI.names.meshAttachments, {
                personFullBody: null !== (JI = null === (qI = (0, Hs.m)("head", null === (wI = MI.textures) || void 0 === wI ? void 0 : wI.head)) || void 0 === qI || null === (XI = qI.personModel) || void 0 === XI ? void 0 : XI.fullBody) && void 0 !== JI && JI
              });
              for (const II of Xs.s) {
                var EI, kI, bI;
                const RI = null === (EI = MI.textures) || void 0 === EI ? void 0 : EI[II];
                RI && null !== (kI = (0, Hs.m)(II, RI)) && void 0 !== kI && null !== (bI = kI.attachments) && void 0 !== bI && bI.length && Ss.c.Player.meshApi.updatePlayerCosmetic(this.eId, eI, II, RI)
              }
              QI.vG(this.eId, QI.names.moveState), QI.vG(this.eId, "updateWalkingState", {
                sG: eI,
                STI: zI,
                walkingLegSwingDuration: vs.w
              }), QI.vG(this.eId, "humanoidMesh", {
                sG: eI,
                STI: zI,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), QI.vG(this.eId, "animator", {
                sG: eI,
                STI: zI,
                modelLifeformType: "Player"
              }), Ls.h.hasAnimation("Person") && QI.vG(this.eId, "rigAnimation", {
                target: "Person",
                sG: eI
              }), QI.JQI(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === gI && null !== eI) {
              QI.vG(this.eId, "animator", {
                sG: eI,
                STI: zI,
                modelLifeformType: null
              });
              const II = (0, Es.q)(MI.blockName);
              null !== II && QI.vG(this.eId, "rigAnimation", {
                target: II,
                sG: eI
              })
            }
            QI.plI(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: AI
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === MI.autoRotate && (QI.rG(this.eId, "meshRotation"), QI.vG(this.eId, "autoRotate"));
            const {
              lineToEId: xI
            } = MI;
            (0, ws.L)(xI) || QI.vG(this.eId, "lineToEntity", {
              lineToEId: xI
            });
            const SI = WI.DX[WI.pU][this.eId];
            this.updateOverlayColour(null !== (II = null === SI || void 0 === SI ? void 0 : SI.overlayColour) && void 0 !== II ? II : null), this.updateOpacity(null !== (RI = null === SI || void 0 === SI ? void 0 : SI.opacity) && void 0 !== RI ? RI : 1), this.updateZIndex(null !== (sI = null === SI || void 0 === SI ? void 0 : SI.zIndex) && void 0 !== sI ? sI : 0)
          },
          removeMeshComponent: () => {
            "Person" !== gI && "BloxdBlock" !== gI || QI.rG(this.eId, "rigAnimation"), QI.rG(this.eId, QI.names.mesh), QI.LWI(this.eId, QI.names.meshAttachments) && QI.rG(this.eId, QI.names.meshAttachments), QI.rG(this.eId, "entityName"), QI.rG(this.eId, "autoRotate"), QI.rG(this.eId, "lineToEntity"), "Person" === gI ? (QI.rG(this.eId, QI.names.moveState), QI.rG(this.eId, "updateWalkingState"), QI.rG(this.eId, "humanoidMesh"), QI.rG(this.eId, "animator")) : "BloxdBlock" === gI && QI.rG(this.eId, "animator")
          },
          hideDist: null !== (RI = MI.hideDist) && void 0 !== RI ? RI : 80,
          movingHideDist: null !== (sI = MI.hideDist) && void 0 !== sI ? sI : 120,
          displayOutsideLoadedChunk: MI.hideDist > 100,
          immediatelyUpdate: !0,
          vl: "BloxdBlock" === gI ? MI.blockName : gI
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.pJ || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, ks.j)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(II) {
        var RI, sI;
        if ("Person" !== this.meshKind) return;
        let WI = new xs.e(0, 0, 0, 0);
        if (null !== II) {
          const RI = (0, bs.ab)(II);
          WI = new xs.e(RI[0] / 255, RI[1] / 255, RI[2] / 255, .5)
        }
        const QI = null !== (RI = null === (sI = this.dc.zK.MQI(this.eId)) || void 0 === sI ? void 0 : sI.sG) && void 0 !== RI ? RI : null;
        null !== QI && Ss.c.Player.meshApi.updateMeshOverlayColour(QI, WI)
      }
      updateZIndex(II) {
        var RI;
        if ("Person" !== this.meshKind) return;
        const sI = null === (RI = this.dc.zK.MQI(this.eId)) || void 0 === RI ? void 0 : RI.sG;
        "number" === typeof sI && this.dc.dA.hU.setRenderingGroupId(sI, II)
      }
      updateOpacity(II) {
        const RI = this.dc.zK.MQI(this.eId);
        RI && ("number" !== typeof RI.sG ? RI.mesh && "ParticleEmitter" !== this.meshKind && (0, ns.h)(RI.mesh, II) : Ss.c.Player.meshApi.updateMeshOpacity(RI.sG, II))
      }
    }
    var is = sI(42207);
    class ms {
      constructor(II, RI) {
        this.eId = RI, this.dc = void 0, this.schema = void 0, this.dc = II.dc
      }
      initClient(II) {
        this.schema = II, this.dc.zK.add([II.x, II.y, II.z], .1, .1, null, null, !1, !1, this.eId), this.dc.zK.vG(this.eId, "smoothToServerPos"), is.e.add(this.eId, this.copyOpts())
      }
      onChangeClient(II) {
        Qs.j.includes(II) && is.e.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        is.e.remove(this.eId), this.dc.zK.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: II,
          volume: RI,
          refDistance: sI,
          maxHearDist: WI,
          rate: QI
        } = this.schema;
        return {
          soundName: II,
          volume: RI,
          refDistance: sI,
          maxHearDist: WI,
          rate: QI
        }
      }
    }
    var Vs = sI(2835),
      Ds = sI(39459),
      Bs = sI(8205),
      ts = sI(40955),
      fs = sI(2854),
      Ys = sI(41324),
      Us = sI(11150),
      Gs = sI(41659),
      us = sI(40927),
      Ns = sI(2254);
    class as {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.wTI = II, this.dc = RI, this.setupBudgetMs = sI, this.now = WI, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.pJ = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.zk = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const II of this.promotedSetups) {
            this.promotedSetups.delete(II);
            const RI = this.queuedSetups.get(II);
            RI && (this.queuedSetups.delete(II), this.timedSetup(RI, II))
          }
        }, this.createStateCallbacks = (0, Us.getStateCallbacks)(II), this.roomStateCallbacks = this.createStateCallbacks(II.state), this.roomState = II.state, this.setupBudgetLeftMs = sI, this.lastRefillMs = WI()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.wTI.onStateChange(this.setUpPromoted), this.dc.on("beforeInputs", this.onFrame), this.dc.on("nA", this.zk)
      }
      setUpQueuedEntities(II) {
        var RI;
        if ((null === (RI = (0, fs.d)().client.getMsgHandler()) || void 0 === RI ? void 0 : RI.wTI) !== this.wTI) return this.dc.off("beforeInputs", this.onFrame), this.dc.off("nA", this.zk), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (II && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (ds().copy(os, this.dc.zK.Fk(this.dc.pU)); this.setupBudgetLeftMs > 0;) {
            const II = this.nearestQueued(os);
            if (null === II) return;
            this.setUpIfQueued(II), this.setUpPromoted()
          }
      }
      nearestQueued(II) {
        let RI = null,
          sI = 1 / 0;
        return this.queuedSetups.forEach(((WI, QI) => {
          const TI = function(II, RI) {
            return (RI.x - II[0]) ** 2 + (RI.y - II[1]) ** 2 + (RI.z - II[2]) ** 2
          }(II, WI);
          (null === RI || TI < sI) && (RI = QI, sI = TI)
        })), RI
      }
      setUpOrQueue(II, RI) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(II, RI) ? this.timedSetup(II, RI) : this.queuedSetups.set(RI, II)
      }
      mustSetUpNow(II, RI) {
        const sI = this.dc.WU;
        if (RI === sI) return !0;
        const WI = this.roomState.entities.get(sI);
        return !(!WI || WI.ridingVehicleEId !== RI && WI.followingEId !== RI) || (Ps(II.type) === qs.d || (0, fs.d)().getFollowingEntities(RI).length > 0)
      }
      setUpIfQueued(II) {
        const RI = this.queuedSetups.get(II);
        RI && (this.queuedSetups.delete(II), this.timedSetup(RI, II))
      }
      promoteIfQueued(II) {
        null !== II && this.queuedSetups.has(II) && this.promotedSetups.add(II)
      }
      timedSetup(II, RI) {
        const sI = this.now();
        this.setupEntity(II, RI), this.setupBudgetLeftMs -= this.now() - sI
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.WK(((II, RI) => {
          this.dc.WU ? this.setUpOrQueue(II, RI) : this.deferEntitySetupUntilInitInfo(II, RI)
        })), this.roomStateCallbacks.entities.lB(((II, RI) => {
          const sI = this.deferredSetups.get(RI);
          sI && (yR.m.unsubscribe(sI), this.deferredSetups.delete(RI)), this.queuedSetups.delete(RI), this.detach(RI), (0, fs.d)().client.disposeEntity(RI)
        }))
      }
      deferEntitySetupUntilInitInfo(II, RI) {
        const sI = yR.m.sE("initInfoReceived", (() => {
          this.deferredSetups.delete(RI), this.setUpOrQueue(II, RI)
        }));
        this.deferredSetups.set(RI, sI), (0, Vs.onGameResetOnce)((() => {
          this.deferredSetups.get(RI) === sI && (yR.m.unsubscribe(sI), this.deferredSetups.delete(RI)), (0, fs.d)().updatePositionAndPhysics(this.dc.pU, {
            type: Bs.q.DEFAULT,
            tier: null
          }, !0), (0, fs.d)().takeHeldPlayerBodySize(this.dc.pU);
          const II = this.dc.zK.aWI(this.dc.pU);
          II && (II.movementType = Bs.m.NORMAL)
        }))
      }
      setupEntity(II, RI) {
        const sI = RI === this.dc.WU;
        if (sI)(0, fs.d)().client.kII(this.dc.pU, null, null);
        else {
          const {
            type: sI
          } = II, WI = Ps(sI);
          if (void 0 === WI) return void
          function(II, RI) {
            const sI = String(II);
            if (ys.has(sI)) return;
            ys.add(sI);
            const WI = sI.length > 80 ? `${sI.slice(0,80)}...` : sI,
              QI = `No client handler for entity type ${JSON.stringify(WI)}, so entity ${RI} is not set up`;
            console.warn(QI), (0, Ns.reportClientError)("uncaught", QI, "unknown_entity_type")
          }(sI, RI);
          (0, fs.d)().client.kII(RI, II, new WI((0, fs.d)(), RI, sI))
        }
        const WI = this.createStateCallbacks(II);
        if (sI) return this.setupMapSchemaCallbacks(RI, II, WI, "armour"), this.setupScalarField(RI, II, WI, "scale"), this.setupScalarField(RI, II, WI, "ridingVehicleEId"), this.setupScalarField(RI, II, WI, "followingEId"), this.setupScalarField(RI, II, WI, "followingOffset"), void this.setupScalarField(RI, II, WI, "shouldMatchFollowingEntityRotation");
        for (const QI of As(II.constructor)) II[QI] instanceof ss.MapSchema ? this.setupMapSchemaCallbacks(RI, II, WI, QI) : this.setupScalarField(RI, II, WI, QI)
      }
      setupMapSchemaCallbacks(II, RI, sI, WI) {
        const QI = sI[WI],
          TI = new Map;
        QI.WK(((sI, QI) => {
          if (this.onEntityFieldChange(II, RI, WI, {
              key: QI,
              value: sI
            }), !(sI instanceof ss.Schema)) return;
          const eI = this.createStateCallbacks(sI),
            gI = [];
          for (const TI of As(sI.constructor)) gI.push(this.listenForFutureChanges(eI, TI, (() => {
            this.onEntityFieldChange(II, RI, WI, {
              key: QI,
              value: sI
            })
          })));
          TI.set(QI, (() => {
            for (const II of gI) II()
          }))
        })), QI.lB(((sI, QI) => {
          var eI;
          null === (eI = TI.get(QI)) || void 0 === eI || eI(), TI.delete(QI), this.onEntityFieldChange(II, RI, WI, {
            key: QI,
            value: null
          })
        })), this.addDetacher(II, (() => {
          for (const II of TI.values()) II();
          TI.clear()
        }))
      }
      setupScalarField(II, RI, sI, WI) {
        this.onEntityFieldChange(II, RI, WI, RI[WI]);
        const QI = this.listenForFutureChanges(sI, WI, (sI => {
          this.onEntityFieldChange(II, RI, WI, sI)
        }));
        this.addDetacher(II, QI)
      }
      addDetacher(II, RI) {
        let sI = this.detachers.get(II);
        sI || (sI = [], this.detachers.set(II, sI)), sI.push(RI)
      }
      detach(II) {
        for (const sI of null !== (RI = this.detachers.get(II)) && void 0 !== RI ? RI : []) {
          var RI;
          sI()
        }
        this.detachers.delete(II)
      }
      listenForFutureChanges(II, RI, sI) {
        return II.listen(RI, sI, !1)
      }
      onEntityFieldChange(II, RI, sI, WI) {
        switch (sI) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(WI);
            const RI = this.dc.zK.JQI((0, Ds.d)(II));
            RI && (RI.ridingVehicleEId = WI);
            break
          }
          case "armour":
            this.handleArmourChange(II, WI);
            break;
          case "followingEId":
            this.promoteIfQueued(WI), this.handleFollowingEIdChange(II, RI, WI);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(II, sI, WI);
            break;
          case "scale":
            this.handleScaleChange(II, WI);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(II, WI);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(II, WI);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(II, WI);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(II, sI, WI)
        }(0, fs.d)().client.updateEntityField(II, sI, WI)
      }
      handleArmourChange(II, RI) {
        var sI, WI;
        const {
          key: QI,
          value: TI
        } = RI;
        (0, Ss.B)(II, QI, null !== (sI = null === TI || void 0 === TI ? void 0 : TI.itemName) && void 0 !== sI ? sI : null, null !== (WI = null === TI || void 0 === TI ? void 0 : TI.enchantmentTier) && void 0 !== WI ? WI : null)
      }
      handleFollowingEIdChange(II, RI, sI) {
        const WI = (0, Ds.d)(II),
          QI = WI === this.dc.pU;
        if (this.dc.zK.rG(WI, this.dc.zK.names.sK), sI) this.dc.zK.rG(WI, "smoothToServerPos"), this.dc.zK.vG(WI, this.dc.zK.names.sK, {
          EJ: (0, Ds.d)(sI),
          offset: Array.from(RI.followingOffset),
          ITI: RI.shouldMatchFollowingEntityRotation,
          QTI: !0,
          TTI: (II, WI) => {
            if (ds().copy(II, RI.followingOffset), RI.ridingVehicleEId === sI) {
              const RI = (0, Ds.d)(sI),
                QI = (0, fs.d)().getEntityHeading(RI, WI);
              ds().WX(II, II, ds().ZERO, QI)
            }
          }
        });
        else if (!QI) {
          this.dc.zK.LWI(WI, "smoothToServerPos") || this.dc.zK.vG(WI, "smoothToServerPos");
          const II = this.dc.zK.getState(WI, "smoothToServerPos"),
            RI = this.dc.zK.bII(WI).position;
          (0, us.setServerPosition)(II, RI[0], RI[1], RI[2])
        }
      }
      handleRotationChange(II, RI, sI) {
        const WI = "xRotation" === RI ? 0 : "yRotation" === RI ? 1 : 2;
        for (const QI of (0, fs.d)().getFollowingEntities(II)) {
          const II = this.dc.zK.getState(QI, "meshRotation"),
            RI = this.dc.zK.hQI(QI);
          II && RI.ITI && (II.serverSetRotation[WI] = sI)
        }
      }
      handleScaleChange(II, RI) {
        const sI = (0, Ds.d)(II);
        if (yR.m.QA(`entityScale|${sI}`, RI), sI === this.dc.pU) {
          var WI;
          (0, fs.d)().removeFromEyeHeightCache(sI);
          const II = this.dc.zK.aWI(this.dc.pU),
            RI = null !== (WI = null === II || void 0 === II ? void 0 : II.physicsState) && void 0 !== WI ? WI : {
              type: Bs.q.DEFAULT,
              tier: null
            };
          return void(0, fs.d)().updatePositionAndPhysics(this.dc.pU, RI, !1)
        }
        const QI = (0, fs.d)().getLifeformType(sI);
        if (null === QI) return;
        const {
          physicsBodyWidth: TI,
          physicsBodyHeight: eI
        } = (0, Gs.g)(RI, QI);
        this.dc.zK.oQI(sI, TI, eI, TI)
      }
      handleBaseRenderHeadingChange(II, RI) {
        const sI = this.dc.zK.getState(II, "meshRotation");
        sI && (sI.baseRenderRotation[1] = RI);
        for (const WI of (0, fs.d)().getFollowingEntities(II)) {
          const II = this.dc.zK.getState(WI, "meshRotation"),
            sI = this.dc.zK.hQI(WI);
          II && sI.ITI && (II.baseRenderRotation[1] = RI)
        }
      }
      handleFollowingOffsetChange(II, RI) {
        const sI = this.dc.zK.hQI((0, Ds.d)(II));
        if (sI && sI.offset) {
          const II = RI ? Array.from(RI) : ds().ZERO;
          sI.offset[0] = II[0], sI.offset[1] = II[1], sI.offset[2] = II[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(II, RI) {
        const sI = this.dc.zK.hQI((0, Ds.d)(II));
        sI && (sI.ITI = null === RI || void 0 === RI || RI)
      }
      handlePositionChange(II, RI, sI) {
        if (this.dc.zK.LWI(II, "smoothToServerPos")) {
          const WI = this.dc.zK.getState(II, "smoothToServerPos");
          (0, us.setServerPositionAxis)(WI, hs[RI], sI)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.WK(((II, RI) => {
          this.allItems[RI] = II, (0, ts.m)(this.dc, RI, [II.x, II.y, II.z], II.id, {
            amount: II.amount,
            attributes: JSON.parse(II.attributes),
            qW: (0, hR.b)(this.dc).cantPickUpItem(RI),
            size: II.size,
            predictedAt: (0, fs.d)().client.itemDropPrediction.onServerItemAdded(RI)
          });
          const sI = this.createStateCallbacks(II);
          for (const WI of As(es)) this.onItemFieldChange(RI, WI, II[WI]), this.addDetacher(RI, this.listenForFutureChanges(sI, WI, (II => {
            this.onItemFieldChange(RI, WI, II)
          })))
        })), this.roomStateCallbacks.items.lB(((II, RI) => {
          delete this.allItems[RI], this.detach(RI), (0, fs.d)().client.itemDropPrediction.onServerItemRemoved(RI), this.dc.zK.LWI(RI, this.dc.zK.names.itemState) && this.dc.zK.deleteEntity(RI), (0, hR.b)(this.dc).disposeEntity(RI)
        }))
      }
      onItemFieldChange(II, RI, sI) {
        if (RI in hs) {
          if (this.dc.zK.LWI(II, "itemState")) {
            const WI = this.dc.zK.getState(II, "smoothToServerPos");
            (0, us.setServerPositionAxis)(WI, hs[RI], sI), (0, fs.d)().client.itemDropPrediction.onServerItemMoved(II)
          }
          return
        }
        if (!this.dc.zK.LWI(II, "itemState")) return;
        const WI = this.dc.zK.getState(II, "itemState");
        "amount" === RI && sI !== WI.amount && (WI.creationTime = Date.now()), WI[RI] = "attributes" === RI ? JSON.parse(sI) : sI
      }
      dispose() {
        if (!this.pJ) {
          this.pJ = !0, this.dc.off("beforeInputs", this.onFrame), this.dc.off("nA", this.zk), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const II of this.deferredSetups.values()) yR.m.unsubscribe(II);
          this.deferredSetups.clear(), this.dc.zK.rG(this.dc.pU, this.dc.zK.names.sK);
          for (const II in this.allItems) this.dc.zK.deleteEntity(II), delete this.allItems[II];
          for (const II of [...this.detachers.keys()]) this.detach(II);
          (0, hR.b)(this.dc).clear();
          for (const II of (0, fs.d)().client.iterateEntityIds())(0, fs.d)().client.disposeEntity(II)
        }
      }
    }
    const os = [0, 0, 0];

    function Ps(II) {
      if ("string" !== typeof II) return;
      const RI = II.indexOf("|"),
        sI = -1 === RI ? II : II.slice(0, RI),
        WI = RW();
      return Object.hasOwn(WI, sI) ? WI[sI] : void 0
    }
    const ys = new Set;
    const hs = {
      x: 0,
      y: 1,
      z: 2
    };
    let IW = null;

    function RW() {
      return null !== IW || (IW = {
        ...Object.fromEntries(Qs.m.map((II => {
          const {
            vl: RI
          } = (0, Ys.e)(II);
          return [II, RI]
        }))),
        Pebble: qs.d,
        Snowball: qs.d,
        "Snowball Launcher": qs.d,
        "Reinforced Pebble": qs.d,
        Bullet: qs.d,
        "Reinforced Ball": qs.d,
        Ball: qs.d,
        Mango: qs.d,
        "Moonstone Orb": qs.d,
        ...Object.fromEntries(Ws.q.map((II => [(0, bs.oc)(II), qs.d]))),
        Arrow: qs.d,
        "Arrow of Speed": qs.d,
        "Arrow of Poison": qs.d,
        "Arrow of Slowness": qs.d,
        "Arrow of Weakness": qs.d,
        "Arrow of Knockback": qs.d,
        "Arrow of Strength": qs.d,
        "Arrow of Invisibility": qs.d,
        "Arrow of Jumping": qs.d,
        "Arrow of Defense": qs.d,
        "Arrow of Instant Healing": qs.d,
        "Arrow of Instant Damage": qs.d,
        "Arrow of Regeneration": qs.d,
        "Arrow of Haste": qs.d,
        "Arrow of Shield": qs.d,
        "Arrow of Double Jump": qs.d,
        "Arrow of Heat Resistance": qs.d,
        "Arrow of X-Ray Vision": qs.d,
        "Arrow of Mining Yield": qs.d,
        "Arrow of Brain Rot": qs.d,
        "Arrow of Milk": qs.d,
        Fireball: qs.d,
        "Bouncy Bomb": qs.d,
        RPG: qs.d,
        "Obby RPG": qs.d,
        "Super RPG": qs.d,
        "Grenade Launcher": qs.d,
        Iceball: qs.d,
        Coconut: qs.d,
        "Splash Speed Potion": qs.d,
        "Splash Defense Potion": qs.d,
        "Splash Strength Potion": qs.d,
        "Splash Invisibility Potion": qs.d,
        "Splash Jump Potion": qs.d,
        "Splash Knockback Potion": qs.d,
        "Splash Poison Potion": qs.d,
        "Splash Speed Potion II": qs.d,
        "Splash Defense Potion II": qs.d,
        "Splash Strength Potion II": qs.d,
        "Splash Jump Potion II": qs.d,
        "Splash Knockback Potion II": qs.d,
        "Splash Poison Potion II": qs.d,
        "Splash Slowness Potion": qs.d,
        "Splash Slowness Potion II": qs.d,
        "Splash Weakness Potion": qs.d,
        "Splash Weakness Potion II": qs.d,
        "Splash Milk Potion": qs.d,
        "Splash Instant Damage Potion": qs.d,
        "Splash Instant Damage Potion II": qs.d,
        "Splash Instant Healing Potion": qs.d,
        "Splash Instant Healing Potion II": qs.d,
        "Splash Regeneration Potion": qs.d,
        "Splash Regeneration Potion II": qs.d,
        "Splash Haste Potion": qs.d,
        "Splash Haste Potion II": qs.d,
        "Splash Shield Potion": qs.d,
        "Splash Shield Potion II": qs.d,
        "Splash Double Jump Potion": qs.d,
        "Splash Heat Resistance Potion": qs.d,
        "Splash X-Ray Vision Potion": qs.d,
        "Splash Mining Yield Potion": qs.d,
        "Splash Mining Yield Potion II": qs.d,
        "Splash Brain Rot Potion": qs.d,
        "Yellow Paintball Gun": qs.d,
        "White Paintball Gun": qs.d,
        "Red Paintball Gun": qs.d,
        "Purple Paintball Gun": qs.d,
        "Pink Paintball Gun": qs.d,
        "Orange Paintball Gun": qs.d,
        "Magenta Paintball Gun": qs.d,
        "Lime Paintball Gun": qs.d,
        "Light Gray Paintball Gun": qs.d,
        "Light Blue Paintball Gun": qs.d,
        "Green Paintball Gun": qs.d,
        "Gray Paintball Gun": qs.d,
        "Cyan Paintball Gun": qs.d,
        "Brown Paintball Gun": qs.d,
        "Blue Paintball Gun": qs.d,
        "Black Paintball Gun": qs.d,
        "Yellow Heavy Paintball Gun": qs.d,
        "White Heavy Paintball Gun": qs.d,
        "Red Heavy Paintball Gun": qs.d,
        "Purple Heavy Paintball Gun": qs.d,
        "Pink Heavy Paintball Gun": qs.d,
        "Orange Heavy Paintball Gun": qs.d,
        "Magenta Heavy Paintball Gun": qs.d,
        "Lime Heavy Paintball Gun": qs.d,
        "Light Gray Heavy Paintball Gun": qs.d,
        "Light Blue Heavy Paintball Gun": qs.d,
        "Green Heavy Paintball Gun": qs.d,
        "Gray Heavy Paintball Gun": qs.d,
        "Cyan Heavy Paintball Gun": qs.d,
        "Brown Heavy Paintball Gun": qs.d,
        "Blue Heavy Paintball Gun": qs.d,
        "Black Heavy Paintball Gun": qs.d,
        "Toxin Ball": qs.d,
        "Splash Aura XP Potion": qs.d,
        "Splash Aura XP Potion II": qs.d,
        "Arrow of Aura XP": qs.d,
        Firecracker: qs.d,
        "Rainbow Firecracker": qs.d,
        "White Firecracker": qs.d,
        "Orange Firecracker": qs.d,
        "Magenta Firecracker": qs.d,
        "Light Blue Firecracker": qs.d,
        "Yellow Firecracker": qs.d,
        "Lime Firecracker": qs.d,
        "Pink Firecracker": qs.d,
        "Gray Firecracker": qs.d,
        "Light Gray Firecracker": qs.d,
        "Cyan Firecracker": qs.d,
        "Purple Firecracker": qs.d,
        "Blue Firecracker": qs.d,
        "Brown Firecracker": qs.d,
        "Green Firecracker": qs.d,
        "Red Firecracker": qs.d,
        "Black Firecracker": qs.d,
        "Firecracker Pebble": qs.d,
        "Rainbow Firecracker Pebble": qs.d,
        "White Firecracker Pebble": qs.d,
        "Orange Firecracker Pebble": qs.d,
        "Magenta Firecracker Pebble": qs.d,
        "Light Blue Firecracker Pebble": qs.d,
        "Yellow Firecracker Pebble": qs.d,
        "Lime Firecracker Pebble": qs.d,
        "Pink Firecracker Pebble": qs.d,
        "Gray Firecracker Pebble": qs.d,
        "Light Gray Firecracker Pebble": qs.d,
        "Cyan Firecracker Pebble": qs.d,
        "Purple Firecracker Pebble": qs.d,
        "Blue Firecracker Pebble": qs.d,
        "Brown Firecracker Pebble": qs.d,
        "Green Firecracker Pebble": qs.d,
        "Red Firecracker Pebble": qs.d,
        "Black Firecracker Pebble": qs.d,
        "Blinding Pebble": qs.d,
        Poop: qs.d,
        "Wood Boomerang": qs.d,
        "Stone Boomerang": qs.d,
        "Iron Boomerang": qs.d,
        "Gold Boomerang": qs.d,
        "Diamond Boomerang": qs.d,
        "Amethite Boomerang": qs.d,
        "Magmasteel Boomerang": qs.d,
        "Rubellite Boomerang": qs.d,
        "Serpentite Boomerang": qs.d,
        "Moonstone Boomerang": qs.d,
        "67 Base Projectile": qs.d,
        "67 Boosted Projectile": qs.d,
        "Capitano Grenade": qs.d,
        "Scatter Pellet": qs.d,
        "Lucky Bomb": qs.d,
        "Unlucky Bomb": qs.d,
        "Swap Orb": qs.d,
        Mesh: Fs,
        AudioEntity: ms
      }), IW
    }
  },
  42244: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      h: () => eI
    });
    var WI = sI(744),
      QI = sI(40895);
    const TI = 4e4;
    class eI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = II, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(II, RI, sI) {
        const TI = (0, WI.Y)(II),
          eI = (0, WI.Y)(RI),
          gI = (0, WI.Y)(sI),
          MI = this.now();
        if (TI !== this.lastChunkX || eI !== this.lastChunkY || gI !== this.lastChunkZ) {
          this.lastChunkX = TI, this.lastChunkY = eI, this.lastChunkZ = gI, this.lastChunkId = (0, QI.c)(TI, eI, gI), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, MI);
          for (const [II, RI] of this.editedAt) {
            if (RI >= MI - 3e5) break;
            this.editedAt.delete(II)
          }
        } else this.editedAt.set(this.lastChunkId, MI)
      }
      chunksEditedSince(II) {
        const RI = [];
        for (const [sI, WI] of this.editedAt) WI >= II && RI.push(sI);
        return RI
      }
    }
  },
  42282: (II, RI, sI) => {
    sI.d(RI, {
      b: () => JR,
      c: () => fR,
      d: () => LR,
      g: () => YR
    });
    var WI = sI(2835),
      QI = sI(10789),
      TI = sI(39822),
      eI = sI(39828),
      gI = sI(1813),
      MI = sI(39442),
      OI = sI(42207),
      lI = sI(42194),
      AI = sI(2944),
      cI = sI(41046),
      zI = sI(42289),
      JI = sI(1511),
      qI = sI(406),
      XI = sI(35),
      wI = sI(2473),
      EI = sI(117),
      kI = sI(43),
      bI = sI(2421),
      xI = sI(2399),
      SI = sI(4761);
    class HI {
      constructor(II) {
        this.storeForMs = II, this.clicks = new SI.c
      }
      click() {
        this.clicks.enqueue(Date.now());
        const II = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < II;) this.clicks.dequeue()
      }
      getNumClicksInMs(II) {
        let RI = 0;
        return this.clicks.forEach((sI => {
          sI > Date.now() - II && RI++
        })), RI
      }
      getMaxClickSeparationInMs(II) {
        if (0 === this.clicks.size) return this.storeForMs;
        let RI = 0,
          sI = Date.now() - II;
        this.clicks.forEach((WI => {
          WI < Date.now() - II || (RI = Math.max(RI, Math.abs(WI - sI)), sI = WI)
        }));
        const WI = Math.abs(Date.now() - sI);
        return Math.max(RI, WI)
      }
    }
    class pI {
      constructor(II) {
        this.storeForMs = II, this.clickDownDurations = new SI.c
      }
      registerClickDownDuration(II) {
        this.clickDownDurations.enqueue({
          dur: II,
          atTime: Date.now()
        });
        const RI = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < RI;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(II) {
        if (II > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let RI = 0,
          sI = 0;
        return this.clickDownDurations.forEach((WI => {
          WI.atTime > Date.now() - II && (RI++, sI = Math.max(sI, WI.dur))
        })), `${RI}:${sI}`
      }
    }
    var vI = sI(39618),
      KI = sI(42293),
      rI = sI(30),
      dI = sI(2854),
      jI = sI(1686),
      nI = sI(3839),
      ZI = sI(5940),
      LI = sI(157),
      CI = sI(41332),
      FI = sI(41554),
      iI = sI(744),
      mI = sI(39613),
      VI = sI(16),
      DI = sI(11309),
      BI = sI(1498),
      tI = sI(237),
      fI = sI(42297),
      YI = sI(42302),
      UI = sI(42310),
      GI = sI(41374),
      uI = sI(42321),
      NI = sI(41266),
      aI = sI(5338),
      oI = sI(2068),
      PI = sI(3878),
      yI = sI(4371),
      hI = sI(39416),
      IR = sI(39420),
      RR = sI(42313),
      sR = sI(41113);
    const WR = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function QR() {
      var II, RI;
      return !(null === (II = (0, dI.d)().client) || void 0 === II || null === (RI = II.freeCameraController) || void 0 === RI || !RI.movesFly())
    }

    function TR(II) {
      const RI = II.on.bind(II);
      II.on = (II, sI) => {
        bI.G.has(II) ? RI(II, sI) : RI(II, (RI => {
          var WI;
          return null !== (WI = (0, dI.d)().client) && void 0 !== WI && WI.isReplayMode() ? function(II) {
            return II in WR
          }(II) && QR() ? sI(RI) : void 0 : sI(RI)
        }))
      }
    }
    const eR = 5e3,
      gR = 1;
    let MR, OR = gR,
      lR = 0;
    const AR = !0;
    let cR = AR;
    wI.c.subscribe("_ignoreBasicBoards", (II => {
      cR = II
    })), (0, WI.onGameReset)((() => {
      cR = AR
    }));
    let zR = null;
    const JR = () => zR;
    let qR, XR, wR;
    var ER, kR, bR, xR, SR, HR, pR, vR, KR;
    const rR = [1, "b", 0, "h", 3, 9, "g", "e", "f", 4, 8, 255, "length", "d", 2, 197, 181, "undefined", void 0, 238, 54, "a", 63, 6, "fromCodePoint", 7, 12, "push", 211, 218, 91, 8191, 88, 13, 14, 33554432, 67108864, 180, "c", 200, !1, !0, 82, 203, 26, 48, 172, 62, 40, 5, 28, 17, "i", 112, 207, 79, 69, 136, 41, 32, 158, 44, 234, 1023, 138, 114, 65536, 10, 55296, 56320, 190, 128, 31, 15, 18, 192, 228, 224, 97, 149, 171, 240, 193, 188, 189, "4", 176, 52, 163, 217, 85, 61, 39, 115, 214, 122, 101];

    function dR(...II) {
      return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = function(...II) {
        for (ZR(II[rR[12]] = rR[0], II[rR[0]] = '.FEOMdmcaDhJnXsU;i~%x9I+:N^Y#?gw*lvyC]etHuQK>[!`{@fR1jB7o6/,_Gr0p("&k4)bq$3=5S2PzAT}|8L<WZV', II[rR[1]] = "" + (II[rR[2]] || ""), II[rR[4]] = II[rR[1]].length, II[rR[9]] = [], II[rR[7]] = rR[2], II[rR[8]] = rR[2], II[rR[6]] = -rR[0]), II[rR[3]] = rR[2]; II[rR[3]] < II[rR[4]]; II[rR[3]]++)
          if (II[rR[5]] = II[rR[0]].indexOf(II[rR[1]][II[rR[3]]]), II[rR[5]] !== -rR[0])
            if (II[rR[6]] < rR[2]) II[rR[6]] = II[rR[5]];
            else {
              ZR(II[rR[6]] += II[rR[5]] * rR[30], II[rR[7]] |= II[rR[6]] << II[rR[8]], II[rR[8]] += (II[rR[6]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
              do {
                ZR(II[rR[9]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[rR[8]] -= rR[10])
              } while (II[rR[8]] > rR[25]);
              II[rR[6]] = -rR[0]
            } return II[rR[6]] > -rR[0] && II[rR[9]].push((II[rR[7]] | II[rR[6]] << II[rR[8]]) & rR[11]), jR(II[rR[9]])
      }(kR[II[rR[2]]]) : ER[II[rR[2]]]
    }

    function jR(...II) {
      return II[rR[12]] = rR[0], typeof xR !== rR[17] && xR ? (new xR).decode(new SR(II[rR[2]])) : typeof HR !== rR[17] && HR ? HR.from(II[rR[2]]).toString("utf-8") : KR(II[rR[2]])
    }

    function nR() {}

    function ZR() {
      ZR = function() {}
    }

    function LR(II) {
      function RI() {
        return II.zK.VQI(II.pU)
      }
      TR(II.inputs.down), TR(II.inputs.up);
      for (const WI of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const RI = (RI, sI) => {
          var QI, TI;
          if (QR()) {
            var eI;
            const QI = WR[WI];
            var gI, MI;
            if (QI) null === (gI = (0, dI.d)().client) || void 0 === gI || null === (MI = gI.freeCameraController) || void 0 === MI || MI.handlefreeCamKeyPress(QI, RI, sI);
            return void(sI || null !== (eI = (0, dI.d)().client) && void 0 !== eI && eI.isReplayMode() || (II.zK.YQI()[WI] = !1))
          }
          if (null !== (QI = (0, dI.d)().client) && void 0 !== QI && null !== (TI = QI.freeCameraController) && void 0 !== TI && TI.isKeyPressOverriden(RI)) return;
          II.zK.YQI()[WI] = sI
        };
        II.inputs.down.on(WI, (II => RI(II, !0))), II.inputs.up.on(WI, (II => RI(II, !1)))
      }
      II.inputs.down.on("crouch", (() => {
        if (QR()) return;
        if (!II.vx.canCrouch) return;
        const RI = II.zK.YQI();
        rI.b.get("clientEscMenuOptions").crouchIsToggle && (RI.crouchToggled = !RI.crouchToggled && !RI.padSneakToggled), RI.padSneakToggled = !1
      }));
      const sI = () => {
        const II = RI();
        II.isGun() && II.inaccuracyCalculator.jump()
      };
      II.inputs.down.on("jump", (II => {
        QR() || (sI(), qR(II))
      }));
      for (const WI of bI.l) II.inputs.down.on(WI, (II => {
        var RI, sI;
        null !== (RI = (0, dI.d)().client) && void 0 !== RI && null !== (sI = RI.freeCameraController) && void 0 !== sI && sI.handlefreeCamKeyPress(WI, II, !0) && (II.preventDefault(), II.stopPropagation())
      })), II.inputs.up.on(WI, (II => {
        var RI, sI;
        null !== (RI = (0, dI.d)().client) && void 0 !== RI && null !== (sI = RI.freeCameraController) && void 0 !== sI && sI.handlefreeCamKeyPress(WI, II, !1) && (II.preventDefault(), II.stopPropagation())
      }));
      II.inputs.down.on("recordGame", (() => {
        var II, RI;
        null === (II = (0, dI.d)().client) || void 0 === II || null === (RI = II.gameRecorder) || void 0 === RI || RI.toggleRecording()
      })), II.inputs.down.on("recordClip", (() => {
        var II, RI;
        (0, vI.d)() || null === (II = (0, dI.d)().client) || void 0 === II || null === (RI = II.gameRecorder) || void 0 === RI || RI.saveClip()
      }));
      for (const WI of bI.G) II.inputs.down.on(WI, (() => {
        var II;
        if ((0, KI.d)()) return;
        if ("replayViewerOpen" === WI) return void XI.m.QA("replayViewer|requested", "toggle");
        const RI = null === (II = (0, dI.d)().client) || void 0 === II ? void 0 : II.gameReplayer;
        ((0, vI.d)() || null !== RI && void 0 !== RI && RI.isReplayMode()) && (null === RI || void 0 === RI || RI.handleAction(WI))
      }));
      const gI = new HI(3e4),
        cI = new pI(4e4);
      let zI = 0;
      const kI = II => {
          let RI = 0,
            sI = null;
          const WI = RI => null !== RI && RI === sI && (sI = null, II(), !0);
          return {
            press: () => (RI++, (0, fI.d)() || (WI(sI), sI = RI), RI),
            owns: II => II === sI,
            release: WI
          }
        },
        SI = (II, sI) => {
          sI && YR(JI.e.TouchDownFirePrimary), II ? DI() : ((0, FI.f)(), RI().CTI()), sI || YR(JI.e.DownFirePrimary), fR(!0), gI.click();
          const QI = gI.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            TI = gI.getMaxClickSeparationInMs(1e4) < 20,
            eI = gI.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (QI || TI || eI) {
            let II;
            if (QI) II = 30;
            else if (TI) II = 50;
            else {
              if (!eI) throw new Error("???");
              II = 70
            }(0, WI.sendColyMessage)(AI.ek, II)
          }
        },
        ZI = new YI.b,
        LI = kI((() => {
          YI.b.stopRunning();
          const II = Date.now() - zI;
          cI.registerClickDownDuration(II), RI().nTI(), YR(JI.e.UpFirePrimary), fR(!1);
          const sI = cI.clickDownDurationsCheck(4e4);
          (0, WI.sendColyMessage)(AI.xg, sI)
        }));
      let CI = 0;
      II.inputs.down.on("primary-fire", (function(II) {
        CI = LI.press(), LI.owns(CI) && (zI = Date.now(), Math.abs(performance.now() - II.timeStamp) > 5e3 || (SI(II.altKey, "changedTouches" in II), qR(II)))
      })), II.inputs.up.on("primary-fire", (function(II) {
        LI.release(CI) && qR(II, !0)
      }));
      const iI = () => {
          RI().kcI(), YR(JI.e.DownFireSecondary), fR(!0), II.EWI && !II.EWI.position && (0, lI.j)()
        },
        mI = kI((() => {
          RI().jTI(), YR(JI.e.UpFireSecondary), fR(!1)
        }));
      let VI = 0;
      II.inputs.down.on("alt-fire", (function(II) {
        VI = mI.press(), mI.owns(VI) && (iI(), qR(II))
      })), II.inputs.up.on("alt-fire", (function(II) {
        mI.release(VI) && qR(II, !0)
      }));
      const DI = () => RI().HcI();
      II.inputs.down.on("mid-fire", (() => {
        (0, fI.d)() || DI()
      }));
      const uI = II => {
          (0, WI.sendColyMessage)(AI.Kh, II, !0)
        },
        MR = II => {
          (0, WI.sendColyMessage)(AI.Mh, {
            UO: II,
            GO: AR()
          }, !0)
        };
      for (const WI of ["SpecialAction1", "SpecialAction2"]) II.inputs.down.on(WI, (() => {
        uI(WI)
      })), II.inputs.up.on(WI, (() => {
        MR(WI)
      }));
      const lR = () => {
        const II = RI();
        II.isGun() && II.reload(Date.now())
      };
      II.inputs.down.on("ReloadGun", lR);
      const AR = () => {
        let RI = "a";
        return II.physics.testSolid.toString().includes("ac") || (RI = "b"), RI
      };
      II.inputs.down.on("OpenInventory", (II => {
        (0, oI.w)() || II.preventDefault(), (0, oI.E)(II, "inventory", (0, UI.b)((0, dI.h)()))
      })), II.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const cR = II => {
        XI.m.QA("DropItemKeyPressed", II)
      };
      II.inputs.down.on("DropItem", (() => {
        cR(II.zK.YQI().crouch)
      })), II.inputs.down.on("OpenShop", (RI => {
        (0, vI.d)() || "inGame" === rI.b.get("gameState") && (0, oI.D)(RI, qI.p.SHOP, !(0, QI.d)(II.vx.shopInfo))
      })), II.inputs.down.on("OpenLobbyLeaderboard", (RI => {
        (0, vI.d)() || "inGame" === rI.b.get("gameState") && (0, oI.G)(RI, (0, RR.e)(II.vx), (0, PI.s)())
      })), II.inputs.down.on("HideUi", (() => {
        XI.m.QA("showUi", !1)
      })), II.inputs.up.on("HideUi", (() => {
        XI.m.QA("showUi", !0)
      }));
      const JR = II => {
        0 === II && (II = 10), XI.m.QA("setSelectedInventorySlotI", II - 1), XI.m.QA("numkeyPressed", II)
      };
      for (let WI = 1; WI <= 10; WI++) II.inputs.down.on("HotBarSlot" + WI.toString(), (() => {
        JR(WI)
      }));
      II.inputs.down.on("OpenTasksAndLeaderboard", (RI => {
        const sI = (0, PI.v)();
        sI ? (0, oI.J)(RI, !0, sI) : (0, oI.E)(RI, "retentionFeatures", !(!II.vx._tasks && !II.vx._availableLeaderboards))
      })), II.inputs.down.on("OpenCodeEditor", (RI => {
        (0, oI.J)(RI, (0, nI.d)((0, jI.b)()), (() => {
          (0, nI.k)(II.zK.Fk(II.pU), "key")
        }))
      })), II.inputs.bind("ToggleFullCoordinateOverlay", "F3"), II.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        XI.m.QA("toggleFullCoordinateOverlay")
      }));
      const wR = () => {
        (0, dI.d)().client.cameraController.swapCameraZoom()
      };
      II.inputs.down.on("SwapCameraZoom", wR), II.inputs.down.on("OpenInviteLink", (II => {
        (0, oI.E)(II, "inviteLink", EI.featureFlags.canUseInviteLinks)
      })), II.inputs.bind("Y", "KeyY"), II.inputs.down.on("Y", (II => {
        (0, vI.d)() || XI.m.QA("YKeyPressed")
      })), II.inputs.bind("X", "KeyX"), II.inputs.down.on("X", (II => {
        (0, vI.d)() || XI.m.QA("XKeyPressed")
      })), II.inputs.down.on("OpenEmoteWheel", (() => {
        XI.m.QA("requestEmoteWheelHoldOpen")
      })), II.inputs.up.on("OpenEmoteWheel", (() => {
        XI.m.QA("requestEmoteWheelHoldRelease")
      })), II.inputs.down.on("Zoom", (() => {
        "inGame" === rI.b.get("gameState") && (0, dI.d)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), II.inputs.up.on("Zoom", (() => {
        (0, dI.d)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), CR();
      const ER = II => function() {
        return XR(), II(...arguments)
      };

      function kR(II) {
        "inGame" !== rI.b.get("gameState") || (0, oI.n)() || (XI.m.QA("ctrlCrouchWithoutFullscreen"), II.preventDefault())
      }
      zR = {
        primaryFireDown: ER((II => {
          const RI = LI.press();
          return LI.owns(RI) && (zI = Date.now(), SI(!1, !1), II && ZI.start()), RI
        })),
        primaryFireUp: ER((II => {
          LI.release(II)
        })),
        altFireDown: ER((() => {
          const II = mI.press();
          return mI.owns(II) && iI(), II
        })),
        altFireUp: ER((II => {
          mI.release(II)
        })),
        jumpDown: ER(sI),
        specialActionDown: ER(uI),
        specialActionUp: ER(MR),
        reloadGun: ER(lR),
        dropItem: ER(cR),
        swapCameraZoom: ER(wR),
        zoom: ER((II => {
          (0, dI.d)().client.cameraController.setZoomKeyHeld("pad", II)
        })),
        pickBlock: ER(DI)
      }, II.inputs.down.on("ctrlCrouch", kR), II.inputs.up.on("ctrlCrouch", kR), II.inputs.bind("ctrlCrouch", "ControlLeft");
      const bR = II => {
        "inGame" === rI.b.get("gameState") && II.ctrlKey && !(0, oI.n)() && II.preventDefault()
      };
      document.addEventListener("keydown", bR), document.addEventListener("keyup", bR), document.addEventListener("keypress", bR), II.inputs.bind("Alt", "AltLeft", "AltRight"), II.inputs.down.on("Alt", (II => {
        II.preventDefault()
      }));
      const xR = RI => (0, NI.l)(II, RI),
        SR = RI => (0, NI.n)(II, RI),
        HR = [0, 0, 0],
        pR = [0, 0, 1];
      II.on("afterRender", (RI => {
        IR.k.frame(RI, II.camera.heading, II.camera.pitch, IR.i.drawn), (0, TI.c)(II.camera.heading), (0, eI.f)(II.camera.heading), (0, NI.p)(II, HR, pR), (0, dI.d)().client.triggerGameCallback("onAfterRender", RI, {
          cameraHeading: II.camera.heading,
          cameraPitch: II.camera.pitch,
          cameraPosition: HR,
          cameraDirection: pR,
          tanHalfFovX: (0, NI.e)(II),
          tanHalfFovY: Math.tan(II.dA.TRI().fov / 2),
          screenBandPct: {
            x: aI.b,
            y: (0, aI.k)()
          },
          projectWorldPosToScreenPos: xR,
          projectWorldPosToViewport: SR
        })
      })), II.camera.kY = (0, hI.startLookDebug)("js"), II.inputs.aY = hI.noteLookDroppedCopy, (0, yI.w)("remesh") && (0, sR.k)(II), II.on("beforeInputs", (() => {
        if ((0, KI.d)()) return II.inputs.Y1.dx = 0, void(II.inputs.Y1.dy = 0);
        if (II.camera.Y1.dx += II.inputs.Y1.dx, II.camera.Y1.dy += II.inputs.Y1.dy, 0 !== II.inputs.Y1.dx || 0 !== II.inputs.Y1.dy) {
          II.zK.getState(II.pU, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        II.inputs.Y1.dx = 0, II.inputs.Y1.dy = 0
      }));
      let vR = 0;
      const KR = [0, 0, 0],
        rR = [0, 0, 0],
        dR = {
          base: KR,
          max: rR
        },
        jR = II => {
          const RI = tI.i.droppedBlockSize / 2;
          return [0, 1, 2].every((sI => II[sI] >= KR[sI] - RI && II[sI] <= rR[sI] + RI))
        };
      II.on("nA", (function(RI) {
        XI.m.QA("noaTick", RI);
        const sI = (0, dI.d)().client;
        if (sI.triggerGameCallback("nA", RI), sI.isClientGameSessionActive()) try {
          OI.e.nA(RI)
        } catch (eI) {
          console.error("Error ticking audio entities", eI)
        }
        if (!II.zK.iQI(II.pU).isAlive) return;
        Date.now() - vR > 9e3 && (! function() {
          const II = (0, dI.h)();
          "number" === typeof II.vx.speedMultiplier && "number" === typeof II.vx.jumpAmount && (0, WI.sendColyMessage)(AI.oi, {
            fl: (0, BI.d)(II.vx.speedMultiplier),
            Yl: (0, BI.b)(II.vx.jumpAmount),
            Ul: (0, BI.d)(II.vx.crouchingSpeed),
            Gl: (0, BI.d)(II.vx.walkingSpeed),
            ul: (0, BI.d)(II.vx.runningSpeed),
            Nl: (0, BI.b)(II.AWI),
            al: II.zK.aWI(II.pU).jumpForce,
            ol: II.zK.bII(1).width,
            Pl: II.zK.bII(1).height,
            yl: II.zK.Y5(1).yl
          }, !0)
        }(), vR = Date.now());
        const QI = II.zK.YQI();
        if ((QI.jump || QI.forward || QI.backward || QI.left || QI.right || QI.sprint) && XI.m.QA("usedKeyboard"), II.zK.EQI(II.pU) && !0 === II.vx.canPickUpItems) {
          const RI = II.zK.Fk(II.pU),
            sI = (0, xI.n)(OR),
            QI = (0, xI.q)(OR);
          KR[0] = RI[0] - sI, KR[1] = RI[1] - .6 * QI, KR[2] = RI[2] - sI, rR[0] = RI[0] + sI, rR[1] = RI[1] + tI.i.gw + .6 * QI, rR[2] = RI[2] + sI;
          const TI = II.zK.KlI(dR, II.zK.names.autoRotate),
            {
              itemDropPrediction: eI
            } = (0, dI.d)().client,
            gI = WI.offlineInputReplay.holdsInput();
          if (TI.length > 0)
            for (const OI of TI) {
              const RI = II.zK.getState(OI, "itemState");
              if (void 0 === RI || Date.now() - RI.creationTime < 500) continue;
              let sI = OI,
                QI = null;
              if (RI.qW) {
                const II = eI.pickupTarget(OI, jR, gI);
                if (null === II) continue;
                ({
                  PM: sI,
                  IO: QI
                } = II)
              }
              const TI = II.zK.getState(sI, "itemState");
              if (TI.qW && null === QI) continue;
              let cI = 0,
                zI = null,
                JI = !1;
              if (0 === TI.amount) JI = !0;
              else {
                const {
                  amountPickedUp: RI
                } = II.zK.XQI(II.pU).pickUpItem({
                  name: TI.name,
                  typeObj: TI.typeObj,
                  amount: TI.amount,
                  attributes: TI.attributes
                });
                if (cI = RI, 0 === cI) continue;
                zI = GI.d.pickUp(TI, cI), TI.amount -= cI, TI.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === TI.amount ? JI = !0 : TI.creationTime = Date.now() + eR
              }
              const qI = (0, dI.d)().client.inventoryPrediction.record(zI);
              (0, WI.sendColyMessage)(AI.Gh, {
                PM: null === QI ? sI : "",
                yM: cI,
                hM: lI.h,
                Ee: qI,
                IO: QI
              }, !0), JI && (gI && eI.onPickedUpOffline(sI, qI, QI), null === QI && II.zK.deleteEntity(sI));
              MI.e.play("pickUp", tI.i.pickupSoundVol).rate(1 + Math.random() * tI.i.pickupSoundRateVariation)
            }
        }
        if (!II.zK.MQI(II.pU)) return;
        const TI = II.inputs.Y1.IQI;
        if (0 !== TI) {
          const RI = TI > 0 ? 1 : -1;
          II.inputs.state["mid-fire"] || II.inputs.state.Alt || !II.vx.useInventory ? (II.inputs.state["mid-fire"] && XI.m.QA("requestEmoteWheelClose"), (0, dI.d)().client.cameraController.handleScrollZoom(RI)) : XI.m.QA("ScrollInventorySlot", RI)
        }
      })), wI.c.subscribe("droppedItemScale", (II => {
        OR = "number" === typeof II && isFinite(II) ? II : gR
      }))
    }

    function CR() {
      const II = (0, dI.h)();
      if (II)
        for (const RI in bI.w) {
          II.inputs.unbind(RI);
          for (const sI of bI.w[RI]) II.inputs.bind(RI, sI)
        }
    }
    ZR(ER = {}, kR = ['jD}jZ,33"_z)Q^.:)RPm', 'l?G3X3s/:/[9^@q~{Kkdz6:!3("SnYuwI(E', "UU93{k^zWxDxmA]wr+DmH$/HF0/", "z[]cK@(RKs|U5,cN$QD=a7hgdXW*_O", "FH01L23m|62~l;$N._N=TA]0GJ", "]^:@K)>:kD+{zUgQVoG5crBE", "G#_h0P2LU0UT$:wgJ+I1G{gCcxQ", "_BP@iAu6lnV&IdJx.yfq]z2:eXUx@_X", "m~Fm>TH~ns9P2^DNn!QY({}X`_J79CdNFU+@94XF:XiOOTa%T,0D", "7r}a8}R?T6_~F", "V#B#~f3m2,Xi7s}#", "rk!cn7}6RD", ";^:m)7GuA~O]b^s", '7+,?B!x!`oMxb^c%h+$RXfWk~Bhv9;":~0}*i4]4%%', "=,)#mf:!tx+r+^<yn^L1Z2t=O%W0;,Eg$wE", "EKj7T6ELkBdxvXD~ib[w?", "<[T?[SL1cx>M|y#CA(lm", "I^8wQ]UF", "]kbD(AUF2JBzPOw:Jb`#mLdjg0|ai;<HuKG7d_OuQr2@9;>err?M", "X@=j}6iu=r]9[q5t#x47V,uc`jE2|,p:IkOSD_fHfDxq1}a~", 'qJz$1tRc0~2FSM"i[xug{TWnm', "fmWB@@KX._Rz#M^?W[}?B0u8Qs4*Je{vu?Gh>]M/MptwAM", "ZvDR70r!1D", 'oi05(_3!`~Y:j;jv.?!1f@X0[Jd/=sCe(vomyzR`p6%v1U4%Dk"d', "l?f*%e~3(U{$1{fHu3IMaCHCg,;]<sVQn6zDkP0y}_[Mzy0Q:bvS^}@FzDK", "Gw?wN5QghsKynbS%^^;ms", 'c~lBa{=Ri"{zxYVQ3[bD', "!wNBp/!~TU3zJO|ubs2w]zL!B%}Sp:|IA$<D", '~DS3,j*:ni"J@qs', ",x:l!)Cz)/MP+O", "J*m7eH9F", ">xNm+2OX>rp)IG0?*!2bY2?cy6Aa*Oe]{RGhd4A?6sMXMbX", "eb{DeTGu{ndk)sW?IDh*lk.", "v+oDZ,yyKx|_n}kg%bF", '!DWBF|n!X"D/L@]]e_7D', ">H^=jSdj6rORAMCiu+fa}2?j]p[:XqL;R.", 'h6:DPr:1$/g124^uTN"RQTAcy60"/4Ru9_5SD{EpG,WCb)ut,,2bx}SX,i', "Z[NR_|yc9pfyT@gg~6^?$4{!*6LF/Xu^q+~R/)qmh7|S/@0Qt3I73fmLm", ">ipB1/og2aIXbs(Qk$Q*t`CCDs", "FK.g@|kLUUO]`e:QE6fYFq./F6:7>be]0Bxh", '$JP@uBuy["b&^d%v0#k^O7QEPa', '{K0D%A#z3xqM"X=tU68f!)f1yniTk}j#;b1jM_rgHXy"0s|#my*mL4.', 'sD{DK=Jjp6r1=^Me+k]w[@ij~%%Rs]{twOSfrt#~"U:/]M"irsO', '_^EqJ70R&pY7r4)e|{HRkCj+_r]vJs"CI^FR_)6yJ(;k"Xv+', "o^T*`Sv1FDJhF_Lu;KMS}b+?;6t", "x3;B*zycQJUPP,VQeD5SgBCC{6EGD;%vn0nw?}.", "Zt.lU6H!ADaG9{h^9Hn3)7P?Js`s:Y%x,Oh==4x:m", "U!2@RTwcZ/u$5UFCO*F=Q@Tv)%DOQNMeuxAB_jzm/xo)[;gg>]/*}[.", "FnIw[R06a7]P@N]~+Bdh#Hk!G~^", 'w?3Rl2%?F~}of@t%yk,jo/<?;nTSn`#C+_:2a{.zGj<?l;A^"#k^^8pm>J', "7(P1i}CC._@5PEWyJ@bMHkG+c", "w_omn}.ahs~(b/ix~mkj98SRRBr1^@dK>w0$[]DNq/<)VE*~", 'gBr@2r=cqX=ogd|u5[47.Lw`%6,zpOAv8{7$~}K`!00oGMYQ".', "9RoDv1i%<pyO}E", "q[F2DC84JimP5M9Y(i)1#ylAo/qa#}4]k[3S|,FNd", "Avt1(_*nQxA&gsu^,OM3}}.", "^^3R6qEaWxEG+EBu>]<$,vK6~6p1j_kwiDO?Oq+%fn538M", "7m`M/)@XBpgwjM$eTwP@6!V1qx", ">Kdhr3n/P~MXdCuw4m!75r&y*0y7}sN+)iK?245/[,LIW`b%E_~qNeq17xl4F", "TN:$kqk/fDcB3@c~e_{D0_C1pUsq.", 'xD(BJ{H~w"NXJE8Hd60B3f)gfUk,pOQt', "{n=*o!I16rV3B/l:tb6RAA`X?rnqIE", "|[FBw8g~3(q!}sFK`^T*pqnC*n3$jG^uc*n3=7.", "*DS^^HtFKs~OUs0]|Re@94Iz*~W)^d", "K(_cD_S8m/D+s]AHAo8^vHrnJsFRa}~vBiO", 'F"C7~A^E', "/k#ScvluOnD;_,(CF6cD;rDF", '6De781sa7x_M"X9Y;!v*j0>/`~=&{{q%|OB7Ne.)EB7sF', "B[?MuB(=z~`46GrQPi@Y|e`Xq/Qz(:6vpk4M", '|(NqGP[6Ji"a`EJ', "|($ab7vg.~JYMYhx>kVaaCmp@D|_fX|Y@.", "e6^=oR/~U9v(ENb]iRARi5SRX,]#gd", "2(zRp_n!6sQ1i_=%`r+g>=[=qxK:b^WyG$QYFj1k]%GS44.gOB2c", "5(x7J3X%GJV35CGic!?MUbO%,ab~ZMZQE0a=LbRFGsX]MbCg._?#+6]0Yi/", "Vry?cv4+[9hhaY>tI*+1TA5~I%bUAz0QB+ewU5hginvPSN|I_#ami15mcx", "($fqSAk!SJps<)Rv%03jEr}c?~iO#,xYQxS^55km&%^q//5^i_{$Lf.", "(]Y*FL&=;n&S_,_+l]qm57>1!arNYee~QRXc`GM:[~a{WO", "T)MSnf,=z_6", '1[X7Z2"g=iC"n}gCs6"S{k,FDx', "snaDo/,XHXX]tsN#1xn?$6+FmX(*kUy:^_tM", "k&c;f}5u", "=,s5uo4F", "cGj!pDdE", "B)mn+]`@)CoDQF$$XY^bmm*.`80RGg3", "sV4;k[e^^1E", "qY5[!6nj", "cBZ}C}Qj", "qYj}ovJj", "S9um<v}E", "w[1[{&=B", "_5U~,I{@", 'B*&sHV"@', "jX~p5nZ", "Rp`vysK!%", "X_dOomDm^", "F*YJ?(en%", "p]:r|o@Aec^XL#<[E]1f#H}", 'jK3GtHYm#!_$(uqX)6lfyY=}xEW?r+"', "jK3GtHYmxEW?r+P*uKMS+p8", "ItTq,Z$_QCg)h8#Xvb*[D$@?Yu7NMUB", "n{iemQgAFH}pC@SYq0B%cg/~y:aVG?K", "jizYWaD@>{klYms/vIzBY_L@aj{", ")Sd9o@!", '@(D0C"Pb', "z4vR", "YvF6n^3*", "Qg[v3;E$", "mf+l:)30", "46?C?*Y0", "rGiSNjAt", "mpN=Q?%$", '".I7<?Z', "ukN==?o$", "So>^9R,`", ")JS8JTV$", "4BR=", "sq_Z`vHx", "OdV$}[>q", "3ambwZ``", "s4>nFwX&"]), ZR(bR = function(...II) {
      ZR(II[rR[12]] = rR[2], II[-rR[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], II[rR[13]] = rR[18], II[rR[14]] = []);
      try {
        ZR(II[rR[13]] = Object, II[rR[14]][rR[27]]("".__proto__.constructor.name))
      } catch (kR) {}
      II: for (II[-rR[15]] = rR[2]; II[-rR[15]] < II[-rR[16]][rR[12]]; II[-rR[15]]++) try {
        for (II[rR[13]] = II[-rR[16]][II[-rR[15]]](), II[rR[6]] = rR[2]; II[rR[6]] < II[rR[14]][rR[12]]; II[rR[6]]++)
          if (typeof II[rR[13]][II[rR[14]][II[rR[6]]]] === rR[17]) continue II;
        return II[rR[13]]
      } catch (kR) {}
      return II[rR[13]] || this
    }() || {}, xR = bR.TextDecoder, SR = bR.Uint8Array, HR = bR.TA, pR = bR.String || String, vR = bR.Array || Array, KR = function(...II) {
      return ZR(II[rR[12]] = rR[2], II[rR[28]] = new vR(rR[71]), II[-rR[29]] = pR[rR[24]] || pR.fromCharCode, II[-rR[19]] = []),
        function(...RI) {
          for (ZR(RI[rR[12]] = rR[0], RI[rR[21]] = rR[18], RI[rR[1]] = rR[18], RI[rR[20]] = RI[rR[2]][rR[12]], II[-rR[19]][rR[12]] = rR[2]), RI[rR[13]] = rR[2]; RI[rR[13]] < RI[rR[20]];) ZR(RI[rR[1]] = RI[rR[2]][RI[rR[13]]++], RI[rR[1]] <= 127 ? RI[rR[21]] = RI[rR[1]] : RI[rR[1]] <= 223 ? RI[rR[21]] = (RI[rR[1]] & rR[72]) << rR[23] | RI[rR[2]][RI[rR[13]]++] & rR[22] : RI[rR[1]] <= 239 ? RI[rR[21]] = (RI[rR[1]] & rR[73]) << rR[26] | (RI[rR[2]][RI[rR[13]]++] & rR[22]) << rR[23] | RI[rR[2]][RI[rR[13]]++] & rR[22] : pR[rR[24]] ? RI[rR[21]] = (RI[rR[1]] & rR[25]) << rR[74] | (RI[rR[2]][RI[rR[13]]++] & rR[22]) << rR[26] | (RI[rR[2]][RI[rR[13]]++] & rR[22]) << rR[23] | RI[rR[2]][RI[rR[13]]++] & rR[22] : (RI[rR[21]] = rR[22], RI[rR[13]] += rR[4]), II[-rR[19]][rR[27]](II[rR[28]][RI[rR[21]]] || (II[rR[28]][RI[rR[21]]] = II[-rR[29]](RI[rR[21]]))));
          return II[-rR[19]].join("")
        }
    }()), ZR(wR = (...II) => {
      II[rR[12]] = rR[0], dR(81) + rR[21] in nR && function() {
        var II, RI = function(...RI) {
          return RI[rR[12]] = rR[14], II({}, RI[rR[2]], RI[rR[0]])
        };
        ZR(II = function(...RI) {
          if (ZR(RI[rR[12]] = rR[4], RI[rR[4]] = {}), RI[rR[2]][RI[rR[0]] + RI[rR[14]]] !== rR[18]) return RI[rR[2]][RI[rR[0]] + RI[rR[14]]];
          if (RI[rR[0]] === RI[rR[14]]) return rR[41];
          for (RI[rR[9]] = rR[2]; RI[rR[9]] < RI[rR[0]].length; RI[rR[9]]++) RI[rR[4]][RI[rR[0]][RI[rR[9]]]] === rR[18] && (RI[rR[4]][RI[rR[0]][RI[rR[9]]]] = rR[2]), RI[rR[4]][RI[rR[14]][RI[rR[9]]]] === rR[18] && (RI[rR[4]][RI[rR[14]][RI[rR[9]]]] = rR[2]), ZR(RI[rR[4]][RI[rR[0]][RI[rR[9]]]]++, RI[rR[4]][RI[rR[14]][RI[rR[9]]]]--);
          for (RI[rR[38]] in RI[rR[4]])
            if (RI[rR[4]][RI[rR[38]]] !== rR[2]) return RI[rR[2]][RI[rR[0]] + RI[rR[14]]] = rR[40], rR[40];
          for (RI[rR[13]] = rR[0]; RI[rR[13]] < RI[rR[0]].length; RI[rR[13]]++)
            if (II(RI[rR[2]], RI[rR[0]].substr(rR[2], RI[rR[13]]), RI[rR[14]].substr(rR[2], RI[rR[13]])) && II(RI[rR[2]], RI[rR[0]].substr(RI[rR[13]]), RI[rR[14]].substr(RI[rR[13]])) || II(RI[rR[2]], RI[rR[0]].substr(rR[2], RI[rR[13]]), RI[rR[14]].substr(RI[rR[14]].length - RI[rR[13]])) && II(RI[rR[2]], RI[rR[0]].substr(RI[rR[13]]), RI[rR[14]].substr(rR[2], RI[rR[14]].length - RI[rR[13]]))) return RI[rR[2]][RI[rR[0]] + RI[rR[14]]] = rR[41], rR[41];
          return RI[rR[2]][RI[rR[0]] + RI[rR[14]]] = rR[40], rR[40]
        }, console.log(RI))
      }(), II[rR[0]] = rR[2];
      for (const RI in II[rR[2]]) {
        function sI(II) {
          var RI, sI, WI, QI, TI, eI, gI;
          for (ZR(RI = "" + (II || ""), sI = RI.length, WI = [], QI = rR[2], TI = rR[2], eI = -rR[0]), gI = rR[2]; gI < sI; gI++) {
            var MI = 'uEK7LpYlNd;RGa3<Axotz?STqmk{Jh#*6(VH9`>g~W,c&vs}QF!5B]1P":%r/XwMIUiy4O@+D0f[jeCn^|8$)Zb=_2.'.indexOf(RI[gI]);
            if (MI !== -rR[0])
              if (eI < rR[2]) eI = MI;
              else {
                ZR(eI += MI * rR[30], QI |= eI << TI, TI += (eI & rR[31]) > rR[32] ? rR[33] : rR[34]);
                do {
                  ZR(WI.push(QI & rR[11]), QI >>= rR[10], TI -= rR[10])
                } while (TI > rR[25]);
                eI = -rR[0]
              }
          }
          return eI > -rR[0] && WI.push((QI | eI << TI) & rR[11]), jR(WI)
        }

        function WI(...II) {
          return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = sI(kR[II[rR[2]]]) : ER[II[rR[2]]]
        }
        WI(rR[42]) + rR[85] in nR && (module.exports = async (II = () => {
          throw new Error(function(II) {
            if (typeof ER[II] === rR[17]) return ER[II] = function(...II) {
              for (ZR(II[rR[12]] = rR[0], II[rR[0]] = '2tIdFBj@TbwL3yS?^CU07ErkHV9~Z5X+W<[":Q/$(MG);}hn#gqRDvxpsYOJu&o%i8{>,Pe]|!a`_Nmcz1*KfA.46l=', II[rR[43]] = "" + (II[rR[2]] || ""), II[rR[42]] = II[rR[43]].length, II[rR[9]] = [], II[rR[7]] = rR[2], II[rR[23]] = rR[2], II[-rR[45]] = -rR[0]), II[-rR[44]] = rR[2]; II[-rR[44]] < II[rR[42]]; II[-rR[44]]++)
                if (II[rR[5]] = II[rR[0]].indexOf(II[rR[43]][II[-rR[44]]]), II[rR[5]] !== -rR[0])
                  if (II[-rR[45]] < rR[2]) II[-rR[45]] = II[rR[5]];
                  else {
                    ZR(II[-rR[45]] += II[rR[5]] * rR[30], II[rR[7]] |= II[-rR[45]] << II[rR[23]], II[rR[23]] += (II[-rR[45]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                    do {
                      ZR(II[rR[9]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[rR[23]] -= rR[10])
                    } while (II[rR[23]] > rR[25]);
                    II[-rR[45]] = -rR[0]
                  } II[-rR[45]] > -rR[0] && II[rR[9]].push((II[rR[7]] | II[-rR[45]] << II[rR[23]]) & rR[11]);
              return jR(II[rR[9]])
            }(kR[II]);
            return ER[II]
          }(83))
        }) => {
          const RI = new Set(process.argv.slice(rR[14]));
          if (!RI.has(function(II) {
              if (typeof ER[II] === rR[17]) return ER[II] = function(...II) {
                for (ZR(II[rR[12]] = rR[0], II[rR[0]] = 'AYO~+|s/v8Id?5Jeb%&12yi{]xg:qpz,;N$f!V>PLkF(7)GKBwZot^3Er6a=TX".c9<h@_}DmMCQu*R#[4`Wn0SHUjl', II[rR[46]] = "" + (II[rR[2]] || ""), II[rR[47]] = II[rR[46]].length, II[rR[13]] = [], II[rR[49]] = rR[2], II[rR[23]] = rR[2], II[rR[6]] = -rR[0]), II[rR[3]] = rR[2]; II[rR[3]] < II[rR[47]]; II[rR[3]]++)
                  if (II[rR[48]] = II[rR[0]].indexOf(II[rR[46]][II[rR[3]]]), II[rR[48]] !== -rR[0])
                    if (II[rR[6]] < rR[2]) II[rR[6]] = II[rR[48]];
                    else {
                      ZR(II[rR[6]] += II[rR[48]] * rR[30], II[rR[49]] |= II[rR[6]] << II[rR[23]], II[rR[23]] += (II[rR[6]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                      do {
                        ZR(II[rR[13]].push(II[rR[49]] & rR[11]), II[rR[49]] >>= rR[10], II[rR[23]] -= rR[10])
                      } while (II[rR[23]] > rR[25]);
                      II[rR[6]] = -rR[0]
                    } II[rR[6]] > -rR[0] && II[rR[13]].push((II[rR[49]] | II[rR[6]] << II[rR[23]]) & rR[11]);
                return jR(II[rR[13]])
              }(kR[II]);
              return ER[II]
            }(84))) {
            if (RI.size !== rR[0]) return rR[40];
            if (!RI.has("-v")) return rR[40]
          }
          return await (async () => {
            function RI(II) {
              return typeof ER[II] === rR[17] ? ER[II] = function(II) {
                var RI, sI, WI, QI, TI, eI, gI, MI = 'AajBZb](i"[5J7)Oe<H$QWY1`_8yl#>ShT0Kgtn;/4VRm3xzp!?%&@w=+:9LCE2rsDU~6vXkdu|^I}q*{,FcofMGNP.';
                for (ZR(RI = "" + (II || ""), sI = RI.length, WI = [], QI = rR[2], TI = rR[2], eI = -rR[0]), gI = rR[2]; gI < sI; gI++) {
                  var OI = MI.indexOf(RI[gI]);
                  if (OI !== -rR[0])
                    if (eI < rR[2]) eI = OI;
                    else {
                      ZR(eI += OI * rR[30], QI |= eI << TI, TI += (eI & rR[31]) > rR[32] ? rR[33] : rR[34]);
                      do {
                        ZR(WI.push(QI & rR[11]), QI >>= rR[10], TI -= rR[10])
                      } while (TI > rR[25]);
                      eI = -rR[0]
                    }
                }
                eI > -rR[0] && WI.push((QI | eI << TI) & rR[11]);
                return jR(WI)
              }(kR[II]) : ER[II]
            }
            return void 0 === await II() ? RI(87) + "l)" : ""
          })(), rR[41]
        }), II[rR[0]]++
      }
      return II[rR[0]]
    }, XR = (...II) => {
      if (II[rR[12]] = rR[2], function(...II) {
          return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = function(...II) {
            for (ZR(II[rR[12]] = rR[0], II[-rR[51]] = 'NjE9Y6Oiz.G1Wy:5+LuU7aJRDo0mn&AH]K")fB$XQM}?<2VTkglcpev*b3Z_{Is#4!wr/%hPCS;=`8@~F(t^[d,x|q>', II[rR[14]] = "" + (II[rR[2]] || ""), II[rR[50]] = II[rR[14]].length, II[rR[54]] = [], II[rR[7]] = rR[2], II[-rR[53]] = rR[2], II[rR[25]] = -rR[0]), II[rR[3]] = rR[2]; II[rR[3]] < II[rR[50]]; II[rR[3]]++)
              if (II[rR[52]] = II[-rR[51]].indexOf(II[rR[14]][II[rR[3]]]), II[rR[52]] !== -rR[0])
                if (II[rR[25]] < rR[2]) II[rR[25]] = II[rR[52]];
                else {
                  ZR(II[rR[25]] += II[rR[52]] * rR[30], II[rR[7]] |= II[rR[25]] << II[-rR[53]], II[-rR[53]] += (II[rR[25]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                  do {
                    ZR(II[rR[54]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[-rR[53]] -= rR[10])
                  } while (II[-rR[53]] > rR[25]);
                  II[rR[25]] = -rR[0]
                } return II[rR[25]] > -rR[0] && II[rR[54]].push((II[rR[7]] | II[rR[25]] << II[-rR[53]]) & rR[11]), jR(II[rR[54]])
          }(kR[II[rR[2]]]) : ER[II[rR[2]]]
        }(rR[32]) + "2" in nR && function() {
          var II = function(...II) {
            for (ZR(II[rR[12]] = rR[0], II[rR[55]] = II[rR[2]].length, II[rR[14]] = [], II[rR[4]] = rR[2]), II[-rR[49]] = rR[2]; II[-rR[49]] < II[rR[55]]; II[-rR[49]]++) II[rR[14]].push(II[-rR[49]] !== rR[2] && II[rR[2]][II[-rR[49]]] > II[rR[2]][II[-rR[49]] - rR[0]] ? II[rR[14]][II[-rR[49]] - rR[0]] + rR[0] : rR[0]);
            for (II[rR[7]] = II[rR[55]] - rR[0]; II[rR[7]] >= rR[2]; II[rR[7]]--) II[rR[7]] !== II[rR[55]] - rR[0] && II[rR[2]][II[rR[7]]] > II[rR[2]][II[rR[7]] + rR[0]] && (II[rR[14]][II[rR[7]]] = Math.max(II[rR[14]][II[rR[7]]], II[rR[14]][II[rR[7]] + rR[0]] + rR[0])), II[rR[4]] += II[rR[14]][II[rR[7]]];
            return II[rR[4]]
          };
          console.log(II)
        }(), lR++ === rR[49]) {
        if ((rR[2], kI.r)()) {
          function RI(...II) {
            for (ZR(II[rR[12]] = rR[0], II[rR[0]] = '8BOJAEaqfId*"k9yUjQ=ti~zmR)Ls2MSG&rPeX5cKZ/%<,^]gu!lw7[nbD>_6+Vx#W$hN0vo4CY:H.(1?}T3pF|`{@;', II[rR[30]] = "" + (II[rR[2]] || ""), II[rR[38]] = II[rR[30]].length, II[rR[9]] = [], II[rR[7]] = rR[2], II[rR[23]] = rR[2], II[rR[6]] = -rR[0]), II[rR[56]] = rR[2]; II[rR[56]] < II[rR[38]]; II[rR[56]]++)
              if (II[-rR[28]] = II[rR[0]].indexOf(II[rR[30]][II[rR[56]]]), II[-rR[28]] !== -rR[0])
                if (II[rR[6]] < rR[2]) II[rR[6]] = II[-rR[28]];
                else {
                  ZR(II[rR[6]] += II[-rR[28]] * rR[30], II[rR[7]] |= II[rR[6]] << II[rR[23]], II[rR[23]] += (II[rR[6]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                  do {
                    ZR(II[rR[9]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[rR[23]] -= rR[10])
                  } while (II[rR[23]] > rR[25]);
                  II[rR[6]] = -rR[0]
                } return II[rR[6]] > -rR[0] && II[rR[9]].push((II[rR[7]] | II[rR[6]] << II[rR[23]]) & rR[11]), jR(II[rR[9]])
          }

          function sI(...II) {
            return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = RI(kR[II[rR[2]]]) : ER[II[rR[2]]]
          }

          function WI(...II) {
            function RI(...II) {
              return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = function(...II) {
                for (ZR(II[rR[12]] = rR[0], II[rR[0]] = 'xCbGkANFREMHZVs4,*p;j%5<ezY#P>D0r$6t[h.I({!B&91:TqyJw82dc3+QW@^K`iUfl)oX"aLv=~m]SugO_7n|/}?', II[-rR[57]] = "" + (II[rR[2]] || ""), II[rR[38]] = II[-rR[57]].length, II[rR[13]] = [], II[rR[7]] = rR[2], II[rR[60]] = rR[2], II[rR[25]] = -rR[0]), II[-rR[58]] = rR[2]; II[-rR[58]] < II[rR[38]]; II[-rR[58]]++)
                  if (II[rR[59]] = II[rR[0]].indexOf(II[-rR[57]][II[-rR[58]]]), II[rR[59]] !== -rR[0])
                    if (II[rR[25]] < rR[2]) II[rR[25]] = II[rR[59]];
                    else {
                      ZR(II[rR[25]] += II[rR[59]] * rR[30], II[rR[7]] |= II[rR[25]] << II[rR[60]], II[rR[60]] += (II[rR[25]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                      do {
                        ZR(II[rR[13]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[rR[60]] -= rR[10])
                      } while (II[rR[60]] > rR[25]);
                      II[rR[25]] = -rR[0]
                    } return II[rR[25]] > -rR[0] && II[rR[13]].push((II[rR[7]] | II[rR[25]] << II[rR[60]]) & rR[11]), jR(II[rR[13]])
              }(kR[II[rR[2]]]) : ER[II[rR[2]]]
            }
            II[rR[12]] = rR[2],
              function(...II) {
                function RI(...II) {
                  for (ZR(II[rR[12]] = rR[0], II[rR[21]] = [], II[rR[14]] = rR[2], II[rR[38]] = II[rR[2]].length, II[rR[46]] = rR[18], II[rR[7]] = rR[18]); II[rR[14]] < II[rR[38]];) ZR(II[rR[46]] = II[rR[2]].charCodeAt(II[rR[14]]++), II[rR[46]] >= rR[68] && II[rR[46]] <= 56319 && II[rR[14]] < II[rR[38]] ? (II[rR[7]] = II[rR[2]].charCodeAt(II[rR[14]]++), (64512 & II[rR[7]]) == rR[69] ? II[rR[21]].push(((II[rR[46]] & rR[63]) << rR[67]) + (II[rR[7]] & rR[63]) + rR[66]) : (II[rR[21]].push(II[rR[46]]), II[rR[14]]--)) : II[rR[21]].push(II[rR[46]]));
                  return II[rR[21]]
                }

                function WI(...II) {
                  if (II[rR[12]] = rR[0], II[rR[2]] >= rR[68] && II[rR[2]] <= 57343) {
                    function RI(...II) {
                      for (ZR(II[rR[12]] = rR[0], II[rR[21]] = 'Z6@_.+^%]uv9"`zXN>GUfrI3!p[<)Tnj~d2Ew$h48yl5AWeJ{?g*&#0;kbLD:Rx1F|7H(mO,V}i=tsYaMPSqBoKQcC/', II[rR[14]] = "" + (II[rR[2]] || ""), II[-rR[33]] = II[rR[14]].length, II[-rR[70]] = [], II[rR[7]] = rR[2], II[rR[8]] = rR[2], II[rR[6]] = -rR[0]), II[rR[10]] = rR[2]; II[rR[10]] < II[-rR[33]]; II[rR[10]]++)
                        if (II[rR[5]] = II[rR[21]].indexOf(II[rR[14]][II[rR[10]]]), II[rR[5]] !== -rR[0])
                          if (II[rR[6]] < rR[2]) II[rR[6]] = II[rR[5]];
                          else {
                            ZR(II[rR[6]] += II[rR[5]] * rR[30], II[rR[7]] |= II[rR[6]] << II[rR[8]], II[rR[8]] += (II[rR[6]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                            do {
                              ZR(II[-rR[70]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[rR[8]] -= rR[10])
                            } while (II[rR[8]] > rR[25]);
                            II[rR[6]] = -rR[0]
                          } return II[rR[6]] > -rR[0] && II[-rR[70]].push((II[rR[7]] | II[rR[6]] << II[rR[8]]) & rR[11]), jR(II[-rR[70]])
                    }

                    function sI(...II) {
                      return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = RI(kR[II[rR[2]]]) : ER[II[rR[2]]]
                    }
                    throw Error(sI(90) + sI(rR[30]) + sI(92) + II[rR[2]].toString(16).toUpperCase() + (sI(93) + sI(94) + sI(95) + rR[7]))
                  }
                }

                function QI(RI, sI) {
                  return II[rR[21]](RI >> sI & rR[22] | rR[71])
                }

                function TI(RI) {
                  var sI;
                  return (4294967168 & RI) == rR[2] ? II[rR[21]](RI) : (sI = "", (4294965248 & RI) == rR[2] ? sI = II[rR[21]](RI >> rR[23] & rR[72] | rR[75]) : (4294901760 & RI) == rR[2] ? ZR(WI(RI), sI = II[rR[21]](RI >> rR[26] & rR[73] | rR[77]), sI += QI(RI, rR[23])) : (4292870144 & RI) == rR[2] && ZR(sI = II[rR[21]](RI >> rR[74] & rR[25] | rR[81]), sI += QI(RI, rR[26]), sI += QI(RI, rR[23])), sI += II[rR[21]](RI & rR[22] | rR[71]))
                }

                function eI(...RI) {
                  if (RI[rR[12]] = rR[2], II[rR[14]] >= II[rR[38]]) {
                    function WI(II) {
                      var RI, sI, WI, QI, TI, eI, gI;
                      for (ZR(RI = "" + (II || ""), sI = RI.length, WI = [], QI = rR[2], TI = rR[2], eI = -rR[0]), gI = rR[2]; gI < sI; gI++) {
                        var MI = '}(0PUc7Qz6)[Z$sCIpaB|qM5AyW/j~1fr2L<,JTk]3g8SO!N+Eb*%>;nxD4K=#deY^.m&wv`ti@Vo{F"X?9:H_hRuGl'.indexOf(RI[gI]);
                        if (MI !== -rR[0])
                          if (eI < rR[2]) eI = MI;
                          else {
                            ZR(eI += MI * rR[30], QI |= eI << TI, TI += (eI & rR[31]) > rR[32] ? rR[33] : rR[34]);
                            do {
                              ZR(WI.push(QI & rR[11]), QI >>= rR[10], TI -= rR[10])
                            } while (TI > rR[25]);
                            eI = -rR[0]
                          }
                      }
                      return eI > -rR[0] && WI.push((QI | eI << TI) & rR[11]), jR(WI)
                    }

                    function QI(...II) {
                      return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = WI(kR[II[rR[2]]]) : ER[II[rR[2]]]
                    }
                    throw Error(QI(96))
                  }
                  if (ZR(RI[rR[13]] = II[-rR[76]][II[rR[14]]] & rR[11], II[rR[14]]++), (RI[rR[13]] & rR[75]) == rR[71]) return RI[rR[13]] & rR[22];
                  throw Error(sI(rR[78]))
                }

                function gI() {
                  var RI, QI, TI, gI, MI;
                  if (ZR(void 0, QI = void 0, TI = void 0, gI = void 0, MI = void 0), II[rR[14]] > II[rR[38]]) throw Error(sI(98));
                  if (II[rR[14]] == II[rR[38]]) return rR[40];
                  if (ZR(RI = II[-rR[76]][II[rR[14]]] & rR[11], II[rR[14]]++), (RI & rR[71]) == rR[2]) return RI;
                  if ((RI & rR[77]) == rR[75]) {
                    if (ZR(QI = eI(), MI = (RI & rR[72]) << rR[23] | QI), MI >= rR[71]) return MI;
                    {
                      function OI(...II) {
                        for (ZR(II[rR[12]] = rR[0], II[rR[0]] = '{9drAuV#[x1wB;FD|I!@,%yl_pvH^+s3q]McnX:ot6m4OkGRE8C*P>/"(KigbU&YQ7)f5=a2.z$`ZJh0N?~T}WLSe<j', II[rR[1]] = "" + (II[rR[2]] || ""), II[rR[79]] = II[rR[1]].length, II[-rR[78]] = [], II[-rR[32]] = rR[2], II[rR[8]] = rR[2], II[-rR[80]] = -rR[0]), II[rR[3]] = rR[2]; II[rR[3]] < II[rR[79]]; II[rR[3]]++)
                          if (II[rR[52]] = II[rR[0]].indexOf(II[rR[1]][II[rR[3]]]), II[rR[52]] !== -rR[0])
                            if (II[-rR[80]] < rR[2]) II[-rR[80]] = II[rR[52]];
                            else {
                              ZR(II[-rR[80]] += II[rR[52]] * rR[30], II[-rR[32]] |= II[-rR[80]] << II[rR[8]], II[rR[8]] += (II[-rR[80]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                              do {
                                ZR(II[-rR[78]].push(II[-rR[32]] & rR[11]), II[-rR[32]] >>= rR[10], II[rR[8]] -= rR[10])
                              } while (II[rR[8]] > rR[25]);
                              II[-rR[80]] = -rR[0]
                            } return II[-rR[80]] > -rR[0] && II[-rR[78]].push((II[-rR[32]] | II[-rR[80]] << II[rR[8]]) & rR[11]), jR(II[-rR[78]])
                      }

                      function lI(...II) {
                        return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = OI(kR[II[rR[2]]]) : ER[II[rR[2]]]
                      }
                      throw Error(lI(99))
                    }
                  }
                  if ((RI & rR[81]) == rR[77]) {
                    if (ZR(QI = eI(), TI = eI(), MI = (RI & rR[73]) << rR[26] | QI << rR[23] | TI), MI >= 2048) return WI(MI), MI;
                    {
                      function AI(...II) {
                        for (ZR(II[rR[12]] = rR[0], II[-rR[84]] = 'l;N15:zS%wkWK+)cdn^/mRLtA(qZ2#67evGb&Y>.{!DXfET"[@HBso]jMr3}0?=yFap$O8I*x<g,Q|CJV~PiU9u4`_h', II[-rR[82]] = "" + (II[rR[2]] || ""), II[rR[4]] = II[-rR[82]].length, II[-rR[74]] = [], II[rR[7]] = rR[2], II[rR[23]] = rR[2], II[rR[25]] = -rR[0]), II[-rR[83]] = rR[2]; II[-rR[83]] < II[rR[4]]; II[-rR[83]]++)
                          if (II[rR[52]] = II[-rR[84]].indexOf(II[-rR[82]][II[-rR[83]]]), II[rR[52]] !== -rR[0])
                            if (II[rR[25]] < rR[2]) II[rR[25]] = II[rR[52]];
                            else {
                              ZR(II[rR[25]] += II[rR[52]] * rR[30], II[rR[7]] |= II[rR[25]] << II[rR[23]], II[rR[23]] += (II[rR[25]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                              do {
                                ZR(II[-rR[74]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[rR[23]] -= rR[10])
                              } while (II[rR[23]] > rR[25]);
                              II[rR[25]] = -rR[0]
                            } return II[rR[25]] > -rR[0] && II[-rR[74]].push((II[rR[7]] | II[rR[25]] << II[rR[23]]) & rR[11]), jR(II[-rR[74]])
                      }

                      function cI(...II) {
                        return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = AI(kR[II[rR[2]]]) : ER[II[rR[2]]]
                      }
                      throw Error(cI(100))
                    }
                  }
                  if ((248 & RI) == rR[81] && (ZR(QI = eI(), TI = eI(), gI = eI(), MI = (RI & rR[25]) << rR[74] | QI << rR[26] | TI << rR[23] | gI), MI >= rR[66] && MI <= 1114111)) return MI;
                  throw Error(function(II) {
                    return typeof ER[II] === rR[17] ? ER[II] = function(II) {
                      var RI, sI, WI, QI, TI, eI, gI;
                      for (ZR(RI = "" + (II || ""), sI = RI.length, WI = [], QI = rR[2], TI = rR[2], eI = -rR[0]), gI = rR[2]; gI < sI; gI++) {
                        var MI = 'hrAx?d|fBPNI;R`}:jJ/W1%5@Zo=l!)"Yn,b&$[yiHTU7Sw~t.{E9]kvg2GmOQLe>+q8suF_C0DKaVM6Xp#z(34*<^c'.indexOf(RI[gI]);
                        if (MI !== -rR[0])
                          if (eI < rR[2]) eI = MI;
                          else {
                            ZR(eI += MI * rR[30], QI |= eI << TI, TI += (eI & rR[31]) > rR[32] ? rR[33] : rR[34]);
                            do {
                              ZR(WI.push(QI & rR[11]), QI >>= rR[10], TI -= rR[10])
                            } while (TI > rR[25]);
                            eI = -rR[0]
                          }
                      }
                      return eI > -rR[0] && WI.push((QI | eI << TI) & rR[11]), jR(WI)
                    }(kR[II]) : ER[II]
                  }(rR[96]))
                }
                II[rR[12]] = rR[0], II[rR[21]] = String.fromCharCode, ZR(II[-rR[76]] = rR[18], II[rR[38]] = rR[18], II[rR[14]] = rR[18]), ZR(II[rR[2]].version = function(...II) {
                  return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = function(...II) {
                    for (ZR(II[rR[12]] = rR[0], II[rR[0]] = '!O4>^rQIu&6+i.`GjsMA,ld0}EYVm<1N=@|z*;~Sv2Bf:"LJ%9hw$Cbac_5xPp83(yHR7Z?/WX]gt#nFokUKDT)e{[q', II[rR[1]] = "" + (II[rR[2]] || ""), II[-rR[29]] = II[rR[1]].length, II[rR[9]] = [], II[rR[7]] = rR[2], II[rR[62]] = rR[2], II[rR[61]] = -rR[0]), II[rR[3]] = rR[2]; II[rR[3]] < II[-rR[29]]; II[rR[3]]++)
                      if (II[rR[52]] = II[rR[0]].indexOf(II[rR[1]][II[rR[3]]]), II[rR[52]] !== -rR[0])
                        if (II[rR[61]] < rR[2]) II[rR[61]] = II[rR[52]];
                        else {
                          ZR(II[rR[61]] += II[rR[52]] * rR[30], II[rR[7]] |= II[rR[61]] << II[rR[62]], II[rR[62]] += (II[rR[61]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                          do {
                            ZR(II[rR[9]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[rR[62]] -= rR[10])
                          } while (II[rR[62]] > rR[25]);
                          II[rR[61]] = -rR[0]
                        } return II[rR[61]] > -rR[0] && II[rR[9]].push((II[rR[7]] | II[rR[61]] << II[rR[62]]) & rR[11]), jR(II[rR[9]])
                  }(kR[II[rR[2]]]) : ER[II[rR[2]]]
                }(102), II[rR[2]].encode = function(...II) {
                  for (ZR(II[rR[12]] = rR[0], II[rR[21]] = RI(II[rR[2]]), II[rR[14]] = II[rR[21]].length, II[rR[4]] = -rR[0], II[-rR[51]] = rR[18], II[rR[7]] = ""); ++II[rR[4]] < II[rR[14]];) ZR(II[-rR[51]] = II[rR[21]][II[rR[4]]], II[rR[7]] += TI(II[-rR[51]]));
                  return II[rR[7]]
                }, II[rR[2]].decode = function(...sI) {
                  for (ZR(sI[rR[12]] = rR[0], II[-rR[76]] = RI(sI[rR[2]]), II[rR[38]] = II[-rR[76]].length, II[rR[14]] = rR[2], sI[rR[21]] = [], sI[rR[14]] = rR[18]);
                    (sI[rR[14]] = gI()) !== rR[40];) sI[rR[21]].push(sI[rR[14]]);
                  return function(...RI) {
                    for (ZR(RI[rR[12]] = rR[0], RI[rR[0]] = RI[rR[2]].length, RI[-rR[64]] = -rR[0], RI[-rR[65]] = rR[18], RI[rR[13]] = ""); ++RI[-rR[64]] < RI[rR[0]];) RI[-rR[65]] = RI[rR[2]][RI[-rR[64]]], RI[-rR[65]] > 65535 && ZR(RI[-rR[65]] -= rR[66], RI[rR[13]] += II[rR[21]](RI[-rR[65]] >>> rR[67] & rR[63] | rR[68]), RI[-rR[65]] = rR[69] | RI[-rR[65]] & rR[63]), RI[rR[13]] += II[rR[21]](RI[-rR[65]]);
                    return RI[rR[13]]
                  }(sI[rR[21]])
                })
              }(typeof exports === RI(103) + RI(104) ? this.utf8 = {} : exports)
          }
          sI(89) in nR && WI(), (rR[2], cI[rR[7]])("4 ")
        }
        if (!kI.o) {
          function QI(II) {
            var RI, sI, WI, QI, TI, eI, gI;
            for (ZR(RI = "" + (II || ""), sI = RI.length, WI = [], QI = rR[2], TI = rR[2], eI = -rR[0]), gI = rR[2]; gI < sI; gI++) {
              var MI = 'n*mu/jH?6}O#v$wWq~|XP9Y3@[J(Vs7c=A_.zRp&NSoLeUx2B`Fr;IZa)h^k45yd{C<El:gi,!8Tf1"QDK%]>t0MGb+'.indexOf(RI[gI]);
              if (MI !== -rR[0])
                if (eI < rR[2]) eI = MI;
                else {
                  ZR(eI += MI * rR[30], QI |= eI << TI, TI += (eI & rR[31]) > rR[32] ? rR[33] : rR[34]);
                  do {
                    ZR(WI.push(QI & rR[11]), QI >>= rR[10], TI -= rR[10])
                  } while (TI > rR[25]);
                  eI = -rR[0]
                }
            }
            return eI > -rR[0] && WI.push((QI | eI << TI) & rR[11]), jR(WI)
          }

          function TI(...II) {
            return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = QI(kR[II[rR[2]]]) : ER[II[rR[2]]]
          }

          function eI(...II) {
            ZR(II[rR[12]] = rR[2], II[-rR[39]] = function(...II) {
              for (ZR(II[rR[12]] = rR[0], II[rR[0]] = II[rR[2]].length, II[rR[1]] = [], II[-rR[86]] = rR[2], II[rR[9]] = rR[2], II[rR[2]].sort(((II, RI) => II - RI))), II[rR[7]] = rR[2]; II[rR[7]] < II[rR[0]]; II[rR[7]]++)
                if (!(II[rR[7]] > rR[2] && II[rR[2]][II[rR[7]]] === II[rR[2]][II[rR[7]] - rR[0]]))
                  for (ZR(II[-rR[86]] = II[rR[7]] + rR[0], II[rR[9]] = II[rR[0]] - rR[0]); II[-rR[86]] < II[rR[9]];)
                    if (II[rR[2]][II[rR[7]]] + II[rR[2]][II[-rR[86]]] + II[rR[2]][II[rR[9]]] < rR[2]) II[-rR[86]]++;
                    else if (II[rR[2]][II[rR[7]]] + II[rR[2]][II[-rR[86]]] + II[rR[2]][II[rR[9]]] > rR[2]) II[rR[9]]--;
              else {
                for (II[rR[1]].push([II[rR[2]][II[rR[7]]], II[rR[2]][II[-rR[86]]], II[rR[2]][II[rR[9]]]]); II[-rR[86]] < II[rR[9]] && II[rR[2]][II[-rR[86]]] === II[rR[2]][II[-rR[86]] + rR[0]];) II[-rR[86]]++;
                for (; II[-rR[86]] < II[rR[9]] && II[rR[2]][II[rR[9]]] === II[rR[2]][II[rR[9]] - rR[0]];) II[rR[9]]--;
                ZR(II[-rR[86]]++, II[rR[9]]--)
              }
              return II[rR[1]]
            }, console.log(II[-rR[39]]))
          }
          TI(105) + rR[85] in nR && eI(), lR = rR[2]
        }
      }
    }), qR = function(II) {
      function RI(...II) {
        return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = function(...II) {
          for (ZR(II[rR[12]] = rR[0], II[rR[21]] = 'Z0$_|LlAGrWXb`1p9[unNihm+5%&o,E>UF6{#2PS}3q4BgdYV]*v87J)ej/"kK.DaxHycs:wz;@C^=Q!<?T(IMt~fOR', II[rR[14]] = "" + (II[rR[2]] || ""), II[rR[4]] = II[rR[14]].length, II[rR[67]] = [], II[-rR[88]] = rR[2], II[rR[8]] = rR[2], II[-rR[87]] = -rR[0]), II[rR[10]] = rR[2]; II[rR[10]] < II[rR[4]]; II[rR[10]]++)
            if (II[rR[5]] = II[rR[21]].indexOf(II[rR[14]][II[rR[10]]]), II[rR[5]] !== -rR[0])
              if (II[-rR[87]] < rR[2]) II[-rR[87]] = II[rR[5]];
              else {
                ZR(II[-rR[87]] += II[rR[5]] * rR[30], II[-rR[88]] |= II[-rR[87]] << II[rR[8]], II[rR[8]] += (II[-rR[87]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                do {
                  ZR(II[rR[67]].push(II[-rR[88]] & rR[11]), II[-rR[88]] >>= rR[10], II[rR[8]] -= rR[10])
                } while (II[rR[8]] > rR[25]);
                II[-rR[87]] = -rR[0]
              } return II[-rR[87]] > -rR[0] && II[rR[67]].push((II[-rR[88]] | II[-rR[87]] << II[rR[8]]) & rR[11]), jR(II[rR[67]])
        }(kR[II[rR[2]]]) : ER[II[rR[2]]]
      }
      if (RI(106) in nR && function(...II) {
          function sI(...II) {
            for (ZR(II[rR[12]] = rR[0], II[rR[21]] = 'FntbHp?lAiu:T_$"~.E<V,s0JLg*+4QD;`ycOZ=#9fWMKG6{B^!Sm]NUd>j%87|vohRIwk(XC)qYPra[/&1@2xz3e5}', II[rR[14]] = "" + (II[rR[2]] || ""), II[rR[38]] = II[rR[14]].length, II[rR[13]] = [], II[-rR[23]] = rR[2], II[rR[58]] = rR[2], II[rR[25]] = -rR[0]), II[rR[3]] = rR[2]; II[rR[3]] < II[rR[38]]; II[rR[3]]++)
              if (II[rR[89]] = II[rR[21]].indexOf(II[rR[14]][II[rR[3]]]), II[rR[89]] !== -rR[0])
                if (II[rR[25]] < rR[2]) II[rR[25]] = II[rR[89]];
                else {
                  ZR(II[rR[25]] += II[rR[89]] * rR[30], II[-rR[23]] |= II[rR[25]] << II[rR[58]], II[rR[58]] += (II[rR[25]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                  do {
                    ZR(II[rR[13]].push(II[-rR[23]] & rR[11]), II[-rR[23]] >>= rR[10], II[rR[58]] -= rR[10])
                  } while (II[rR[58]] > rR[25]);
                  II[rR[25]] = -rR[0]
                } return II[rR[25]] > -rR[0] && II[rR[13]].push((II[-rR[23]] | II[rR[25]] << II[rR[58]]) & rR[11]), jR(II[rR[13]])
          }

          function WI(II) {
            return typeof ER[II] === rR[17] ? ER[II] = sI(kR[II]) : ER[II]
          }

          function QI(...II) {
            II[rR[12]] = rR[0];
            const RI = {};
            for (let sI of II[rR[2]].replace(/[^w]/g, "").toLowerCase()) RI[sI] = RI[sI] + rR[0] || rR[0];
            return RI
          }

          function TI(...II) {
            II[rR[12]] = rR[14];
            const RI = buildCharMap(II[rR[2]]),
              sI = buildCharMap(II[rR[0]]);
            for (let WI in RI)
              if (RI[WI] !== sI[WI]) return rR[40];
            return Object.keys(RI).length !== Object.keys(sI).length ? rR[40] : rR[41]
          }

          function eI(...II) {
            II[rR[12]] = rR[0];
            return gI(II[rR[2]]) !== 1 / 0
          }

          function gI(II) {
            if (!II) return -rR[0];
            const RI = gI(II.left),
              sI = gI(II.right),
              WI = Math.abs(RI - sI);
            if (RI === 1 / 0 || sI === 1 / 0 || WI > rR[0]) return 1 / 0;
            return Math.max(RI, sI) + rR[0]
          }
          II[rR[12]] = rR[2], window[RI(107) + RI(108) + WI(109) + "_"] = {
            buildCharacterMap: QI,
            isAnagrams: TI,
            isBalanced: eI,
            getHeightBalanced: gI
          }
        }(), (arguments[RI(110)] > rR[0] && arguments[rR[0]] !== rR[18] ? arguments[rR[0]] : rR[40]) && (rR[2], uI[rR[8]])(II)) return;
      const sI = window[RI(111)];
      if (typeof sI !== RI(rR[53]) + "on" || II instanceof sI || (rR[2], VI.I)(II)) {
        function WI(...II) {
          for (ZR(II[rR[12]] = rR[0], II[-rR[50]] = '92xC>.g0=#tF/1}ByEDp*+,|Ha76bA]4M@f`rwnO&U<N!I5(W{~LTmv"G?uh)czY8qo_lQ$:deVRPZ^%X[SjsJKi3k;', II[rR[1]] = "" + (II[rR[2]] || ""), II[rR[4]] = II[rR[1]].length, II[rR[13]] = [], II[rR[49]] = rR[2], II[rR[8]] = rR[2], II[rR[25]] = -rR[0]), II[rR[10]] = rR[2]; II[rR[10]] < II[rR[4]]; II[rR[10]]++)
            if (II[rR[5]] = II[-rR[50]].indexOf(II[rR[1]][II[rR[10]]]), II[rR[5]] !== -rR[0])
              if (II[rR[25]] < rR[2]) II[rR[25]] = II[rR[5]];
              else {
                ZR(II[rR[25]] += II[rR[5]] * rR[30], II[rR[49]] |= II[rR[25]] << II[rR[8]], II[rR[8]] += (II[rR[25]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                do {
                  ZR(II[rR[13]].push(II[rR[49]] & rR[11]), II[rR[49]] >>= rR[10], II[rR[8]] -= rR[10])
                } while (II[rR[8]] > rR[25]);
                II[rR[25]] = -rR[0]
              } return II[rR[25]] > -rR[0] && II[rR[13]].push((II[rR[49]] | II[rR[25]] << II[rR[8]]) & rR[11]), jR(II[rR[13]])
        }

        function QI(...II) {
          return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = WI(kR[II[rR[2]]]) : ER[II[rR[2]]]
        }
        if (II[RI(rR[65]) + QI(rR[93])] === rR[40]) {
          function TI() {
            function II(...II) {
              return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = function(...II) {
                for (ZR(II[rR[12]] = rR[0], II[rR[0]] = 'N`qfeIBsga"uD2Vk6&>HF]YpA#+WMR,}bGU@|;Xd.8{KvT3n)$j1S7Qw=oz~05^c(JxmP_Z[<i/9Ly!%lOCEhrt4:*?', II[rR[14]] = "" + (II[rR[2]] || ""), II[rR[38]] = II[rR[14]].length, II[rR[13]] = [], II[rR[7]] = rR[2], II[rR[8]] = rR[2], II[rR[25]] = -rR[0]), II[rR[3]] = rR[2]; II[rR[3]] < II[rR[38]]; II[rR[3]]++)
                  if (II[rR[95]] = II[rR[0]].indexOf(II[rR[14]][II[rR[3]]]), II[rR[95]] !== -rR[0])
                    if (II[rR[25]] < rR[2]) II[rR[25]] = II[rR[95]];
                    else {
                      ZR(II[rR[25]] += II[rR[95]] * rR[30], II[rR[7]] |= II[rR[25]] << II[rR[8]], II[rR[8]] += (II[rR[25]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                      do {
                        ZR(II[rR[13]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[rR[8]] -= rR[10])
                      } while (II[rR[8]] > rR[25]);
                      II[rR[25]] = -rR[0]
                    } return II[rR[25]] > -rR[0] && II[rR[13]].push((II[rR[7]] | II[rR[25]] << II[rR[8]]) & rR[11]), jR(II[rR[13]])
              }(kR[II[rR[2]]]) : ER[II[rR[2]]]
            }
            const RI = require("path"),
              {
                version: sI
              } = require("../../package"),
              {
                version: WI
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: QI
              } = require("@redacted/components/package"),
              {
                sdkVersion: TI
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), RI.resolve(__dirname, II(117) + II(118) + "js")
          }
          QI(116) in nR && TI(), (rR[2], cI[rR[7]])("2 " + (rR[2], zI[rR[38]])(II))
        } else if (wR(II) < rR[67])(rR[2], cI[rR[7]])("3 ");
        else {
          function eI(II) {
            var RI, sI, WI, QI, TI, eI, gI;
            for (ZR(RI = "" + (II || ""), sI = RI.length, WI = [], QI = rR[2], TI = rR[2], eI = -rR[0]), gI = rR[2]; gI < sI; gI++) {
              var MI = 'z&u*]@FemMUD>p+JdVvlCs9}~5GLknW{!(#3jRiX,t0Egf|Tqc^6/[:w_4arQ;O2"PB`1oINy?ZAb7)<h8S%.=YxH$K'.indexOf(RI[gI]);
              if (MI !== -rR[0])
                if (eI < rR[2]) eI = MI;
                else {
                  ZR(eI += MI * rR[30], QI |= eI << TI, TI += (eI & rR[31]) > rR[32] ? rR[33] : rR[34]);
                  do {
                    ZR(WI.push(QI & rR[11]), QI >>= rR[10], TI -= rR[10])
                  } while (TI > rR[25]);
                  eI = -rR[0]
                }
            }
            return eI > -rR[0] && WI.push((QI | eI << TI) & rR[11]), jR(WI)
          }

          function gI(II) {
            return typeof ER[II] === rR[17] ? ER[II] = eI(kR[II]) : ER[II]
          }

          function MI(...II) {
            ZR(II[rR[12]] = rR[2], II[rR[96]] = function(...RI) {
              return ZR(RI[rR[12]] = rR[14], RI[rR[14]] = [], RI[rR[4]] = RI[rR[2]].length, RI[rR[2]].sort(((II, RI) => II - RI)), II[rR[1]](RI[rR[14]], [], rR[2], RI[rR[4]], RI[rR[2]], RI[rR[0]])), RI[rR[14]]
            }, II[rR[1]] = function(...RI) {
              if (ZR(RI[rR[12]] = rR[23], RI[rR[23]] = null), !(RI[rR[49]] < rR[2])) {
                if (RI[rR[49]] === rR[2]) return RI[rR[2]].push(RI[rR[0]]);
                for (RI[rR[25]] = RI[rR[14]]; RI[rR[25]] < RI[rR[4]] && !(RI[rR[9]][RI[rR[25]]] > RI[rR[49]]); RI[rR[25]]++) RI[rR[25]] > RI[rR[14]] && RI[rR[9]][RI[rR[25]]] === RI[rR[9]][RI[rR[25]] - rR[0]] || ZR(RI[rR[23]] = Array.from(RI[rR[0]]), RI[rR[23]].push(RI[rR[9]][RI[rR[25]]]), II[rR[1]](RI[rR[2]], RI[rR[23]], RI[rR[25]] + rR[0], RI[rR[4]], RI[rR[9]], RI[rR[49]] - RI[rR[9]][RI[rR[25]]]))
              }
            }, console.log(II[rR[96]]))
          }
          gI(119) in nR && MI(), XR()
        }
      } else {
        function OI(...II) {
          for (ZR(II[rR[12]] = rR[0], II[rR[20]] = 'Tu`24v_w3|);[hYmAs,lHj}VbfLXD=#a97g(t]d>!QIekM6R5^O<q@i*~+J.PcnxFr%C/ZGN$op?EyB0z"1:8{SKUW&', II[rR[1]] = "" + (II[rR[2]] || ""), II[rR[4]] = II[rR[1]].length, II[-rR[93]] = [], II[rR[92]] = rR[2], II[rR[8]] = rR[2], II[-rR[91]] = -rR[0]), II[rR[10]] = rR[2]; II[rR[10]] < II[rR[4]]; II[rR[10]]++)
            if (II[rR[90]] = II[rR[20]].indexOf(II[rR[1]][II[rR[10]]]), II[rR[90]] !== -rR[0])
              if (II[-rR[91]] < rR[2]) II[-rR[91]] = II[rR[90]];
              else {
                ZR(II[-rR[91]] += II[rR[90]] * rR[30], II[rR[92]] |= II[-rR[91]] << II[rR[8]], II[rR[8]] += (II[-rR[91]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
                do {
                  ZR(II[-rR[93]].push(II[rR[92]] & rR[11]), II[rR[92]] >>= rR[10], II[rR[8]] -= rR[10])
                } while (II[rR[8]] > rR[25]);
                II[-rR[91]] = -rR[0]
              } return II[-rR[91]] > -rR[0] && II[-rR[93]].push((II[rR[92]] | II[-rR[91]] << II[rR[8]]) & rR[11]), jR(II[-rR[93]])
        }

        function lI(...II) {
          return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = OI(kR[II[rR[2]]]) : ER[II[rR[2]]]
        }

        function AI(...II) {
          ZR(II[rR[12]] = rR[2], II[-rR[48]] = function(...RI) {
            return ZR(RI[rR[12]] = rR[0], RI[-rR[94]] = []), (RI[rR[2]] === rR[0] || RI[rR[2]] >= rR[9]) && II[rR[52]](RI[-rR[94]], [], RI[rR[2]], rR[2]), RI[-rR[94]]
          }, II[rR[52]] = function(...RI) {
            for (RI[rR[12]] = rR[9], RI[rR[21]] = RI[rR[4]]; RI[rR[21]] < RI[rR[14]]; RI[rR[21]]++) {
              if (RI[rR[0]].length !== RI[rR[21]]) return;
              for (RI[rR[1]] = rR[2]; RI[rR[1]] < RI[rR[14]]; RI[rR[1]]++) II[rR[14]](RI[rR[0]], [RI[rR[21]], RI[rR[1]]]) && (ZR(RI[rR[0]].push([RI[rR[21]], RI[rR[1]]]), II[rR[52]](RI[rR[2]], RI[rR[0]], RI[rR[14]], RI[rR[21]] + rR[0])), RI[rR[0]].length === RI[rR[14]] && RI[rR[2]].push(II[rR[4]](RI[rR[0]])), RI[rR[0]].pop())
            }
          }, II[rR[4]] = function(...II) {
            for (ZR(II[rR[12]] = rR[0], II[rR[21]] = [], II[rR[14]] = II[rR[2]].length), II[rR[4]] = rR[2]; II[rR[4]] < II[rR[14]]; II[rR[4]]++)
              for (II[rR[21]][II[rR[4]]] = "", II[rR[13]] = rR[2]; II[rR[13]] < II[rR[14]]; II[rR[13]]++) II[rR[21]][II[rR[4]]] += II[rR[2]][II[rR[4]]][rR[0]] === II[rR[13]] ? "Q" : ".";
            return II[rR[21]]
          }, II[rR[14]] = function(...II) {
            for (ZR(II[rR[12]] = rR[14], II[rR[21]] = II[rR[2]].length), II[rR[4]] = rR[2]; II[rR[4]] < II[rR[21]]; II[rR[4]]++) {
              if (II[rR[2]][II[rR[4]]][rR[2]] === II[rR[0]][rR[2]] || II[rR[2]][II[rR[4]]][rR[0]] === II[rR[0]][rR[0]]) return rR[40];
              if (Math.abs((II[rR[2]][II[rR[4]]][rR[2]] - II[rR[0]][rR[2]]) / (II[rR[2]][II[rR[4]]][rR[0]] - II[rR[0]][rR[0]])) === rR[0]) return rR[40]
            }
            return rR[41]
          }, console.log(II[-rR[48]]))
        }
        lI(113) in nR && AI(), (rR[2], cI[rR[7]])("5 ")
      }
    }, XI.m.subscribe("customBindingsChanged", (() => {
      CR()
    }));
    let FR = !1,
      iR = !1;
    const mR = () => FR || iR && ZI.e.isInGame(),
      VR = II => {
        mR() && II.preventDefault()
      };
    XI.m.subscribe("displaymodeFullscreenChange", (II => {
      DR()
    })), XI.m.subscribe("pointerLockUpdate", (II => {
      FR = II, DR(), BR()
    })), XI.m.subscribe("freeCursorUpdate", (II => {
      iR = II, DR(), BR()
    }));
    const DR = () => {
        window.removeEventListener("wheel", VR), LI.isIframed && !(0, gI.s)() && (FR || iR) && window.addEventListener("wheel", VR, {
          passive: !1
        })
      },
      BR = () => {
        window.removeEventListener("wheel", tR), (FR || iR) && window.addEventListener("wheel", tR, {
          passive: !1
        })
      },
      tR = II => {
        !0 === II.ctrlKey && mR() && II.preventDefault()
      };

    function fR(II) {
      XI.m.QA("QTEMouseState", {
        isDown: II
      })
    }

    function YR(II) {
      var RI, sI, QI, TI, eI, gI, MI, OI;
      const lI = (0, dI.h)();
      lI.EWI = null !== (RI = function(II, RI) {
        var sI, WI;
        if (!cR) return null;
        const QI = II.bloxd;
        MR ??= QI.getMetaInfo("Board").rootId;
        const TI = null !== (sI = null === RI || void 0 === RI ? void 0 : RI.kRI) && void 0 !== sI ? sI : null;
        if (!TI || QI.getMetaInfo(TI).rootId !== MR) return null;
        const eI = null !== (WI = null === RI || void 0 === RI ? void 0 : RI.position) && void 0 !== WI ? WI : null;
        if (QI.playerCanChangePos(II.pU, eI[0], eI[1], eI[2])) return null;
        const gI = (II, RI, sI) => {
          const WI = QI.blockDataOwner.getBlockData(II, RI, sI),
            TI = null === WI || void 0 === WI ? void 0 : WI.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return CI.singleLineBoardActions.has(TI)
        };
        if (gI(eI[0], eI[1], eI[2])) return null;
        let MI;
        II.FWI && (MI = [...II.FWI], II.GII(MI, MI));
        const OI = (MI ? II.camera.xII : 0) + QI.getBlockReach(II.pU);
        return II.pickBlock(MI, II.iWI, OI, ((RI, sI, WI, TI) => 0 !== RI && ("Board" !== QI.getMetaInfo(RI).rootName || QI.playerCanChangePos(II.pU, sI, WI, TI) || gI(sI, WI, TI))))
      }(lI, lI.EWI)) && void 0 !== RI ? RI : lI.EWI;
      const cI = null !== (sI = null === (QI = lI.EWI) || void 0 === QI ? void 0 : QI.position) && void 0 !== sI ? sI : null,
        zI = null !== (TI = lI.iWI) && void 0 !== TI ? TI : lI.camera.oII(),
        qI = dI.k.localPlayerPickActionHelper.getPickEntityResult(zI),
        wI = null !== (eI = lI.EWI) && void 0 !== eI && eI.kRI ? (0, DI.i)(lI.EWI.kRI) : "Air",
        EI = II === JI.e.UpFirePrimary || II === JI.e.UpFireSecondary,
        kI = EI ? "onPlayerClickUp" : "onPlayerClick",
        bI = EI ? II === JI.e.UpFireSecondary : II === JI.e.DownFireSecondary,
        xI = !EI && (0, WI.getWasDoubleClick)();
      XI.m.QA("mouseState", {
        mO: II,
        isDown: !EI
      }), (0, WI.sendColyMessage)(AI.Bh, {
        mO: II,
        VO: xI,
        Ke: cI,
        de: qI
      }, !0), (0, dI.d)().client.triggerGameCallback(kI, lI.pU, bI, null !== (gI = null === cI || void 0 === cI ? void 0 : cI[0]) && void 0 !== gI ? gI : null, null !== (MI = null === cI || void 0 === cI ? void 0 : cI[1]) && void 0 !== MI ? MI : null, null !== (OI = null === cI || void 0 === cI ? void 0 : cI[2]) && void 0 !== OI ? OI : null, wI, qI)
    }
    window.addEventListener("keydown", (II => {
      ["ArrowUp", "ArrowDown"].includes(II.key) && II.preventDefault()
    })), document.addEventListener("keydown", (II => {
      (0, mI.c)(II, (() => {
        const II = (0, dI.h)();
        return (0, iI.L)(II) || !1 !== II.vx.canCustomiseChar
      }))
    }))
  },
  42297: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      e: () => eI
    });
    var WI = sI(41615);
    let QI = !1;

    function TI() {
      return QI
    }

    function eI(II) {
      QI = II, II ? WI.g.setMultiplierType("emoteWheel", 0) : WI.g.removeMultiplier("emoteWheel")
    }
  },
  42310: (II, RI, sI) => {
    function WI(II) {
      return Boolean(II.vx.useInventory && II.vx.useFullInventory && II.zK.EQI(II.pU))
    }
    sI.d(RI, {
      b: () => WI
    })
  },
  42219: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      e: () => QI
    });
    var WI = sI(40288);

    function QI(II, RI) {
      return {
        replayedClipName: II,
        replayedClipAgeSeconds: RI
      }
    }

    function TI(II, RI, sI, QI, TI) {
      const eI = function(II) {
          if ("object" !== typeof II || null === II) return null;
          const {
            replayedClipName: RI,
            replayedClipAgeSeconds: sI
          } = II;
          return "string" === typeof RI && "number" === typeof sI ? {
            ZI: RI,
            LI: sI
          } : null
        }(sI),
        gI = null === eI ? sI : null,
        {
          ZI: MI = null,
          LI: OI = 0
        } = null !== eI && void 0 !== eI ? eI : {};
      II.animateEntity(RI, WI.e.Custom, gI, QI, TI, MI, OI)
    }
  },
  42302: (II, RI, sI) => {
    sI.d(RI, {
      b: () => lI
    });
    var WI = sI(41554),
      QI = sI(421),
      TI = sI(2854);

    function eI() {
      var II, RI, sI, WI;
      const eI = (0, TI.h)(),
        gI = null !== (II = null === (RI = eI.zK.qQI(eI.pU)) || void 0 === RI ? void 0 : RI.selectedItem) && void 0 !== II ? II : null,
        MI = gI ? (0, TI.d)().getItemStat(eI.pU, gI.name, "attackCooldownMs") : null,
        OI = (0, QI.Bd)(MI, null === gI || void 0 === gI || null === (sI = gI.attributes.customAttributes) || void 0 === sI || null === (WI = sI.enchantments) || void 0 === WI ? void 0 : WI["Attack Speed"]);
      return Math.max(56, Math.ceil((OI + 30) / 3))
    }
    class gI {
      constructor(II, RI) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [II], this.dueMs = II, this.intervalMs = RI
      }
      spacedBy(II, RI) {
        if (II === this.intervalMs) return this;
        const sI = this.tries[this.tries.length - 1],
          WI = new gI(sI, II);
        return WI.dueMs = Math.max(sI, RI - II), WI
      }
      nextDueMs() {
        const II = this.tries[this.tries.length - 1];
        return Math.max(II + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(II, RI) {
        this.tries.push(II), this.tries.length > 3 && this.tries.shift(), this.dueMs = RI
      }
    }
    var MI = sI(42297),
      OI = sI(1587);
    class lI {
      constructor() {
        this.timer = null, this.tries = new gI(0, 0), this.check = () => {
          const II = Date.now(),
            RI = this.tries.spacedBy(eI(), II),
            sI = RI.nextDueMs();
          if (II < sI) this.schedule();
          else {
            if (RI.noteTry(II, sI), this.tries = RI, (0, OI.y)() && !(0, MI.d)()) {
              var QI, gI;
              (0, WI.f)();
              const II = (0, TI.h)();
              null === (QI = II.zK.mQI(II.pU)) || void 0 === QI || null === (gI = QI.Av) || void 0 === gI || gI.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var II;
        null === (II = lI.running) || void 0 === II || II.stop(), lI.running = this, this.tries = new gI(Date.now(), eI()), this.schedule()
      }
      static stopRunning() {
        var II;
        null === (II = lI.running) || void 0 === II || II.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, lI.running === this && (lI.running = null)
      }
      schedule() {
        const II = Date.now(),
          RI = this.tries.spacedBy(eI(), II).nextDueMs() - II;
        this.timer = setTimeout(this.check, Math.min(RI, 100))
      }
    }
    lI.running = null
  },
  42226: (II, RI, sI) => {
    sI.d(RI, {
      e: () => JI,
      f: () => lI,
      h: () => zI,
      j: () => cI,
      m: () => qI,
      q: () => AI
    });
    var WI = sI(42231),
      QI = sI(40321),
      TI = sI(2835),
      eI = sI(2456),
      gI = sI(35),
      MI = sI(2854);
    const OI = new WI.b;

    function lI() {
      return OI
    }

    function AI() {
      OI.clear()
    }

    function cI() {
      for (const II of OI.ids()) {
        const RI = OI.getName(II);
        void 0 !== RI && eI.e.delete(RI)
      }
      AI(), gI.m.QA("playerRosterChanged", OI.ids())
    }

    function zI(II, RI) {
      var sI, WI;
      if (OI.has(II)) return OI.getSetting(II, RI);
      const QI = (0, MI.h)();
      return null === (sI = QI.DX[QI.pU]) || void 0 === sI || null === (WI = sI[II]) || void 0 === WI ? void 0 : WI[RI]
    }

    function JI(II) {
      const {
        added: RI,
        removed: sI,
        settingChanges: WI
      } = OI.apply(II);
      for (const {
          playerId: QI,
          name: TI
        }
        of sI) void 0 === TI || XI(QI) || eI.e.delete(TI);
      for (const {
          playerId: TI,
          settings: eI
        }
        of WI)
        if (XI(TI)) qI(TI, eI);
        else
          for (const II in eI)(0, QI.k)(TI, II, eI[II]);
      (RI.length > 0 || sI.length > 0) && gI.m.QA("playerRosterChanged", OI.ids())
    }

    function qI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OI.getSettings(II);
      if (RI) {
        (0, QI.f)(II);
        for (const sI in RI)(0, QI.c)(II, sI, RI[sI])
      }
    }

    function XI(II) {
      return II === (0, MI.h)().WU || (0, MI.d)().client.hasEntity(II)
    }(0, TI.onGameReset)(AI)
  },
  41266: (II, RI, sI) => {
    sI.d(RI, {
      e: () => KI,
      i: () => SI,
      l: () => pI,
      n: () => vI,
      p: () => rI
    });
    var WI = sI(40238),
      QI = sI(41269),
      TI = sI(437),
      eI = sI.n(TI),
      gI = sI(5338);
    const MI = new WI.VJ,
      OI = new WI.VJ,
      lI = new WI.VJ,
      AI = new WI.VJ,
      cI = new WI.VJ,
      zI = [0, 0, 0],
      JI = {
        x: 0,
        y: 0
      },
      qI = new WI.VJ(1, 0, 0),
      XI = new WI.VJ(0, 1, 0),
      wI = WI.Matrix.Identity(),
      EI = new WI.Matrix,
      kI = new WI.Matrix,
      bI = new WI.VJ,
      xI = new QI.d(0, 0, 0, 0);

    function SI(II, RI) {
      var sI, QI;
      const TI = HI(II, RI);
      if (TI) {
        const II = TI.x,
          RI = TI.y,
          sI = II - 50,
          WI = RI - 50;
        return Math.abs(sI) <= gI.b && Math.abs(WI) <= (0, gI.k)() ? {
          x: II,
          y: RI
        } : jI(sI, WI)
      }
      lI.GsI(RI[0], RI[1], RI[2]),
        function(II) {
          const RI = II.dA.rTI(),
            sI = RI ? WI.Matrix.FromArrayToRef(RI.worldMatrix, 0, kI) : II.dA.rU().activeCamera.getWorldMatrix();
          WI.VJ.TransformNormalToRef(qI, sI, AI), AI.normalize(), WI.VJ.TransformNormalToRef(XI, sI, cI), cI.normalize()
        }(II);
      const eI = WI.VJ.Dot(lI, AI);
      let MI = -WI.VJ.Dot(lI, cI);
      Math.abs(eI) < .001 && Math.abs(MI) < .001 && (MI = -1);
      const OI = null !== (sI = null === (QI = II.dA.rTI()) || void 0 === QI ? void 0 : QI.projectionMatrix) && void 0 !== sI ? sI : II.dA.rU().activeCamera.getProjectionMatrix().m;
      return jI(eI * OI[0], MI * OI[5])
    }

    function HI(II, RI) {
      const sI = II.dA.rU(),
        QI = sI.iJ(),
        TI = QI.getRenderWidth(),
        eI = QI.getRenderHeight();
      xI.width = TI, xI.height = eI;
      const gI = II.dA.rTI(),
        lI = gI ? bI.GsI(gI.eye[0], gI.eye[1], gI.eye[2]) : II.dA.camera.globalPosition;
      MI.GsI(lI.x + 10 * RI[0], lI.y + 10 * RI[1], lI.z + 10 * RI[2]);
      const AI = gI ? WI.Matrix.FromArrayToRef(gI.viewProjectionMatrix, 0, EI) : sI.getTransformMatrix();
      return WI.VJ.ProjectToRef(MI, wI, AI, xI, OI), OI.z < 0 || OI.z > 1 ? null : (JI.x = OI.x / TI * 100, JI.y = OI.y / eI * 100, JI)
    }

    function pI(II, RI) {
      return SI(II, dI(II, RI))
    }

    function vI(II, RI) {
      const sI = HI(II, dI(II, RI));
      return sI && {
        x: sI.x,
        y: sI.y
      }
    }

    function KI(II) {
      var RI, sI;
      return 1 / (null !== (RI = null === (sI = II.dA.rTI()) || void 0 === sI ? void 0 : sI.projectionMatrix[0]) && void 0 !== RI ? RI : II.dA.rU().activeCamera.getProjectionMatrix().m[0])
    }

    function rI(II, RI, sI) {
      const WI = II.dA.rTI(),
        QI = WI ? WI.worldMatrix : II.dA.rU().activeCamera.getWorldMatrix().m,
        TI = II.uc;
      for (let eI = 0; eI < 3; eI++) RI[eI] = QI[12 + eI] + TI[eI], sI[eI] = QI[8 + eI];
      eI().normalize(sI, sI)
    }

    function dI(II, RI) {
      const sI = II.uc,
        WI = II.dA.rTI(),
        QI = WI ? bI.GsI(WI.eye[0], WI.eye[1], WI.eye[2]) : II.dA.camera.globalPosition;
      return zI[0] = RI[0] - sI[0] - QI.x, zI[1] = RI[1] - sI[1] - QI.y, zI[2] = RI[2] - sI[2] - QI.z, eI().normalize(zI, zI), zI
    }

    function jI(II, RI) {
      return (0, gI.f)(II, RI, gI.b, (0, gI.k)())
    }
  },
  42207: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI
    });
    var WI = sI(237),
      QI = sI(437),
      TI = sI.n(QI),
      eI = sI(39442),
      gI = sI(39444),
      MI = sI(2854);
    const OI = WI.i.gw * WI.i.playerEyeToHeightRatio,
      lI = 250,
      AI = 1.1,
      cI = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(II, RI) {
          this.entities.set(II, RI)
        }
        update(II, RI) {
          const sI = this.entities.get(II);
          this.entities.set(II, RI);
          const WI = this.playing.get(II);
          WI && (sI && sI.soundName === RI.soundName ? (WI.sound.setRelativeVolume(RI.volume), WI.sound.rate(RI.rate), WI.sound.setPannerAttr({
            refDistance: RI.refDistance
          })) : this.stopEntity(II))
        }
        remove(II) {
          this.stopEntity(II), this.entities.delete(II)
        }
        nA(II) {
          this.msSinceLastScan += II, this.msSinceLastScan < lI || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(II) {
          const RI = this.playing.get(II);
          RI && (RI.sound.stop(), this.playing.delete(II))
        }
        startEntity(II, RI, sI) {
          const WI = (0, gI.i)(RI.soundName);
          if (!WI) return console.error(`AudioEntityManager: no sound found for "${RI.soundName}", dropping audio entity ${II}`), void this.remove(II);
          const QI = eI.e.play(WI, RI.volume, sI, RI.maxHearDist, RI.refDistance, !0);
          QI.rate(RI.rate), this.playing.set(II, {
            sound: QI,
            lastPos: TI().clone(sI)
          })
        }
        scan() {
          const II = (0, MI.h)();
          if (!II) return;
          const RI = II.zK.Fk(II.pU);
          if (RI)
            for (const [sI, WI] of this.entities) {
              if (!II.zK.LWI(sI, "position")) continue;
              const QI = II.zK.Fk(sI),
                eI = TI().sqrDist(RI, QI),
                gI = this.playing.get(sI);
              if (gI) {
                const II = WI.maxHearDist * AI;
                eI > II * II ? this.stopEntity(sI) : TI().equals(QI, gI.lastPos) || (gI.sound.setPosition([QI[0], QI[1] + OI, QI[2]]), TI().copy(gI.lastPos, QI))
              } else eI <= WI.maxHearDist * WI.maxHearDist && this.startEntity(sI, WI, QI)
            }
        }
      }
  },
  39256: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI
    });
    var WI = sI(10959),
      QI = sI(8238),
      TI = sI(39258);
    const eI = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      gI = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function MI(II, RI) {
      if (II instanceof QI.h) return {
        at: eI[RI],
        code: 0
      };
      const sI = (0, WI.g)(II),
        MI = "number" === typeof sI ? sI : 0;
      return null !== (0, TI.h)(MI).name ? {
        at: "refused",
        code: MI
      } : {
        at: gI[RI],
        code: MI
      }
    }
  },
  10959: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => eI,
      j: () => gI,
      k: () => OI,
      l: () => MI
    });
    var WI = sI(237),
      QI = sI(6128);

    function TI(II) {
      return eI(II) === WI.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function eI(II) {
      return "object" === typeof II && null !== II ? II.code : void 0
    }

    function gI(II) {
      var RI;
      return null !== (RI = Object.keys(QI.b).find((RI => QI.b[RI] === II))) && void 0 !== RI ? RI : null
    }

    function MI(II) {
      return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const OI = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42242: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI
    });
    var WI = sI(1498),
      QI = sI(1697),
      TI = sI(30),
      eI = sI(1672),
      gI = sI(1686),
      MI = sI(1918),
      OI = sI(39601);

    function lI(II) {
      let {
        VR: RI,
        DR: sI
      } = II;
      const lI = null !== RI && void 0 !== RI ? RI : (0, gI.b)().gameNameWithVariation;
      (0, WI.I)(lI) && ((0, OI.l)(), (0, eI.ab)((() => {
        console.log("Received matchmaking order from game server to game", RI), (0, TI.j)("inGameReplay"), (0, MI.navigatePreserveSearch)((0, QI.c)(lI, null !== sI && void 0 !== sI ? sI : void 0))
      }), "video_start"))
    }
  },
  42237: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      i: () => MI,
      k: () => OI,
      o: () => AI
    });
    var WI = sI(2452),
      QI = sI(35),
      TI = sI(1703),
      eI = sI(1535);
    const gI = new Map;

    function MI(II, RI) {
      QI.m.QA("newUiRequest", {
        id: II,
        clientParameters: RI
      }, !0)
    }

    function OI(II) {
      QI.m.QA("removeUiRequest", II, !0);
      const RI = gI.get(II);
      RI && (RI.tearDownNotification(), gI.delete(II))
    }

    function lI() {
      QI.m.QA("clearUiRequests");
      for (const II of gI.values()) II.tearDownNotification();
      gI.clear()
    }

    function AI(II, RI, sI, QI) {
      const MI = "string" === typeof RI ? {
          translationKey: RI
        } : RI,
        OI = TI.NotificationProvider.showPromptPopup({
          title: MI.translationKey,
          textOpts: {
            title: (0, eI.f)(MI.params, WI.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: sI,
          unlockPointerKey: "uiRequestPopup"
        });
      gI.set(II, OI), OI.getResult().then((RI => {
        gI.delete(II), "notificationTornDown" !== RI && QI(RI)
      }))
    }
  },
  39258: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      h: () => MI,
      k: () => eI,
      n: () => QI
    });
    var WI = sI(237);

    function QI(II) {
      const RI = II.endsWith(WI.q);
      return {
        text: (RI ? II.slice(0, -WI.q.length) : II) || null,
        dropsCache: RI
      }
    }
    const TI = "Either your internet isn't working or this is a bug.";

    function eI(II, RI) {
      const sI = MI(II);
      return null !== sI.name && "" === WI.e[sI.name].text && null !== RI ? RI : sI.reason
    }
    const gI = "You were removed from the game.";

    function MI(II) {
      var RI;
      let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const QI = null !== (RI = Object.keys(WI.e).find((RI => WI.e[RI].code === II))) && void 0 !== RI ? RI : null;
      if (null === QI) return {
        code: II,
        name: QI,
        reason: null !== sI && void 0 !== sI ? sI : `${TI}\nCode: ${II}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: eI,
        canReconnect: MI = !1
      } = WI.e[QI], OI = II === WI.e.outdatedVersion.code || II === WI.e.loadRecaptchaError.code;
      return {
        code: II,
        name: QI,
        reason: "" !== eI ? eI : null !== sI && void 0 !== sI ? sI : II === WI.e.gameOrPluginKick.code ? gI : `Code: ${II}`,
        canReconnect: MI,
        automaticallyReconnect: II === WI.e.customGameUpdated.code || II === WI.e.duplicateLobbyNameError.code,
        requiresRefresh: OI
      }
    }
  },
  42231: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    class WI {
      constructor() {
        this.members = new Map
      }
      apply(II) {
        const RI = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const WI of II.pW) {
          let II = this.members.get(WI.vW);
          if (II || (II = {
              name: null,
              settings: {}
            }, this.members.set(WI.vW, II), RI.added.push(WI.vW)), null !== WI.KW && (II.name = WI.KW), null !== WI.rW || WI.dW.length > 0) {
            const sI = null === WI.rW ? {} : JSON.parse(WI.rW);
            Object.assign(II.settings, sI);
            for (const RI of WI.dW) delete II.settings[RI], sI[RI] = void 0;
            RI.settingChanges.push({
              playerId: WI.vW,
              settings: sI
            })
          }
        }
        for (const WI of II.jW) {
          const II = this.members.get(WI);
          var sI;
          if (II) this.members.delete(WI), RI.removed.push({
            playerId: WI,
            name: null !== (sI = II.name) && void 0 !== sI ? sI : void 0
          })
        }
        return RI
      }
      has(II) {
        return this.members.has(II)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(II) {
        var RI, sI;
        return null !== (RI = null === (sI = this.members.get(II)) || void 0 === sI ? void 0 : sI.name) && void 0 !== RI ? RI : void 0
      }
      getSettings(II) {
        var RI;
        return null === (RI = this.members.get(II)) || void 0 === RI ? void 0 : RI.settings
      }
      getSetting(II, RI) {
        var sI;
        return null === (sI = this.members.get(II)) || void 0 === sI ? void 0 : sI.settings[RI]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  42256: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI,
      f: () => QI
    });
    const WI = ["description", "label"];

    function QI(II) {
      const RI = II.type;
      return {
        type: RI,
        params: II[RI]
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);