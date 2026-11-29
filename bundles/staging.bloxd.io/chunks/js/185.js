export const id = 185;
export const ids = [185];
export const modules = {
  40719: (XX, RX, CX) => {
    function fX(XX) {
      return !(!XX.lobbyLeaderboardInfo && !XX.lobbyManage)
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  40694: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      e: () => AX
    });
    var fX = CX(27);
    let aX = !1;

    function nX() {
      return aX
    }

    function AX(XX) {
      aX !== XX && (aX = XX, fX.j.ed("replayViewer|videoExportChanged"))
    }
  },
  40630: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(27),
      aX = CX(2165);

    function nX(XX) {
      let {
        taskId: RX,
        progress: CX
      } = XX;
      const fX = aX.d.get("_tasks");
      null !== fX && void 0 !== fX && fX[RX] && aX.d.apply({
        _tasks: {
          ...fX,
          [RX]: {
            ...fX[RX],
            progress: CX
          }
        }
      })
    }
    fX.j.subscribe("clientTaskProgress", (XX => {
      nX(XX)
    }))
  },
  40567: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => CC,
      g: () => XC,
      k: () => RC
    });
    var fX = CX(2443),
      aX = CX(177),
      nX = CX(210),
      AX = CX(691),
      oX = CX(34),
      iX = CX(2458),
      LX = CX(2554),
      cX = CX(2512),
      dX = CX(1314);
    const hX = new WeakMap;
    class PX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          RcX: !0
        };
        this.callbacks = RX, this.options = CX, this.vCX = void 0, this.sessionId = void 0, this.rW = [], this.CcX = !1, this.vG = !1, this.acX = void 0, this.EW = 0, this.GnX = 0, this.ncX = (XX, RX) => {
          if (this.vG) return;
          const CX = Number(XX);
          this.CcX ? this.AcX(CX, RX) : this.rW.push({
            id: CX,
            payload: RX
          })
        }, this.dispose = () => {
          this.vG || (this.vG = !0, hX.delete(this), this.rW.length = 0, this.acX())
        }, this.vCX = XX, this.sessionId = XX.sessionId, hX.set(this, []), this.acX = this.ocX()
      }
      icX(XX) {
        this.acX(), this.vCX = XX, this.sessionId = XX.sessionId, this.EW = 0, this.GnX = 0, this.acX = this.ocX()
      }
      get DW() {
        return this.GnX
      }
      ocX() {
        const XX = this.vCX.dW("*", this.ncX);
        return this.options.RcX && this.vCX.jW(this.dispose), XX
      }
      AcX(XX, RX) {
        try {
          (0, LX.nc)(XX) && (RX = (0, LX.d)(XX, cX.bd.from(RX)));
          const CX = hX.get(this)[XX];
          if ("function" !== typeof CX) {
            if (this.callbacks.LcX) return void this.callbacks.LcX(XX, RX);
            throw new Error(`No onMessage handler registered for message id ${XX}`)
          }
          CX(RX)
        } catch (CX) {
          this.callbacks.ccX(`Error in onMessage ${XX} with payload ${JSON.stringify(RX)}`, CX)
        } finally {
          this.EW++
        }
      }
      dcX() {
        for (const {
            id: XX,
            payload: RX
          }
          of this.rW) {
          if (this.vG) break;
          this.AcX(XX, RX)
        }
        this.rW.length = 0
      }
      mp() {
        return this.vG
      }
      hcX() {
        if (this.CcX || this.vG) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          dW: (XX, RX) => {
            if (this.CcX || this.vG) throw new Error("Trying to call onMessage after registration finished");
            this.dW(XX, RX)
          },
          finishRegistration: () => {
            if (this.vG) throw new Error("Cannot finish message registration after disposal");
            this.CcX = !0, this.dcX()
          }
        }
      }
      dW(XX, RX) {
        var CX, fX;
        null === (CX = (fX = this.callbacks).PcX) || void 0 === CX || CX.call(fX);
        const aX = hX.get(this);
        for (; XX > aX.length;) aX[aX.length] = null;
        aX[XX] = RX
      }
      send(XX, RX) {
        this.GcX(), (0, dX.x)(RX) ? this.vCX.xZ(XX, RX) : this.vCX.send(XX, RX)
      }
      GcX() {
        var XX, RX;
        (this.GnX++, 5 === GX++) && (null === (XX = (RX = this.callbacks).PcX) || void 0 === XX || XX.call(RX), GX = 0)
      }
      qT() {
        this.dispose(), this.vCX.qT()
      }
      leave() {
        this.dispose(), this.vCX.leave()
      }
    }
    let GX = 0;
    var NX = CX(2462);
    class eX extends PX {
      constructor(XX) {
        super(XX, {
          PcX: () => {
            (0, oX.p)(!0) && (0, fX.FW)()
          },
          ccX: (XX, RX) => {
            var CX;
            null === (CX = (0, iX.f)()) || void 0 === CX || CX.vN(XX, RX)
          }
        }, {
          RcX: !1
        }), (0, NX.c)(XX)
      }
      RZ(XX, RX) {
        return !!(0, NX.i)((0, NX.b)(), this.vCX, XX, RX) && (this.GcX(), !0)
      }
      icX(XX) {
        this.NcX(), super.icX(XX), (0, NX.c)(XX)
      }
      qT() {
        super.qT(), this.NcX()
      }
      NcX() {
        this.vCX.lT.Zd.IU = void 0
      }
    }
    var bX = CX(27),
      QX = CX(2165),
      TX = CX(1926),
      uX = CX(37981),
      jX = CX(40575),
      SX = CX(39567),
      zX = CX(39317),
      WX = CX(685),
      ZX = CX(39919);

    function JX(XX, RX, CX) {
      const fX = function(XX) {
          const RX = new Int32Array(XX.length * ZX.h);
          return XX.forEach(((XX, CX) => {
            const fX = CX * ZX.h;
            if (4 === XX.length) {
              const [CX, aX, nX, AX] = XX;
              RX.set([CX, aX, nX, CX, aX, nX, AX], fX)
            } else {
              const [CX, aX, nX, AX, oX, iX, LX] = XX;
              RX.set([CX, nX, oX, aX, AX, iX, LX], fX)
            }
          })), RX
        }(CX),
        aX = (RX, CX, fX, aX) => {
          XX.setBlockNoMulti(RX, CX, fX, aX, !0)
        };
      XX.client.gameRecorder.isCapturing() ? (0, ZX.qb)(fX, (0, ZX.nb)(fX), aX) : XX.Hh.Od.yB(fX, {
        bY: aX,
        isHookId: RX => XX.blockChangeHasHooks(RX),
        watched: () => function(XX, RX, CX) {
          const fX = [],
            aX = (XX, RX, CX) => {
              fX.push(XX, RX, CX)
            },
            nX = new Set;
          for (let AX = 0; AX < CX.length; AX += ZX.h)
            for (let RX = (0, WX.N)(CX[AX]); RX <= (0, WX.N)(CX[AX + 3]); RX++)
              for (let fX = (0, WX.N)(CX[AX + 1]); fX <= (0, WX.N)(CX[AX + 4]); fX++)
                for (let oX = (0, WX.N)(CX[AX + 2]); oX <= (0, WX.N)(CX[AX + 5]); oX++) {
                  const CX = `${RX}|${fX}|${oX}`;
                  nX.has(CX) || (nX.add(CX), XX.blockDataOwner.forEachDataCell(RX, fX, oX, aX))
                }
          return RX.forEachCell(aX), Int32Array.from(fX)
        }(XX, RX, fX)
      }), XX.Hh.YXX()
    }

    function pX(XX) {
      XX.JCX = new Set, XX.VCX = new Set, XX.pCX = new Set, XX.MCX = new Set, XX.BCX = [], XX.UCX = [], XX.Fq = new Set, XX.IC = [], XX.mq = []
    }
    class BX {
      constructor(XX) {
        this.Hh = XX
      }
      register(XX) {
        const RX = this.Hh,
          CX = (0, iX.c)();
        XX.dW(LX.U, (XX => {
          RX.Od.JCX.add(XX), RX.Od.VCX.delete(XX)
        })), XX.dW(LX.Z, (XX => {
          RX.Od.VCX.add(XX), RX.Od.JCX.delete(XX)
        })), XX.dW(LX.ee, (XX => {
          RX.Od.VCX.delete(XX), RX.Od.JCX.delete(XX)
        })), XX.dW(LX.X, (XX => {
          RX.Od.pCX.add(XX), RX.Od.MCX.delete(XX)
        })), XX.dW(LX.cb, (XX => {
          RX.Od.MCX.add(XX), RX.Od.pCX.delete(XX)
        })), XX.dW(LX.je, (XX => {
          RX.Od.MCX.delete(XX), RX.Od.pCX.delete(XX)
        })), XX.dW(LX.W, (XX => {
          (0, dX._)(XX, RX.Od.UCX), (0, dX._)(XX, RX.Od.BCX), RX.Od.BCX.push(XX)
        })), XX.dW(LX._, (XX => {
          (0, dX._)(XX, RX.Od.BCX), (0, dX._)(XX, RX.Od.UCX), RX.Od.UCX.push(XX)
        })), XX.dW(LX.fe, (XX => {
          (0, dX._)(XX, RX.Od.BCX), (0, dX._)(XX, RX.Od.UCX)
        })), XX.dW(LX.zf, (XX => {
          let {
            Xa: CX,
            Ra: fX
          } = XX;
          fX ? RX.Od.Fq.delete(CX) : RX.Od.Fq.add(CX)
        })), XX.dW(LX.xf, (XX => {
          let {
            IC: fX,
            wC: aX
          } = XX;
          CX.updateWalkThroughRect(RX.kF, fX, aX)
        })), (0, fX.onGameResetOnce)((() => {
          pX(RX.Od)
        })), XX.dW(LX.jc, (XX => {
          SX.c.applyServerUpdate(XX)
        })), XX.dW(LX.jb, (XX => {
          CX.applyServerBlocks((() => {
            ! function(XX, RX) {
              for (const {
                  cR: CX,
                  dR: fX
                }
                of RX) {
                const RX = zX.c[fX];
                if (RX) {
                  const {
                    compX: fX,
                    compY: aX,
                    compZ: nX,
                    mainMultiblock: AX
                  } = RX;
                  XX.jU(CX[0] - fX, CX[1] - aX, CX[2] - nX, AX)
                }
              }
              for (const {
                  cR: CX,
                  dR: fX,
                  hR: aX
                }
                of RX) XX.setBlockNoMulti(CX[0], CX[1], CX[2], fX, !0), XX.blockDataOwner.setBlockData(CX[0], CX[1], CX[2], null === aX ? void 0 : JSON.parse(aX)), XX.blockAdded(CX[0], CX[1], CX[2], fX)
            }(CX, XX)
          })), bX.j.ed("changeBlockFail", XX), bX.j.ed("blockChangeRefused"), CX.client.triggerGameCallback("onChangeBlockFail", XX), bX.j.ed("EditBoard", {
            pos: null
          }), bX.j.ed("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const aX = XX => {
          CX.applyServerBlocks((() => {
            JX(CX, SX.c, XX)
          }))
        };
        XX.dW(LX.Jb, aX), XX.dW(LX.Zb, aX), XX.dW(LX.rf, (XX => {
          let {
            Gn: RX,
            Nn: fX
          } = XX;
          if (CX.bD(RX[0], RX[1], RX[2])) {
            const XX = (0, iX.c)().Yz(RX[0], RX[1], RX[2]);
            (0, iX.c)().updateMailboxContents(RX[0], RX[1], RX[2], XX, fX)
          }
        })), XX.dW(LX.ue, (XX => {
          let {
            pos: RX,
            data: fX
          } = XX;
          CX.blockDataOwner.setBlockData(RX[0], RX[1], RX[2], fX), CX.blockAdded(RX[0], RX[1], RX[2], CX.Yz(RX[0], RX[1], RX[2]))
        }))
      }
    }
    var VX = CX(38617),
      MX = CX(37854),
      UX = CX(39597),
      FX = CX(39442),
      xX = CX(39611);
    class yX {
      constructor(XX, RX) {
        this.Hh = XX, this.setUpQueuedEntity = RX
      }
      register(XX) {
        const RX = this.Hh,
          CX = (0, iX.c)();
        XX.dW(LX.Q, (XX => {
          let {
            XX: RX,
            RX: CX
          } = XX;
          this.setUpQueuedEntity(RX), RX = (0, MX.e)(RX), (0, iX.c)().client.gameRecorder.recordBulletShot(RX, CX), bX.j.ed(`bulletShot|${RX}`, {
            bulletDirections: CX
          })
        })), XX.dW(LX.lc, (XX => {
          let {
            ja: RX,
            Sa: CX
          } = XX;
          bX.j.ed("damagedByOtherPlayer", {
            ja: RX,
            direction: CX
          }, !0)
        })), XX.dW(LX.Dd, (XX => {
          bX.j.ed("playerKilled", XX, !0), (0, MX.i)(XX.killerEId) && !(0, MX.i)(XX.deadEId) && bX.j.ed("sessionReplayPlayerKill", {
            killstreak: XX.killstreak
          }), (0, iX.c)().client.gameRecorder.recordPlayerKilled(XX.deadEId, XX.killerEId, XX.withItem, XX.killstreak)
        })), XX.dW(LX.Pb, (XX => {
          bX.j.ed("customKillfeed", XX, !0), (0, iX.c)().client.gameRecorder.recordCustomKillfeed(XX.killer, XX.victim, XX.withItem)
        })), XX.dW(LX.Nd, (XX => {
          let {
            ff: CX,
            af: fX
          } = XX;
          this.setUpQueuedEntity(CX);
          const aX = RX.PJ.ACX(CX);
          null !== aX && void 0 !== aX && aX.isGun() && aX.reload(Date.now(), fX)
        })), XX.dW(LX.se, (XX => {
          let {
            MR: CX,
            UR: fX
          } = XX;
          const aX = fX ? (0, xX.e)(RX, fX) : void 0;
          bX.j.ed("sendHitmarker", {
            MR: CX,
            screenPos: aX
          }, !0)
        })), XX.dW(LX.Nc, (XX => {
          let {
            Ma: fX,
            Ua: aX,
            xa: nX,
            ya: AX,
            ka: oX,
            ma: iX,
            va: LX
          } = XX;
          this.setUpQueuedEntity(fX), fX = (0, MX.e)(fX);
          const cX = RX.PJ.rRX(fX);
          if (cX && (cX.lastHurtTime = performance.now()), (0, UX.playRigHurt)(RX, fX, iX), bX.j.ed("lifeformHurt", {
              eId: fX,
              va: LX
            }), aX) {
            const XX = (0, xX.e)(RX, aX.UR);
            bX.j.ed("yourAttackHit", {
              MR: AX,
              screenPos: XX,
              hitSelf: fX === RX.kF
            })
          }
          fX === RX.kF && (CX.shakePlayerCamera(fX, oX / 40, 200), bX.j.ed("closeShopOnDamaged", null), bX.j.ed("damagedByOtherPlayer", {
            ja: null,
            direction: iX,
            ka: oX
          }, !0));
          const dX = RX.PJ.iW(fX);
          if (dX && (nX || AX)) {
            const XX = [dX[0], dX[1] + 1, dX[2]];
            nX && (0, FX.l)(RX, FX.A, XX, 15), AX && (0, FX.l)(RX, FX.p, XX, 10)
          }
        })), XX.dW(LX.Lc, (XX => {
          let {
            Oa: CX,
            ga: fX,
            Ea: aX
          } = XX;
          (0, VX.c)(RX).setHealthFrac((0, MX.e)(CX), aX), bX.j.ed("lifeformHealthChanged", {
            eId: (0, MX.e)(CX),
            ga: fX,
            Ea: aX
          })
        })), XX.dW(LX.J, (XX => {
          let {
            La: CX,
            ca: fX
          } = XX;
          (0, iX.c)().playerAttacked(RX.kF, CX, fX)
        })), XX.dW(LX.lb, (() => {
          const XX = RX.PJ.ACX(RX.kF);
          null !== XX && void 0 !== XX && XX.isChargeable() && XX.finishCharging(!1, Date.now())
        })), XX.dW(LX.Wb, (XX => {
          let {
            nA: RX,
            AA: CX,
            oA: fX,
            iA: aX,
            LA: nX,
            cA: AX
          } = XX;
          RX = (0, MX.e)(RX), (0, iX.c)().client.updateEffect(RX, CX, {
            displayName: fX,
            icon: aX,
            duration: nX,
            level: AX
          })
        })), XX.dW(LX.Od, (XX => {
          let {
            nA: RX,
            AA: CX
          } = XX;
          RX = (0, MX.e)(RX), (0, iX.c)().client.removeEffect(RX, CX)
        })), XX.dW(LX.lf, (XX => {
          bX.j.ed("ttbEffectMultiplier", XX)
        }))
      }
    }
    var kX = CX(40596),
      mX = CX(38608),
      vX = CX(3027),
      KX = CX(39622),
      qX = CX(37837),
      lX = CX(37839),
      YX = CX(38516),
      DX = CX(38640),
      IX = CX(39629),
      wX = CX(40600);
    class HX {
      constructor(XX, RX) {
        this.Hh = XX, this.setUpQueuedEntity = RX
      }
      register(XX) {
        const RX = this.Hh,
          CX = (0, iX.c)();
        XX.dW(LX.$c, (XX => {
          let {
            eId: CX,
            settings: fX
          } = XX;
          (0, DX.e)(CX);
          for (const RX in fX)(0, DX.b)(CX, RX, fX[RX]);
          if ("canSee" in fX && RX.PJ.RRX(CX, "hidingMeshManager")) {
            const XX = RX.PJ.getState(CX, "hidingMeshManager");
            XX.canSee = (0, IX.d)("canSee", fX.canSee), XX._forceUpdate = !0
          }
        })), XX.dW(LX.D, (XX => {
          let {
            cC: CX,
            dC: fX,
            animationScript: aX,
            hC: nX,
            PC: AX,
            NC: oX,
            eC: LX
          } = XX;
          CX = (0, MX.e)(CX);
          const cX = null === aX && null !== oX ? (0, kX.g)(oX, LX) : aX;
          (0, iX.c)().client.gameRecorder.recordAnimateEntity(CX, fX, cX, nX, AX), (0, VX.c)(RX).animations.animateEntity(CX, fX, aX, nX, AX, oX, LX), null !== aX || CX === RX.kF && fX === mX.h.Emote && (0, iX.c)().client.cameraController.endTemporaryThirdPerson()
        })), XX.dW(LX.qe, (XX => {
          (0, wX.c)(XX)
        })), XX.dW(LX.Bd, (XX => {
          for (const RX of XX)(0, KX.A)(RX);
          bX.j.ed("playerCosmeticsUpdated", XX, !0)
        })), XX.dW(LX.G, (XX => {
          for (const CX of XX)(0, YX.h)(RX, CX)
        })), XX.dW(LX.cd, (XX => {
          (0, FX.o)(RX, (0, dX.q)(XX))
        })), XX.dW(LX.fd, (XX => {
          vX.g[XX.ia] ? (0, FX.o)(RX, {
            ...vX.g[XX.ia],
            pos1: XX.pos1,
            pos2: XX.pos2
          }) : console.error(`Unknown preset id: ${XX.ia}`)
        })), XX.dW(LX.xd, (XX => {
          var RX, CX;
          let {
            HC: fX,
            sC: aX,
            OC: nX,
            gC: AX
          } = XX, {
            rC: oX,
            Xf: LX
          } = null !== AX && void 0 !== AX ? AX : {};
          const {
            tC: cX
          } = null !== AX && void 0 !== AX ? AX : {};
          oX = null !== (RX = oX) && void 0 !== RX ? RX : void 0, LX = null !== (CX = LX) && void 0 !== CX ? CX : void 0, "string" === typeof cX && this.setUpQueuedEntity(cX), (0, iX.c)().client.gameRecorder.recordPlaySound(fX, aX, nX, AX), qX.d.play((0, lX.f)(fX), aX, cX, oX, LX).rate(nX)
        })), XX.dW(LX.vf, (XX => {
          for (const RX in XX) {
            const fX = XX[RX];
            for (const XX in fX) CX.client.meshCreator.handleParticleSystemUpdate(RX, XX, fX[XX])
          }
        }))
      }
    }
    var sX = CX(39294),
      OX = CX(39257);
    class gX {
      constructor(XX) {
        this.Hh = XX
      }
      register(XX) {
        const RX = this.Hh,
          CX = (0, iX.c)();

        function fX() {
          return RX.PJ.KRX(RX.kF)
        }
        XX.dW(LX.wc, (XX => {
          let {
            da: CX,
            ha: fX,
            Pa: aX,
            Ga: nX,
            Na: AX,
            ea: oX,
            ba: iX,
            Qa: LX,
            Ta: cX
          } = XX;
          if (!RX.PJ.RRX(CX, "itemState")) return void(0, sX.k)(RX, CX, [AX, oX, iX], fX, {
            amount: aX,
            attributes: JSON.parse(nX),
            Qa: LX,
            size: cX
          });
          const dX = RX.PJ.getState(CX, "itemState");
          dX.amount = aX, dX.Qa = LX, dX.creationTime = Date.now(), (0, OX.setServerPosition)(RX.PJ.getState(CX, "smoothToServerPos"), AX, oX, iX)
        })), XX.dW(LX.fb, (XX => {
          (0, VX.c)(RX).setCantPickUp(XX, !0), RX.PJ.RRX(XX, "itemState") && (RX.PJ.getState(XX, "itemState").Qa = !0)
        })), XX.dW(LX.de, (XX => {
          (0, VX.c)(RX).setCantPickUp(XX, !1), RX.PJ.RRX(XX, "itemState") && (RX.PJ.getState(XX, "itemState").Qa = !1)
        })), XX.dW(LX.ud, (XX => {
          let {
            pickUpItems: RX,
            pickUpAckSeq: CX
          } = XX;
          for (const {
              name: aX,
              amount: nX,
              attributes: AX
            }
            of RX) fX().pickUpItem({
            name: aX,
            amount: nX,
            typeObj: sX.y[aX],
            attributes: AX
          });
          (0, iX.c)().client.inventoryPrediction.serverChangeApplied(CX)
        })), XX.dW(LX.Me, (XX => {
          let {
            index: CX,
            name: fX,
            amount: aX,
            attributes: nX,
            setSlotAckSeq: AX
          } = XX;
          const oX = RX.PJ.qRX(RX.kF);
          (CX < oX.playerInventory.numSlots || oX.CC || oX.inCreative) && oX.setItemSlot(CX, fX, aX, nX), (0, iX.c)().client.inventoryPrediction.serverChangeApplied(AX)
        })), XX.dW(LX.tc, (XX => {
          (0, iX.c)().client.inventoryPrediction.acknowledge(XX)
        })), XX.dW(LX.A, (XX => {
          let {
            mR: RX,
            vR: CX,
            KR: fX,
            qR: aX
          } = XX;
          (0, iX.c)().client.itemDropPrediction.onActionItemDrops(RX, CX, fX, aX)
        })), XX.dW(LX.Eb, (XX => {
          fX().clearInventory(), (0, iX.c)().client.inventoryPrediction.serverChangeApplied(XX)
        })), XX.dW(LX.Qe, (XX => {
          bX.j.ed("setSelectedInventorySlotI", XX, !0)
        })), XX.dW(LX.vb, (XX => {
          let {
            Ka: CX,
            qa: fX,
            la: aX,
            Ya: nX,
            Da: AX,
            Ia: oX,
            wa: LX,
            Ha: cX
          } = XX;
          const dX = RX.PJ.qRX(RX.kF);
          if (oX) {
            const {
              RC: XX,
              iC: RX
            } = cX;
            return (0, iX.c)().client.inventoryPrediction.iXX(RX, (() => {
              dX.chestRefreshed(fX, aX, nX, LX, XX)
            })) && bX.j.ed("chestToggleFromServer", !1, !0), void bX.j.ed("chestRefreshedFromServer")
          }(CX || dX.CC) && (CX ? (dX.chestOpened(fX, aX, nX, AX, LX), null !== AX && (0, iX.c)().client.ironChestPasskeyCache.onChestOpened(nX, AX)) : dX.chestClosed(), bX.j.ed("chestToggleFromServer", CX, !0))
        })), XX.dW(LX.Sb, (XX => {
          let {
            craftingRecipeItemName: fX,
            recipesForItem: aX
          } = XX;
          fX ? CX.craftingManager.editRecipesForPlayer(RX.kF, fX, aX) : CX.craftingManager.resetAllPlayerRecipes(RX.kF), bX.j.ed("craftingRecipesEdited", {
            itemName: fX,
            recipesForItem: aX
          })
        })), XX.dW(LX.Vd, (XX => {
          let {
            CR: RX,
            fR: CX,
            aR: aX
          } = XX;
          fX().removeItemName(RX, CX), (0, iX.c)().client.inventoryPrediction.serverChangeApplied(aX)
        })), XX.dW(LX.Sd, (XX => {
          let {
            RR: fX
          } = XX;
          CX.craftingManager.removeRecipes(RX.kF, fX), bX.j.ed("craftingRecipesEdited", {
            itemName: fX,
            recipesForItem: []
          })
        }))
      }
    }
    var EX = CX(7402),
      tX = CX(39106),
      rX = CX(408),
      XR = CX.n(rX),
      RR = CX(5224),
      CR = CX(39191),
      fR = CX(39778),
      aR = CX(39104);
    class nR {
      constructor(XX, RX) {
        this.Hh = XX, this.setUpQueuedEntity = RX
      }
      register(XX) {
        const RX = this.Hh,
          CX = (0, iX.c)();
        XX.dW(LX.hf, (XX => {
          let {
            gR: CX,
            ER: aX,
            tR: nX,
            rR: AX
          } = XX;
          const oX = [aX, nX, AX];
          RX.PJ.setPosition(RX.kF, oX), (0, fX.sendColyMessage)(LX.Fg, {
            hd: CX,
            Pd: RR.h
          }), bX.j.ed("localPlayerTeleported", {
            pos: oX,
            isCorrection: !1
          })
        })), XX.dW(LX.od, (XX => {
          let {
            FR: RX,
            xR: CX,
            yR: fX,
            kR: aX
          } = XX;
          this.setUpQueuedEntity(RX);
          const nX = [CX, fX, aX];
          bX.j.ed(`otherPlayerTeleported|${RX}`, {
            pos: nX
          })
        })), XX.dW(LX.Gd, (XX => {
          let {
            UX: CX,
            FX: aX,
            xX: nX,
            yX: AX,
            kX: oX,
            mX: iX,
            vX: cX,
            qX: dX,
            KX: hX,
            DX: PX
          } = XX;
          const GX = [aX, nX, AX];
          RX.PJ.setPosition(RX.kF, GX);
          const NX = RX.PJ.bRX(RX.kF),
            eX = RX.PJ.Iq(RX.kF);
          XR().set(eX.sK, 0, 0, 0), XR().set(eX.rK, 0, 0, 0), XR().set(eX.Ue, oX, iX, cX), eX.Aq(), NX._flying = null !== PX, PX ? (NX.flyAccel.IX = PX.IX, NX.flyAccel.wX = PX.wX) : NX.flyAccel.reset(), dX && NX.movementType === EX.o.GLIDING && (NX.lX = dX.lX, XR().copy(NX.YX, dX.YX)), (0, fX.sendColyMessage)(LX.Fg, {
            hd: CX,
            Pd: RR.h
          }), bX.j.ed("localPlayerTeleported", {
            pos: GX,
            isCorrection: !0
          })
        })), XX.dW(LX.Ue, (XX => {
          let {
            vehicleEId: RX,
            overrides: CX
          } = XX;
          (0, iX.c)().applyRiddenVehicleSettingOverrides(RX, CX)
        })), XX.dW(LX.wf, (XX => {
          let {
            Ca: CX,
            fa: fX,
            aa: aX
          } = XX;
          const nX = RX.PJ.bRX(RX.kF).physicsState.type === EX.p.SLEEPING && CX === EX.p.DEFAULT;
          (0, iX.c)().updatePositionAndPhysics(RX.kF, {
            type: CX,
            tier: fX
          }, !0, aX), nX && (0, iX.c)().updateHeldVehicleStatus()
        })), XX.dW(LX.kb, (XX => {
          let {
            cn: CX,
            dn: fX
          } = XX;
          RX.PJ.mRX(RX.kF).setPose(CX, fX)
        })), XX.dW(LX.ye, (XX => {
          const {
            jd: CX,
            NCX: fX
          } = (0, tX.f)([XX[0], XX[1], XX[2]]);
          aR.c.setLookDirection(RX, CX, fX), (0, CR.u)(CX, fX);
          const aX = RX.PJ.mRX(RX.kF);
          aX && (aX.heading = CX)
        })), XX.dW(LX.Ce, (XX => {
          CX.client.cameraController.setCameraZoom(XX)
        })), XX.dW(LX.Xe, (XX => {
          let {
            Rf: fX,
            Cf: aX
          } = XX;
          CX.shakePlayerCamera(RX.kF, fX, aX)
        })), XX.dW(LX.Bc, (XX => {
          RX.PJ.mRX(RX.kF).jumpMultiplier.setMultiplierType("jumpEffectAmount", XX)
        })), (0, fX.onGameResetOnce)((() => {
          RX.PJ.mRX(RX.kF).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), XX.dW(LX.E, (XX => {
          RX.PJ.Iq(RX.kF).applyImpulse(XX)
        })), XX.dW(LX.Ve, (XX => {
          const CX = RX.PJ.Iq(RX.kF);
          XR().set(CX.sK, 0, 0, 0), XR().set(CX.rK, 0, 0, 0), XR().copy(CX.Ue, XX), CX.Aq()
        })), (0, fX.onGameResetOnce)((() => {
          (0, fR.setFloatingYValue)(RX.PJ.getState(RX.kF, "physics"), RX.PJ.xI(RX.kF), null)
        })), XX.dW(LX.Xb, (XX => {
          let {
            RA: CX,
            CA: fX,
            aA: aX
          } = XX;
          const nX = (0, MX.e)(CX);
          if (nX === RX.kF) {
            const XX = RX.PJ.xI(RX.kF).position;
            aX ??= Math.floor(XX[1]) - 1, (0, fR.setFloatingYValue)(RX.PJ.getState(RX.kF, "physics"), RX.PJ.xI(RX.kF), fX ? aX : null)
          }(0, VX.c)(RX).setFloating(nX, fX, aX);
          const AX = RX.PJ.getState(nX, "floating");
          AX && (AX.isFloating = fX, AX.aA = fX ? aX : null)
        }))
      }
    }

    function AR(XX, RX, CX, fX, aX) {
      let nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!XX.PJ.vRX(XX.kF)) return console.log("Got resync inven but don't have inven component"), void RX.acknowledge(fX);
      nX && console.error("Had to sync inven"), RX.iXX(fX, aX) && CX.ed("chestToggleFromServer", !1, !0), CX.ed("syncedInvenFromServer")
    }
    var oR = CX(40612),
      iR = CX(10136),
      LR = CX(40617),
      cR = CX(2174);
    var dR = CX(5205);

    function hR(XX) {
      const RX = XX.Od;
      let CX = 0,
        aX = -1,
        AX = -1 / 0,
        oX = null,
        iX = !0;
      const cX = () => {
        if (++CX % 10 !== 0) return;
        const cX = (0, fX.getLastReceivedPacketId)();
        if (cX <= aX) return;
        const [dX, hX, PX] = XX.PJ.iW(XX.kF), GX = ! function(XX) {
          var RX;
          let CX = null === (RX = XX.PJ.QCX(XX.kF)) || void 0 === RX ? void 0 : RX.UG;
          if (void 0 === CX) return !1;
          const fX = new Set;
          for (; void 0 !== CX && !fX.has(CX);) {
            var aX;
            fX.add(CX);
            const RX = XX.PJ.getState(CX, "smoothToServerPos"),
              nX = Array.isArray(RX) ? null : null === RX || void 0 === RX ? void 0 : RX.serverPosition;
            if (nX) {
              const RX = XX.PJ.iW(CX);
              if (Math.abs(RX[0] - nX[0]) > 10 || Math.abs(RX[1] - nX[1]) > 10 || Math.abs(RX[2] - nX[2]) > 10) return !0
            }
            CX = null === (aX = XX.PJ.QCX(CX)) || void 0 === aX ? void 0 : aX.UG
          }
          return !1
        }(XX) && function(XX, RX, CX, fX) {
          const aX = nX.d.Ud;
          for (let nX = 0; nX < XX.length; nX++) {
            const AX = XX[nX];
            if (!(0, dR.k)(RX, CX, fX, AX[0] * aX, AX[1] * aX, AX[2] * aX)) return !1
          }
          return !0
        }(RX.Pe.Sd, dX, hX, PX), NX = null === oX || Math.abs(dX - oX[0]) > 8 || Math.abs(hX - oX[1]) > 8 || Math.abs(PX - oX[2]) > 8, eX = !iX || NX || performance.now() - AX >= 1e4;
        iX = GX, GX && eX && (aX = cX, AX = performance.now(), oX = [dX, hX, PX], (0, fX.sendColyMessage)(LX.kg, {
          gc: cX
        }))
      };
      return XX.on("Id", cX), () => {
        XX.off("Id", cX)
      }
    }
    var PR = CX(40621),
      GR = CX(1665),
      NR = CX(3897),
      eR = CX(2009),
      bR = CX(4035),
      QR = CX(5518);
    class TR {
      constructor(XX, RX, CX) {
        this.Hh = XX, this.gameNameWithVariation = RX, this.connectionResume = CX, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        QR.d.reset(), (0, oR.d)()
      }
      startChunkReports() {
        const XX = function(XX) {
            let RX = null,
              CX = -1 / 0,
              aX = null;
            const nX = () => {
                aX = null;
                const nX = Math.ceil(XX.rV[0]),
                  AX = Math.ceil(XX.rV[1]);
                RX && RX[0] === nX && RX[1] === AX || (RX = [nX, AX], CX = performance.now(), (0, fX.sendColyMessage)(LX.jg, {
                  ei: nX,
                  bi: AX
                }))
              },
              AX = () => {
                null === aX && (aX = setTimeout(nX, Math.max(0, CX + 250 - performance.now())))
              };
            return nX(), XX.on("addRemoveDistanceChanged", AX), () => {
              XX.off("addRemoveDistanceChanged", AX), null !== aX && (clearTimeout(aX), aX = null)
            }
          }(this.Hh.Od),
          RX = hR(this.Hh);
        this.stopChunkReports = () => {
          XX(), RX()
        }
      }
      restartChunkStreaming() {
        (0, CR.n)(this.Hh, (0, iX.c)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - PR.d)), this.startChunkReports()
      }
      register(XX) {
        const RX = this.Hh,
          CX = (0, iX.c)();
        XX.dW(LX.Zc, (XX => {
          QX.d.applyNewClientOptions(XX)
        })), XX.dW(LX.vd, (XX => {
          NR.d.onReceiveColyseusPing(XX)
        })), XX.dW(LX.Fe, (XX => {
          let {
            key: RX,
            value: CX
          } = XX;
          (0, TX.setCookie)(this.gameNameWithVariation, RX, CX)
        })), XX.dW(LX.Ke, (XX => {
          bX.j.ed("setDiscordReportKey", XX)
        })), (0, fX.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), XX.dW(LX.qc, (aX => {
          const {
            PR: nX,
            GR: AX
          } = aX;
          if ((0, fX.setAdjustment)(AX), this.connectionResume.onInitialInfo(aX.NR, aX.eR), fX.offlineInputReplay.OW(aX.bR), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", nX);
            try {
              null === aX.QR && (0, iX.c)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), pX(RX.Od), QX.d.apply({
                shopInfo: null,
                _shopVersion: cR.e
              });
              const CX = RX.PJ.qRX(RX.kF);
              CX.CC && (CX.chestClosed(), bX.j.ed("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), bX.j.ed("initInfoReceived", XX)
            } finally {
              const XX = null === aX.QR ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = XX, this.connectionResume.onResumeInitialInfo(aX.QR, (() => {
                XX.endSeq = (0, iX.c)().client.inventoryPrediction.lastActionSeq
              })), null === XX && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", nX), bX.j.ed("sessionReplayJoinTicket", aX.WR), eR.c.markAdmitted(), (0, CR.p)(RX), bX.j.ed("loadingScreenState", "loadingPage:loadingWorld"), RX.JF = nX, RX.PJ.RRX(RX.kF, RX.PJ.names.entityName) && RX.PJ.Fy(RX.kF, RX.PJ.names.entityName), (0, iX.c)().setEntityName(RX.JF, (0, iX.c)().getRawEntityName(RX.kF)), RX.Wk[RX.JF] = {}, RX.PJ.Uy(RX.kF, RX.PJ.names.entityName), bX.j.ed("initInfoReceived", XX), this.startChunkReports(), CX.client.onServerConnectionFinalised()
        })), XX.dW(LX.oe, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const XX = this.replayResume;
            if (this.replayResume = null, !XX) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: CX
            } = (0, iX.c)().client, {
              sync: aX
            } = XX, nX = new Set(fX.offlineInputReplay.takeDroppedActions());
            if (aX) {
              var AX;
              const fX = null !== (AX = XX.endSeq) && void 0 !== AX ? AX : CX.lastActionSeq;
              CX.forget((XX => XX > aX.iC && XX <= fX || nX.has(XX))), AR(RX, CX, bX.j, aX.iC, aX.load)
            } else CX.dropPending(), CX.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), XX.dW(LX.af, (XX => {
          let {
            XC: CX,
            oC: fX,
            iC: aX
          } = XX;
          const {
            inventoryPrediction: nX
          } = (0, iX.c)().client, AX = () => {
            RX.PJ.qRX(RX.kF).loadFromString(CX)
          };
          this.replayResume && (this.replayResume.sync = {
            iC: aX,
            load: AX
          }), AR(RX, nX, bX.j, aX, AX, fX)
        })), XX.dW(LX.Md, (XX => {
          let {
            type: RX,
            location1: CX,
            location2: fX,
            location3: aX,
            score: nX
          } = XX;
          (0, bR.logProgressionEvent)({
            type: RX,
            location1: CX,
            location2: fX,
            location3: aX,
            score: nX
          })
        })), XX.dW(LX.ne, (XX => {
          let {
            type: RX,
            resourceType: CX,
            amount: fX,
            category: aX,
            itemName: nX
          } = XX;
          (0, bR.logResourceEvent)({
            type: RX,
            resourceType: CX,
            amount: fX,
            category: aX,
            itemName: nX
          })
        })), XX.dW(LX.Ic, (XX => {
          let {
            leaveEventType: RX,
            category: CX,
            subCategory: fX,
            value: aX
          } = XX;
          (0, bR.updateLeaveValue)({
            leaveEventType: RX,
            category: CX,
            subCategory: fX,
            value: aX
          })
        })), XX.dW(LX.Nb, (XX => {
          let {
            cat1: RX,
            cat2: CX,
            cat3: fX,
            value: aX
          } = XX;
          (0, bR.logCustomAnalyticsEvent)({
            cat1: RX,
            cat2: CX,
            cat3: fX,
            value: aX
          })
        })), XX.dW(LX.Ec, (XX => {
          (0, iX.c)().client.leaveGameUnwanted({
            reason: (0, iR.d)(XX),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, GR.navigatePreserveSearch)("/")
        })), XX.dW(LX.te, (XX => {
          bX.j.ed("serverUpdating", Date.now() + XX, !0)
        })), XX.dW(LX.Wc, LR.b), XX.dW(LX.Pc, (XX => {
          console.error(`[logErrorToConsole]: ${XX}`)
        }))
      }
    }
    var uR = CX(40630),
      jR = CX(40636),
      SR = CX(1157),
      zR = CX(40634),
      WR = CX(3453),
      ZR = CX(4858);
    class JR {
      constructor(XX, RX) {
        this.Hh = XX, this.clientApi = RX
      }
      register(XX) {
        const RX = this.Hh,
          CX = (0, iX.c)();
        XX.dW(LX.sb, (XX => {
          let {
            chatMsgId: RX,
            worldCodeLineId: CX,
            content: fX,
            chatterEId: aX,
            chatterObjectsToReplay: nX
          } = XX;
          bX.j.ed("chat", {
            serverChatMsgId: RX,
            worldCodeLineId: CX,
            content: fX,
            chatterEId: aX,
            chatterObjectsToReplay: nX
          }, !0)
        })), XX.dW(LX.pb, (XX => {
          let {
            chatMsgId: RX
          } = XX;
          bX.j.ed("chatRemoved", RX, !0)
        })), XX.dW(LX.jf, (XX => {
          bX.j.ed("TopRightHelper", XX, !0)
        })), XX.dW(LX.ef, (XX => {
          (0, uR.e)(XX)
        })), XX.dW(LX.Gc, (XX => {
          let {
            category: RX,
            timeframe: CX,
            data: fX
          } = XX;
          bX.j.ed("leaderboardResponse", {
            category: RX,
            timeframe: CX,
            data: fX
          })
        })), XX.dW(LX._e, (() => {
          bX.j.ed("showShopTutorial", null, !0)
        })), XX.dW(LX.Id, (XX => {
          bX.j.ed("progressBarUpdate", XX, !0)
        })), XX.dW(LX.rc, (XX => {
          bX.j.ed("middleScreenBarInitiate", {
            duration: XX.bn,
            Qn: XX.Qn,
            horizBarRemOffset: XX.Tn
          }, !0)
        })), XX.dW(LX.Yd, (() => {
          bX.j.ed("middleScreenBarRemove", !0)
        })), XX.dW(LX.Ge, (XX => {
          let {
            id: RX,
            position: CX,
            style: fX,
            DR: aX,
            sR: nX
          } = XX;
          bX.j.ed("setDirectionArrow", {
            id: RX,
            position: CX,
            style: fX,
            text: (0, LX.s)(aX),
            sR: nX
          }, !0)
        })), XX.dW(LX.Bb, (XX => {
          let {
            id: RX
          } = XX;
          bX.j.ed("clearDirectionArrow", {
            id: RX
          }, !0)
        })), XX.dW(LX.Lb, (XX => {
          (0, ZR.onCosmeticPackGranted)(XX)
        })), XX.dW(LX.jd, (XX => {
          let {
            id: RX,
            un: CX
          } = XX;
          const {
            type: aX,
            params: nX
          } = (0, jR.e)(CX), AX = {
            ...nX
          };
          for (const fX of jR.c) fX in AX && AX[fX] && (AX[fX] = (0, LX.s)(AX[fX]));
          QR.d.queueQTE(RX, aX, AX).getResult().then((XX => {
            "boolean" === typeof XX && (0, fX.sendColyMessage)(LX.ci, {
              qteId: RX,
              qteResponse: XX
            })
          }))
        })), XX.dW(LX._d, (XX => {
          QR.d.cancelQTE(XX)
        })), (0, fX.onGameResetOnce)((() => {
          QR.d.reset()
        })), XX.dW(LX.ld, (XX => {
          let {
            id: RX,
            clientParameters: CX
          } = XX;
          (0, oR.e)(RX, CX)
        })), XX.dW(LX.be, (XX => {
          (0, oR.f)(XX)
        })), XX.dW(LX.pf, (XX => {
          let {
            text: RX,
            id: CX,
            destructive: aX
          } = XX;
          (0, oR.h)(CX, RX, aX, (XX => {
            (0, fX.sendColyMessage)(LX.yj, {
              zA: CX,
              WA: XX,
              ZA: 5
            })
          }))
        })), XX.dW(LX.qd, (XX => {
          let {
            info: RX
          } = XX;
          bX.j.ed("overShopInfo", RX, !0)
        })), XX.dW(LX.cc, (XX => {
          let {
            BR: CX,
            VR: fX
          } = XX;
          this.clientApi.openShop(RX.kF, CX, fX)
        })), XX.dW(LX.$b, (XX => {
          let {
            tn: RX,
            rn: CX,
            XA: fX
          } = XX;
          bX.j.ed("flyingMiddleMessage", {
            content: (0, LX.s)(RX),
            rn: CX,
            XA: fX
          }, !0)
        })), XX.dW(LX.Df, (XX => {
          const RX = XX === SR.e ? null : {
            message: `Currently loaded as variation: ${XX}`,
            type: "Warning"
          };
          bX.j.ed("showPermanentBottomMessage", RX, !0)
        })), XX.dW(LX.gc, (XX => {
          let {
            messageType: RX,
            data: fX
          } = XX;
          (0, zR.d)(RX) ? (0, zR.b)(RX, fX) : ("freeCamPerms" === RX && CX.client.freeCameraController.setPerms(fX.key, fX.value), CX.client.triggerGameCallback("onReceivedMessageFromServer", RX, fX))
        })), XX.dW(LX.Hb, WR.p)
      }
    }
    class pR {
      constructor(XX, RX, CX, fX) {
        this.gameNameWithVariation = XX, this.Hh = CX, this.connectionResume = fX, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new jX.c(RX, this.Hh)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, fX.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      icX(XX) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new jX.c(XX, this.Hh), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(XX, RX) {
        const CX = this.Hh,
          fX = XX => {
            this.stateReplicationHandler.setUpIfQueued(XX)
          };
        new TR(CX, this.gameNameWithVariation, this.connectionResume).register(XX), new BX(CX).register(XX), new gX(CX).register(XX), new yX(CX, fX).register(XX), new HX(CX, fX).register(XX), new JR(CX, RX).register(XX), new nR(CX, fX).register(XX)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var BR = CX(40639),
      VR = CX(40647),
      MR = CX(723),
      UR = CX(1961);
    class FR {
      constructor(XX, RX, CX, fX) {
        this.msgHandler = CX, this.listener = fX, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new BR.b({
          reconnect: XX,
          isLive: () => fX.isLive(),
          onReconnected: XX => {
            this.resumeOnRoom(XX)
          },
          onGaveUp: (XX, RX) => {
            fX.onGaveUp(XX, RX)
          },
          freeze: RX,
          releaseSeat: RX => {
            XX(RX).then((XX => {
              XX.leave(!0)
            }), (XX => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", XX)
            }))
          }
        })
      }
      onInitialInfo(XX, RX) {
        this.session.onInitialInfo(XX, RX)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(XX, RX) {
        if (this.session.onResuming(), null === XX) {
          try {
            (0, iX.c)().client.itemDropPrediction.reset()
          } catch (CX) {
            console.error("Error dropping the item drop predictions on resuming", CX)
          }
          return fX.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, iX.c)().client.itemDropPrediction.onResumeReplayOffered(), fX.offlineInputReplay.replayFrom(XX.jR, RX)
      }
      onResumed(XX) {
        this.setSuspended(!1), (0, fX.resendBeacons)();
        try {
          XX()
        } catch (RX) {
          console.error("Error completing the resume", RX)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(XX) {
        const RX = (0, MR.onVisitSessionGameServerConnected)((() => XX.connection.isOpen));
        XX.jW(RX);
        const CX = new VR.b((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(XX, "silent"), XX.leave(!1))
        }));
        XX.onStateChange((() => {
          CX.heard()
        }));
        const fX = RX => {
          RX.persisted || XX.leave(!0)
        };
        window.addEventListener("pagehide", fX), XX.jW(((RX, CX) => {
          if (XX === this.attachedRoom && this.listener.isLive()) return (0, nX.g)(RX) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${RX}, reconnecting`), this.listener.onDropped(RX, CX), void this.onConnectionDropped(XX, String(RX))) : void this.listener.onRoomLeft(RX, CX)
        })), this.attachedRoom = XX, this.detachRoomListeners = () => {
          RX(), CX.dispose(), window.removeEventListener("pagehide", fX)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(XX) {
        XX !== this.suspended && (this.suspended = XX, (0, fX.setConnectionSuspended)(XX), (0, iX.c)().client.itemDropPrediction.setSuspended(XX))
      }
      detachRoom() {
        var XX;
        null === (XX = this.detachRoomListeners) || void 0 === XX || XX.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(XX, RX) {
        (0, UR.reportClientError)("disconnect", "Left room", RX), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), fX.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(XX.reconnectionToken)
      }
      resumeOnRoom(XX) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), XX.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, wX.n)(), fX.offlineInputReplay.onConnectionReplaced(), this.msgHandler.icX(XX), this.listener.onReconnected(XX), this.attachRoom(XX)
      }
    }
    var xR = CX(2536),
      yR = CX(2545),
      kR = CX(1459),
      mR = CX(1400),
      vR = CX(5412),
      KR = CX(4389),
      qR = CX(1406),
      lR = CX(39219),
      YR = CX(40654),
      DR = CX(10144),
      IR = CX(40659),
      wR = CX(1298),
      HR = CX(38010),
      sR = CX(40664),
      OR = CX(1900),
      gR = CX(3899),
      ER = CX(1649);

    function tR(XX) {
      var RX, CX;
      if ("object" !== typeof XX || null === XX) return {
        errType: typeof XX
      };
      const fX = XX;
      return {
        errType: null !== (RX = null === (CX = XX.constructor) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : "",
        errName: "string" === typeof fX.name ? fX.name : "",
        eventType: "string" === typeof fX.type ? fX.type : "",
        errStack: "string" === typeof fX.stack ? fX.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function rR(XX) {
      if ("undefined" !== typeof ProgressEvent && XX instanceof ProgressEvent) return !0;
      if (!(XX instanceof Error)) return !1;
      const RX = XX.code;
      return "ServerError" === XX.name && void 0 === RX || "AbortError" === XX.name || "seat reservation expired." === XX.message || "early_leave" === XX.message
    }(0, NX.m)((XX => {
      (0, UR.reportClientError)("wasm_net", XX)
    }));
    let XC = !0;

    function RC() {
      XC = !1
    }
    class CC {
      constructor(XX) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.Hh = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = XX.gameNameWithVariation, this.lobbyName = XX.lobbyName, this.colyClient = XX.colyClient, this.userContext = XX.userContext
      }
      async connectToServer(XX, RX, CX) {
        QX.d.reset(), XX.Wk = {
          [XX.kF]: {}
        }, XX.JF = void 0, (0, wX.n)(), (0, iX.c)().removeAllEntityNames(), (0, iX.c)().setEntityName(XX.kF, this.userContext.getPlayerName()), (0, kR.n)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, OR.e)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const AX = performance.now();
        CX.aborted || (0, mR.u)("wasm_core_ready", AX);
        const oX = (0, IR.d)(this.userContext, (() => {
          const {
            roomName: fX,
            joinOptions: aX
          } = (0, uX.f)(this.userContext, this.gameNameWithVariation, this.lobbyName, RX, (XX => KR.d.isUsingCustomGameTexturePack(XX)));
          return aX.joinAdHold = this.joinAdHold, aX.renderBackend = (0, gR.c)(XX.Yd), (0, YR.f)((() => this.colyClient.joinOrCreateUntil(CX, fX, aX)), CX)
        }));
        return bX.j.ed("loadingScreenState", "loadingPage:joiningLobby"), await oX.then((RX => {
          if (this.joinedAt = performance.now(), (0, mR.u)("wasm_joined", this.joinedAt), this.Hh = XX, this.joinAdHold) {
            const XX = (0, OR.k)((() => {
              RX.send(aX.i), (0, mR.p)(), eR.c.markJoinAdEnded()
            }));
            RX.jW(XX), (0, fX.onGameResetOnce)(XX)
          }
          const CX = new eX(RX);
          this.connectionResume = new FR((XX => this.colyClient.reconnect(XX)), (RX => {
            XX.tV(RX)
          }), CX, {
            isLive: () => (0, iX.c)().client.getMsgHandler() === CX,
            onDropped: (XX, RX) => {
              (0, yR.g)(XX) || this.logUnrecognisedConnectionLoss(XX, void 0, {
                site: "drop",
                closeReason: null !== RX && void 0 !== RX ? RX : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (XX, RX) => {
              this.onRoomLeft(XX, RX)
            },
            onReconnected: XX => {
              this.incomingMsgInitialisor.icX(XX), this.checkSendPath = (0, lR.d)(CX, XX, NX.n)
            },
            onGaveUp: (XX, RX) => {
              this.onResumeGaveUp(XX, RX)
            }
          }), this.connectionResume.attachRoom(RX), (0, fX.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const nX = CX.send,
            AX = CX.dW,
            oX = CX.vCX.send,
            LX = CX.vCX.dW,
            cX = CX.AcX;
          this.checkSendPath = (0, lR.d)(CX, RX, NX.n);
          const dX = setInterval((() => {
            nX === CX.send && AX === CX.dW && oX === CX.vCX.send && LX === CX.vCX.dW && cX === CX.AcX || RC(), this.checkSendPath()
          }), 1e4);
          return (0, fX.onGameResetOnce)((() => {
            clearInterval(dX)
          })), {
            success: !0,
            successDetails: CX
          }
        })).catch((RX => {
          if (CX.aborted && RX === (0, wR.h)(CX)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (RX instanceof HR.g) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: RX.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, sR.c)(RX, RX.leg)
            }
          };
          XX.vN(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${RX.code}\n`, RX);
          const fX = RX.code;
          return fX === nX.c.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: nX.c.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(fX, RX.message, {
                site: "join",
                sinceJoinStart: (0, yR.c)(performance.now() - AX),
                ...tR(RX)
              }, rR(RX)),
              rematch: (0, YR.c)(RX),
              gameRefused: (0, DR.c)(RX),
              joinFailure: (0, sR.c)(RX, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(XX, RX, CX) {
        bX.j.ed("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new pR(this.gameNameWithVariation, RX.vCX, XX, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const aX = RX.hcX();
        this.incomingMsgInitialisor.setupOnMessageListeners(aX, CX), (0, fX.onConnectionToServerReady)(aX, RX), this.joinAdHold && eR.c.markAdmissionAwaited(), aX.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(XX, RX) {
        (0, qR.KN)(new Error("Reconnect failed"), {
          ...(0, xR.r)(RX),
          game: this.gameNameWithVariation
        }), (0, UR.reportClientError)("disconnect", "Reconnect failed", RX.reason), (0, iX.c)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !XX,
          canPlayAgain: XX,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, GR.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, yR.c)(performance.now() - this.joinedAt)
      }
      onRoomLeft(XX, RX) {
        var CX;
        if (XX === nX.c.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${XX}`), XX === nX.c.serverUpdating.code) return (0, UR.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, iX.c)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.Hh.vN(`Kicked from server with code ${XX}`, new Error);
        const fX = Object.keys(nX.c).find((RX => nX.c[RX].code === XX));
        (0, UR.reportClientError)("disconnect", "Left room", null !== fX && void 0 !== fX ? fX : String(XX)), ER.b.leftGame(this.gameNameWithVariation, XX);
        const aX = this.onConnectionToServerLost(XX, void 0, {
          site: "leave",
          closeReason: null !== RX && void 0 !== RX ? RX : "",
          sinceJoined: this.sinceJoined()
        });
        (0, iX.c)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${aX.reason}`,
          canReconnect: aX.canReconnect,
          requiresRefresh: aX.requiresRefresh,
          automaticallyReconnect: null !== (CX = aX.automaticallyReconnect) && void 0 !== CX && CX
        }), (0, GR.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, vR.B)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, GR.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(XX, RX, CX) {
        var fX;
        let aX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (fX = RX) && void 0 !== fX && fX.endsWith(nX.j) && (this.userContext.invalidateTrafficCode(), RX = RX.replace(nX.j, "")), XX === nX.c.outdatedVersion.code) return console.error("Outdated client with version ", AX.c, ", refreshing page"), (0, TX.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (XX === nX.c.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, TX.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const AX in nX.c) {
          const {
            code: CX,
            text: fX,
            canReconnect: aX
          } = nX.c[AX];
          if (CX === XX) {
            console.log("matched known error", XX, "leaving game");
            return {
              reason: "" !== fX ? fX : RX || `Code: ${XX}`,
              requiresRefresh: !1,
              canReconnect: aX,
              automaticallyReconnect: CX === nX.c.customGameUpdated.code || CX === nX.c.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, yR.e)(XX) || aX ? console.warn("Connection lost", XX, RX) : this.logUnrecognisedConnectionLoss(XX, RX, CX), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${XX}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: aX ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(XX, RX, CX) {
        (0, qR.KN)(new Error("Unrecognised connection loss"), {
          code: String(XX),
          cause: null !== RX && void 0 !== RX ? RX : "",
          ...CX,
          game: this.gameNameWithVariation,
          ...(0, yR.k)()
        })
      }
    }
  },
  40575: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => HC,
      f: () => rC
    });
    var fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX, VX, MX, UX, FX, xX, yX, kX, mX, vX, KX, qX, lX, YX, DX, IX, wX, HX, sX, OX, gX, EX, tX, rX, XR, RR, CR, fR, aR, nR, AR, oR, iR, LR, cR, dR, hR, PR, GR, NR, eR, bR, QR, TR, uR, jR, SR, zR, WR, ZR, JR, pR, BR, VR, MR, UR, FR, xR, yR, kR, mR, vR, KR, qR, lR, YR, DR, IR, wR, HR, sR, OR, gR, ER, tR = CX(27),
      rR = CX(38617),
      XC = CX(40586),
      RC = CX(40589),
      CC = CX(10347),
      fC = CX(677),
      aC = CX(671),
      nC = CX(37890);
    let AC = (fX = (0, CC.type)("number"), aX = (0, CC.type)("number"), nX = (0, CC.type)("number"), AX = (0, CC.type)("number"), oX = (0, CC.type)("number"), iX = (0, CC.type)("number"), LX = (0, CC.type)("string"), cX = class extends CC.Schema {
        constructor() {
          super(...arguments), (0, XC.b)(this, "id", dX, this), (0, XC.b)(this, "amount", hX, this), (0, XC.b)(this, "x", PX, this), (0, XC.b)(this, "y", GX, this), (0, XC.b)(this, "z", NX, this), (0, XC.b)(this, "size", eX, this), (0, XC.b)(this, "attributes", bX, this)
        }
      }, dX = (0, RC.b)(cX.prototype, "id", [fX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), hX = (0, RC.b)(cX.prototype, "amount", [aX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), PX = (0, RC.b)(cX.prototype, "x", [nX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), GX = (0, RC.b)(cX.prototype, "y", [AX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), NX = (0, RC.b)(cX.prototype, "z", [oX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), eX = (0, RC.b)(cX.prototype, "size", [iX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), bX = (0, RC.b)(cX.prototype, "attributes", [LX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), cX),
      oC = (QX = (0, CC.type)("string"), TX = (0, CC.type)("string"), uX = class extends CC.Schema {
        constructor() {
          super(...arguments), (0, XC.b)(this, "itemName", jX, this), (0, XC.b)(this, "enchantmentTier", SX, this)
        }
      }, jX = (0, RC.b)(uX.prototype, "itemName", [QX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), SX = (0, RC.b)(uX.prototype, "enchantmentTier", [TX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), uX),
      iC = (zX = (0, CC.type)("string"), WX = (0, CC.type)("string"), ZX = (0, CC.type)("number"), JX = (0, CC.type)("number"), pX = (0, CC.type)("number"), BX = (0, CC.type)("float32"), VX = (0, CC.type)("float32"), MX = (0, CC.type)("float32"), UX = (0, CC.type)("string"), FX = (0, CC.type)(["number"]), xX = (0, CC.type)("boolean"), yX = class extends CC.Schema {
        constructor() {
          super(...arguments), (0, XC.b)(this, "type", kX, this), (0, XC.b)(this, "name", mX, this), (0, XC.b)(this, "x", vX, this), (0, XC.b)(this, "y", KX, this), (0, XC.b)(this, "z", qX, this), (0, XC.b)(this, "xRotation", lX, this), (0, XC.b)(this, "yRotation", YX, this), (0, XC.b)(this, "zRotation", DX, this), (0, XC.b)(this, "followingEId", IX, this), (0, XC.b)(this, "followingOffset", wX, this), (0, XC.b)(this, "shouldMatchFollowingEntityRotation", HX, this)
        }
      }, kX = (0, RC.b)(yX.prototype, "type", [zX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), mX = (0, RC.b)(yX.prototype, "name", [WX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), vX = (0, RC.b)(yX.prototype, "x", [ZX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), KX = (0, RC.b)(yX.prototype, "y", [JX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qX = (0, RC.b)(yX.prototype, "z", [pX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), lX = (0, RC.b)(yX.prototype, "xRotation", [BX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), YX = (0, RC.b)(yX.prototype, "yRotation", [VX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), DX = (0, RC.b)(yX.prototype, "zRotation", [MX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), IX = (0, RC.b)(yX.prototype, "followingEId", [UX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), wX = (0, RC.b)(yX.prototype, "followingOffset", [FX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new CC.ArraySchema(0, 0, 0)
        }
      }), HX = (0, RC.b)(yX.prototype, "shouldMatchFollowingEntityRotation", [xX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), yX),
      LC = (sX = (0, CC.type)("float32"), OX = (0, CC.type)("float32"), gX = (0, CC.type)("boolean"), EX = (0, CC.type)("boolean"), tX = (0, CC.type)("float32"), rX = (0, CC.type)("boolean"), XR = (0, CC.type)("string"), RR = (0, CC.type)("string"), CR = (0, CC.type)("string"), fR = (0, CC.type)("string"), aR = (0, CC.type)(["number"]), nR = (0, CC.type)("number"), AR = (0, CC.type)({
        map: oC
      }), oR = class extends iC {
        constructor() {
          super(...arguments), (0, XC.b)(this, "scale", iR, this), (0, XC.b)(this, "speed", LR, this), (0, XC.b)(this, "jumping", cR, this), (0, XC.b)(this, "crouching", dR, this), (0, XC.b)(this, "cameraPitch", hR, this), (0, XC.b)(this, "armSwinging", PR, this), (0, XC.b)(this, "heldItemName", GR, this), (0, XC.b)(this, "heldItemEnchantmentTier", NR, this), (0, XC.b)(this, "pose", eR, this), (0, XC.b)(this, "ridingVehicleEId", bR, this), (0, XC.b)(this, "meshOffset", QR, this), (0, XC.b)(this, "baseRenderHeading", TR, this), (0, XC.b)(this, "armour", uR, this)
        }
      }, iR = (0, RC.b)(oR.prototype, "scale", [sX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), LR = (0, RC.b)(oR.prototype, "speed", [OX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), cR = (0, RC.b)(oR.prototype, "jumping", [gX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), dR = (0, RC.b)(oR.prototype, "crouching", [EX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), hR = (0, RC.b)(oR.prototype, "cameraPitch", [tX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), PR = (0, RC.b)(oR.prototype, "armSwinging", [rX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), GR = (0, RC.b)(oR.prototype, "heldItemName", [XR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), NR = (0, RC.b)(oR.prototype, "heldItemEnchantmentTier", [RR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), eR = (0, RC.b)(oR.prototype, "pose", [CR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), bR = (0, RC.b)(oR.prototype, "ridingVehicleEId", [fR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), QR = (0, RC.b)(oR.prototype, "meshOffset", [aR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new CC.ArraySchema(0, 0, 0)
        }
      }), TR = (0, RC.b)(oR.prototype, "baseRenderHeading", [nR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), uR = (0, RC.b)(oR.prototype, "armour", [AR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new CC.MapSchema
        }
      }), oR),
      cC = (jR = (0, CC.type)("string"), SR = (0, CC.type)("string"), zR = (0, CC.type)("string"), WR = (0, CC.type)("uint8"), ZR = class extends LC {
        constructor() {
          super(...arguments), (0, XC.b)(this, "variation", JR, this), (0, XC.b)(this, "ownerDbId", pR, this), (0, XC.b)(this, "metaInfo", BR, this), (0, XC.b)(this, "aiState", VR, this)
        }
      }, JR = (0, RC.b)(ZR.prototype, "variation", [jR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), pR = (0, RC.b)(ZR.prototype, "ownerDbId", [SR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), BR = (0, RC.b)(ZR.prototype, "metaInfo", [zR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), VR = (0, RC.b)(ZR.prototype, "aiState", [WR], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ZR);
    MR = (0, CC.type)("string"), UR = (0, CC.type)("string"), FR = (0, CC.type)("string"), xR = (0, CC.type)("string"), yR = class extends iC {
      constructor() {
        super(...arguments), (0, XC.b)(this, "meshKind", kR, this), (0, XC.b)(this, "meshOpts", mR, this), (0, XC.b)(this, "pose", vR, this), (0, XC.b)(this, "leaderboardTop", KR, this)
      }
    }, kR = (0, RC.b)(yR.prototype, "meshKind", [MR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), mR = (0, RC.b)(yR.prototype, "meshOpts", [UR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), vR = (0, RC.b)(yR.prototype, "pose", [FR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), KR = (0, RC.b)(yR.prototype, "leaderboardTop", [xR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function dC(XX) {
      return Object.keys(CC.Metadata.getFields(XX))
    }
    const hC = dC(cC);
    for (const Xf of fC.r)
      if (!hC.includes(Xf)) throw new Error(`Mob Schema is missing a networked property: "${Xf}"`);
    const PC = dC((qR = (0, CC.type)("string"), lR = (0, CC.type)("float32"), YR = (0, CC.type)("float32"), DR = (0, CC.type)("float32"), IR = (0, CC.type)("float32"), wR = class extends iC {
      constructor() {
        super(...arguments), (0, XC.b)(this, "soundName", HR, this), (0, XC.b)(this, "volume", sR, this), (0, XC.b)(this, "refDistance", OR, this), (0, XC.b)(this, "maxHearDist", gR, this), (0, XC.b)(this, "rate", ER, this)
      }
    }, HR = (0, RC.b)(wR.prototype, "soundName", [qR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), sR = (0, RC.b)(wR.prototype, "volume", [lR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), OR = (0, RC.b)(wR.prototype, "refDistance", [YR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return nC.g
      }
    }), gR = (0, RC.b)(wR.prototype, "maxHearDist", [DR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return nC.b
      }
    }), ER = (0, RC.b)(wR.prototype, "rate", [IR], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), wR));
    for (const Xf of aC.i)
      if (!PC.includes(Xf)) throw new Error(`AudioEntity Schema is missing a replicated property: "${Xf}"`);
    var GC = CX(39939),
      NC = CX(1329),
      eC = CX(685),
      bC = CX(39741),
      QC = CX(3047),
      TC = CX(395),
      uC = CX(38657),
      jC = CX(39622),
      SC = CX(3191),
      zC = CX(38640),
      WC = CX(39973),
      ZC = CX(39091),
      JC = CX(408),
      pC = CX.n(JC),
      BC = CX(39461),
      VC = CX(38524),
      MC = CX(39601),
      UC = CX(39641);
    class FC {
      constructor(XX, RX) {
        this.bloxd = XX, this.eId = RX, this.Hh = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.vG = !1, this.Hh = XX.Hh
      }
      initClient(XX) {
        var RX, CX, fX;
        this.colyseusEntity = XX, this.meshKind = XX.meshKind, this.meshOpts = XX.meshOpts, this.leaderboardTop = XX.leaderboardTop, this.Hh.PJ.add([XX.x, XX.y, XX.z], 1, 1, null, null, !1, !1, this.eId), this.Hh.PJ.Uy(this.eId, "smoothToServerPos");
        const aX = "Person" === this.meshKind;
        this.Hh.PJ.Uy(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...aX ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: aX ? [{
            nodeName: "HeadMesh",
            softTolerance: WC.m,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = tR.j.subscribe(`otherEntitySettings|${this.eId}|canSee`, (XX => {
          this.updateHidingMeshMgr()
        }));
        const nX = () => {
          const XX = this.Hh.PJ.MRX(this.eId);
          if (!XX) return;
          const RX = (0, ZC.i)(this.eId);
          if ("number" === typeof XX.Ay) {
            var CX, fX, aX, nX;
            const AX = null === (CX = (0, SC.j)("head", null === (aX = this.getSpec()) || void 0 === aX || null === (nX = aX.opts.textures) || void 0 === nX ? void 0 : nX.head)) || void 0 === CX || null === (fX = CX.personModel) || void 0 === fX ? void 0 : fX.fullBody;
            return this.Hh.Yd.Hx.setPickable(XX.Ay, RX && !AX), void(0, VC.updatePersonAttachmentPickability)(this.Hh, this.eId, RX)
          }
          const AX = XX.mesh;
          if (AX)
            for (const oX of [AX, ...AX.getChildMeshes(!1)]) "ne" in oX && !oX.name.startsWith("Cape|") && (oX.ne = RX)
        };
        this.canAttackSub = tR.j.subscribe(`otherEntitySettings|${this.eId}|canAttack`, nX), this.interactableSub = tR.j.subscribe(`otherEntitySettings|${this.eId}|interactable`, nX), this.overlayColourSub = tR.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (XX => {
          this.updateOverlayColour(XX)
        })), this.opacitySub = tR.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (XX => {
          this.updateOpacity(XX)
        })), this.zIndexSub = tR.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (XX => {
          this.updateZIndex(XX)
        }));
        const AX = this.Hh.Wk[this.Hh.kF][this.eId];
        this.updateOverlayColour(null !== (RX = null === AX || void 0 === AX ? void 0 : AX.overlayColour) && void 0 !== RX ? RX : null), this.updateOpacity(null !== (CX = null === AX || void 0 === AX ? void 0 : AX.opacity) && void 0 !== CX ? CX : 1), this.updateZIndex(null !== (fX = null === AX || void 0 === AX ? void 0 : AX.zIndex) && void 0 !== fX ? fX : 0), this.multilineTextBoxSub = (0, zC.r)(this.Hh, this.eId)
      }
      onChangeClient(XX, RX) {
        if ("xRotation" === XX || "yRotation" === XX || "zRotation" === XX)(0, zC.v)(this.Hh, this.eId, XX, RX);
        else if ("pose" === XX) {
          const XX = this.Hh.PJ.mRX(this.eId);
          XX && (XX.pose = RX || "standing")
        } else "meshKind" === XX || "meshOpts" === XX ? (this[XX] = RX, this.queueMeshRebuild()) : "name" === XX && "" !== RX ? this.updateHidingMeshMgr() : "leaderboardTop" === XX && (this.leaderboardTop = RX, tR.j.ed(`leaderboardTop|${this.eId}`, RX))
      }
      disposeClient() {
        this.vG = !0, this.Hh.PJ.deleteEntity(this.eId), tR.j.unsubscribe(this.canSeeSub), tR.j.unsubscribe(this.canAttackSub), tR.j.unsubscribe(this.interactableSub), tR.j.unsubscribe(this.overlayColourSub), tR.j.unsubscribe(this.opacitySub), tR.j.unsubscribe(this.zIndexSub), tR.j.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var XX, RX;
        return {
          canSee: null !== (XX = null === (RX = this.Hh.Wk[this.Hh.kF][this.eId]) || void 0 === RX ? void 0 : RX.canSee) && void 0 !== XX && XX,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var XX, RX, CX;
        const {
          Hh: fX
        } = this, {
          PJ: aX
        } = fX, nX = this.getCurrentHidingMeshMgrState();
        if ((0, TC.Me)(this.previousHidingMeshManagerState, nX)) return;
        if (this.previousHidingMeshManagerState = nX, aX.Fy(this.eId, "hidingMeshManager"), null === (XX = fX.Wk[fX.kF][this.eId]) || void 0 === XX || !XX.canSee) return;
        const AX = this.getSpec();
        if (!AX) return;
        const {
          type: oX,
          opts: iX
        } = AX;
        "Person" === oX && (iX.textures = (0, SC.o)(iX.textures)), iX.eId = this.eId, aX.Uy(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var XX, RX, CX;
            "Leaderboard" === oX && (iX.leaderboardTop = this.leaderboardTop);
            const nX = this.bloxd.client.meshCreator.getEntityMesh(oX, iX, (XX => {
              var RX, CX;
              if ("number" === typeof XX) {
                var aX, nX, AX;
                const RX = fX.Yd.Hx;
                RX.setEntityId(XX, this.eId);
                const CX = "Person" === oX && (null === (aX = (0, SC.j)("head", null === (AX = iX.textures) || void 0 === AX ? void 0 : AX.head)) || void 0 === aX || null === (nX = aX.personModel) || void 0 === nX ? void 0 : nX.fullBody);
                return void RX.setPickable(XX, (0, ZC.i)(this.eId) && !CX)
              }
              const LX = XX;
              for (const oX of [LX, ...LX.getChildMeshes(!1)]) void 0 === oX.ne || oX.name.startsWith("Cape|") || (oX.ne = (0, ZC.i)(this.eId), oX.metadata ??= new fX.Yd.Ae, oX.metadata.eId = this.eId);
              this.updateOpacity(null !== (RX = null === (CX = fX.Wk[fX.kF][this.eId]) || void 0 === CX ? void 0 : CX.opacity) && void 0 !== RX ? RX : 1)
            }));
            if (!nX) return;
            const {
              Ay: AX,
              mesh: LX,
              meshOffset: cX,
              nameYOffset: dX,
              modelLoaded: hX
            } = nX;
            null === hX || void 0 === hX || hX.then((() => {
              var XX;
              (null === (XX = aX.MRX(this.eId)) || void 0 === XX ? void 0 : XX.mesh) === LX && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const PX = null === AX ? null : fX.Yd.Hx.CfX(AX, 0);
            if (aX.Uy(this.eId, aX.names.mesh, {
                Ay: AX,
                DCX: PX,
                mesh: LX,
                poX: !1,
                BoX: "Leaderboard" !== oX,
                offset: cX.slice(),
                JoX: "ParticleEmitter" === oX && iX.followTargetMeshOffset ? XX => {
                  var RX;
                  pC().copy(XX, cX);
                  const CX = null === (RX = aX.QCX(this.eId)) || void 0 === RX ? void 0 : RX.UG,
                    fX = void 0 === CX ? null : aX.mRX(CX);
                  if (fX) {
                    var nX, AX;
                    const RX = this.bloxd.getEntityHeading(null !== (nX = fX.ridingVehicleEId) && void 0 !== nX ? nX : CX, !0),
                      aX = Math.sin(RX),
                      oX = Math.cos(RX);
                    XX[0] += fX.meshOffset[0] * oX + fX.meshOffset[2] * aX, XX[1] += fX.meshOffset[1], XX[2] += fX.meshOffset[2] * oX - fX.meshOffset[0] * aX;
                    const iX = null !== (AX = fX.ridingVehicleEId) && void 0 !== AX ? AX : null;
                    null !== iX && (0, UC.d)(this.Hh, iX, XX)
                  }
                } : null
              }), "Person" === oX) {
              var GX, NX, eX, bX;
              aX.Uy(this.eId, aX.names.meshAttachments, {
                personFullBody: null !== (GX = null === (NX = (0, SC.j)("head", null === (bX = iX.textures) || void 0 === bX ? void 0 : bX.head)) || void 0 === NX || null === (eX = NX.personModel) || void 0 === eX ? void 0 : eX.fullBody) && void 0 !== GX && GX
              });
              for (const XX of NC.w) {
                var QX, TX, uX;
                const RX = null === (QX = iX.textures) || void 0 === QX ? void 0 : QX[XX];
                RX && null !== (TX = (0, SC.j)(XX, RX)) && void 0 !== TX && null !== (uX = TX.attachments) && void 0 !== uX && uX.length && jC.c.Player.meshApi.updatePlayerCosmetic(this.eId, AX, XX, RX)
              }
              aX.Uy(this.eId, aX.names.moveState), aX.Uy(this.eId, "updateWalkingState", {
                Ay: AX,
                DCX: PX,
                walkingLegSwingDuration: WC.u
              }), aX.Uy(this.eId, "humanoidMesh", {
                Ay: AX,
                DCX: PX,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), aX.Uy(this.eId, "animator", {
                Ay: AX,
                DCX: PX,
                modelLifeformType: "Player"
              }), MC.e.hasAnimation("Person") && aX.Uy(this.eId, "rigAnimation", {
                target: "Person",
                Ay: AX
              }), aX.mRX(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === oX && null !== AX) {
              aX.Uy(this.eId, "animator", {
                Ay: AX,
                DCX: PX,
                modelLifeformType: null
              });
              const XX = (0, bC.o)(iX.blockName);
              null !== XX && aX.Uy(this.eId, "rigAnimation", {
                target: XX,
                Ay: AX
              })
            }
            aX.RiX(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: dX
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === iX.autoRotate && (aX.Fy(this.eId, "meshRotation"), aX.Uy(this.eId, "autoRotate"));
            const {
              lineToEId: jX
            } = iX;
            (0, eC.E)(jX) || aX.Uy(this.eId, "lineToEntity", {
              lineToEId: jX
            });
            const SX = fX.Wk[fX.kF][this.eId];
            this.updateOverlayColour(null !== (XX = null === SX || void 0 === SX ? void 0 : SX.overlayColour) && void 0 !== XX ? XX : null), this.updateOpacity(null !== (RX = null === SX || void 0 === SX ? void 0 : SX.opacity) && void 0 !== RX ? RX : 1), this.updateZIndex(null !== (CX = null === SX || void 0 === SX ? void 0 : SX.zIndex) && void 0 !== CX ? CX : 0)
          },
          removeMeshComponent: () => {
            "Person" !== oX && "BloxdBlock" !== oX || aX.Fy(this.eId, "rigAnimation"), aX.Fy(this.eId, aX.names.mesh), aX.RRX(this.eId, aX.names.meshAttachments) && aX.Fy(this.eId, aX.names.meshAttachments), aX.Fy(this.eId, "entityName"), aX.Fy(this.eId, "autoRotate"), aX.Fy(this.eId, "lineToEntity"), "Person" === oX ? (aX.Fy(this.eId, aX.names.moveState), aX.Fy(this.eId, "updateWalkingState"), aX.Fy(this.eId, "humanoidMesh"), aX.Fy(this.eId, "animator")) : "BloxdBlock" === oX && aX.Fy(this.eId, "animator")
          },
          hideDist: null !== (RX = iX.hideDist) && void 0 !== RX ? RX : 80,
          movingHideDist: null !== (CX = iX.hideDist) && void 0 !== CX ? CX : 120,
          displayOutsideLoadedChunk: iX.hideDist > 100,
          immediatelyUpdate: !0,
          Gd: "BloxdBlock" === oX ? iX.blockName : oX
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.vG || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, QC.i)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(XX) {
        var RX, CX;
        if ("Person" !== this.meshKind) return;
        let fX = new uC.d(0, 0, 0, 0);
        if (null !== XX) {
          const RX = (0, TC.hb)(XX);
          fX = new uC.d(RX[0] / 255, RX[1] / 255, RX[2] / 255, .5)
        }
        const aX = null !== (RX = null === (CX = this.Hh.PJ.MRX(this.eId)) || void 0 === CX ? void 0 : CX.Ay) && void 0 !== RX ? RX : null;
        null !== aX && jC.c.Player.meshApi.updateMeshOverlayColour(aX, fX)
      }
      updateZIndex(XX) {
        var RX;
        if ("Person" !== this.meshKind) return;
        const CX = null === (RX = this.Hh.PJ.MRX(this.eId)) || void 0 === RX ? void 0 : RX.Ay;
        "number" === typeof CX && this.Hh.Yd.Hx.setRenderingGroupId(CX, XX)
      }
      updateOpacity(XX) {
        const RX = this.Hh.PJ.MRX(this.eId);
        RX && ("number" !== typeof RX.Ay ? RX.mesh && "ParticleEmitter" !== this.meshKind && (0, BC.g)(RX.mesh, XX) : jC.c.Player.meshApi.updateMeshOpacity(RX.Ay, XX))
      }
    }
    var xC = CX(40580);
    class yC {
      constructor(XX, RX) {
        this.eId = RX, this.Hh = void 0, this.schema = void 0, this.Hh = XX.Hh
      }
      initClient(XX) {
        this.schema = XX, this.Hh.PJ.add([XX.x, XX.y, XX.z], .1, .1, null, null, !1, !1, this.eId), this.Hh.PJ.Uy(this.eId, "smoothToServerPos"), xC.e.add(this.eId, this.copyOpts())
      }
      onChangeClient(XX) {
        aC.i.includes(XX) && xC.e.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        xC.e.remove(this.eId), this.Hh.PJ.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: XX,
          volume: RX,
          refDistance: CX,
          maxHearDist: fX,
          rate: aX
        } = this.schema;
        return {
          soundName: XX,
          volume: RX,
          refDistance: CX,
          maxHearDist: fX,
          rate: aX
        }
      }
    }
    var kC = CX(2443),
      mC = CX(37854),
      vC = CX(7402),
      KC = CX(39294),
      qC = CX(2458),
      lC = CX(39680),
      YC = CX(10307),
      DC = CX(39988),
      IC = CX(39257),
      wC = CX(1961);
    class HC {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.vCX = XX, this.Hh = RX, this.setupBudgetMs = CX, this.now = fX, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.vG = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.fW = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const XX of this.promotedSetups) {
            this.promotedSetups.delete(XX);
            const RX = this.queuedSetups.get(XX);
            RX && (this.queuedSetups.delete(XX), this.timedSetup(RX, XX))
          }
        }, this.createStateCallbacks = (0, YC.getStateCallbacks)(XX), this.roomStateCallbacks = this.createStateCallbacks(XX.state), this.roomState = XX.state, this.setupBudgetLeftMs = CX, this.lastRefillMs = fX()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.vCX.onStateChange(this.setUpPromoted), this.Hh.on("beforeInputs", this.onFrame), this.Hh.on("Id", this.fW)
      }
      setUpQueuedEntities(XX) {
        var RX;
        if ((null === (RX = (0, qC.c)().client.getMsgHandler()) || void 0 === RX ? void 0 : RX.vCX) !== this.vCX) return this.Hh.off("beforeInputs", this.onFrame), this.Hh.off("Id", this.fW), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (XX && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (pC().copy(sC, this.Hh.PJ.iW(this.Hh.kF)); this.setupBudgetLeftMs > 0;) {
            const XX = this.nearestQueued(sC);
            if (null === XX) return;
            this.setUpIfQueued(XX), this.setUpPromoted()
          }
      }
      nearestQueued(XX) {
        let RX = null,
          CX = 1 / 0;
        return this.queuedSetups.forEach(((fX, aX) => {
          const nX = function(XX, RX) {
            return (RX.x - XX[0]) ** 2 + (RX.y - XX[1]) ** 2 + (RX.z - XX[2]) ** 2
          }(XX, fX);
          (null === RX || nX < CX) && (RX = aX, CX = nX)
        })), RX
      }
      setUpOrQueue(XX, RX) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(XX, RX) ? this.timedSetup(XX, RX) : this.queuedSetups.set(RX, XX)
      }
      mustSetUpNow(XX, RX) {
        const CX = this.Hh.JF;
        if (RX === CX) return !0;
        const fX = this.roomState.entities.get(CX);
        return !(!fX || fX.ridingVehicleEId !== RX && fX.followingEId !== RX) || (OC(XX.type) === GC.b || (0, qC.c)().getFollowingEntities(RX).length > 0)
      }
      setUpIfQueued(XX) {
        const RX = this.queuedSetups.get(XX);
        RX && (this.queuedSetups.delete(XX), this.timedSetup(RX, XX))
      }
      promoteIfQueued(XX) {
        null !== XX && this.queuedSetups.has(XX) && this.promotedSetups.add(XX)
      }
      timedSetup(XX, RX) {
        const CX = this.now();
        this.setupEntity(XX, RX), this.setupBudgetLeftMs -= this.now() - CX
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.dJ(((XX, RX) => {
          this.Hh.JF ? this.setUpOrQueue(XX, RX) : this.deferEntitySetupUntilInitInfo(XX, RX)
        })), this.roomStateCallbacks.entities.hU(((XX, RX) => {
          const CX = this.deferredSetups.get(RX);
          CX && (tR.j.unsubscribe(CX), this.deferredSetups.delete(RX)), this.queuedSetups.delete(RX), this.detach(RX), (0, qC.c)().client.disposeEntity(RX)
        }))
      }
      deferEntitySetupUntilInitInfo(XX, RX) {
        const CX = tR.j.eT("initInfoReceived", (() => {
          this.deferredSetups.delete(RX), this.setUpOrQueue(XX, RX)
        }));
        this.deferredSetups.set(RX, CX), (0, kC.onGameResetOnce)((() => {
          this.deferredSetups.get(RX) === CX && (tR.j.unsubscribe(CX), this.deferredSetups.delete(RX)), (0, qC.c)().updatePositionAndPhysics(this.Hh.kF, {
            type: vC.p.DEFAULT,
            tier: null
          }, !0), (0, qC.c)().takeHeldPlayerBodySize(this.Hh.kF);
          const XX = this.Hh.PJ.bRX(this.Hh.kF);
          XX && (XX.movementType = vC.o.NORMAL)
        }))
      }
      setupEntity(XX, RX) {
        const CX = RX === this.Hh.JF;
        if (CX)(0, qC.c)().client.pI(this.Hh.kF, null, null);
        else {
          const {
            type: CX
          } = XX, fX = OC(CX);
          if (void 0 === fX) return void
          function(XX, RX) {
            const CX = String(XX);
            if (gC.has(CX)) return;
            gC.add(CX);
            const fX = CX.length > 80 ? `${CX.slice(0,80)}...` : CX,
              aX = `No client handler for entity type ${JSON.stringify(fX)}, so entity ${RX} is not set up`;
            console.warn(aX), (0, wC.reportClientError)("uncaught", aX, "unknown_entity_type")
          }(CX, RX);
          (0, qC.c)().client.pI(RX, XX, new fX((0, qC.c)(), RX, CX))
        }
        const fX = this.createStateCallbacks(XX);
        if (CX) return this.setupMapSchemaCallbacks(RX, XX, fX, "armour"), this.setupScalarField(RX, XX, fX, "scale"), this.setupScalarField(RX, XX, fX, "ridingVehicleEId"), this.setupScalarField(RX, XX, fX, "followingEId"), this.setupScalarField(RX, XX, fX, "followingOffset"), void this.setupScalarField(RX, XX, fX, "shouldMatchFollowingEntityRotation");
        for (const aX of dC(XX.constructor)) XX[aX] instanceof CC.MapSchema ? this.setupMapSchemaCallbacks(RX, XX, fX, aX) : this.setupScalarField(RX, XX, fX, aX)
      }
      setupMapSchemaCallbacks(XX, RX, CX, fX) {
        const aX = CX[fX],
          nX = new Map;
        aX.dJ(((CX, aX) => {
          if (this.onEntityFieldChange(XX, RX, fX, {
              key: aX,
              value: CX
            }), !(CX instanceof CC.Schema)) return;
          const AX = this.createStateCallbacks(CX),
            oX = [];
          for (const nX of dC(CX.constructor)) oX.push(this.listenForFutureChanges(AX, nX, (() => {
            this.onEntityFieldChange(XX, RX, fX, {
              key: aX,
              value: CX
            })
          })));
          nX.set(aX, (() => {
            for (const XX of oX) XX()
          }))
        })), aX.hU(((CX, aX) => {
          var AX;
          null === (AX = nX.get(aX)) || void 0 === AX || AX(), nX.delete(aX), this.onEntityFieldChange(XX, RX, fX, {
            key: aX,
            value: null
          })
        })), this.addDetacher(XX, (() => {
          for (const XX of nX.values()) XX();
          nX.clear()
        }))
      }
      setupScalarField(XX, RX, CX, fX) {
        this.onEntityFieldChange(XX, RX, fX, RX[fX]);
        const aX = this.listenForFutureChanges(CX, fX, (CX => {
          this.onEntityFieldChange(XX, RX, fX, CX)
        }));
        this.addDetacher(XX, aX)
      }
      addDetacher(XX, RX) {
        let CX = this.detachers.get(XX);
        CX || (CX = [], this.detachers.set(XX, CX)), CX.push(RX)
      }
      detach(XX) {
        for (const CX of null !== (RX = this.detachers.get(XX)) && void 0 !== RX ? RX : []) {
          var RX;
          CX()
        }
        this.detachers.delete(XX)
      }
      listenForFutureChanges(XX, RX, CX) {
        return XX.listen(RX, CX, !1)
      }
      onEntityFieldChange(XX, RX, CX, fX) {
        switch (CX) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(fX);
            const RX = this.Hh.PJ.mRX((0, mC.e)(XX));
            RX && (RX.ridingVehicleEId = fX);
            break
          }
          case "armour":
            this.handleArmourChange(XX, fX);
            break;
          case "followingEId":
            this.promoteIfQueued(fX), this.handleFollowingEIdChange(XX, RX, fX);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(XX, CX, fX);
            break;
          case "scale":
            this.handleScaleChange(XX, fX);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(XX, fX);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(XX, fX);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(XX, fX);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(XX, CX, fX)
        }(0, qC.c)().client.updateEntityField(XX, CX, fX)
      }
      handleArmourChange(XX, RX) {
        var CX, fX;
        const {
          key: aX,
          value: nX
        } = RX;
        (0, jC.y)(XX, aX, null !== (CX = null === nX || void 0 === nX ? void 0 : nX.itemName) && void 0 !== CX ? CX : null, null !== (fX = null === nX || void 0 === nX ? void 0 : nX.enchantmentTier) && void 0 !== fX ? fX : null)
      }
      handleFollowingEIdChange(XX, RX, CX) {
        const fX = (0, mC.e)(XX),
          aX = fX === this.Hh.kF;
        if (this.Hh.PJ.Fy(fX, this.Hh.PJ.names.LJ), CX) this.Hh.PJ.Fy(fX, "smoothToServerPos"), this.Hh.PJ.Uy(fX, this.Hh.PJ.names.LJ, {
          UG: (0, mC.e)(CX),
          offset: Array.from(RX.followingOffset),
          TCX: RX.shouldMatchFollowingEntityRotation,
          zCX: !0,
          WCX: (XX, fX) => {
            if (pC().copy(XX, RX.followingOffset), RX.ridingVehicleEId === CX) {
              const RX = (0, mC.e)(CX),
                aX = (0, qC.c)().getEntityHeading(RX, fX);
              pC().ee(XX, XX, pC().ZERO, aX)
            }
          }
        });
        else if (!aX) {
          this.Hh.PJ.RRX(fX, "smoothToServerPos") || this.Hh.PJ.Uy(fX, "smoothToServerPos");
          const XX = this.Hh.PJ.getState(fX, "smoothToServerPos"),
            RX = this.Hh.PJ.xI(fX).position;
          (0, IC.setServerPosition)(XX, RX[0], RX[1], RX[2])
        }
      }
      handleRotationChange(XX, RX, CX) {
        const fX = "xRotation" === RX ? 0 : "yRotation" === RX ? 1 : 2;
        for (const aX of (0, qC.c)().getFollowingEntities(XX)) {
          const XX = this.Hh.PJ.getState(aX, "meshRotation"),
            RX = this.Hh.PJ.QCX(aX);
          XX && RX.TCX && (XX.serverSetRotation[fX] = CX)
        }
      }
      handleScaleChange(XX, RX) {
        const CX = (0, mC.e)(XX);
        if (tR.j.ed(`entityScale|${CX}`, RX), CX === this.Hh.kF) {
          var fX;
          (0, qC.c)().removeFromEyeHeightCache(CX);
          const XX = this.Hh.PJ.bRX(this.Hh.kF),
            RX = null !== (fX = null === XX || void 0 === XX ? void 0 : XX.physicsState) && void 0 !== fX ? fX : {
              type: vC.p.DEFAULT,
              tier: null
            };
          return void(0, qC.c)().updatePositionAndPhysics(this.Hh.kF, RX, !1)
        }
        const aX = (0, qC.c)().getLifeformType(CX);
        if (null === aX) return;
        const {
          physicsBodyWidth: nX,
          physicsBodyHeight: AX
        } = (0, DC.h)(RX, aX);
        this.Hh.PJ.eCX(CX, nX, AX, nX)
      }
      handleBaseRenderHeadingChange(XX, RX) {
        const CX = this.Hh.PJ.getState(XX, "meshRotation");
        CX && (CX.baseRenderRotation[1] = RX);
        for (const fX of (0, qC.c)().getFollowingEntities(XX)) {
          const XX = this.Hh.PJ.getState(fX, "meshRotation"),
            CX = this.Hh.PJ.QCX(fX);
          XX && CX.TCX && (XX.baseRenderRotation[1] = RX)
        }
      }
      handleFollowingOffsetChange(XX, RX) {
        const CX = this.Hh.PJ.QCX((0, mC.e)(XX));
        if (CX && CX.offset) {
          const XX = RX ? Array.from(RX) : pC().ZERO;
          CX.offset[0] = XX[0], CX.offset[1] = XX[1], CX.offset[2] = XX[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(XX, RX) {
        const CX = this.Hh.PJ.QCX((0, mC.e)(XX));
        CX && (CX.TCX = null === RX || void 0 === RX || RX)
      }
      handlePositionChange(XX, RX, CX) {
        if (this.Hh.PJ.RRX(XX, "smoothToServerPos")) {
          const fX = this.Hh.PJ.getState(XX, "smoothToServerPos");
          (0, IC.setServerPositionAxis)(fX, EC[RX], CX)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.dJ(((XX, RX) => {
          this.allItems[RX] = XX, (0, KC.k)(this.Hh, RX, [XX.x, XX.y, XX.z], XX.id, {
            amount: XX.amount,
            attributes: JSON.parse(XX.attributes),
            Qa: (0, rR.c)(this.Hh).cantPickUpItem(RX),
            size: XX.size,
            predictedAt: (0, qC.c)().client.itemDropPrediction.onServerItemAdded(RX)
          });
          const CX = this.createStateCallbacks(XX);
          for (const fX of dC(AC)) this.onItemFieldChange(RX, fX, XX[fX]), this.addDetacher(RX, this.listenForFutureChanges(CX, fX, (XX => {
            this.onItemFieldChange(RX, fX, XX)
          })))
        })), this.roomStateCallbacks.items.hU(((XX, RX) => {
          delete this.allItems[RX], this.detach(RX), (0, qC.c)().client.itemDropPrediction.onServerItemRemoved(RX), this.Hh.PJ.RRX(RX, this.Hh.PJ.names.itemState) && this.Hh.PJ.deleteEntity(RX), (0, rR.c)(this.Hh).disposeEntity(RX)
        }))
      }
      onItemFieldChange(XX, RX, CX) {
        if (RX in EC) {
          if (this.Hh.PJ.RRX(XX, "itemState")) {
            const fX = this.Hh.PJ.getState(XX, "smoothToServerPos");
            (0, IC.setServerPositionAxis)(fX, EC[RX], CX), (0, qC.c)().client.itemDropPrediction.onServerItemMoved(XX)
          }
          return
        }
        if (!this.Hh.PJ.RRX(XX, "itemState")) return;
        const fX = this.Hh.PJ.getState(XX, "itemState");
        "amount" === RX && CX !== fX.amount && (fX.creationTime = Date.now()), fX[RX] = "attributes" === RX ? JSON.parse(CX) : CX
      }
      dispose() {
        if (!this.vG) {
          this.vG = !0, this.Hh.off("beforeInputs", this.onFrame), this.Hh.off("Id", this.fW), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const XX of this.deferredSetups.values()) tR.j.unsubscribe(XX);
          this.deferredSetups.clear(), this.Hh.PJ.Fy(this.Hh.kF, this.Hh.PJ.names.LJ);
          for (const XX in this.allItems) this.Hh.PJ.deleteEntity(XX), delete this.allItems[XX];
          for (const XX of [...this.detachers.keys()]) this.detach(XX);
          (0, rR.c)(this.Hh).clear();
          for (const XX of (0, qC.c)().client.iterateEntityIds())(0, qC.c)().client.disposeEntity(XX)
        }
      }
    }
    const sC = [0, 0, 0];

    function OC(XX) {
      if ("string" !== typeof XX) return;
      const RX = XX.indexOf("|"),
        CX = -1 === RX ? XX : XX.slice(0, RX),
        fX = rC();
      return Object.hasOwn(fX, CX) ? fX[CX] : void 0
    }
    const gC = new Set;
    const EC = {
      x: 0,
      y: 1,
      z: 2
    };
    let tC = null;

    function rC() {
      return null !== tC || (tC = {
        ...Object.fromEntries(aC.l.map((XX => {
          const {
            Gd: RX
          } = (0, lC.e)(XX);
          return [XX, RX]
        }))),
        Pebble: GC.b,
        Snowball: GC.b,
        "Snowball Launcher": GC.b,
        "Reinforced Pebble": GC.b,
        Bullet: GC.b,
        "Reinforced Ball": GC.b,
        Ball: GC.b,
        Mango: GC.b,
        "Moonstone Orb": GC.b,
        ...Object.fromEntries(fC.s.map((XX => [(0, TC.pc)(XX), GC.b]))),
        Arrow: GC.b,
        "Arrow of Speed": GC.b,
        "Arrow of Poison": GC.b,
        "Arrow of Slowness": GC.b,
        "Arrow of Weakness": GC.b,
        "Arrow of Knockback": GC.b,
        "Arrow of Strength": GC.b,
        "Arrow of Invisibility": GC.b,
        "Arrow of Jumping": GC.b,
        "Arrow of Defense": GC.b,
        "Arrow of Instant Healing": GC.b,
        "Arrow of Instant Damage": GC.b,
        "Arrow of Regeneration": GC.b,
        "Arrow of Haste": GC.b,
        "Arrow of Shield": GC.b,
        "Arrow of Double Jump": GC.b,
        "Arrow of Heat Resistance": GC.b,
        "Arrow of X-Ray Vision": GC.b,
        "Arrow of Mining Yield": GC.b,
        "Arrow of Brain Rot": GC.b,
        "Arrow of Milk": GC.b,
        Fireball: GC.b,
        "Bouncy Bomb": GC.b,
        RPG: GC.b,
        "Obby RPG": GC.b,
        "Super RPG": GC.b,
        "Grenade Launcher": GC.b,
        Iceball: GC.b,
        Coconut: GC.b,
        "Splash Speed Potion": GC.b,
        "Splash Defense Potion": GC.b,
        "Splash Strength Potion": GC.b,
        "Splash Invisibility Potion": GC.b,
        "Splash Jump Potion": GC.b,
        "Splash Knockback Potion": GC.b,
        "Splash Poison Potion": GC.b,
        "Splash Speed Potion II": GC.b,
        "Splash Defense Potion II": GC.b,
        "Splash Strength Potion II": GC.b,
        "Splash Jump Potion II": GC.b,
        "Splash Knockback Potion II": GC.b,
        "Splash Poison Potion II": GC.b,
        "Splash Slowness Potion": GC.b,
        "Splash Slowness Potion II": GC.b,
        "Splash Weakness Potion": GC.b,
        "Splash Weakness Potion II": GC.b,
        "Splash Milk Potion": GC.b,
        "Splash Instant Damage Potion": GC.b,
        "Splash Instant Damage Potion II": GC.b,
        "Splash Instant Healing Potion": GC.b,
        "Splash Instant Healing Potion II": GC.b,
        "Splash Regeneration Potion": GC.b,
        "Splash Regeneration Potion II": GC.b,
        "Splash Haste Potion": GC.b,
        "Splash Haste Potion II": GC.b,
        "Splash Shield Potion": GC.b,
        "Splash Shield Potion II": GC.b,
        "Splash Double Jump Potion": GC.b,
        "Splash Heat Resistance Potion": GC.b,
        "Splash X-Ray Vision Potion": GC.b,
        "Splash Mining Yield Potion": GC.b,
        "Splash Mining Yield Potion II": GC.b,
        "Splash Brain Rot Potion": GC.b,
        "Yellow Paintball Gun": GC.b,
        "White Paintball Gun": GC.b,
        "Red Paintball Gun": GC.b,
        "Purple Paintball Gun": GC.b,
        "Pink Paintball Gun": GC.b,
        "Orange Paintball Gun": GC.b,
        "Magenta Paintball Gun": GC.b,
        "Lime Paintball Gun": GC.b,
        "Light Gray Paintball Gun": GC.b,
        "Light Blue Paintball Gun": GC.b,
        "Green Paintball Gun": GC.b,
        "Gray Paintball Gun": GC.b,
        "Cyan Paintball Gun": GC.b,
        "Brown Paintball Gun": GC.b,
        "Blue Paintball Gun": GC.b,
        "Black Paintball Gun": GC.b,
        "Yellow Heavy Paintball Gun": GC.b,
        "White Heavy Paintball Gun": GC.b,
        "Red Heavy Paintball Gun": GC.b,
        "Purple Heavy Paintball Gun": GC.b,
        "Pink Heavy Paintball Gun": GC.b,
        "Orange Heavy Paintball Gun": GC.b,
        "Magenta Heavy Paintball Gun": GC.b,
        "Lime Heavy Paintball Gun": GC.b,
        "Light Gray Heavy Paintball Gun": GC.b,
        "Light Blue Heavy Paintball Gun": GC.b,
        "Green Heavy Paintball Gun": GC.b,
        "Gray Heavy Paintball Gun": GC.b,
        "Cyan Heavy Paintball Gun": GC.b,
        "Brown Heavy Paintball Gun": GC.b,
        "Blue Heavy Paintball Gun": GC.b,
        "Black Heavy Paintball Gun": GC.b,
        "Toxin Ball": GC.b,
        "Splash Aura XP Potion": GC.b,
        "Splash Aura XP Potion II": GC.b,
        "Arrow of Aura XP": GC.b,
        Firecracker: GC.b,
        "Rainbow Firecracker": GC.b,
        "White Firecracker": GC.b,
        "Orange Firecracker": GC.b,
        "Magenta Firecracker": GC.b,
        "Light Blue Firecracker": GC.b,
        "Yellow Firecracker": GC.b,
        "Lime Firecracker": GC.b,
        "Pink Firecracker": GC.b,
        "Gray Firecracker": GC.b,
        "Light Gray Firecracker": GC.b,
        "Cyan Firecracker": GC.b,
        "Purple Firecracker": GC.b,
        "Blue Firecracker": GC.b,
        "Brown Firecracker": GC.b,
        "Green Firecracker": GC.b,
        "Red Firecracker": GC.b,
        "Black Firecracker": GC.b,
        "Firecracker Pebble": GC.b,
        "Rainbow Firecracker Pebble": GC.b,
        "White Firecracker Pebble": GC.b,
        "Orange Firecracker Pebble": GC.b,
        "Magenta Firecracker Pebble": GC.b,
        "Light Blue Firecracker Pebble": GC.b,
        "Yellow Firecracker Pebble": GC.b,
        "Lime Firecracker Pebble": GC.b,
        "Pink Firecracker Pebble": GC.b,
        "Gray Firecracker Pebble": GC.b,
        "Light Gray Firecracker Pebble": GC.b,
        "Cyan Firecracker Pebble": GC.b,
        "Purple Firecracker Pebble": GC.b,
        "Blue Firecracker Pebble": GC.b,
        "Brown Firecracker Pebble": GC.b,
        "Green Firecracker Pebble": GC.b,
        "Red Firecracker Pebble": GC.b,
        "Black Firecracker Pebble": GC.b,
        "Blinding Pebble": GC.b,
        Poop: GC.b,
        "Wood Boomerang": GC.b,
        "Stone Boomerang": GC.b,
        "Iron Boomerang": GC.b,
        "Gold Boomerang": GC.b,
        "Diamond Boomerang": GC.b,
        "Amethite Boomerang": GC.b,
        "Magmasteel Boomerang": GC.b,
        "Rubellite Boomerang": GC.b,
        "Serpentite Boomerang": GC.b,
        "Moonstone Boomerang": GC.b,
        "67 Base Projectile": GC.b,
        "67 Boosted Projectile": GC.b,
        "Capitano Grenade": GC.b,
        "Scatter Pellet": GC.b,
        "Lucky Bomb": GC.b,
        "Unlucky Bomb": GC.b,
        "Swap Orb": GC.b,
        Mesh: FC,
        AudioEntity: yC
      }), tC
    }
  },
  40621: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      f: () => AX
    });
    var fX = CX(685),
      aX = CX(39221);
    const nX = 4e4;
    class AX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = XX, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(XX, RX, CX) {
        const nX = (0, fX.N)(XX),
          AX = (0, fX.N)(RX),
          oX = (0, fX.N)(CX),
          iX = this.now();
        if (nX !== this.lastChunkX || AX !== this.lastChunkY || oX !== this.lastChunkZ) {
          this.lastChunkX = nX, this.lastChunkY = AX, this.lastChunkZ = oX, this.lastChunkId = (0, aX.e)(nX, AX, oX), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, iX);
          for (const [XX, RX] of this.editedAt) {
            if (RX >= iX - 3e5) break;
            this.editedAt.delete(XX)
          }
        } else this.editedAt.set(this.lastChunkId, iX)
      }
      chunksEditedSince(XX) {
        const RX = [];
        for (const [CX, fX] of this.editedAt) fX >= XX && RX.push(CX);
        return RX
      }
    }
  },
  40681: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => GR,
      e: () => YR,
      f: () => FR,
      h: () => DR
    });
    var fX = CX(2443),
      aX = CX(9951),
      nX = CX(38172),
      AX = CX(38176),
      oX = CX(1573),
      iX = CX(37837),
      LX = CX(40580),
      cX = CX(40567),
      dX = CX(2554),
      hX = CX(39373),
      PX = CX(40689),
      GX = CX(1329),
      NX = CX(381),
      eX = CX(27),
      bX = CX(2165),
      QX = CX(104),
      TX = CX(34),
      uX = CX(2206),
      jX = CX(2110),
      SX = CX(4107);
    class zX {
      constructor(XX) {
        this.storeForMs = XX, this.clicks = new SX.b
      }
      click() {
        this.clicks.enqueue(Date.now());
        const XX = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < XX;) this.clicks.dequeue()
      }
      getNumClicksInMs(XX) {
        let RX = 0;
        return this.clicks.forEach((CX => {
          CX > Date.now() - XX && RX++
        })), RX
      }
      getMaxClickSeparationInMs(XX) {
        if (0 === this.clicks.size) return this.storeForMs;
        let RX = 0,
          CX = Date.now() - XX;
        this.clicks.forEach((fX => {
          fX < Date.now() - XX || (RX = Math.max(RX, Math.abs(fX - CX)), CX = fX)
        }));
        const fX = Math.abs(Date.now() - CX);
        return Math.max(RX, fX)
      }
    }
    class WX {
      constructor(XX) {
        this.storeForMs = XX, this.clickDownDurations = new SX.b
      }
      registerClickDownDuration(XX) {
        this.clickDownDurations.enqueue({
          dur: XX,
          atTime: Date.now()
        });
        const RX = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < RX;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(XX) {
        if (XX > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let RX = 0,
          CX = 0;
        return this.clickDownDurations.forEach((fX => {
          fX.atTime > Date.now() - XX && (RX++, CX = Math.max(CX, fX.dur))
        })), `${RX}:${CX}`
      }
    }
    var ZX = CX(38018),
      JX = CX(40694),
      pX = CX(23),
      BX = CX(2458),
      VX = CX(1459),
      MX = CX(3453),
      UX = CX(5126),
      FX = CX(148),
      xX = CX(39688),
      yX = CX(39894),
      kX = CX(685),
      mX = CX(38012),
      vX = CX(15),
      KX = CX(5691),
      qX = CX(1314),
      lX = CX(210),
      YX = CX(40702),
      DX = CX(40706),
      IX = CX(40711),
      wX = CX(39721),
      HX = CX(40728),
      sX = CX(39611),
      OX = CX(4635),
      gX = CX(1803),
      EX = CX(3483),
      tX = CX(3947),
      rX = CX(37799),
      XR = CX(37805),
      RR = CX(40719),
      CR = CX(39469);
    const fR = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function aR() {
      var XX, RX;
      return !(null === (XX = (0, BX.c)().client) || void 0 === XX || null === (RX = XX.freeCameraController) || void 0 === RX || !RX.movesFly())
    }

    function nR(XX) {
      const RX = XX.on.bind(XX);
      XX.on = (XX, CX) => {
        uX.F.has(XX) ? RX(XX, CX) : RX(XX, (RX => {
          var fX;
          return null !== (fX = (0, BX.c)().client) && void 0 !== fX && fX.isReplayMode() ? function(XX) {
            return XX in fR
          }(XX) && aR() ? CX(RX) : void 0 : CX(RX)
        }))
      }
    }
    const AR = 5e3,
      oR = 1;
    let iR, LR = oR,
      cR = 0;
    const dR = !0;
    let hR = dR;
    bX.d.subscribe("_ignoreBasicBoards", (XX => {
      hR = XX
    })), (0, fX.onGameReset)((() => {
      hR = dR
    }));
    let PR = null;
    const GR = () => PR;
    let NR, eR, bR;
    var QR, TR, uR, jR, SR, zR, WR, ZR, JR;
    const pR = [1, 146, 0, "h", 20, "i", 7, "e", "f", 128, 8, 255, "length", 2, 3, "a", 26, "undefined", void 0, 4, "c", 65, 92, 63, 6, "fromCodePoint", 12, "push", "b", 100, 209, 91, 8191, 88, 13, 14, 1023, 107, 65536, "d", 10, 55296, 56320, 207, 9, 77, 105, 31, 15, 18, 225, 163, 5, "g", 222, 112, 186, 192, 177, 141, 124, 70, 224, 139, 41, 53, 241, 196, 240, 27, 57, 119, 181, !1, 153, 189, 142, 233, 198, null, 203, 56, 90, 76, 115, 94, 38, 183, 59, 237, 208, 162, 193, 164, 67, 126, !0, 232, 29, 127, 170, 45, 17, 230, 101, 187, 190, 116, 158, 33554432, 67108864, 159, 176];

    function BR(...XX) {
      return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = function(...XX) {
        for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = 'ACh.17DL!l`0Xf_?5~@"i3pzteymn<V,Pa&IQ6%H9K]:#2gG*ENb}x=8^J(O>wSWqYc|RBd4$U+To)/FkMv[r{uZsj;', XX[pR[1]] = "" + (XX[pR[2]] || ""), XX[pR[4]] = XX[pR[1]].length, XX[-pR[9]] = [], XX[pR[7]] = pR[2], XX[pR[8]] = pR[2], XX[pR[6]] = -pR[0]), XX[pR[3]] = pR[2]; XX[pR[3]] < XX[pR[4]]; XX[pR[3]]++)
          if (XX[pR[5]] = XX[pR[0]].indexOf(XX[pR[1]][XX[pR[3]]]), XX[pR[5]] !== -pR[0])
            if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[pR[5]];
            else {
              UR(XX[pR[6]] += XX[pR[5]] * pR[31], XX[pR[7]] |= XX[pR[6]] << XX[pR[8]], XX[pR[8]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
              do {
                UR(XX[-pR[9]].push(XX[pR[7]] & pR[11]), XX[pR[7]] >>= pR[10], XX[pR[8]] -= pR[10])
              } while (XX[pR[8]] > pR[6]);
              XX[pR[6]] = -pR[0]
            } return XX[pR[6]] > -pR[0] && XX[-pR[9]].push((XX[pR[7]] | XX[pR[6]] << XX[pR[8]]) & pR[11]), VR(XX[-pR[9]])
      }(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
    }

    function VR(...XX) {
      return XX[pR[12]] = pR[0], typeof jR !== pR[17] && jR ? (new jR).decode(new SR(XX[pR[2]])) : typeof zR !== pR[17] && zR ? zR.from(XX[pR[2]]).toString("utf-8") : JR(XX[pR[2]])
    }

    function MR() {}

    function UR() {
      UR = function() {}
    }

    function FR(XX) {
      function RX() {
        return XX.PJ.ACX(XX.kF)
      }
      nR(XX.inputs.down), nR(XX.inputs.up);
      for (const fX of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const RX = (RX, CX) => {
          var aX, nX;
          if (aR()) {
            var AX;
            const aX = fR[fX];
            var oX, iX;
            if (aX) null === (oX = (0, BX.c)().client) || void 0 === oX || null === (iX = oX.freeCameraController) || void 0 === iX || iX.handlefreeCamKeyPress(aX, RX, CX);
            return void(CX || null !== (AX = (0, BX.c)().client) && void 0 !== AX && AX.isReplayMode() || (XX.PJ.dCX()[fX] = !1))
          }
          if (null !== (aX = (0, BX.c)().client) && void 0 !== aX && null !== (nX = aX.freeCameraController) && void 0 !== nX && nX.isKeyPressOverriden(RX)) return;
          XX.PJ.dCX()[fX] = CX
        };
        XX.inputs.down.on(fX, (XX => RX(XX, !0))), XX.inputs.up.on(fX, (XX => RX(XX, !1)))
      }
      XX.inputs.down.on("crouch", (() => {
        if (aR()) return;
        if (!XX.UW.canCrouch) return;
        const RX = XX.PJ.dCX();
        pX.d.get("clientEscMenuOptions").crouchIsToggle && (RX.crouchToggled = !RX.crouchToggled && !RX.padSneakToggled), RX.padSneakToggled = !1
      }));
      const CX = () => {
        const XX = RX();
        XX.isGun() && XX.inaccuracyCalculator.jump()
      };
      XX.inputs.down.on("jump", (XX => {
        aR() || (CX(), NR(XX))
      }));
      for (const fX of uX.o) XX.inputs.down.on(fX, (XX => {
        var RX, CX;
        null !== (RX = (0, BX.c)().client) && void 0 !== RX && null !== (CX = RX.freeCameraController) && void 0 !== CX && CX.handlefreeCamKeyPress(fX, XX, !0) && (XX.preventDefault(), XX.stopPropagation())
      })), XX.inputs.up.on(fX, (XX => {
        var RX, CX;
        null !== (RX = (0, BX.c)().client) && void 0 !== RX && null !== (CX = RX.freeCameraController) && void 0 !== CX && CX.handlefreeCamKeyPress(fX, XX, !1) && (XX.preventDefault(), XX.stopPropagation())
      }));
      XX.inputs.down.on("recordGame", (() => {
        var XX, RX;
        null === (XX = (0, BX.c)().client) || void 0 === XX || null === (RX = XX.gameRecorder) || void 0 === RX || RX.toggleRecording()
      })), XX.inputs.down.on("recordClip", (() => {
        var XX, RX;
        (0, ZX.d)() || null === (XX = (0, BX.c)().client) || void 0 === XX || null === (RX = XX.gameRecorder) || void 0 === RX || RX.saveClip()
      }));
      for (const fX of uX.F) XX.inputs.down.on(fX, (() => {
        var XX;
        if ((0, JX.d)()) return;
        if ("replayViewerOpen" === fX) return void eX.j.ed("replayViewer|requested", "toggle");
        const RX = null === (XX = (0, BX.c)().client) || void 0 === XX ? void 0 : XX.gameReplayer;
        ((0, ZX.d)() || null !== RX && void 0 !== RX && RX.isReplayMode()) && (null === RX || void 0 === RX || RX.handleAction(fX))
      }));
      const oX = new zX(3e4),
        hX = new WX(4e4);
      let PX = 0;
      const TX = XX => {
          let RX = 0,
            CX = null;
          const fX = RX => null !== RX && RX === CX && (CX = null, XX(), !0);
          return {
            press: () => (RX++, (0, YX.c)() || (fX(CX), CX = RX), RX),
            owns: XX => XX === CX,
            release: fX
          }
        },
        SX = (XX, CX) => {
          CX && DR(GX.c.TouchDownFirePrimary), XX ? KX() : ((0, yX.g)(), RX().rCX()), CX || DR(GX.c.DownFirePrimary), YR(!0), oX.click();
          const aX = oX.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            nX = oX.getMaxClickSeparationInMs(1e4) < 20,
            AX = oX.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (aX || nX || AX) {
            let XX;
            if (aX) XX = 30;
            else if (nX) XX = 50;
            else {
              if (!AX) throw new Error("???");
              XX = 70
            }(0, fX.sendColyMessage)(dX.Mj, XX)
          }
        },
        UX = new DX.d,
        FX = TX((() => {
          DX.d.stopRunning();
          const XX = Date.now() - PX;
          hX.registerClickDownDuration(XX), RX().gCX(), DR(GX.c.UpFirePrimary), YR(!1);
          const CX = hX.clickDownDurationsCheck(4e4);
          (0, fX.sendColyMessage)(dX.mg, CX)
        }));
      let xX = 0;
      XX.inputs.down.on("primary-fire", (function(XX) {
        xX = FX.press(), FX.owns(xX) && (PX = Date.now(), Math.abs(performance.now() - XX.timeStamp) > 5e3 || (SX(XX.altKey, "changedTouches" in XX), NR(XX)))
      })), XX.inputs.up.on("primary-fire", (function(XX) {
        FX.release(xX) && NR(XX, !0)
      }));
      const kX = () => {
          RX().gLX(), DR(GX.c.DownFireSecondary), YR(!0), XX.qXX && !XX.qXX.position && (0, cX.k)()
        },
        mX = TX((() => {
          RX().OCX(), DR(GX.c.UpFireSecondary), YR(!1)
        }));
      let vX = 0;
      XX.inputs.down.on("alt-fire", (function(XX) {
        vX = mX.press(), mX.owns(vX) && (kX(), NR(XX))
      })), XX.inputs.up.on("alt-fire", (function(XX) {
        mX.release(vX) && NR(XX, !0)
      }));
      const KX = () => RX().rLX();
      XX.inputs.down.on("mid-fire", (() => {
        (0, YX.c)() || KX()
      }));
      const HX = XX => {
          (0, fX.sendColyMessage)(dX.rh, XX, !0)
        },
        iR = XX => {
          (0, fX.sendColyMessage)(dX.uh, {
            oi: XX,
            ii: dR()
          }, !0)
        };
      for (const fX of ["SpecialAction1", "SpecialAction2"]) XX.inputs.down.on(fX, (() => {
        HX(fX)
      })), XX.inputs.up.on(fX, (() => {
        iR(fX)
      }));
      const cR = () => {
        const XX = RX();
        XX.isGun() && XX.reload(Date.now())
      };
      XX.inputs.down.on("ReloadGun", cR);
      const dR = () => {
        let RX = "a";
        return XX.physics.testSolid.toString().includes("hP") || (RX = "b"), RX
      };
      XX.inputs.down.on("OpenInventory", (XX => {
        XX.preventDefault(), (0, gX.A)(XX, "inventory", (0, IX.b)((0, BX.f)()))
      })), XX.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const hR = XX => {
        eX.j.ed("DropItemKeyPressed", XX)
      };
      XX.inputs.down.on("DropItem", (() => {
        hR(XX.PJ.dCX().crouch)
      })), XX.inputs.down.on("OpenShop", (RX => {
        (0, ZX.d)() || "inGame" === pX.d.get("gameState") && (0, gX.y)(RX, NX.p.SHOP, !(0, aX.e)(XX.UW.shopInfo))
      })), XX.inputs.down.on("OpenLobbyLeaderboard", (RX => {
        (0, ZX.d)() || "inGame" === pX.d.get("gameState") && (0, gX.D)(RX, (0, RR.b)(XX.UW), (0, EX.l)())
      })), XX.inputs.down.on("HideUi", (() => {
        eX.j.ed("showUi", !1)
      })), XX.inputs.up.on("HideUi", (() => {
        eX.j.ed("showUi", !0)
      }));
      const GR = XX => {
        0 === XX && (XX = 10), eX.j.ed("setSelectedInventorySlotI", XX - 1), eX.j.ed("numkeyPressed", XX)
      };
      for (let fX = 1; fX <= 10; fX++) XX.inputs.down.on("HotBarSlot" + fX.toString(), (() => {
        GR(fX)
      }));
      XX.inputs.down.on("OpenTasksAndLeaderboard", (RX => {
        const CX = (0, EX.p)();
        CX ? (0, gX.F)(RX, !0, CX) : (0, gX.A)(RX, "retentionFeatures", !(!XX.UW._tasks && !XX.UW._availableLeaderboards))
      })), XX.inputs.down.on("OpenCodeEditor", (RX => {
        (0, gX.F)(RX, (0, MX.e)((0, VX.b)()), (() => {
          (0, MX.m)(XX.PJ.iW(XX.kF))
        }))
      })), XX.inputs.bind("ToggleFullCoordinateOverlay", "F3"), XX.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        eX.j.ed("toggleFullCoordinateOverlay")
      }));
      const bR = () => {
        (0, BX.c)().client.cameraController.swapCameraZoom()
      };
      XX.inputs.down.on("SwapCameraZoom", bR), XX.inputs.down.on("OpenInviteLink", (XX => {
        (0, gX.A)(XX, "inviteLink", QX.featureFlags.canUseInviteLinks)
      })), XX.inputs.bind("Y", "KeyY"), XX.inputs.down.on("Y", (XX => {
        (0, ZX.d)() || eX.j.ed("YKeyPressed")
      })), XX.inputs.bind("X", "KeyX"), XX.inputs.down.on("X", (XX => {
        (0, ZX.d)() || eX.j.ed("XKeyPressed")
      })), XX.inputs.down.on("OpenEmoteWheel", (() => {
        eX.j.ed("requestEmoteWheelHoldOpen")
      })), XX.inputs.up.on("OpenEmoteWheel", (() => {
        eX.j.ed("requestEmoteWheelHoldRelease")
      })), XX.inputs.down.on("Zoom", (() => {
        "inGame" === pX.d.get("gameState") && (0, BX.c)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), XX.inputs.up.on("Zoom", (() => {
        (0, BX.c)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), xR();
      const QR = XX => function() {
        return eR(), XX(...arguments)
      };

      function TR(XX) {
        "inGame" !== pX.d.get("gameState") || (0, gX.s)() || (eX.j.ed("ctrlCrouchWithoutFullscreen"), XX.preventDefault())
      }
      PR = {
        primaryFireDown: QR((XX => {
          const RX = FX.press();
          return FX.owns(RX) && (PX = Date.now(), SX(!1, !1), XX && UX.start()), RX
        })),
        primaryFireUp: QR((XX => {
          FX.release(XX)
        })),
        altFireDown: QR((() => {
          const XX = mX.press();
          return mX.owns(XX) && kX(), XX
        })),
        altFireUp: QR((XX => {
          mX.release(XX)
        })),
        jumpDown: QR(CX),
        specialActionDown: QR(HX),
        specialActionUp: QR(iR),
        reloadGun: QR(cR),
        dropItem: QR(hR),
        swapCameraZoom: QR(bR),
        zoom: QR((XX => {
          (0, BX.c)().client.cameraController.setZoomKeyHeld("pad", XX)
        })),
        pickBlock: QR(KX)
      }, XX.inputs.down.on("ctrlCrouch", TR), XX.inputs.up.on("ctrlCrouch", TR), XX.inputs.bind("ctrlCrouch", "ControlLeft");
      const uR = XX => {
        "inGame" === pX.d.get("gameState") && XX.ctrlKey && !(0, gX.s)() && XX.preventDefault()
      };
      document.addEventListener("keydown", uR), document.addEventListener("keyup", uR), document.addEventListener("keypress", uR), XX.inputs.bind("Alt", "AltLeft", "AltRight"), XX.inputs.down.on("Alt", (XX => {
        XX.preventDefault()
      }));
      const jR = RX => (0, sX.g)(XX, RX),
        SR = RX => (0, sX.i)(XX, RX),
        zR = [0, 0, 0],
        WR = [0, 0, 1];
      XX.on("afterRender", (RX => {
        XR.k.frame(RX, XX.camera.heading, XX.camera.pitch, XR.i.drawn), (0, nX.f)(XX.camera.heading), (0, AX.h)(XX.camera.heading), (0, sX.l)(XX, zR, WR), (0, BX.c)().client.triggerGameCallback("onAfterRender", RX, {
          cameraHeading: XX.camera.heading,
          cameraPitch: XX.camera.pitch,
          cameraPosition: zR,
          cameraDirection: WR,
          tanHalfFovX: (0, sX.d)(XX),
          tanHalfFovY: Math.tan(XX.Yd.ZE().fov / 2),
          screenBandPct: {
            x: OX.e,
            y: (0, OX.n)()
          },
          projectWorldPosToScreenPos: jR,
          projectWorldPosToViewport: SR
        })
      })), XX.camera.XF = (0, rX.startLookDebug)("js"), XX.inputs.lF = rX.noteLookDroppedCopy, (0, tX.r)("remesh") && (0, CR.h)(XX), XX.on("beforeInputs", (() => {
        if ((0, JX.d)()) return XX.inputs.nD.dx = 0, void(XX.inputs.nD.dy = 0);
        if (XX.camera.nD.dx += XX.inputs.nD.dx, XX.camera.nD.dy += XX.inputs.nD.dy, 0 !== XX.inputs.nD.dx || 0 !== XX.inputs.nD.dy) {
          XX.PJ.getState(XX.kF, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        XX.inputs.nD.dx = 0, XX.inputs.nD.dy = 0
      }));
      let ZR = 0;
      const JR = [0, 0, 0],
        pR = [0, 0, 0],
        BR = {
          base: JR,
          max: pR
        },
        VR = XX => {
          const RX = lX.d.droppedBlockSize / 2;
          return [0, 1, 2].every((CX => XX[CX] >= JR[CX] - RX && XX[CX] <= pR[CX] + RX))
        };
      XX.on("Id", (function(RX) {
        eX.j.ed("noaTick", RX);
        const CX = (0, BX.c)().client;
        if (CX.triggerGameCallback("Id", RX), CX.isClientGameSessionActive()) try {
          LX.e.Id(RX)
        } catch (AX) {
          console.error("Error ticking audio entities", AX)
        }
        if (!XX.PJ.aCX(XX.kF).isAlive) return;
        Date.now() - ZR > 9e3 && (! function() {
          const XX = (0, BX.f)();
          "number" === typeof XX.UW.speedMultiplier && "number" === typeof XX.UW.jumpAmount && (0, fX.sendColyMessage)(dX.Ph, {
            OA: (0, qX.c)(XX.UW.speedMultiplier),
            gA: (0, qX.b)(XX.UW.jumpAmount),
            EA: (0, qX.c)(XX.UW.crouchingSpeed),
            tA: (0, qX.c)(XX.UW.walkingSpeed),
            rA: (0, qX.c)(XX.UW.runningSpeed),
            Xo: (0, qX.b)(XX.UXX),
            Ro: XX.PJ.bRX(XX.kF).jumpForce,
            Co: XX.PJ.xI(1).width,
            fo: XX.PJ.xI(1).height,
            ao: XX.PJ.Iq(1).ao
          }, !0)
        }(), ZR = Date.now());
        const aX = XX.PJ.dCX();
        if ((aX.jump || aX.forward || aX.backward || aX.left || aX.right || aX.sprint) && eX.j.ed("usedKeyboard"), XX.PJ.lRX(XX.kF) && !0 === XX.UW.canPickUpItems) {
          const RX = XX.PJ.iW(XX.kF),
            CX = (0, jX.s)(LR),
            aX = (0, jX.u)(LR);
          JR[0] = RX[0] - CX, JR[1] = RX[1] - .6 * aX, JR[2] = RX[2] - CX, pR[0] = RX[0] + CX, pR[1] = RX[1] + lX.d.Nb + .6 * aX, pR[2] = RX[2] + CX;
          const nX = XX.PJ.CiX(BR, XX.PJ.names.autoRotate),
            {
              itemDropPrediction: AX
            } = (0, BX.c)().client,
            oX = fX.offlineInputReplay.holdsInput();
          if (nX.length > 0)
            for (const LX of nX) {
              const RX = XX.PJ.getState(LX, "itemState");
              if (void 0 === RX || Date.now() - RX.creationTime < 500) continue;
              let CX = LX,
                aX = null;
              if (RX.Qa) {
                const XX = AX.pickupTarget(LX, VR, oX);
                if (null === XX) continue;
                ({
                  Cd: CX,
                  Ad: aX
                } = XX)
              }
              const nX = XX.PJ.getState(CX, "itemState");
              if (nX.Qa && null === aX) continue;
              let hX = 0,
                PX = null,
                GX = !1;
              if (0 === nX.amount) GX = !0;
              else {
                const {
                  amountPickedUp: RX
                } = XX.PJ.KRX(XX.kF).pickUpItem({
                  name: nX.name,
                  typeObj: nX.typeObj,
                  amount: nX.amount,
                  attributes: nX.attributes
                });
                if (hX = RX, 0 === hX) continue;
                PX = wX.e.pickUp(nX, hX), nX.amount -= hX, nX.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === nX.amount ? GX = !0 : nX.creationTime = Date.now() + AR
              }
              const NX = (0, BX.c)().client.inventoryPrediction.record(PX);
              (0, fX.sendColyMessage)(dX.mh, {
                Cd: null === aX ? CX : "",
                fd: hX,
                nd: cX.g,
                hA: NX,
                Ad: aX
              }, !0), GX && (oX && AX.onPickedUpOffline(CX, NX, aX), null === aX && XX.PJ.deleteEntity(CX));
              iX.d.play("pickUp", lX.d.pickupSoundVol).rate(1 + Math.random() * lX.d.pickupSoundRateVariation)
            }
        }
        if (!XX.PJ.MRX(XX.kF)) return;
        const nX = XX.inputs.nD.SRX;
        if (0 !== nX) {
          const RX = nX > 0 ? 1 : -1;
          XX.inputs.state["mid-fire"] || XX.inputs.state.Alt || !XX.UW.useInventory ? (XX.inputs.state["mid-fire"] && eX.j.ed("requestEmoteWheelClose"), (0, BX.c)().client.cameraController.handleScrollZoom(RX)) : eX.j.ed("ScrollInventorySlot", RX)
        }
      })), bX.d.subscribe("droppedItemScale", (XX => {
        LR = "number" === typeof XX && isFinite(XX) ? XX : oR
      }))
    }

    function xR() {
      const XX = (0, BX.f)();
      if (XX)
        for (const RX in uX.A) {
          XX.inputs.unbind(RX);
          for (const CX of uX.A[RX]) XX.inputs.bind(RX, CX)
        }
    }
    UR(QR = {}, TR = ['PRx8ZBL"<3BdQ1', ",9R+6U1t&>_`b_2y=b8=3[#9@?Seq?s&5g7}$o?e?3`*4%H%rO!a;JA", "q,Kb_oHBk>*ko$S~s*J!uoYzoS8daEEmM,?arNKG#_vP+MmI)b])Kw*h", 'M,!a+*ouuq*E]6H,:,_,)Q2L~>x,wtezOyDLp9iq}=h/i57Vx*,EVwXt"X', 's_PlJHVkNXH}<*<zb&cPI{N9D`W1Dw8<QR[)1Q3L@Xc)S6jI_?PU#k"<o0^', "SRc)EbOG]_[0K1d6ilHE%E5g/!XFQ5nz*,+bR&v(.XcPE5.V{2h7u{7C", "Szn)9U$}b=?mtGl", 'elt/Wg:Jhlz88v0"[D;!Z%yVrqK}1?;]CPbx&=MJ#Yj<0y5y|A', "E9sE9=?x1", '96g,%k8Gx"u+~*T"?glmM%aGc==__7&~.>$D', ":YPE|x]h", ".W/Eh+HJoSLGVE&@Slw8>&:BD", "OYR<O)+(jiXvuEct}.`bl8{f;OFQ%wi9H=So)*)CW>!$i*A]&?KD", "0:d8)Bu}fO$!0yyQ6bHo~", "wY)+3{TK`Ox}Ly^nbA", 'Me*ES)ZK~@"(C', "H<]$Bx?G*l", 'SU(bk+VQ.qdEn4oH?@wLe4=VR"Ok:OCQ,zG}EELMY?NcQO,z$D!=i', "@?i)PIcXzf", "Rn;bC*[<c>]S|v5&C=m$B$dDcWO3+B9%qnh", "Z_z})Mgk+i<(D7|~z<V8`MsgWx:}vM/yf?o+2R_QNXj|+e$%6:YDt4fC", "S_qlbEN9[JiF0%R,J=)okQ8zLivg)*z<(_c!", "[iKVF[KJ4qM?l*|6)2paYM,<<@m`4yC~:Y6`PI=VYXn", "MO0+5}j<ZqtbkmS~Q*0)`+gq$i}OrGa,5Ww}tGDtd(atC", "r*W}]kj~nOm", "w&<Lu{vu;S&3FyJ<LP,}rOt}*3X5}[u9", 'm<]$:b>VT_,YkO6"1:zE_*qRW?<Si.MH|lS,to@(k>76p7', "W6[)k8MJ#O_YK1Fyy?9V9^qVox!fw*IVAg8D69Xh", "VJMb5JTJD(dE_6V~lC", '2X^lz}L"G!SO?yX%*4d,OxQh3(XTgf$@RnhT|gA', '|]0<9vphbqAR}Odtz4vPwbp+u(&c~>7"', 'xl_Lz4/DCX},p7htGlB`dx9g/?*}XmU"=yx+`JA', "GipnXS*ktiLDceX%gYKT:w4KO!uM>.kmVC", '.XS}2wtQq@``x1B"sDR70SgV<SYkw$^]*4|)B&f"]_X*C', "E,_o0u!!$f))g659", "1R,V_Q%qMl", 'R~"Pu%<TP@y~^[y]HX*UJ)=}b"68Hh)m)OMD]kAt>~%', "oY^DIwZI%f=}?%W63ge/!uc(>~,F8d0y|~6,n%_g0SS_ywFy:<d1J$A", "W,CmXBIGQq`T35_9:XabA8yQ;idk,4qQWYn`Z{sXq>`zD7tI}*$D3", 'i>5V^dMBA>GBywl,Z],oDu/&l(r!z_[9"W)+6kwCL', 'wYZ=$S){r=C$d(=9$,ryu2{F{"9L.yR~Ni>`DM9@*lCVs44"LIWE/Np};0', '$6unSHG""XZ<0yUe?b3+Rx%@RqgBN_A<f>o4*^"B+i', "@X&T!Q0e.l#", 'mR~bHIGfKS|O}O}9dYp,|$JzaXZ|[4Y,)&3Lt[?"!iDwRmVVelzE:^r+Bf', "P<D,>&OGrJDl%fimx.EmaU2WAXYkyN8I1W0+J>A", "|UZnv25Q5XMW6*H@JS0PK6X}hl(UB1]H1JyT0u?xMWT|!mYV2bI)+*aKy~", "2Xh$}(lLAWEIN6Z<", "74GE9G|TCWHO7r4,y9ZEbHDVGc7fD7!,vOd1B+BzGWw^BQ3m#bCP<GA", "$*@)fMy!2__8&E_i/ngni", "TDgLe4`!@l>_t.t<z=3L?B]VQlj)A>7t/6jD", "6y%}E)e<M=U0Ih", "r*0P$>:Im~I$Ee5&P.5lVkxKnSLR[?JK8JU!F%lC", 'ob=o/+WJ)SBccM^&bYB+R*GCKi.T2Ew<^4}8uN8<_W3fjQU,N*R8y{H"D', 'k2O+9GSVcly$$*vnPzjD4Qct&"28=fIeriUbB+A', "pR=1K=HJ(Sr|oOenk_}+@S/@?3AlC", "[6i`F+Q}{=+E1.", 'A=cPQ9fG|"y*Y1pnyY8=u//tB=o+f*{m^4S1q&iqb"m&K5B611h', "*Xk=A$A", ")SFo)o](^f[>?y~9]R)+v%5u>_7D>?J&vO!a*ES(*Xni?vKH/O5aZ{EC", "~X%nHRDd,3I*+B&t1cn)KTCI;Ywn8%EHi>aPW(LC", "G=><r[A", "(OtTI=99T_3(!H#%w_c!P=nQ20+EA.", "n=31DNO{;S%oqOH,X4$=N^bL4(/W]676}A", "oYp,CrEC", 'QDzE=^&@}"3F:[(K39&PYr~GO~;d"4Q@z4*bHw9}yY7&t.', ".W^DsJ0eQf{+e5w~3Rq=gREC7", ']4K$HI((+i9I1Hjz"@`bluQ(U(U<zv#Hw~}<|x:CnYSUZOup}&78[/eGL', 'fW|!~QkgQl"`4_:"bb]mS(~Bc>qeoO2"=X%nDMo&?c@&7QIVOY)LLxxL#_', "l4dE$MlB2xW1NfEm/A", '3JPV})/Xw@9F:[I6|baVh+eL;Y",BtA]F2F=%6eK1fiT:Oa6', "`9r<h*UC_?2}.%xmw9R7G6IG~=wUbmK%N,w`%vTbl``l*.", 'ZUZlOxkX)^l6rG)"7+|PQT|B*@r|i?`i4Y1<Arv}OO5.fQin+D)y`o8WV@', 'Al9V}^eB+_r>p7BtP*v<&w9VT!z.5?5H"4?l"[1VcJj!,Na60WKT<Gn@1', "=.7+R&A", "P=&m}W9@4(:c3>!%", "!@9DBx/tO!U|2EFmr,x8cMS@a?%}`6W6%RqEArWI.", "s2!DN6}g1fp~M*2HMb1<_QA", "l@>)m[sR^(P~cM/9Xz?aBxWCyOXi;ML6vOCT6{pg@WcPL%*&{b.", "Hy2Lr2vk,?x@&ev9N*;b)BA", '"b=,1*^}^(#t757,', "2X0<JFlK6(t$A", "4,Do`uxTIlm", 'p=Flo%ZFB"ZXD6>zlJC', "z49l$SMKkJ4po?7:U*,V;%{<7=$eT_D", 'lgLavM5}2!$)1Q/yL+=oPk7"K~{<K$&V+0*E:^kX&=mYOv3mw,f+)JlxqWDFC', "Md[7QGyVY>[+RQVVjH.", 'byKT&/v9V3PF1$<QZSNP:66".', "9R`Pg(4KvXvdwEO<CP7+Rx[JN?6o.[X", '#b3}FS/@l8Jd*5LtHR7}78`}"q+xC', 'dzg,YMm"OSH', 'ab#L^(mGc=j+NEL"qRf`SFtQ[".hy7~9[O5bvSj~>OzbOd[KDPD,IEe"AX', "<gaV_JP@vX9I!H5&k6~b}TA", "7Wrxt/dt[=>kwt^&rA", "::IP)2>h", "I2/^$B9M", "cfs.NOUM", "T;^*2Gu", "@*=3+.zM", '*aD48i"M', "Y|sp}B{M", "Y|Y^*", "~9[Pio+tW7Yk&wI0E9V,wrA", ")!eSO:l13EQyM^mT9g28Wl,as|Rcp;H", "Z4Vlv+bw@A#j$zQeE45.z~u", 'DfN&KV4%:p.HA})+"wrU,4zdMmaL9]k', "Rq>T~lzwUI?PuG[M0:S{vz<(_+J@5y/", 'X"lCK~.,0/YIC%@qnWleC?f,~X/', "3.2U)V!", "w9V,C$nh", "e?T!", "A4amNIqL", "J9K6*MS+", "`,4)VjEg", "oP7)|Y%ENn$}sr]cfJ.deeD^1/X4pG]c1w<M1foI8S4mZqfPGPR@d", "oP7)|Y%ENn$}sr]cfJ.deeD^1/X4pG]c}t*M>>_gf|$CL<sQ3!", "xt4)}TaI`+.ua", ")?SMc8;LRX9m!", ".nP4`%p5;Zta:", "7,|B", "0hgyQW3+", '},+("wiN', ";9z&zGoN", "beW$Vv#T", "bply>3Kh", "R?2?|:K#", "`10]w3U", "J_lyy3Oh", "5,yw(Uw4", "&lzYz=:f", "YPL9P@/f", "?[bq", ";{9`OG*P", "%s~5&|_T", "E`be<Y`F", "Cr2F<@Cu", "yR^`G4kP", "z!>LXJ.P", ',^sFn!"P', "K*>}.t&Q", "caiDt6]Q", "a(>L8g81Z3[~Qq[nEcW", "#P,r;nK1$E/MQqFa?9P", "oTdFQ$]`$:G!PcgsL]W", "[nuH[UF@!v/9Qq_^CTP", 'f/e=pCSQY_X,!b?=v#n}xsw9a7`MT1o;2T3{l)>5`7++T1&:i81Fo[R3"81$P', "EPb+^tC&N7<SAS}aPb@}msc(hN(h%qbOwT3{#[`d}^qzbqp:jbc61dO<o+sCu", 'oT3{G*`&#+P":q_a``y}d5@9m+!h.q]%F`y}ESg9HA(h%qu&gThF"!Q(KriBu']), UR(uR = function(...XX) {
      UR(XX[pR[12]] = pR[2], XX[pR[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], XX[pR[0]] = pR[18], XX[pR[13]] = []);
      try {
        UR(XX[pR[0]] = Object, XX[pR[13]][pR[27]]("".__proto__.constructor.name))
      } catch (TR) {}
      XX: for (XX[pR[14]] = pR[2]; XX[pR[14]] < XX[pR[15]][pR[12]]; XX[pR[14]]++) try {
        for (XX[pR[0]] = XX[pR[15]][XX[pR[14]]](), XX[pR[16]] = pR[2]; XX[pR[16]] < XX[pR[13]][pR[12]]; XX[pR[16]]++)
          if (typeof XX[pR[0]][XX[pR[13]][XX[pR[16]]]] === pR[17]) continue XX;
        return XX[pR[0]]
      } catch (TR) {}
      return XX[pR[0]] || this
    }() || {}, jR = uR.TextDecoder, SR = uR.Uint8Array, zR = uR.bd, WR = uR.String || String, ZR = uR.Array || Array, JR = function(...XX) {
      return UR(XX[pR[12]] = pR[2], XX[pR[15]] = new ZR(pR[9]), XX[pR[28]] = WR[pR[25]] || WR.fromCharCode, XX[pR[13]] = []),
        function(...RX) {
          for (UR(RX[pR[12]] = pR[0], RX[-pR[22]] = pR[18], RX[pR[21]] = pR[18], RX[pR[20]] = RX[pR[2]][pR[12]], XX[pR[13]][pR[12]] = pR[2]), RX[pR[19]] = pR[2]; RX[pR[19]] < RX[pR[20]];) UR(RX[pR[21]] = RX[pR[2]][RX[pR[19]]++], RX[pR[21]] <= pR[99] ? RX[-pR[22]] = RX[pR[21]] : RX[pR[21]] <= 223 ? RX[-pR[22]] = (RX[pR[21]] & pR[47]) << pR[24] | RX[pR[2]][RX[pR[19]]++] & pR[23] : RX[pR[21]] <= 239 ? RX[-pR[22]] = (RX[pR[21]] & pR[48]) << pR[26] | (RX[pR[2]][RX[pR[19]]++] & pR[23]) << pR[24] | RX[pR[2]][RX[pR[19]]++] & pR[23] : WR[pR[25]] ? RX[-pR[22]] = (RX[pR[21]] & pR[6]) << pR[49] | (RX[pR[2]][RX[pR[19]]++] & pR[23]) << pR[26] | (RX[pR[2]][RX[pR[19]]++] & pR[23]) << pR[24] | RX[pR[2]][RX[pR[19]]++] & pR[23] : (RX[-pR[22]] = pR[23], RX[pR[19]] += pR[14]), XX[pR[13]][pR[27]](XX[pR[15]][RX[-pR[22]]] || (XX[pR[15]][RX[-pR[22]]] = XX[pR[28]](RX[-pR[22]]))));
          return XX[pR[13]].join("")
        }
    }()), BR(93) in MR && function() {
      ! function(...XX) {
        function RX(...XX) {
          for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = '!sAZaBSbrfu"N`~=c}<z1R2]MiYkv#ohCVP$5+l.n{JF?[:@9U/,Q^pweL;|_KmyIEx6DWqG%td&Xj8T)(OH0g3>47*', XX[-pR[29]] = "" + (XX[pR[2]] || ""), XX[pR[14]] = XX[-pR[29]].length, XX[pR[19]] = [], XX[pR[7]] = pR[2], XX[pR[24]] = pR[2], XX[pR[6]] = -pR[0]), XX[-pR[22]] = pR[2]; XX[-pR[22]] < XX[pR[14]]; XX[-pR[22]]++)
            if (XX[-pR[30]] = XX[pR[0]].indexOf(XX[-pR[29]][XX[-pR[22]]]), XX[-pR[30]] !== -pR[0])
              if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[-pR[30]];
              else {
                UR(XX[pR[6]] += XX[-pR[30]] * pR[31], XX[pR[7]] |= XX[pR[6]] << XX[pR[24]], XX[pR[24]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                do {
                  UR(XX[pR[19]].push(XX[pR[7]] & pR[11]), XX[pR[7]] >>= pR[10], XX[pR[24]] -= pR[10])
                } while (XX[pR[24]] > pR[6]);
                XX[pR[6]] = -pR[0]
              } return XX[pR[6]] > -pR[0] && XX[pR[19]].push((XX[pR[7]] | XX[pR[6]] << XX[pR[24]]) & pR[11]), VR(XX[pR[19]])
        }

        function CX(...XX) {
          return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = RX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
        }

        function fX(XX) {
          var RX, CX, fX, aX, nX = [];
          for (UR(RX = pR[2], CX = XX.length, fX = void 0, aX = void 0); RX < CX;) UR(fX = XX.charCodeAt(RX++), fX >= pR[41] && fX <= 56319 && RX < CX ? (64512 & (aX = XX.charCodeAt(RX++))) == pR[42] ? nX.push(((fX & pR[36]) << pR[40]) + (aX & pR[36]) + pR[38]) : (nX.push(fX), RX--) : nX.push(fX));
          return nX
        }

        function aX(...RX) {
          for (UR(RX[pR[12]] = pR[0], RX[pR[15]] = RX[pR[2]].length, RX[pR[28]] = -pR[0], RX[-pR[37]] = pR[18], RX[pR[39]] = ""); ++RX[pR[28]] < RX[pR[15]];) RX[-pR[37]] = RX[pR[2]][RX[pR[28]]], RX[-pR[37]] > 65535 && UR(RX[-pR[37]] -= pR[38], RX[pR[39]] += XX[pR[0]](RX[-pR[37]] >>> pR[40] & pR[36] | pR[41]), RX[-pR[37]] = pR[42] | RX[-pR[37]] & pR[36]), RX[pR[39]] += XX[pR[0]](RX[-pR[37]]);
          return RX[pR[39]]
        }

        function nX(...XX) {
          if (XX[pR[12]] = pR[0], XX[pR[2]] >= pR[41] && XX[pR[2]] <= 57343) {
            function RX(...XX) {
              for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = 'uaMI`XAH4v3~U=b;"dq/hZBP7*wL!WGT^x|R_yn#z+g25(Cr9D0fsp{t&6,)<@ejE]1NJoS$OV}Yk.?:il%FcKQm8>[', XX[-pR[43]] = "" + (XX[pR[2]] || ""), XX[pR[20]] = XX[-pR[43]].length, XX[pR[39]] = [], XX[pR[7]] = pR[2], XX[pR[8]] = pR[2], XX[-pR[45]] = -pR[0]), XX[pR[10]] = pR[2]; XX[pR[10]] < XX[pR[20]]; XX[pR[10]]++)
                if (XX[pR[44]] = XX[pR[0]].indexOf(XX[-pR[43]][XX[pR[10]]]), XX[pR[44]] !== -pR[0])
                  if (XX[-pR[45]] < pR[2]) XX[-pR[45]] = XX[pR[44]];
                  else {
                    UR(XX[-pR[45]] += XX[pR[44]] * pR[31], XX[pR[7]] |= XX[-pR[45]] << XX[pR[8]], XX[pR[8]] += (XX[-pR[45]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                    do {
                      UR(XX[pR[39]].push(XX[pR[7]] & pR[11]), XX[pR[7]] >>= pR[10], XX[pR[8]] -= pR[10])
                    } while (XX[pR[8]] > pR[6]);
                    XX[-pR[45]] = -pR[0]
                  } return XX[-pR[45]] > -pR[0] && XX[pR[39]].push((XX[pR[7]] | XX[-pR[45]] << XX[pR[8]]) & pR[11]), VR(XX[pR[39]])
            }

            function CX(...XX) {
              return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = RX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
            }
            throw Error(CX(pR[85]) + CX(95) + CX(96) + XX[pR[2]].toString(16).toUpperCase() + (CX(97) + CX(98) + CX(99) + CX(pR[29])))
          }
        }

        function AX(...RX) {
          return RX[pR[12]] = pR[13], XX[pR[0]](RX[pR[2]] >> RX[pR[0]] & pR[23] | pR[9])
        }

        function oX(...RX) {
          return RX[pR[12]] = pR[0], (4294967168 & RX[pR[2]]) == pR[2] ? XX[pR[0]](RX[pR[2]]) : (RX[pR[46]] = "", (4294965248 & RX[pR[2]]) == pR[2] ? RX[pR[46]] = XX[pR[0]](RX[pR[2]] >> pR[24] & pR[47] | pR[57]) : (4294901760 & RX[pR[2]]) == pR[2] ? UR(nX(RX[pR[2]]), RX[pR[46]] = XX[pR[0]](RX[pR[2]] >> pR[26] & pR[48] | pR[62]), RX[pR[46]] += AX(RX[pR[2]], pR[24])) : (4292870144 & RX[pR[2]]) == pR[2] && UR(RX[pR[46]] = XX[pR[0]](RX[pR[2]] >> pR[49] & pR[6] | pR[68]), RX[pR[46]] += AX(RX[pR[2]], pR[26]), RX[pR[46]] += AX(RX[pR[2]], pR[24])), RX[pR[46]] += XX[pR[0]](RX[pR[2]] & pR[23] | pR[9]), RX[pR[46]])
        }

        function iX(...XX) {
          for (UR(XX[pR[12]] = pR[0], XX[pR[50]] = fX(XX[pR[2]]), XX[pR[28]] = XX[pR[50]].length, XX[pR[14]] = -pR[0], XX[-pR[51]] = pR[18], XX[pR[52]] = ""); ++XX[pR[14]] < XX[pR[28]];) UR(XX[-pR[51]] = XX[pR[50]][XX[pR[14]]], XX[pR[52]] += oX(XX[-pR[51]]));
          return XX[pR[52]]
        }

        function LX(...RX) {
          function CX(...XX) {
            for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = '<$0{/|Am8z5VH]KWN)Z,O6}X1#97L"&iS*pPIT.=!xq(>+dD~^E2@rBuC`fQg;Ys3Ry?vwUtk4l_:jMncaFehoJb[G%', XX[pR[13]] = "" + (XX[pR[2]] || ""), XX[pR[20]] = XX[pR[13]].length, XX[pR[19]] = [], XX[pR[54]] = pR[2], XX[pR[55]] = pR[2], XX[pR[53]] = -pR[0]), XX[pR[10]] = pR[2]; XX[pR[10]] < XX[pR[20]]; XX[pR[10]]++)
              if (XX[pR[5]] = XX[pR[0]].indexOf(XX[pR[13]][XX[pR[10]]]), XX[pR[5]] !== -pR[0])
                if (XX[pR[53]] < pR[2]) XX[pR[53]] = XX[pR[5]];
                else {
                  UR(XX[pR[53]] += XX[pR[5]] * pR[31], XX[pR[54]] |= XX[pR[53]] << XX[pR[55]], XX[pR[55]] += (XX[pR[53]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                  do {
                    UR(XX[pR[19]].push(XX[pR[54]] & pR[11]), XX[pR[54]] >>= pR[10], XX[pR[55]] -= pR[10])
                  } while (XX[pR[55]] > pR[6]);
                  XX[pR[53]] = -pR[0]
                } return XX[pR[53]] > -pR[0] && XX[pR[19]].push((XX[pR[54]] | XX[pR[53]] << XX[pR[55]]) & pR[11]), VR(XX[pR[19]])
          }

          function fX(...XX) {
            return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = CX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
          }
          if (RX[pR[12]] = pR[2], XX[-pR[56]] >= XX[pR[29]]) throw Error(BR(pR[104]));
          if (UR(RX[pR[28]] = XX[pR[39]][XX[-pR[56]]] & pR[11], XX[-pR[56]]++), (RX[pR[28]] & pR[57]) == pR[9]) return RX[pR[28]] & pR[23];
          throw Error(fX(102))
        }

        function cX(...RX) {
          function CX(...XX) {
            for (UR(XX[pR[12]] = pR[0], XX[pR[15]] = '=PSskMQmeNaWVEOTAXcqKbU*,_gJIB>iCLD+wdrv"HZ1!hF8z(/j9<YnG[3%5uf70R;p@:)?2y.{~|&4ot`l]#$}x6^', XX[pR[13]] = "" + (XX[pR[2]] || ""), XX[pR[58]] = XX[pR[13]].length, XX[pR[19]] = [], XX[pR[7]] = pR[2], XX[pR[8]] = pR[2], XX[pR[6]] = -pR[0]), XX[pR[3]] = pR[2]; XX[pR[3]] < XX[pR[58]]; XX[pR[3]]++)
              if (XX[pR[5]] = XX[pR[15]].indexOf(XX[pR[13]][XX[pR[3]]]), XX[pR[5]] !== -pR[0])
                if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[pR[5]];
                else {
                  UR(XX[pR[6]] += XX[pR[5]] * pR[31], XX[pR[7]] |= XX[pR[6]] << XX[pR[8]], XX[pR[8]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                  do {
                    UR(XX[pR[19]].push(XX[pR[7]] & pR[11]), XX[pR[7]] >>= pR[10], XX[pR[8]] -= pR[10])
                  } while (XX[pR[8]] > pR[6]);
                  XX[pR[6]] = -pR[0]
                } return XX[pR[6]] > -pR[0] && XX[pR[19]].push((XX[pR[7]] | XX[pR[6]] << XX[pR[8]]) & pR[11]), VR(XX[pR[19]])
          }

          function fX(...XX) {
            return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = CX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
          }
          if (RX[pR[12]] = pR[2], UR(RX[-pR[59]] = pR[18], RX[pR[28]] = pR[18], RX[pR[20]] = pR[18], RX[pR[39]] = pR[18], RX[pR[63]] = pR[18]), XX[-pR[56]] > XX[pR[29]]) {
            function aX(...XX) {
              for (UR(XX[pR[12]] = pR[0], XX[pR[15]] = 'uoYitAWBOFXes<|N]ZrgvJhmw>ITxC5.l^$Q=3&74nDcLd(!,EyH1RG8"Kf_[z;@/#p}*9?`2)bP+:0kjU{V~6qSa%M', XX[pR[28]] = "" + (XX[pR[2]] || ""), XX[pR[20]] = XX[pR[28]].length, XX[-pR[61]] = [], XX[-pR[59]] = pR[2], XX[pR[8]] = pR[2], XX[-pR[60]] = -pR[0]), XX[pR[10]] = pR[2]; XX[pR[10]] < XX[pR[20]]; XX[pR[10]]++)
                if (XX[pR[5]] = XX[pR[15]].indexOf(XX[pR[28]][XX[pR[10]]]), XX[pR[5]] !== -pR[0])
                  if (XX[-pR[60]] < pR[2]) XX[-pR[60]] = XX[pR[5]];
                  else {
                    UR(XX[-pR[60]] += XX[pR[5]] * pR[31], XX[-pR[59]] |= XX[-pR[60]] << XX[pR[8]], XX[pR[8]] += (XX[-pR[60]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                    do {
                      UR(XX[-pR[61]].push(XX[-pR[59]] & pR[11]), XX[-pR[59]] >>= pR[10], XX[pR[8]] -= pR[10])
                    } while (XX[pR[8]] > pR[6]);
                    XX[-pR[60]] = -pR[0]
                  } return XX[-pR[60]] > -pR[0] && XX[-pR[61]].push((XX[-pR[59]] | XX[-pR[60]] << XX[pR[8]]) & pR[11]), VR(XX[-pR[61]])
            }

            function AX(...XX) {
              return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = aX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
            }
            throw Error(AX(103))
          }
          if (XX[-pR[56]] == XX[pR[29]]) return pR[73];
          if (UR(RX[-pR[59]] = XX[pR[39]][XX[-pR[56]]] & pR[11], XX[-pR[56]]++), (RX[-pR[59]] & pR[9]) == pR[2]) return RX[-pR[59]];
          if ((RX[-pR[59]] & pR[62]) == pR[57]) {
            if (UR(RX[pR[28]] = LX(), RX[pR[63]] = (RX[-pR[59]] & pR[47]) << pR[24] | RX[pR[28]]), RX[pR[63]] >= pR[9]) return RX[pR[63]];
            {
              function oX(...XX) {
                for (UR(XX[pR[12]] = pR[0], XX[-pR[66]] = 'F>uSEmC)Ue*?k~|,vDjzKRQY%X"oW8y{&c9q!+^/f3<Jx;G7B}pr[I@1n0i.w]sM:aHlZ`tg#h4bVTA5Ld2NO=(6$_P', XX[pR[28]] = "" + (XX[pR[2]] || ""), XX[pR[65]] = XX[pR[28]].length, XX[pR[19]] = [], XX[-pR[16]] = pR[2], XX[-pR[67]] = pR[2], XX[pR[6]] = -pR[0]), XX[-pR[64]] = pR[2]; XX[-pR[64]] < XX[pR[65]]; XX[-pR[64]]++)
                  if (XX[pR[5]] = XX[-pR[66]].indexOf(XX[pR[28]][XX[-pR[64]]]), XX[pR[5]] !== -pR[0])
                    if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[pR[5]];
                    else {
                      UR(XX[pR[6]] += XX[pR[5]] * pR[31], XX[-pR[16]] |= XX[pR[6]] << XX[-pR[67]], XX[-pR[67]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                      do {
                        UR(XX[pR[19]].push(XX[-pR[16]] & pR[11]), XX[-pR[16]] >>= pR[10], XX[-pR[67]] -= pR[10])
                      } while (XX[-pR[67]] > pR[6]);
                      XX[pR[6]] = -pR[0]
                    } return XX[pR[6]] > -pR[0] && XX[pR[19]].push((XX[-pR[16]] | XX[pR[6]] << XX[-pR[67]]) & pR[11]), VR(XX[pR[19]])
              }

              function iX(...XX) {
                return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = oX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
              }
              throw Error(iX(104))
            }
          }
          if ((RX[-pR[59]] & pR[68]) == pR[62]) {
            if (UR(RX[pR[28]] = LX(), RX[pR[20]] = LX(), RX[pR[63]] = (RX[-pR[59]] & pR[48]) << pR[26] | RX[pR[28]] << pR[24] | RX[pR[20]]), RX[pR[63]] >= 2048) return nX(RX[pR[63]]), RX[pR[63]];
            {
              function cX(...XX) {
                for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = 'Z}sNF+A[{LgD/j7v^R*<~!=3wB0"tQ8WT#5bfMxeqVpc.]H,kGISYhi21O`?:yr_UJP&)E|6CKzol9uX@(d>m;4a%n$', XX[pR[69]] = "" + (XX[pR[2]] || ""), XX[pR[14]] = XX[pR[69]].length, XX[pR[72]] = [], XX[pR[7]] = pR[2], XX[pR[71]] = pR[2], XX[pR[48]] = -pR[0]), XX[pR[3]] = pR[2]; XX[pR[3]] < XX[pR[14]]; XX[pR[3]]++)
                  if (XX[-pR[70]] = XX[pR[0]].indexOf(XX[pR[69]][XX[pR[3]]]), XX[-pR[70]] !== -pR[0])
                    if (XX[pR[48]] < pR[2]) XX[pR[48]] = XX[-pR[70]];
                    else {
                      UR(XX[pR[48]] += XX[-pR[70]] * pR[31], XX[pR[7]] |= XX[pR[48]] << XX[pR[71]], XX[pR[71]] += (XX[pR[48]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                      do {
                        UR(XX[pR[72]].push(XX[pR[7]] & pR[11]), XX[pR[7]] >>= pR[10], XX[pR[71]] -= pR[10])
                      } while (XX[pR[71]] > pR[6]);
                      XX[pR[48]] = -pR[0]
                    } return XX[pR[48]] > -pR[0] && XX[pR[72]].push((XX[pR[7]] | XX[pR[48]] << XX[pR[71]]) & pR[11]), VR(XX[pR[72]])
              }

              function dX(...XX) {
                return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = cX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
              }
              throw Error(dX(pR[46]))
            }
          }
          if ((248 & RX[-pR[59]]) == pR[68] && (UR(RX[pR[28]] = LX(), RX[pR[20]] = LX(), RX[pR[39]] = LX(), RX[pR[63]] = (RX[-pR[59]] & pR[6]) << pR[49] | RX[pR[28]] << pR[26] | RX[pR[20]] << pR[24] | RX[pR[39]]), RX[pR[63]] >= pR[38] && RX[pR[63]] <= 1114111)) return RX[pR[63]];
          throw Error(fX(106))
        }

        function dX(...RX) {
          for (UR(RX[pR[12]] = pR[0], XX[pR[39]] = fX(RX[pR[2]]), XX[pR[29]] = XX[pR[39]].length, XX[-pR[56]] = pR[2], RX[pR[74]] = [], RX[pR[14]] = pR[18]);
            (RX[pR[14]] = cX()) !== pR[73];) RX[pR[74]].push(RX[pR[14]]);
          return aX(RX[pR[74]])
        }
        XX[pR[12]] = pR[0], XX[pR[0]] = String.fromCharCode, UR(XX[pR[39]] = pR[18], XX[pR[29]] = pR[18], XX[-pR[56]] = pR[18]), UR(XX[pR[2]].version = CX(pR[37]), XX[pR[2]].encode = iX, XX[pR[2]].decode = dX)
      }(typeof exports === BR(108) + BR(109) ? this.utf8 = {} : exports)
    }(), UR(bR = (...XX) => {
      UR(XX[pR[12]] = pR[0], XX[pR[15]] = pR[2]);
      for (const RX in XX[pR[2]]) {
        function CX(...XX) {
          for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = '}LAODmRNfSVJCpHqKbjke09w;B_@7!TPY%yzh#)d<v[x,s^gMr/n]GlIE~`cQ26X&{+ia*31"t4|FU(=.u$W5>Zo?8:', XX[pR[13]] = "" + (XX[pR[2]] || ""), XX[pR[20]] = XX[pR[13]].length, XX[pR[19]] = [], XX[pR[52]] = pR[2], XX[pR[24]] = pR[2], XX[pR[76]] = -pR[0]), XX[pR[10]] = pR[2]; XX[pR[10]] < XX[pR[20]]; XX[pR[10]]++)
            if (XX[-pR[75]] = XX[pR[0]].indexOf(XX[pR[13]][XX[pR[10]]]), XX[-pR[75]] !== -pR[0])
              if (XX[pR[76]] < pR[2]) XX[pR[76]] = XX[-pR[75]];
              else {
                UR(XX[pR[76]] += XX[-pR[75]] * pR[31], XX[pR[52]] |= XX[pR[76]] << XX[pR[24]], XX[pR[24]] += (XX[pR[76]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                do {
                  UR(XX[pR[19]].push(XX[pR[52]] & pR[11]), XX[pR[52]] >>= pR[10], XX[pR[24]] -= pR[10])
                } while (XX[pR[24]] > pR[6]);
                XX[pR[76]] = -pR[0]
              } return XX[pR[76]] > -pR[0] && XX[pR[19]].push((XX[pR[52]] | XX[pR[76]] << XX[pR[24]]) & pR[11]), VR(XX[pR[19]])
        }

        function fX(...XX) {
          return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = CX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
        }

        function aX() {
          var XX;

          function RX() {}
          UR(XX = function(...XX) {
            for (UR(XX[pR[12]] = pR[13], XX[pR[15]] = pR[2], XX[pR[80]] = pR[2], XX[-pR[77]] = new RX(pR[2]), XX[pR[39]] = XX[-pR[77]], XX[pR[24]] = XX[pR[2]], XX[pR[78]] = XX[pR[0]]); XX[pR[24]] !== pR[79] || XX[pR[78]] !== pR[79];) UR(XX[pR[80]] = (XX[pR[24]] ? XX[pR[24]].val : pR[2]) + (XX[pR[78]] ? XX[pR[78]].val : pR[2]) + XX[pR[15]], XX[pR[15]] = Math.floor(XX[pR[80]] / pR[40]), XX[pR[39]].next = new RX(XX[pR[80]] % pR[40]), XX[pR[39]] = XX[pR[39]].next, XX[pR[24]] = XX[pR[24]] ? XX[pR[24]].next : pR[79], XX[pR[78]] = XX[pR[78]] ? XX[pR[78]].next : pR[79]);
            return XX[pR[15]] && (XX[pR[39]].next = new RX(XX[pR[15]])), XX[-pR[77]].next
          }, console.log(XX))
        }
        fX(110) in MR && aX(), XX[pR[15]]++
      }
      return XX[pR[15]]
    }, eR = () => {
      function XX(...XX) {
        return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = function(XX) {
          var RX, CX, fX, aX, nX, AX, oX;
          for (UR(RX = "" + (XX || ""), CX = RX.length, fX = [], aX = pR[2], nX = pR[2], AX = -pR[0]), oX = pR[2]; oX < CX; oX++) {
            var iX = 'A+`Byk6&_SRmv183?$faH2|J/#jlQb(]}<x~X5[z*s=Gr0@T,!qnuYZ."9wWU%c)Kip{h47gO:>^Ne;CLVMoDEPFtId'.indexOf(RX[oX]);
            if (iX !== -pR[0])
              if (AX < pR[2]) AX = iX;
              else {
                UR(AX += iX * pR[31], aX |= AX << nX, nX += (AX & pR[32]) > pR[33] ? pR[34] : pR[35]);
                do {
                  UR(fX.push(aX & pR[11]), aX >>= pR[10], nX -= pR[10])
                } while (nX > pR[6]);
                AX = -pR[0]
              }
          }
          return AX > -pR[0] && fX.push((aX | AX << nX) & pR[11]), VR(fX)
        }(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
      }
      if (XX(111) in MR && function(...XX) {
          XX[pR[12]] = pR[2]
        }(), cR++ === pR[52]) {
        if ((0, TX.p)()) {
          function RX(...XX) {
            function RX(...XX) {
              return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = function(...XX) {
                for (UR(XX[pR[12]] = pR[0], XX[-pR[63]] = 'yNTfZ{(!#WA=~cOm5hnBP0d}+)jl4kF7X?9xart.:i@;|e>o<YG$[3VwL*vR]IDHu^1/E8"MqCp&6b%gKz_J2`UQ,sS', XX[pR[28]] = "" + (XX[pR[2]] || ""), XX[pR[88]] = XX[pR[28]].length, XX[pR[39]] = [], XX[pR[52]] = pR[2], XX[pR[8]] = pR[2], XX[pR[6]] = -pR[0]), XX[-pR[87]] = pR[2]; XX[-pR[87]] < XX[pR[88]]; XX[-pR[87]]++)
                  if (XX[pR[5]] = XX[-pR[63]].indexOf(XX[pR[28]][XX[-pR[87]]]), XX[pR[5]] !== -pR[0])
                    if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[pR[5]];
                    else {
                      UR(XX[pR[6]] += XX[pR[5]] * pR[31], XX[pR[52]] |= XX[pR[6]] << XX[pR[8]], XX[pR[8]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                      do {
                        UR(XX[pR[39]].push(XX[pR[52]] & pR[11]), XX[pR[52]] >>= pR[10], XX[pR[8]] -= pR[10])
                      } while (XX[pR[8]] > pR[6]);
                      XX[pR[6]] = -pR[0]
                    } return XX[pR[6]] > -pR[0] && XX[pR[39]].push((XX[pR[52]] | XX[pR[6]] << XX[pR[8]]) & pR[11]), VR(XX[pR[39]])
              }(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
            }

            function CX(...XX) {
              if (XX[pR[12]] = pR[0], !XX[pR[2]]) return -pR[0];
              const RX = CX(XX[pR[2]].left),
                fX = CX(XX[pR[2]].right),
                aX = Math.abs(RX - fX);
              if (RX === 1 / 0 || fX === 1 / 0 || aX > pR[0]) return 1 / 0;
              return Math.max(RX, fX) + pR[0]
            }
            XX[pR[12]] = pR[2], window[RX(120) + RX(121) + RX(122) + "_"] = {
              buildCharacterMap: function(XX) {
                const RX = {};
                for (let CX of XX.replace(/[^w]/g, "").toLowerCase()) RX[CX] = RX[CX] + pR[0] || pR[0];
                return RX
              },
              isAnagrams: function(...XX) {
                XX[pR[12]] = pR[13];
                const RX = buildCharMap(XX[pR[2]]),
                  CX = buildCharMap(XX[pR[0]]);
                for (let fX in RX)
                  if (RX[fX] !== CX[fX]) return pR[73];
                return Object.keys(RX).length !== Object.keys(CX).length ? pR[73] : pR[96]
              },
              isBalanced: function(...XX) {
                return XX[pR[12]] = pR[0], CX(XX[pR[2]]) !== 1 / 0
              },
              getHeightBalanced: CX
            }
          }
          XX(pR[71]) + "j" in MR && RX(), (0, hX[pR[7]])("4 ")
        }
        cR = pR[2]
      }
    }), NR = function(XX) {
      function RX(...XX) {
        return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = function(...XX) {
          for (UR(XX[pR[12]] = pR[0], XX[-pR[89]] = 'ULhnfBVPocskdgApNrJalWFbSMKEOitHDIZT|x2$)u@"#4:(%~<}5].,z6v`_=1[^*+/9qeXQRjYGy>;w3mC0{!8&?7', XX[pR[28]] = "" + (XX[pR[2]] || ""), XX[pR[20]] = XX[pR[28]].length, XX[pR[19]] = [], XX[pR[91]] = pR[2], XX[-pR[92]] = pR[2], XX[-pR[90]] = -pR[0]), XX[pR[3]] = pR[2]; XX[pR[3]] < XX[pR[20]]; XX[pR[3]]++)
            if (XX[pR[44]] = XX[-pR[89]].indexOf(XX[pR[28]][XX[pR[3]]]), XX[pR[44]] !== -pR[0])
              if (XX[-pR[90]] < pR[2]) XX[-pR[90]] = XX[pR[44]];
              else {
                UR(XX[-pR[90]] += XX[pR[44]] * pR[31], XX[pR[91]] |= XX[-pR[90]] << XX[-pR[92]], XX[-pR[92]] += (XX[-pR[90]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                do {
                  UR(XX[pR[19]].push(XX[pR[91]] & pR[11]), XX[pR[91]] >>= pR[10], XX[-pR[92]] -= pR[10])
                } while (XX[-pR[92]] > pR[6]);
                XX[-pR[90]] = -pR[0]
              } return XX[-pR[90]] > -pR[0] && XX[pR[19]].push((XX[pR[91]] | XX[-pR[90]] << XX[-pR[92]]) & pR[11]), VR(XX[pR[19]])
        }(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
      }
      if ((arguments[RX(123)] > pR[0] && arguments[pR[0]] !== pR[18] ? arguments[pR[0]] : pR[73]) && (0, HX[pR[8]])(XX)) {
        function fX(...XX) {
          for (UR(XX[pR[12]] = pR[0], XX[-pR[93]] = 'Jw#Ao^bmphXZTd]ygF6OK|eBQx1;?NSn!z}7cu2C:*P)H+53i%GLrv4.f/U">,@kME[VD_`q<09=8$t{aW&~(sIljRY', XX[-pR[89]] = "" + (XX[pR[2]] || ""), XX[pR[14]] = XX[-pR[89]].length, XX[pR[39]] = [], XX[pR[22]] = pR[2], XX[pR[8]] = pR[2], XX[-pR[95]] = -pR[0]), XX[pR[3]] = pR[2]; XX[pR[3]] < XX[pR[14]]; XX[pR[3]]++)
            if (XX[-pR[94]] = XX[-pR[93]].indexOf(XX[-pR[89]][XX[pR[3]]]), XX[-pR[94]] !== -pR[0])
              if (XX[-pR[95]] < pR[2]) XX[-pR[95]] = XX[-pR[94]];
              else {
                UR(XX[-pR[95]] += XX[-pR[94]] * pR[31], XX[pR[22]] |= XX[-pR[95]] << XX[pR[8]], XX[pR[8]] += (XX[-pR[95]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                do {
                  UR(XX[pR[39]].push(XX[pR[22]] & pR[11]), XX[pR[22]] >>= pR[10], XX[pR[8]] -= pR[10])
                } while (XX[pR[8]] > pR[6]);
                XX[-pR[95]] = -pR[0]
              } return XX[-pR[95]] > -pR[0] && XX[pR[39]].push((XX[pR[22]] | XX[-pR[95]] << XX[pR[8]]) & pR[11]), VR(XX[pR[39]])
        }

        function aX(...XX) {
          return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = fX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
        }

        function nX(...XX) {
          XX[pR[12]] = pR[2];
          const RX = require("big-integer");
          UR(XX[pR[15]] = class {
            static randomPrime(...XX) {
              XX[pR[12]] = pR[0];
              const CX = RX.one.shiftLeft(XX[pR[2]] - pR[0]),
                fX = RX.one.shiftLeft(XX[pR[2]]).prev();
              for (; pR[96];) {
                let XX = RX.randBetween(CX, fX);
                if (XX.isProbablePrime(256)) return XX
              }
            }
            static generate(...XX) {
              XX[pR[12]] = pR[0];
              const CX = RX(65537);
              let fX, aX;
              XX[-pR[97]] = pR[18];
              do {
                UR(fX = this.randomPrime(XX[pR[2]] / pR[13]), aX = this.randomPrime(XX[pR[2]] / pR[13]), XX[-pR[97]] = RX.lcm(fX.prev(), aX.prev()))
              } while (RX.gcd(CX, XX[-pR[97]]).notEquals(pR[0]) || fX.minus(aX).abs().shiftRight(XX[pR[2]] / pR[13] - pR[29]).isZero());
              return {
                e: CX,
                n: fX.multiply(aX),
                d: CX.modInv(XX[-pR[97]])
              }
            }
            static encrypt(...XX) {
              return XX[pR[12]] = pR[14], RX(XX[pR[2]]).modPow(XX[pR[13]], XX[pR[0]])
            }
            static decrypt(XX, CX, fX) {
              return RX(XX).modPow(CX, fX)
            }
            static encode(...XX) {
              XX[pR[12]] = pR[0];
              const CX = XX[pR[2]].split("").map((XX => XX.charCodeAt())).join("");
              return RX(CX)
            }
            static decode(...XX) {
              XX[pR[12]] = pR[0];
              const RX = XX[pR[2]].toString();
              XX[pR[15]] = "";
              for (let CX = pR[2]; CX < RX.length; CX += pR[13]) {
                let fX = Number(RX.substr(CX, pR[13]));
                fX <= 30 ? (XX[pR[15]] += String.fromCharCode(Number(RX.substr(CX, pR[14]))), CX++) : XX[pR[15]] += String.fromCharCode(fX)
              }
              return XX[pR[15]]
            }
          }, module.exports = XX[pR[15]])
        }
        return void(aX(pR[60]) + "Q" in MR && nX())
      }
      const CX = window[RX(125)];
      if (typeof CX !== RX(pR[95]) + "on" || XX instanceof CX || (0, vX.G)(XX)) {
        function AX(...XX) {
          for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = 'wFfEKcgAqaDn2J^[]MiSxR:,UBe|Hs}?dQ13*I+L%)4>C~o!/`v.9VPYy"ml$jzWkO(;rt_Z=T8b6<{GN&@Xh#u057p', XX[pR[61]] = "" + (XX[pR[2]] || ""), XX[pR[101]] = XX[pR[61]].length, XX[pR[39]] = [], XX[pR[52]] = pR[2], XX[pR[8]] = pR[2], XX[-pR[103]] = -pR[0]), XX[pR[10]] = pR[2]; XX[pR[10]] < XX[pR[101]]; XX[pR[10]]++)
            if (XX[-pR[102]] = XX[pR[0]].indexOf(XX[pR[61]][XX[pR[10]]]), XX[-pR[102]] !== -pR[0])
              if (XX[-pR[103]] < pR[2]) XX[-pR[103]] = XX[-pR[102]];
              else {
                UR(XX[-pR[103]] += XX[-pR[102]] * pR[31], XX[pR[52]] |= XX[-pR[103]] << XX[pR[8]], XX[pR[8]] += (XX[-pR[103]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                do {
                  UR(XX[pR[39]].push(XX[pR[52]] & pR[11]), XX[pR[52]] >>= pR[10], XX[pR[8]] -= pR[10])
                } while (XX[pR[8]] > pR[6]);
                XX[-pR[103]] = -pR[0]
              } return XX[-pR[103]] > -pR[0] && XX[pR[39]].push((XX[pR[52]] | XX[-pR[103]] << XX[pR[8]]) & pR[11]), VR(XX[pR[39]])
        }

        function oX(...XX) {
          return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = AX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
        }

        function iX(...XX) {
          XX[pR[12]] = pR[2]
        }
        if (oX(pR[9]) in MR && iX(), XX[oX(129) + oX(130)] === pR[73]) {
          function LX(...XX) {
            for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = 'tnPdlXr!BO14ARLW~cIK{([8U%,$`]&h#:qH?/u5"b};7MJ=z>g0EYey@26Z*fG9|_<3kv+Sx)jswNCQmD.oV^aiFpT', XX[pR[28]] = "" + (XX[pR[2]] || ""), XX[pR[14]] = XX[pR[28]].length, XX[pR[39]] = [], XX[pR[105]] = pR[2], XX[pR[24]] = pR[2], XX[pR[6]] = -pR[0]), XX[pR[92]] = pR[2]; XX[pR[92]] < XX[pR[14]]; XX[pR[92]]++)
              if (XX[pR[104]] = XX[pR[0]].indexOf(XX[pR[28]][XX[pR[92]]]), XX[pR[104]] !== -pR[0])
                if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[pR[104]];
                else {
                  UR(XX[pR[6]] += XX[pR[104]] * pR[31], XX[pR[105]] |= XX[pR[6]] << XX[pR[24]], XX[pR[24]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                  do {
                    UR(XX[pR[39]].push(XX[pR[105]] & pR[11]), XX[pR[105]] >>= pR[10], XX[pR[24]] -= pR[10])
                  } while (XX[pR[24]] > pR[6]);
                  XX[pR[6]] = -pR[0]
                } return XX[pR[6]] > -pR[0] && XX[pR[39]].push((XX[pR[105]] | XX[pR[6]] << XX[pR[24]]) & pR[11]), VR(XX[pR[39]])
          }

          function cX(...XX) {
            return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = LX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
          }

          function dX(...XX) {
            XX[pR[12]] = pR[2]
          }
          cX(131) in MR && dX(), (0, hX[pR[7]])("2 " + (0, PX[pR[39]])(XX))
        } else if (bR(XX) < pR[40]) {
          function GX(...XX) {
            for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = '@fTFLWs6l+QI;rpq[3>z~XMCJngB=5^%/YKR&#vyOGk2{]aV_71uwb0",Nct:4eidSADH(E$}9)P.U`m|h*<o!?jxZ8', XX[-pR[106]] = "" + (XX[pR[2]] || ""), XX[pR[14]] = XX[-pR[106]].length, XX[-pR[107]] = [], XX[pR[108]] = pR[2], XX[pR[24]] = pR[2], XX[pR[6]] = -pR[0]), XX[pR[3]] = pR[2]; XX[pR[3]] < XX[pR[14]]; XX[pR[3]]++)
              if (XX[pR[44]] = XX[pR[0]].indexOf(XX[-pR[106]][XX[pR[3]]]), XX[pR[44]] !== -pR[0])
                if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[pR[44]];
                else {
                  UR(XX[pR[6]] += XX[pR[44]] * pR[31], XX[pR[108]] |= XX[pR[6]] << XX[pR[24]], XX[pR[24]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                  do {
                    UR(XX[-pR[107]].push(XX[pR[108]] & pR[11]), XX[pR[108]] >>= pR[10], XX[pR[24]] -= pR[10])
                  } while (XX[pR[24]] > pR[6]);
                  XX[pR[6]] = -pR[0]
                } return XX[pR[6]] > -pR[0] && XX[-pR[107]].push((XX[pR[108]] | XX[pR[6]] << XX[pR[24]]) & pR[11]), VR(XX[-pR[107]])
          }

          function NX(...XX) {
            return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = GX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
          }

          function eX(...XX) {
            function RX(...XX) {
              return XX[pR[12]] = pR[0], XX[pR[2]][pR[0]] * pR[110] + (XX[pR[2]][pR[2]] < pR[2] ? pR[109] | XX[pR[2]][pR[2]] : XX[pR[2]][pR[2]])
            }

            function CX(...XX) {
              switch (XX[pR[12]] = pR[0], ((XX[pR[2]] & pR[109]) !== pR[2]) * pR[0] + (XX[pR[2]] < pR[2]) * pR[13]) {
                case pR[2]:
                  return [XX[pR[2]] % pR[109], Math.trunc(XX[pR[2]] / pR[110])];
                case pR[0]:
                  return [XX[pR[2]] % pR[109] - pR[109], Math.trunc(XX[pR[2]] / pR[110]) + pR[0]];
                case pR[13]:
                  return [((XX[pR[2]] + pR[109]) % pR[109] + pR[109]) % pR[109], Math.round(XX[pR[2]] / pR[110])];
                case pR[14]:
                  return [XX[pR[2]] % pR[109], Math.trunc(XX[pR[2]] / pR[110])]
              }
            }
            XX[pR[12]] = pR[2], UR(XX[-pR[77]] = RX([pR[13], pR[19]]), XX[pR[77]] = RX([pR[0], pR[13]]), XX[pR[7]] = XX[-pR[77]] + XX[pR[77]], XX[pR[8]] = XX[pR[7]] - XX[pR[77]], XX[pR[53]] = XX[pR[8]] * pR[13], XX[pR[3]] = XX[pR[53]] / pR[13], console.log(CX(XX[pR[7]])), console.log(CX(XX[pR[8]])), console.log(CX(XX[pR[53]])), console.log(CX(XX[pR[3]])))
          }
          NX(132) in MR && eX(), (0, hX[pR[7]])("3 ")
        } else {
          function bX(...XX) {
            function RX(...XX) {
              return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = function(XX) {
                var RX, CX, fX, aX, nX, AX, oX;
                for (UR(RX = "" + (XX || ""), CX = RX.length, fX = [], aX = pR[2], nX = pR[2], AX = -pR[0]), oX = pR[2]; oX < CX; oX++) {
                  var iX = 'uPQWcy`NrHEA?q:/;^&Ox%m#1T}F[f{L=.*a5bSis"ln>p]<M,Z9+GjvhVK_4783d~XeUz!6$B(@DgtkCw20IRo)JY|'.indexOf(RX[oX]);
                  if (iX !== -pR[0])
                    if (AX < pR[2]) AX = iX;
                    else {
                      UR(AX += iX * pR[31], aX |= AX << nX, nX += (AX & pR[32]) > pR[33] ? pR[34] : pR[35]);
                      do {
                        UR(fX.push(aX & pR[11]), aX >>= pR[10], nX -= pR[10])
                      } while (nX > pR[6]);
                      AX = -pR[0]
                    }
                }
                return AX > -pR[0] && fX.push((aX | AX << nX) & pR[11]), VR(fX)
              }(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
            }
            XX[pR[12]] = pR[2], UR(XX[-pR[111]] = RX(134) + RX(135) + RX(136) + RX(137) + RX(138) + RX(pR[63]) + "om", XX[pR[112]] = RX(140) + RX(pR[59]) + RX(pR[76]) + RX(143) + "?", XX[pR[20]] = RX(144) + RX(145) + RX(pR[1]) + ")", XX[-pR[111]].match(XX[pR[112]] + XX[pR[20]]))
          }
          oX(133) in MR && bX(), eR()
        }
      } else {
        function QX(...XX) {
          for (UR(XX[pR[12]] = pR[0], XX[pR[67]] = 'O4S~a6+3tKu}CTBlP%fJ[M>eX9"{vRV)Nh*m#q=bkY!zF0^&:U(`@wsiI5|2xZ,noDAL<dg?QH_E8r/.Wcpy$17G];j', XX[pR[13]] = "" + (XX[pR[2]] || ""), XX[pR[20]] = XX[pR[13]].length, XX[pR[39]] = [], XX[pR[52]] = pR[2], XX[pR[24]] = pR[2], XX[pR[53]] = -pR[0]), XX[pR[98]] = pR[2]; XX[pR[98]] < XX[pR[20]]; XX[pR[98]]++)
            if (XX[pR[44]] = XX[pR[67]].indexOf(XX[pR[13]][XX[pR[98]]]), XX[pR[44]] !== -pR[0])
              if (XX[pR[53]] < pR[2]) XX[pR[53]] = XX[pR[44]];
              else {
                UR(XX[pR[53]] += XX[pR[44]] * pR[31], XX[pR[52]] |= XX[pR[53]] << XX[pR[24]], XX[pR[24]] += (XX[pR[53]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
                do {
                  UR(XX[pR[39]].push(XX[pR[52]] & pR[11]), XX[pR[52]] >>= pR[10], XX[pR[24]] -= pR[10])
                } while (XX[pR[24]] > pR[6]);
                XX[pR[53]] = -pR[0]
              } return XX[pR[53]] > -pR[0] && XX[pR[39]].push((XX[pR[52]] | XX[pR[53]] << XX[pR[24]]) & pR[11]), VR(XX[pR[39]])
        }

        function TX(...XX) {
          return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = QX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
        }

        function uX(...XX) {
          UR(XX[pR[12]] = pR[2], XX[pR[15]] = function(...XX) {
            for (UR(XX[pR[12]] = pR[0], XX[pR[100]] = XX[pR[2]].length, XX[pR[13]] = [], XX[pR[20]] = pR[2]), XX[pR[39]] = pR[2]; XX[pR[39]] < XX[pR[100]]; XX[pR[39]]++) XX[pR[13]].push(XX[pR[39]] !== pR[2] && XX[pR[2]][XX[pR[39]]] > XX[pR[2]][XX[pR[39]] - pR[0]] ? XX[pR[13]][XX[pR[39]] - pR[0]] + pR[0] : pR[0]);
            for (XX[pR[7]] = XX[pR[100]] - pR[0]; XX[pR[7]] >= pR[2]; XX[pR[7]]--) XX[pR[7]] !== XX[pR[100]] - pR[0] && XX[pR[2]][XX[pR[7]]] > XX[pR[2]][XX[pR[7]] + pR[0]] && (XX[pR[13]][XX[pR[7]]] = Math.max(XX[pR[13]][XX[pR[7]]], XX[pR[13]][XX[pR[7]] + pR[0]] + pR[0])), XX[pR[20]] += XX[pR[13]][XX[pR[7]]];
            return XX[pR[20]]
          }, console.log(XX[pR[15]]))
        }
        TX(pR[99]) in MR && uX(), (0, hX[pR[7]])("5 ")
      }
    }, eX.j.subscribe("customBindingsChanged", (() => {
      xR()
    }));
    let yR = !1,
      kR = !1;
    const mR = () => yR || kR && UX.e.isInGame(),
      vR = XX => {
        mR() && XX.preventDefault()
      };
    eX.j.subscribe("displaymodeFullscreenChange", (XX => {
      KR()
    })), eX.j.subscribe("pointerLockUpdate", (XX => {
      yR = XX, KR(), qR()
    })), eX.j.subscribe("freeCursorUpdate", (XX => {
      kR = XX, KR(), qR()
    }));
    const KR = () => {
        window.removeEventListener("wheel", vR), FX.isIframed && !(0, oX.r)() && (yR || kR) && window.addEventListener("wheel", vR, {
          passive: !1
        })
      },
      qR = () => {
        window.removeEventListener("wheel", lR), (yR || kR) && window.addEventListener("wheel", lR, {
          passive: !1
        })
      },
      lR = XX => {
        !0 === XX.ctrlKey && mR() && XX.preventDefault()
      };

    function YR(XX) {
      eX.j.ed("QTEMouseState", {
        isDown: XX
      })
    }

    function DR(XX) {
      var RX, CX, aX, nX, AX, oX, iX, LX;
      const cX = (0, BX.f)();
      cX.qXX = null !== (RX = function(XX, RX) {
        var CX, fX;
        if (!hR) return null;
        const aX = XX.bloxd;
        iR ??= aX.getMetaInfo("Board").rootId;
        const nX = null !== (CX = null === RX || void 0 === RX ? void 0 : RX.R7) && void 0 !== CX ? CX : null;
        if (!nX || aX.getMetaInfo(nX).rootId !== iR) return null;
        const AX = null !== (fX = null === RX || void 0 === RX ? void 0 : RX.position) && void 0 !== fX ? fX : null;
        if (aX.playerCanChangePos(XX.kF, AX[0], AX[1], AX[2])) return null;
        const oX = (XX, RX, CX) => {
          const fX = aX.blockDataOwner.getBlockData(XX, RX, CX),
            nX = null === fX || void 0 === fX ? void 0 : fX.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return xX.singleLineBoardActions.has(nX)
        };
        if (oX(AX[0], AX[1], AX[2])) return null;
        let iX;
        XX.fRX && (iX = [...XX.fRX], XX.lH(iX, iX));
        const LX = (iX ? XX.camera.yI : 0) + aX.getBlockReach(XX.kF);
        return XX.pickBlock(iX, XX.aRX, LX, ((RX, CX, fX, nX) => 0 !== RX && ("Board" !== aX.getMetaInfo(RX).rootName || aX.playerCanChangePos(XX.kF, CX, fX, nX) || oX(CX, fX, nX))))
      }(cX, cX.qXX)) && void 0 !== RX ? RX : cX.qXX;
      const hX = null !== (CX = null === (aX = cX.qXX) || void 0 === aX ? void 0 : aX.position) && void 0 !== CX ? CX : null,
        PX = null !== (nX = cX.aRX) && void 0 !== nX ? nX : cX.camera.sH(),
        NX = BX.h.localPlayerPickActionHelper.getPickEntityResult(PX),
        bX = null !== (AX = cX.qXX) && void 0 !== AX && AX.R7 ? (0, KX.g)(cX.qXX.R7) : "Air",
        QX = XX === GX.c.UpFirePrimary || XX === GX.c.UpFireSecondary,
        TX = QX ? "onPlayerClickUp" : "onPlayerClick",
        uX = QX ? XX === GX.c.UpFireSecondary : XX === GX.c.DownFireSecondary,
        jX = !QX && (0, fX.getWasDoubleClick)();
      eX.j.ed("mouseState", {
        Pi: XX,
        isDown: !QX
      }), (0, fX.sendColyMessage)(dX.gh, {
        Pi: XX,
        Gi: jX,
        yA: hX,
        kA: NX
      }, !0), (0, BX.c)().client.triggerGameCallback(TX, cX.kF, uX, null !== (oX = null === hX || void 0 === hX ? void 0 : hX[0]) && void 0 !== oX ? oX : null, null !== (iX = null === hX || void 0 === hX ? void 0 : hX[1]) && void 0 !== iX ? iX : null, null !== (LX = null === hX || void 0 === hX ? void 0 : hX[2]) && void 0 !== LX ? LX : null, bX, NX)
    }
    window.addEventListener("keydown", (XX => {
      ["ArrowUp", "ArrowDown"].includes(XX.key) && XX.preventDefault()
    })), document.addEventListener("keydown", (XX => {
      (0, mX.b)(XX, (() => {
        const XX = (0, BX.f)();
        return (0, kX.E)(XX) || !1 !== XX.UW.canCustomiseChar
      }))
    }))
  },
  40702: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      f: () => AX
    });
    var fX = CX(39934);
    let aX = !1;

    function nX() {
      return aX
    }

    function AX(XX) {
      aX = XX, XX ? fX.e.setMultiplierType("emoteWheel", 0) : fX.e.removeMultiplier("emoteWheel")
    }
  },
  40711: (XX, RX, CX) => {
    function fX(XX) {
      return Boolean(XX.UW.useInventory && XX.UW.useFullInventory && XX.PJ.lRX(XX.kF))
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  40596: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      g: () => aX
    });
    var fX = CX(38608);

    function aX(XX, RX) {
      return {
        replayedClipName: XX,
        replayedClipAgeSeconds: RX
      }
    }

    function nX(XX, RX, CX, aX, nX) {
      const AX = function(XX) {
          if ("object" !== typeof XX || null === XX) return null;
          const {
            replayedClipName: RX,
            replayedClipAgeSeconds: CX
          } = XX;
          return "string" === typeof RX && "number" === typeof CX ? {
            NC: RX,
            eC: CX
          } : null
        }(CX),
        oX = null === AX ? CX : null,
        {
          NC: iX = null,
          eC: LX = 0
        } = null !== AX && void 0 !== AX ? AX : {};
      XX.animateEntity(RX, fX.h.Custom, oX, aX, nX, iX, LX)
    }
  },
  40706: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => cX
    });
    var fX = CX(39894),
      aX = CX(395),
      nX = CX(2458);

    function AX() {
      var XX, RX, CX, fX;
      const AX = (0, nX.f)(),
        oX = null !== (XX = null === (RX = AX.PJ.vRX(AX.kF)) || void 0 === RX ? void 0 : RX.selectedItem) && void 0 !== XX ? XX : null,
        iX = oX ? (0, nX.c)().getItemStat(AX.kF, oX.name, "attackCooldownMs") : null,
        LX = (0, aX.Jd)(iX, null === oX || void 0 === oX || null === (CX = oX.attributes.customAttributes) || void 0 === CX || null === (fX = CX.enchantments) || void 0 === fX ? void 0 : fX["Attack Speed"]);
      return Math.max(56, Math.ceil((LX + 30) / 3))
    }
    class oX {
      constructor(XX, RX) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [XX], this.dueMs = XX, this.intervalMs = RX
      }
      spacedBy(XX, RX) {
        if (XX === this.intervalMs) return this;
        const CX = this.tries[this.tries.length - 1],
          fX = new oX(CX, XX);
        return fX.dueMs = Math.max(CX, RX - XX), fX
      }
      nextDueMs() {
        const XX = this.tries[this.tries.length - 1];
        return Math.max(XX + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(XX, RX) {
        this.tries.push(XX), this.tries.length > 3 && this.tries.shift(), this.dueMs = RX
      }
    }
    var iX = CX(40702),
      LX = CX(1385);
    class cX {
      constructor() {
        this.timer = null, this.tries = new oX(0, 0), this.check = () => {
          const XX = Date.now(),
            RX = this.tries.spacedBy(AX(), XX),
            CX = RX.nextDueMs();
          if (XX < CX) this.schedule();
          else {
            if (RX.noteTry(XX, CX), this.tries = RX, (0, LX.r)() && !(0, iX.c)()) {
              var aX, oX;
              (0, fX.g)();
              const XX = (0, nX.f)();
              null === (aX = XX.PJ.nCX(XX.kF)) || void 0 === aX || null === (oX = aX.iJ) || void 0 === oX || oX.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var XX;
        null === (XX = cX.running) || void 0 === XX || XX.stop(), cX.running = this, this.tries = new oX(Date.now(), AX()), this.schedule()
      }
      static stopRunning() {
        var XX;
        null === (XX = cX.running) || void 0 === XX || XX.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, cX.running === this && (cX.running = null)
      }
      schedule() {
        const XX = Date.now(),
          RX = this.tries.spacedBy(AX(), XX).nextDueMs() - XX;
        this.timer = setTimeout(this.check, Math.min(RX, 100))
      }
    }
    cX.running = null
  },
  40600: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => GX,
      d: () => cX,
      g: () => PX,
      i: () => hX,
      l: () => NX,
      n: () => dX
    });
    var fX = CX(40605),
      aX = CX(38640),
      nX = CX(2443),
      AX = CX(2148),
      oX = CX(27),
      iX = CX(2458);
    const LX = new fX.c;

    function cX() {
      return LX
    }

    function dX() {
      LX.clear()
    }

    function hX() {
      for (const XX of LX.ids()) {
        const RX = LX.getName(XX);
        void 0 !== RX && AX.d.delete(RX)
      }
      dX(), oX.j.ed("playerRosterChanged", LX.ids())
    }

    function PX(XX, RX) {
      var CX, fX;
      if (LX.has(XX)) return LX.getSetting(XX, RX);
      const aX = (0, iX.f)();
      return null === (CX = aX.Wk[aX.kF]) || void 0 === CX || null === (fX = CX[XX]) || void 0 === fX ? void 0 : fX[RX]
    }

    function GX(XX) {
      const {
        added: RX,
        removed: CX,
        settingChanges: fX
      } = LX.apply(XX);
      for (const {
          playerId: aX,
          name: nX
        }
        of CX) void 0 === nX || eX(aX) || AX.d.delete(nX);
      for (const {
          playerId: nX,
          settings: AX
        }
        of fX)
        if (eX(nX)) NX(nX, AX);
        else
          for (const XX in AX)(0, aX.m)(nX, XX, AX[XX]);
      (RX.length > 0 || CX.length > 0) && oX.j.ed("playerRosterChanged", LX.ids())
    }

    function NX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LX.getSettings(XX);
      if (RX) {
        (0, aX.e)(XX);
        for (const CX in RX)(0, aX.b)(XX, CX, RX[CX])
      }
    }

    function eX(XX) {
      return XX === (0, iX.f)().JF || (0, iX.c)().client.hasEntity(XX)
    }(0, nX.onGameReset)(dX)
  },
  39611: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => JX,
      e: () => SX,
      g: () => WX,
      i: () => ZX,
      l: () => pX
    });
    var fX = CX(38542),
      aX = CX(39618),
      nX = CX(408),
      AX = CX.n(nX),
      oX = CX(4635);
    const iX = new fX.tG,
      LX = new fX.tG,
      cX = new fX.tG,
      dX = new fX.tG,
      hX = new fX.tG,
      PX = [0, 0, 0],
      GX = {
        x: 0,
        y: 0
      },
      NX = new fX.tG(1, 0, 0),
      eX = new fX.tG(0, 1, 0),
      bX = fX.Matrix.Identity(),
      QX = new fX.Matrix,
      TX = new fX.Matrix,
      uX = new fX.tG,
      jX = new aX.d(0, 0, 0, 0);

    function SX(XX, RX) {
      var CX, aX;
      const nX = zX(XX, RX);
      if (nX) {
        const XX = nX.x,
          RX = nX.y,
          CX = XX - 50,
          fX = RX - 50;
        return Math.abs(CX) <= oX.e && Math.abs(fX) <= (0, oX.n)() ? {
          x: XX,
          y: RX
        } : VX(CX, fX)
      }
      cX.LXX(RX[0], RX[1], RX[2]),
        function(XX) {
          const RX = XX.Yd.HCX(),
            CX = RX ? fX.Matrix.FromArrayToRef(RX.worldMatrix, 0, TX) : XX.Yd.Bx().activeCamera.getWorldMatrix();
          fX.tG.TransformNormalToRef(NX, CX, dX), dX.normalize(), fX.tG.TransformNormalToRef(eX, CX, hX), hX.normalize()
        }(XX);
      const AX = fX.tG.Dot(cX, dX);
      let iX = -fX.tG.Dot(cX, hX);
      Math.abs(AX) < .001 && Math.abs(iX) < .001 && (iX = -1);
      const LX = null !== (CX = null === (aX = XX.Yd.HCX()) || void 0 === aX ? void 0 : aX.projectionMatrix) && void 0 !== CX ? CX : XX.Yd.Bx().activeCamera.getProjectionMatrix().m;
      return VX(AX * LX[0], iX * LX[5])
    }

    function zX(XX, RX) {
      const CX = XX.Yd.Bx(),
        aX = CX.gG(),
        nX = aX.getRenderWidth(),
        AX = aX.getRenderHeight();
      jX.width = nX, jX.height = AX;
      const oX = XX.Yd.HCX(),
        cX = oX ? uX.LXX(oX.eye[0], oX.eye[1], oX.eye[2]) : XX.Yd.camera.globalPosition;
      iX.LXX(cX.x + 10 * RX[0], cX.y + 10 * RX[1], cX.z + 10 * RX[2]);
      const dX = oX ? fX.Matrix.FromArrayToRef(oX.viewProjectionMatrix, 0, QX) : CX.getTransformMatrix();
      return fX.tG.ProjectToRef(iX, bX, dX, jX, LX), LX.z < 0 || LX.z > 1 ? null : (GX.x = LX.x / nX * 100, GX.y = LX.y / AX * 100, GX)
    }

    function WX(XX, RX) {
      return SX(XX, BX(XX, RX))
    }

    function ZX(XX, RX) {
      const CX = zX(XX, BX(XX, RX));
      return CX && {
        x: CX.x,
        y: CX.y
      }
    }

    function JX(XX) {
      var RX, CX;
      return 1 / (null !== (RX = null === (CX = XX.Yd.HCX()) || void 0 === CX ? void 0 : CX.projectionMatrix[0]) && void 0 !== RX ? RX : XX.Yd.Bx().activeCamera.getProjectionMatrix().m[0])
    }

    function pX(XX, RX, CX) {
      const fX = XX.Yd.HCX(),
        aX = fX ? fX.worldMatrix : XX.Yd.Bx().activeCamera.getWorldMatrix().m,
        nX = XX.cP;
      for (let AX = 0; AX < 3; AX++) RX[AX] = aX[12 + AX] + nX[AX], CX[AX] = aX[8 + AX];
      AX().normalize(CX, CX)
    }

    function BX(XX, RX) {
      const CX = XX.cP,
        fX = XX.Yd.HCX(),
        aX = fX ? uX.LXX(fX.eye[0], fX.eye[1], fX.eye[2]) : XX.Yd.camera.globalPosition;
      return PX[0] = RX[0] - CX[0] - aX.x, PX[1] = RX[1] - CX[1] - aX.y, PX[2] = RX[2] - CX[2] - aX.z, AX().normalize(PX, PX), PX
    }

    function VX(XX, RX) {
      return (0, oX.g)(XX, RX, oX.e, (0, oX.n)())
    }
  },
  40639: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX
    });
    var fX = CX(27),
      aX = CX(1385),
      nX = CX(2536);
    const AX = "Reconnecting";
    class oX {
      constructor(XX) {
        this.hooks = XX, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = XX => {
          XX.persisted || this.leave()
        }, this.controller = new nX.h((RX => XX.reconnect(RX)), {
          isSessionLive: () => !this.ended && XX.isLive(),
          onPhaseChanged: XX => {
            this.onPhaseChanged(XX)
          },
          onReconnected: RX => {
            XX.onReconnected(RX)
          },
          onGaveUp: RX => {
            !this.ended && XX.isLive() && XX.onGaveUp(this.sessionBased, RX)
          }
        })
      }
      onInitialInfo(XX, RX) {
        this.graceMs = XX, this.sessionBased = RX
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(XX) {
        this.ended || this.controller.onConnectionLost(XX, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const XX = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          RX = this.controller.heldToken;
        this.end(), XX && "" !== RX && this.hooks.releaseSeat(RX)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(XX) {
        const RX = (0, nX.y)(XX);
        RX !== this.stopped && (this.stopped = RX, this.hooks.freeze(RX));
        const CX = "frozen" === XX || "resuming" === XX && this.frozen;
        CX && !this.frozen ? (0, aX.q)(AX, {
          overridesPause: !0
        }) : !CX && this.frozen && (0, aX.o)(AX), this.frozen = CX, this.setListening("connected" !== XX), fX.j.ed(nX.v, CX ? "frozen" : XX)
      }
      setListening(XX) {
        XX !== this.listening && (this.listening = XX, XX ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  40647: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    class fX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = XX, this.now = RX, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          const XX = this.now(),
            RX = XX - this.lastCheckAt <= 2e3;
          this.lastCheckAt = XX;
          const CX = "visible" === document.visibilityState;
          !CX || RX && this.wasVisible || (this.resumedAt = XX), this.wasVisible = CX, CX && XX - this.lastHeardAt > 12e3 && XX - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = RX(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  40580: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => hX
    });
    var fX = CX(210),
      aX = CX(408),
      nX = CX.n(aX),
      AX = CX(37837),
      oX = CX(37839),
      iX = CX(2458);
    const LX = fX.d.Nb * fX.d.playerEyeToHeightRatio,
      cX = 250,
      dX = 1.1,
      hX = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(XX, RX) {
          this.entities.set(XX, RX)
        }
        update(XX, RX) {
          const CX = this.entities.get(XX);
          this.entities.set(XX, RX);
          const fX = this.playing.get(XX);
          fX && (CX && CX.soundName === RX.soundName ? (fX.sound.setRelativeVolume(RX.volume), fX.sound.rate(RX.rate), fX.sound.setPannerAttr({
            refDistance: RX.refDistance
          })) : this.stopEntity(XX))
        }
        remove(XX) {
          this.stopEntity(XX), this.entities.delete(XX)
        }
        Id(XX) {
          this.msSinceLastScan += XX, this.msSinceLastScan < cX || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(XX) {
          const RX = this.playing.get(XX);
          RX && (RX.sound.stop(), this.playing.delete(XX))
        }
        startEntity(XX, RX, CX) {
          const fX = (0, oX.f)(RX.soundName);
          if (!fX) return console.error(`AudioEntityManager: no sound found for "${RX.soundName}", dropping audio entity ${XX}`), void this.remove(XX);
          const aX = AX.d.play(fX, RX.volume, CX, RX.maxHearDist, RX.refDistance, !0);
          aX.rate(RX.rate), this.playing.set(XX, {
            sound: aX,
            lastPos: nX().clone(CX)
          })
        }
        scan() {
          const XX = (0, iX.f)();
          if (!XX) return;
          const RX = XX.PJ.iW(XX.kF);
          if (RX)
            for (const [CX, fX] of this.entities) {
              if (!XX.PJ.RRX(CX, "position")) continue;
              const aX = XX.PJ.iW(CX),
                AX = nX().sqrDist(RX, aX),
                oX = this.playing.get(CX);
              if (oX) {
                const XX = fX.maxHearDist * dX;
                AX > XX * XX ? this.stopEntity(CX) : nX().equals(aX, oX.lastPos) || (oX.sound.setPosition([aX[0], aX[1] + LX, aX[2]]), nX().copy(oX.lastPos, aX))
              } else AX <= fX.maxHearDist * fX.maxHearDist && this.startEntity(CX, fX, aX)
            }
        }
      }
  },
  40659: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => LX,
      d: () => cX
    });
    var fX = CX(1897),
      aX = CX(210),
      nX = CX(1864),
      AX = CX(1989),
      oX = CX(1288),
      iX = CX(1216);
    async function LX(XX, RX) {
      return function(XX) {
        return "object" === typeof XX && null !== XX && XX.code === aX.c.VpnIp.code
      }(RX) && function(XX) {
        return nX.e.supports("appCheck") && XX.isLoggedIn() && !XX.hasTriedAppAttestation()
      }(XX) && await async function(XX) {
        try {
          const {
            token: RX
          } = await (0, AX.e)(), {
            "3PSIDMCPP": CX
          } = await (0, iX.postJsonWithMetricsCookiesAndJsonResponse)(`${oX.clientSideServerUrls.indexUrl}/index/app-attestation`, {
            appCheckToken: RX
          }, {
            retries: 0
          }, XX.getMetricsCookies());
          return XX.setAppAttestedAuthJwt(CX), !0
        } catch (RX) {
          return RX instanceof fX.c && "failed" === RX.code ? (console.warn("The app couldn't get an App Check token:", RX), XX.markAppAttestationTried()) : console.error("Failed to attest the app:", RX), !1
        }
      }(XX)
    }
    async function cX(XX, RX) {
      try {
        return await RX()
      } catch (CX) {
        if (!await LX(XX, CX)) throw CX
      }
      return RX()
    }
  },
  40654: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => hX,
      f: () => cX
    });
    var fX = CX(210),
      aX = CX(2024),
      nX = CX(1298),
      AX = CX(10144);
    const oX = [250, 500, 1e3, 2e3, 1250],
      iX = 406;

    function LX(XX) {
      if ("object" !== typeof XX || null === XX) return !1;
      const {
        code: RX,
        message: CX
      } = XX, aX = fX.c.duplicateLobbyNameError;
      return (RX === aX.code || RX === iX) && (CX === aX.text || CX === aX.text + fX.j)
    }
    async function cX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX.e;
      for (let aX = 0;; aX++) {
        let AX;
        (0, nX.s)(RX);
        try {
          return await XX()
        } catch (fX) {
          if (AX = oX[aX], void 0 === AX || !LX(fX)) throw fX
        }
        await CX(AX, RX)
      }
    }
    const dX = new Set([fX.c.duplicateLobbyNameError.code, fX.c.lobbyCantBeCreated.code, fX.c.roomDisposedEarlyError.code, fX.c.roomDisposedLateError.code, fX.c.serverRoomLimitReached.code]);

    function hX(XX) {
      if (LX(XX)) return !0;
      const RX = (0, AX.f)(XX);
      return "number" === typeof RX && dX.has(RX)
    }
  },
  40634: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      d: () => aX
    });
    var fX = CX(27);

    function aX(XX) {
      return "refetchCode" === XX || "devDownloadJson" === XX || XX.startsWith("Plugin")
    }

    function nX(XX, RX) {
      "refetchCode" !== XX ? "Plugin|MobAiPlugin|ShowPetUi" !== XX ? Promise.all([CX.e(128), CX.e(129), CX.e(118), CX.e(120), CX.e(248)]).then((() => CX(54128))).then((CX => {
        let {
          runClientGameMessage: fX
        } = CX;
        fX(XX, RX)
      })).catch((RX => {
        console.error(`Game message ${XX} failed`, RX)
      })) : fX.j.ed("showPetUi", RX) : fX.j.ed("refetchCode")
    }
  },
  40664: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX
    });
    var fX = CX(10144),
      aX = CX(38010),
      nX = CX(40673);
    const AX = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      oX = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function iX(XX, RX) {
      if (XX instanceof aX.g) return {
        at: AX[RX],
        code: 0
      };
      const CX = (0, fX.f)(XX),
        iX = "number" === typeof CX ? CX : 0;
      return null !== (0, nX.d)(iX).name ? {
        at: "refused",
        code: iX
      } : {
        at: oX[RX],
        code: iX
      }
    }
  },
  10144: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      f: () => AX,
      g: () => oX,
      k: () => LX,
      m: () => iX
    });
    var fX = CX(210),
      aX = CX(5316);

    function nX(XX) {
      return AX(XX) === fX.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function AX(XX) {
      return "object" === typeof XX && null !== XX ? XX.code : void 0
    }

    function oX(XX) {
      var RX;
      return null !== (RX = Object.keys(aX.b).find((RX => aX.b[RX] === XX))) && void 0 !== RX ? RX : null
    }

    function iX(XX) {
      return "notWhitelisted" === XX ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LX = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10136: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX,
      h: () => iX
    });
    var fX = CX(395);

    function aX(XX) {
      if (!XX.startsWith("{")) return XX;
      let RX;
      try {
        RX = JSON.parse(XX)
      } catch {
        return XX
      }
      return function(XX) {
        if (null === (0, fX.nf)(XX)) return !1;
        const {
          params: RX
        } = XX;
        return void 0 === RX || "object" === typeof RX && null !== RX && Object.values(RX).every((XX => "string" === typeof XX))
      }(RX) ? RX : XX
    }
    var nX = CX(1275),
      AX = CX(1335);

    function oX(XX) {
      return (0, nX.z)(AX.d.get().getCurrentLanguageCode(), XX.translationKey, XX.params)
    }

    function iX(XX) {
      const RX = aX(XX);
      return "string" === typeof RX ? RX : oX(RX)
    }

    function LX(XX) {
      const RX = aX(XX);
      return "string" === typeof RX ? RX : oX({
        translationKey: "moderation:kicked",
        params: {
          reason: oX(RX)
        }
      })
    }
  },
  40617: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => cX
    });
    var fX = CX(1314),
      aX = CX(1466),
      nX = CX(23),
      AX = CX(1445),
      oX = CX(1459),
      iX = CX(1665),
      LX = CX(37989);

    function cX(XX) {
      let {
        hn: RX,
        Pn: CX
      } = XX;
      const cX = null !== RX && void 0 !== RX ? RX : (0, oX.b)().gameNameWithVariation;
      (0, fX.C)(cX) && ((0, LX.j)(), (0, AX.cb)((() => {
        console.log("Received matchmaking order from game server to game", RX), (0, nX.k)("inGameReplay"), (0, iX.navigatePreserveSearch)((0, aX.b)(cX, null !== CX && void 0 !== CX ? CX : void 0))
      }), "video_start"))
    }
  },
  40612: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => cX,
      e: () => iX,
      f: () => LX,
      h: () => dX
    });
    var fX = CX(2140),
      aX = CX(27),
      nX = CX(1503),
      AX = CX(1344);
    const oX = new Map;

    function iX(XX, RX) {
      aX.j.ed("newUiRequest", {
        id: XX,
        clientParameters: RX
      }, !0)
    }

    function LX(XX) {
      aX.j.ed("removeUiRequest", XX, !0);
      const RX = oX.get(XX);
      RX && (RX.tearDownNotification(), oX.delete(XX))
    }

    function cX() {
      aX.j.ed("clearUiRequests");
      for (const XX of oX.values()) XX.tearDownNotification();
      oX.clear()
    }

    function dX(XX, RX, CX, aX) {
      const iX = "string" === typeof RX ? {
          translationKey: RX
        } : RX,
        LX = nX.NotificationProvider.showPromptPopup({
          title: iX.translationKey,
          textOpts: {
            title: (0, AX.h)(iX.params, fX.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: CX,
          unlockPointerKey: "uiRequestPopup"
        });
      oX.set(XX, LX), LX.getResult().then((RX => {
        oX.delete(XX), "notificationTornDown" !== RX && aX(RX)
      }))
    }
  },
  40689: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => PX,
      h: () => hX
    });
    const fX = "ue:",
      aX = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      nX = "[A-Za-z0-9]{1,24}",
      AX = 15,
      oX = new RegExp(`^${nX}$`);
    new RegExp(`^${fX}(${[...aX,"other"].join("|")}):(?:n|k(${nX})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function iX(XX, RX, CX, nX, iX) {
      const LX = "string" === typeof XX && aX.includes(XX) ? XX : "other";
      let cX = "n";
      return "string" === typeof RX ? cX = oX.test(RX) ? `k${RX}` : "n" : "number" === typeof CX && Number.isInteger(CX) && CX >= 0 && CX <= AX && (cX = `b${CX}`), `${fX}${LX}:${cX}:${nX?1:0}${iX?1:0}`
    }
    var LX = CX(1851),
      cX = CX(1931);
    let dX = null;

    function hX(XX) {
      const RX = XX instanceof Element && XX !== document.body && XX !== document.documentElement && !(0, LX.m)(XX) && !XX.closest("#root");
      return {
        editable: (0, cX.b)(XX),
        outsideView: RX
      }
    }

    function PX(XX) {
      return dX ??= function(XX) {
        try {
          const {
            editable: RX,
            outsideView: CX
          } = hX(XX.target), fX = XX;
          return iX(XX.type, fX.code, fX.button, RX, CX)
        } catch {
          return iX(null, null, null, !1, !1)
        }
      }(XX), dX
    }
  },
  40673: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      d: () => iX,
      h: () => AX,
      l: () => aX
    });
    var fX = CX(210);

    function aX(XX) {
      const RX = XX.endsWith(fX.j);
      return {
        text: (RX ? XX.slice(0, -fX.j.length) : XX) || null,
        dropsCache: RX
      }
    }
    const nX = "Either your internet isn't working or this is a bug.";

    function AX(XX, RX) {
      const CX = iX(XX);
      return null !== CX.name && "" === fX.c[CX.name].text && null !== RX ? RX : CX.reason
    }
    const oX = "You were removed from the game.";

    function iX(XX) {
      var RX;
      let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const aX = null !== (RX = Object.keys(fX.c).find((RX => fX.c[RX].code === XX))) && void 0 !== RX ? RX : null;
      if (null === aX) return {
        code: XX,
        name: aX,
        reason: null !== CX && void 0 !== CX ? CX : `${nX}\nCode: ${XX}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: AX,
        canReconnect: iX = !1
      } = fX.c[aX], LX = XX === fX.c.outdatedVersion.code || XX === fX.c.loadRecaptchaError.code;
      return {
        code: XX,
        name: aX,
        reason: "" !== AX ? AX : null !== CX && void 0 !== CX ? CX : XX === fX.c.gameOrPluginKick.code ? oX : `Code: ${XX}`,
        canReconnect: iX,
        automaticallyReconnect: XX === fX.c.customGameUpdated.code || XX === fX.c.duplicateLobbyNameError.code,
        requiresRefresh: LX
      }
    }
  },
  40605: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    class fX {
      constructor() {
        this.members = new Map
      }
      apply(XX) {
        const RX = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const fX of XX.za) {
          let XX = this.members.get(fX.Wa);
          if (XX || (XX = {
              name: null,
              settings: {}
            }, this.members.set(fX.Wa, XX), RX.added.push(fX.Wa)), null !== fX.Ja && (XX.name = fX.Ja), null !== fX.pa || fX.Ba.length > 0) {
            const CX = null === fX.pa ? {} : JSON.parse(fX.pa);
            Object.assign(XX.settings, CX);
            for (const RX of fX.Ba) delete XX.settings[RX], CX[RX] = void 0;
            RX.settingChanges.push({
              playerId: fX.Wa,
              settings: CX
            })
          }
        }
        for (const fX of XX.Va) {
          const XX = this.members.get(fX);
          var CX;
          if (XX) this.members.delete(fX), RX.removed.push({
            playerId: fX,
            name: null !== (CX = XX.name) && void 0 !== CX ? CX : void 0
          })
        }
        return RX
      }
      has(XX) {
        return this.members.has(XX)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(XX) {
        var RX, CX;
        return null !== (RX = null === (CX = this.members.get(XX)) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : void 0
      }
      getSettings(XX) {
        var RX;
        return null === (RX = this.members.get(XX)) || void 0 === RX ? void 0 : RX.settings
      }
      getSetting(XX, RX) {
        var CX;
        return null === (CX = this.members.get(XX)) || void 0 === CX ? void 0 : CX.settings[RX]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  40636: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      e: () => aX
    });
    const fX = ["description", "label"];

    function aX(XX) {
      const RX = XX.type;
      return {
        type: RX,
        params: XX[RX]
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);