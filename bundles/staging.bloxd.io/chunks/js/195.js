export const id = 195;
export const ids = [195];
export const modules = {
  43116: (ee, Qe, je) => {
    function le(ee) {
      return !(!ee.lobbyLeaderboardInfo && !ee.lobbyManage)
    }
    je.d(Qe, {
      d: () => le
    })
  },
  43047: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(28),
      Me = je(2407);

    function ae(ee) {
      let {
        taskId: Qe,
        progress: je
      } = ee;
      const le = Me.e.get("_tasks");
      null !== le && void 0 !== le && le[Qe] && Me.e.apply({
        _tasks: {
          ...le,
          [Qe]: {
            ...le[Qe],
            progress: je
          }
        }
      })
    }
    le.i.subscribe("clientTaskProgress", (ee => {
      ae(ee)
    }))
  },
  42988: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Mj,
      i: () => jj,
      l: () => lj
    });
    var le = je(2960),
      Me = je(713),
      ae = je(862),
      Re = je(742),
      ne = je(42),
      Ye = je(2981),
      re = je(3077),
      oe = je(3054),
      Ke = je(430);
    const ie = new WeakMap;
    class Ae {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          BAe: !0
        };
        this.callbacks = Qe, this.options = je, this.Vae = void 0, this.sessionId = void 0, this.jF = [], this.zAe = !1, this.sw = !1, this.LAe = void 0, this.xG = 0, this.LO = 0, this.TAe = (ee, Qe) => {
          if (this.sw) return;
          const je = Number(ee);
          this.zAe ? this.UAe(je, Qe) : this.jF.push({
            id: je,
            payload: Qe
          })
        }, this.dispose = () => {
          this.sw || (this.sw = !0, ie.delete(this), this.jF.length = 0, this.LAe())
        }, this.Vae = ee, this.sessionId = ee.sessionId, ie.set(this, []), this.LAe = this.qAe()
      }
      JAe(ee) {
        this.LAe(), this.Vae = ee, this.sessionId = ee.sessionId, this.xG = 0, this.LO = 0, this.LAe = this.qAe()
      }
      get WG() {
        return this.LO
      }
      qAe() {
        const ee = this.Vae.uN("*", this.TAe);
        return this.options.BAe && this.Vae.rG(this.dispose), ee
      }
      UAe(ee, Qe) {
        try {
          (0, re.sc)(ee) && (Qe = (0, re.b)(ee, oe.AK.from(Qe)));
          const je = ie.get(this)[ee];
          if ("function" !== typeof je) {
            if (this.callbacks.WAe) return void this.callbacks.WAe(ee, Qe);
            throw new Error(`No onMessage handler registered for message id ${ee}`)
          }
          je(Qe)
        } catch (je) {
          this.callbacks.CAe(`Error in onMessage ${ee} with payload ${JSON.stringify(Qe)}`, je)
        } finally {
          this.xG++
        }
      }
      yAe() {
        for (const {
            id: ee,
            payload: Qe
          }
          of this.jF) {
          if (this.sw) break;
          this.UAe(ee, Qe)
        }
        this.jF.length = 0
      }
      mq() {
        return this.sw
      }
      IAe() {
        if (this.zAe || this.sw) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          uN: (ee, Qe) => {
            if (this.zAe || this.sw) throw new Error("Trying to call onMessage after registration finished");
            this.uN(ee, Qe)
          },
          finishRegistration: () => {
            if (this.sw) throw new Error("Cannot finish message registration after disposal");
            this.zAe = !0, this.yAe()
          }
        }
      }
      uN(ee, Qe) {
        var je, le;
        null === (je = (le = this.callbacks).HAe) || void 0 === je || je.call(le);
        const Me = ie.get(this);
        for (; ee > Me.length;) Me[Me.length] = null;
        Me[ee] = Qe
      }
      send(ee, Qe) {
        this.sAe(), (0, Ke.B)(Qe) ? this.Vae.uF(ee, Qe) : this.Vae.send(ee, Qe)
      }
      sAe() {
        var ee, Qe;
        (this.LO++, 5 === we++) && (!1 !== (null === (ee = (Qe = this.callbacks).HAe) || void 0 === ee ? void 0 : ee.call(Qe)) && (we = 0))
      }
      ZN() {
        this.dispose(), this.Vae.ZN()
      }
      leave() {
        this.dispose(), this.Vae.leave()
      }
    }
    let we = 0;
    var fe = je(2984);
    class Ne extends Ae {
      constructor(ee) {
        super(ee, {
          HAe: () => ((0, ne.p)(!0) && (0, le.hG)(), !ne.l),
          CAe: (ee, Qe) => {
            var je;
            null === (je = (0, Ye.i)()) || void 0 === je || je.xf(ee, Qe)
          }
        }, {
          BAe: !1
        }), (0, fe.g)(ee)
      }
      lF(ee, Qe) {
        return !!(0, fe.n)((0, fe.d)(), this.Vae, ee, Qe) && (this.sAe(), !0)
      }
      JAe(ee) {
        this.bAe(), super.JAe(ee), (0, fe.g)(ee)
      }
      ZN() {
        super.ZN(), this.bAe()
      }
      bAe() {
        this.Vae.Rp.vK.Qk = void 0
      }
    }
    var Pe = je(28),
      me = je(2407),
      pe = je(2119),
      ce = je(40171),
      ve = je(42995),
      Se = je(41902),
      he = je(41679),
      Ge = je(735),
      Fe = je(42292);

    function ge(ee, Qe, je) {
      const le = function(ee) {
          const Qe = new Int32Array(ee.length * Fe.e);
          return ee.forEach(((ee, je) => {
            const le = je * Fe.e;
            if (4 === ee.length) {
              const [je, Me, ae, Re] = ee;
              Qe.set([je, Me, ae, je, Me, ae, Re], le)
            } else {
              const [je, Me, ae, Re, ne, Ye, re] = ee;
              Qe.set([je, ae, ne, Me, Re, Ye, re], le)
            }
          })), Qe
        }(je),
        Me = (Qe, je, le, Me) => {
          ee.setBlockNoMulti(Qe, je, le, Me, !0)
        };
      ee.client.gameRecorder.isCapturing() ? (0, Fe.lb)(le, (0, Fe.hb)(le), Me) : ee.xi.dK.gJ(le, {
        o9: Me,
        isHookId: Qe => ee.blockChangeHasHooks(Qe),
        watched: () => function(ee, Qe, je) {
          const le = [],
            Me = (ee, Qe, je) => {
              le.push(ee, Qe, je)
            },
            ae = new Set;
          for (let Re = 0; Re < je.length; Re += Fe.e)
            for (let Qe = (0, Ge.T)(je[Re]); Qe <= (0, Ge.T)(je[Re + 3]); Qe++)
              for (let le = (0, Ge.T)(je[Re + 1]); le <= (0, Ge.T)(je[Re + 4]); le++)
                for (let ne = (0, Ge.T)(je[Re + 2]); ne <= (0, Ge.T)(je[Re + 5]); ne++) {
                  const je = `${Qe}|${le}|${ne}`;
                  ae.has(je) || (ae.add(je), ee.blockDataOwner.forEachDataCell(Qe, le, ne, Me))
                }
          return Qe.forEachCell(Me), Int32Array.from(le)
        }(ee, Qe, le)
      }), ee.xi.xle()
    }

    function te(ee) {
      ee.Cae = new Set, ee.Hae = new Set, ee.yae = new Set, ee.sae = new Set, ee.Iae = [], ee.dae = [], ee.q_ = new Set, ee.sQ = [], ee.y_ = []
    }
    class Be {
      constructor(ee) {
        this.xi = ee
      }
      register(ee) {
        const Qe = this.xi,
          je = (0, Ye.e)();
        ee.uN(re.Q, (ee => {
          Qe.dK.Cae.add(ee), Qe.dK.Hae.delete(ee)
        })), ee.uN(re.Z, (ee => {
          Qe.dK.Hae.add(ee), Qe.dK.Cae.delete(ee)
        })), ee.uN(re.oe, (ee => {
          Qe.dK.Hae.delete(ee), Qe.dK.Cae.delete(ee)
        })), ee.uN(re.W, (ee => {
          Qe.dK.yae.add(ee), Qe.dK.sae.delete(ee)
        })), ee.uN(re.db, (ee => {
          Qe.dK.sae.add(ee), Qe.dK.yae.delete(ee)
        })), ee.uN(re.ue, (ee => {
          Qe.dK.sae.delete(ee), Qe.dK.yae.delete(ee)
        })), ee.uN(re.S, (ee => {
          (0, Ke.ib)(ee, Qe.dK.dae), (0, Ke.ib)(ee, Qe.dK.Iae), Qe.dK.Iae.push(ee)
        })), ee.uN(re.$, (ee => {
          (0, Ke.ib)(ee, Qe.dK.Iae), (0, Ke.ib)(ee, Qe.dK.dae), Qe.dK.dae.push(ee)
        })), ee.uN(re.qe, (ee => {
          (0, Ke.ib)(ee, Qe.dK.Iae), (0, Ke.ib)(ee, Qe.dK.dae)
        })), ee.uN(re.Tf, (ee => {
          let {
            OQ: je,
            xQ: le
          } = ee;
          le ? Qe.dK.q_.delete(je) : Qe.dK.q_.add(je)
        })), ee.uN(re.Pf, (ee => {
          let {
            sQ: le,
            bQ: Me
          } = ee;
          je.updateWalkThroughRect(Qe.TE, le, Me)
        })), (0, le.onGameResetOnce)((() => {
          te(Qe.dK)
        })), ee.uN(re.mc, (ee => {
          Se.c.applyServerUpdate(ee)
        })), ee.uN(re.ib, (ee => {
          je.applyServerBlocks((() => {
            ! function(ee, Qe) {
              for (const {
                  ma: je,
                  pa: le
                }
                of Qe) {
                const Qe = he.d[le];
                if (Qe) {
                  const {
                    compX: le,
                    compY: Me,
                    compZ: ae,
                    mainMultiblock: Re
                  } = Qe;
                  ee.eP(je[0] - le, je[1] - Me, je[2] - ae, Re)
                }
              }
              for (const {
                  ma: je,
                  pa: le,
                  ca: Me
                }
                of Qe) ee.setBlockNoMulti(je[0], je[1], je[2], le, !0), ee.blockDataOwner.setBlockData(je[0], je[1], je[2], null === Me ? void 0 : JSON.parse(Me)), ee.blockAdded(je[0], je[1], je[2], le)
            }(je, ee)
          })), Pe.i.iK("changeBlockFail", ee), Pe.i.iK("blockChangeRefused"), je.client.triggerGameCallback("onChangeBlockFail", ee), Pe.i.iK("EditBoard", {
            pos: null
          }), Pe.i.iK("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const Me = ee => {
          je.applyServerBlocks((() => {
            ge(je, Se.c, ee)
          }))
        };
        ee.uN(re.Mb, Me), ee.uN(re.bc, Me), ee.uN(re.Ff, (ee => {
          let {
            ee: Qe,
            Qe: le
          } = ee;
          if (je.mee(Qe[0], Qe[1], Qe[2])) {
            const ee = (0, Ye.e)().Dp(Qe[0], Qe[1], Qe[2]);
            (0, Ye.e)().updateMailboxContents(Qe[0], Qe[1], Qe[2], ee, le)
          }
        })), ee.uN(re.Me, (ee => {
          let {
            pos: Qe,
            data: le
          } = ee;
          je.blockDataOwner.setBlockData(Qe[0], Qe[1], Qe[2], le), je.blockAdded(Qe[0], Qe[1], Qe[2], je.Dp(Qe[0], Qe[1], Qe[2]))
        }))
      }
    }
    var ze = je(40978),
      Le = je(39995),
      Te = je(11042),
      Ue = je(41931),
      qe = je(41802),
      Je = je(41955);
    class We {
      constructor(ee, Qe) {
        this.xi = ee, this.setUpQueuedEntity = Qe
      }
      register(ee) {
        const Qe = this.xi,
          je = (0, Ye.e)();
        ee.uN(re.P, (ee => {
          let {
            cQ: Qe,
            vQ: je
          } = ee;
          this.setUpQueuedEntity(Qe), Qe = (0, Le.c)(Qe), (0, Ye.e)().client.gameRecorder.recordBulletShot(Qe, je), Pe.i.iK(`bulletShot|${Qe}`, {
            bulletDirections: je
          })
        })), ee.uN(re.oc, (ee => {
          let {
            nQ: Qe,
            YQ: je
          } = ee;
          Pe.i.iK("damagedByOtherPlayer", {
            nQ: Qe,
            direction: je
          }, !0)
        })), ee.uN(re.Id, (ee => {
          Pe.i.iK("playerKilled", ee, !0), (0, Le.k)(ee.killerEId) && !(0, Le.k)(ee.deadEId) && Pe.i.iK("sessionReplayPlayerKill", {
            killstreak: ee.killstreak
          }), (0, Ye.e)().client.gameRecorder.recordPlayerKilled(ee.deadEId, ee.killerEId, ee.withItem, ee.killstreak)
        })), ee.uN(re.Tb, (ee => {
          Pe.i.iK("customKillfeed", ee, !0), (0, Ye.e)().client.gameRecorder.recordCustomKillfeed(ee.killer, ee.victim, ee.withItem)
        })), ee.uN(re.Wd, (ee => {
          let {
            lQ: je,
            MQ: le
          } = ee;
          this.setUpQueuedEntity(je);
          const Me = Qe.qL.wae(je);
          null !== Me && void 0 !== Me && Me.isGun() && Me.reload(Date.now(), le)
        })), ee.uN(re.Ge, (ee => {
          let {
            dQ: je,
            kQ: le
          } = ee;
          const Me = le ? (0, Je.i)(Qe, le) : void 0;
          Pe.i.iK("sendHitmarker", {
            dQ: je,
            screenPos: Me
          }, !0)
        })), ee.uN(re.Rc, (ee => {
          let {
            oa: le,
            Ka: Me,
            Aa: ae,
            wa: Re,
            fa: ne,
            Na: Ye,
            Pa: re
          } = ee;
          this.setUpQueuedEntity(le), le = (0, Le.c)(le);
          const oe = Qe.qL.nae(le);
          if (oe && (oe.lastHurtTime = performance.now()), (0, Ue.playRigHurt)(Qe, le, Ye), Pe.i.iK("lifeformHurt", {
              eId: le,
              Pa: re
            }), Me) {
            const ee = (0, Je.i)(Qe, Me.kQ);
            Pe.i.iK("yourAttackHit", {
              dQ: Re,
              screenPos: ee,
              hitSelf: le === Qe.TE
            })
          }
          le === Qe.TE && (je.shakePlayerCamera(le, ne / 40, 200), Pe.i.iK("closeShopOnDamaged", null)), (0, Te.d)(le, Le.k) && Pe.i.iK("damagedByOtherPlayer", {
            nQ: null,
            direction: Ye,
            fa: ne
          }, !0);
          const Ke = Qe.qL.nG(le);
          if (Ke && (ae || Re)) {
            const ee = [Ke[0], Ke[1] + 1, Ke[2]];
            ae && (0, qe.o)(Qe, qe.F, ee, 15), Re && (0, qe.o)(Qe, qe.u, ee, 10)
          }
        })), ee.uN(re.Pc, (ee => {
          let {
            Cj: je,
            yj: le,
            Ij: Me
          } = ee;
          (0, ze.c)(Qe).setHealthFrac((0, Le.c)(je), Me), Pe.i.iK("lifeformHealthChanged", {
            eId: (0, Le.c)(je),
            yj: le,
            Ij: Me
          })
        })), ee.uN(re.J, (ee => {
          let {
            mQ: je,
            pQ: le
          } = ee;
          (0, Ye.e)().playerAttacked(Qe.TE, je, le)
        })), ee.uN(re.pb, (() => {
          const ee = Qe.qL.wae(Qe.TE);
          null !== ee && void 0 !== ee && ee.isChargeable() && ee.finishCharging(!1, Date.now())
        })), ee.uN(re.Zb, (ee => {
          let {
            DQ: Qe,
            ej: je,
            Qj: le,
            jj: Me,
            lj: ae,
            Mj: Re
          } = ee;
          Qe = (0, Le.c)(Qe), (0, Ye.e)().client.updateEffect(Qe, je, {
            displayName: le,
            icon: Me,
            duration: ae,
            level: Re
          })
        })), ee.uN(re.Zd, (ee => {
          let {
            DQ: Qe,
            ej: je
          } = ee;
          Qe = (0, Le.c)(Qe), (0, Ye.e)().client.removeEffect(Qe, je)
        })), ee.uN(re.yf, (ee => {
          Pe.i.iK("ttbEffectMultiplier", ee)
        }))
      }
    }
    var Ce = je(43010),
      ye = je(40971),
      Ie = je(3583),
      He = je(41962),
      se = je(39972),
      be = je(39981),
      de = je(40886),
      ke = je(41004),
      Oe = je(41970),
      Xe = je(43014);
    class xe {
      constructor(ee, Qe) {
        this.xi = ee, this.setUpQueuedEntity = Qe
      }
      register(ee) {
        const Qe = this.xi,
          je = (0, Ye.e)();
        ee.uN(re.bd, (ee => {
          let {
            eId: je,
            settings: le
          } = ee;
          (0, ke.d)(je);
          for (const Qe in le)(0, ke.c)(je, Qe, le[Qe]);
          if ("canSee" in le && Qe.qL.aMe(je, "hidingMeshManager")) {
            const ee = Qe.qL.getState(je, "hidingMeshManager");
            ee.canSee = (0, Oe.e)("canSee", le.canSee), ee._forceUpdate = !0
          }
        })), ee.uN(re.E, (ee => {
          let {
            Ne: je,
            Pe: le,
            animationScript: Me,
            pe: ae,
            ce: Re,
            Se: ne,
            he: re
          } = ee;
          je = (0, Le.c)(je);
          const oe = null === Me && null !== ne ? (0, Ce.g)(ne, re) : Me;
          (0, Ye.e)().client.gameRecorder.recordAnimateEntity(je, le, oe, ae, Re), (0, ze.c)(Qe).animations.animateEntity(je, le, Me, ae, Re, ne, re), null !== Me || je === Qe.TE && le === ye.f.Emote && (0, Ye.e)().client.cameraController.endTemporaryThirdPerson()
        })), ee.uN(re.Fe, (ee => {
          (0, Xe.c)(ee)
        })), ee.uN(re.Gd, (ee => {
          for (const Qe of ee)(0, He.w)(Qe);
          Pe.i.iK("playerCosmeticsUpdated", ee, !0)
        })), ee.uN(re.I, (ee => {
          for (const je of ee)(0, de.g)(Qe, je)
        })), ee.uN(re.dd, (ee => {
          (0, qe.r)(Qe, (0, Ke.t)(ee))
        })), ee.uN(re.gd, (ee => {
          Ie.d[ee.aQ] ? (0, qe.r)(Qe, {
            ...Ie.d[ee.aQ],
            pos1: ee.pos1,
            pos2: ee.pos2
          }) : console.error(`Unknown preset id: ${ee.aQ}`)
        })), ee.uN(re.Cd, (ee => {
          var Qe, je;
          let {
            BQ: le,
            zQ: Me,
            LQ: ae,
            TQ: Re
          } = ee, {
            qQ: ne,
            JQ: re
          } = null !== Re && void 0 !== Re ? Re : {};
          const {
            UQ: oe
          } = null !== Re && void 0 !== Re ? Re : {};
          ne = null !== (Qe = ne) && void 0 !== Qe ? Qe : void 0, re = null !== (je = re) && void 0 !== je ? je : void 0, "string" === typeof oe && this.setUpQueuedEntity(oe), (0, Ye.e)().client.gameRecorder.recordPlaySound(le, Me, ae, Re), se.e.play((0, be.f)(le), Me, oe, ne, re).rate(ae)
        })), ee.uN(re.Jf, (ee => {
          for (const Qe in ee) {
            const le = ee[Qe];
            for (const ee in le) je.client.meshCreator.handleParticleSystemUpdate(Qe, ee, le[ee])
          }
        }))
      }
    }
    var Ee = je(41656),
      Ve = je(41601);
    class ue {
      constructor(ee) {
        this.xi = ee
      }
      register(ee) {
        const Qe = this.xi,
          je = (0, Ye.e)();

        function le() {
          return Qe.qL.OMe(Qe.TE)
        }
        ee.uN(re.Bc, (ee => {
          let {
            aj: je,
            Rj: le,
            nj: Me,
            Yj: ae,
            rj: Re,
            oj: ne,
            Kj: Ye,
            ij: re,
            Aj: oe
          } = ee;
          if (!Qe.qL.aMe(je, "itemState")) return void(0, Ee.j)(Qe, je, [Re, ne, Ye], le, {
            amount: Me,
            attributes: JSON.parse(ae),
            ij: re,
            size: oe
          });
          const Ke = Qe.qL.getState(je, "itemState");
          Ke.amount = Me, Ke.ij = re, Ke.creationTime = Date.now(), (0, Ve.setServerPosition)(Qe.qL.getState(je, "smoothToServerPos"), Re, ne, Ye)
        })), ee.uN(re.gb, (ee => {
          (0, ze.c)(Qe).setCantPickUp(ee, !0), Qe.qL.aMe(ee, "itemState") && (Qe.qL.getState(ee, "itemState").ij = !0)
        })), ee.uN(re.ke, (ee => {
          (0, ze.c)(Qe).setCantPickUp(ee, !1), Qe.qL.aMe(ee, "itemState") && (Qe.qL.getState(ee, "itemState").ij = !1)
        })), ee.uN(re.wd, (ee => {
          let {
            pickUpItems: Qe,
            pickUpAckSeq: je
          } = ee;
          for (const {
              name: Me,
              amount: ae,
              attributes: Re
            }
            of Qe) le().pickUpItem({
            name: Me,
            amount: ae,
            typeObj: Ee.y[Me],
            attributes: Re
          });
          (0, Ye.e)().client.inventoryPrediction.serverChangeApplied(je)
        })), ee.uN(re._e, (ee => {
          let {
            index: je,
            name: le,
            amount: Me,
            attributes: ae,
            setSlotAckSeq: Re
          } = ee;
          const ne = Qe.qL.XMe(Qe.TE);
          (je < ne.playerInventory.numSlots || ne.Ma || ne.inCreative) && ne.setItemSlot(je, le, Me, ae), (0, Ye.e)().client.inventoryPrediction.serverChangeApplied(Re)
        })), ee.uN(re.xc, (ee => {
          (0, Ye.e)().client.inventoryPrediction.acknowledge(ee)
        })), ee.uN(re.D, (ee => {
          let {
            Oj: Qe,
            Xj: je,
            xj: le,
            Ej: Me
          } = ee;
          (0, Ye.e)().client.itemDropPrediction.onActionItemDrops(Qe, je, le, Me)
        })), ee.uN(re.Hb, (ee => {
          le().clearInventory(), (0, Ye.e)().client.inventoryPrediction.serverChangeApplied(ee)
        })), ee.uN(re.cf, (ee => {
          Pe.i.iK("setSelectedInventorySlotI", ee, !0)
        })), ee.uN(re.yb, (ee => {
          let {
            Ta: je,
            Ua: le,
            qa: Me,
            Ja: ae,
            Wa: Re,
            Ca: ne,
            ya: re,
            Ia: oe
          } = ee;
          const Ke = Qe.qL.XMe(Qe.TE);
          if (ne) {
            const {
              la: ee,
              ra: Qe
            } = oe;
            return (0, Ye.e)().client.inventoryPrediction.wle(Qe, (() => {
              Ke.chestRefreshed(le, Me, ae, re, ee)
            })) && Pe.i.iK("chestToggleFromServer", !1, !0), void Pe.i.iK("chestRefreshedFromServer")
          }(je || Ke.Ma) && (je ? (Ke.chestOpened(le, Me, ae, Re, re), null !== Re && (0, Ye.e)().client.ironChestPasskeyCache.onChestOpened(ae, Re)) : Ke.chestClosed(), Pe.i.iK("chestToggleFromServer", je, !0))
        })), ee.uN(re.Wb, (ee => {
          let {
            craftingRecipeItemName: le,
            recipesForItem: Me
          } = ee;
          le ? je.craftingManager.editRecipesForPlayer(Qe.TE, le, Me) : je.craftingManager.resetAllPlayerRecipes(Qe.TE), Pe.i.iK("craftingRecipesEdited", {
            itemName: le,
            recipesForItem: Me
          })
        })), ee.uN(re.ae, (ee => {
          let {
            FQ: Qe,
            gQ: je,
            tQ: Me
          } = ee;
          le().removeItemName(Qe, je), (0, Ye.e)().client.inventoryPrediction.serverChangeApplied(Me)
        })), ee.uN(re.$d, (ee => {
          let {
            Wj: le
          } = ee;
          je.craftingManager.removeRecipes(Qe.TE, le), Pe.i.iK("craftingRecipesEdited", {
            itemName: le,
            recipesForItem: []
          })
        }))
      }
    }
    var Ze = je(8486),
      De = je(41460),
      eQ = je(458),
      QQ = je.n(eQ),
      jQ = je(6142),
      lQ = je(41527),
      MQ = je(42129),
      aQ = je(41458);
    class RQ {
      constructor(ee, Qe) {
        this.xi = ee, this.setUpQueuedEntity = Qe
      }
      register(ee) {
        const Qe = this.xi,
          je = (0, Ye.e)();
        ee.uN(re.rf, (ee => {
          let {
            tl: je,
            Bl: Me,
            zl: ae,
            Ll: Re
          } = ee;
          const ne = [Me, ae, Re];
          Qe.qL.setPosition(Qe.TE, ne), (0, le.sendColyMessage)(re.eh, {
            oK: je,
            KK: jQ.d
          }), Pe.i.iK("localPlayerTeleported", {
            pos: ne,
            isCorrection: !1
          })
        })), ee.uN(re.rd, (ee => {
          let {
            EQ: Qe,
            VQ: je,
            uQ: le,
            ZQ: Me
          } = ee;
          this.setUpQueuedEntity(Qe);
          const ae = [je, le, Me];
          Pe.i.iK(`otherPlayerTeleported|${Qe}`, {
            pos: ae
          })
        })), ee.uN(re.Md, (ee => {
          let {
            ye: je,
            Ie: Me,
            He: ae,
            se: Re,
            de: ne,
            ke: Ye,
            Oe: oe,
            xe: Ke,
            Xe: ie,
            ue: Ae
          } = ee;
          const we = [Me, ae, Re];
          Qe.qL.setPosition(Qe.TE, we);
          const fe = Qe.qL.vMe(Qe.TE),
            Ne = Qe.qL.k_(Qe.TE);
          QQ().set(Ne.p_, 0, 0, 0), QQ().set(Ne.v_, 0, 0, 0), QQ().set(Ne.TN, ne, Ye, oe), Ne.S_(), fe._flying = null !== Ae, Ae ? (fe.flyAccel.Ze = Ae.Ze, fe.flyAccel.De = Ae.De) : fe.flyAccel.reset(), Ke && fe.movementType === Ze.n.GLIDING && (fe.Ee = Ke.Ee, QQ().copy(fe.Ve, Ke.Ve)), (0, le.sendColyMessage)(re.eh, {
            oK: je,
            KK: jQ.d
          }), Pe.i.iK("localPlayerTeleported", {
            pos: we,
            isCorrection: !0
          })
        })), ee.uN(re.ff, (ee => {
          let {
            vehicleEId: Qe,
            overrides: je
          } = ee;
          (0, Ye.e)().applyRiddenVehicleSettingOverrides(Qe, je)
        })), ee.uN(re.Nf, (ee => {
          let {
            DM: je,
            ea: le,
            Qa: Me
          } = ee;
          const ae = Qe.qL.vMe(Qe.TE).physicsState.type === Ze.r.SLEEPING && je === Ze.r.DEFAULT;
          (0, Ye.e)().updatePositionAndPhysics(Qe.TE, {
            type: je,
            tier: le
          }, !0, Me), ae && (0, Ye.e)().updateHeldVehicleStatus(void 0, !0)
        })), ee.uN(re.lb, (ee => {
          let {
            Vj: je,
            uj: le
          } = ee;
          Qe.qL.dMe(Qe.TE).setPose(je, le)
        })), ee.uN(re.Pe, (ee => {
          const {
            PK: je,
            Gae: le
          } = (0, De.f)([ee[0], ee[1], ee[2]]);
          aQ.d.setLookDirection(Qe, je, le), (0, lQ.u)(je, le);
          const Me = Qe.qL.dMe(Qe.TE);
          Me && (Me.heading = je)
        })), ee.uN(re.Qe, (ee => {
          je.client.cameraController.setCameraZoom(ee)
        })), ee.uN(re.jf, (ee => {
          let {
            Sl: le,
            hl: Me
          } = ee;
          je.shakePlayerCamera(Qe.TE, le, Me)
        })), ee.uN(re.Ec, (ee => {
          Qe.qL.dMe(Qe.TE).jumpMultiplier.setMultiplierType("jumpEffectAmount", ee)
        })), (0, le.onGameResetOnce)((() => {
          Qe.qL.dMe(Qe.TE).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), ee.uN(re.H, (ee => {
          Qe.qL.k_(Qe.TE).applyImpulse(ee)
        })), ee.uN(re.gf, (ee => {
          const je = Qe.qL.k_(Qe.TE);
          QQ().set(je.p_, 0, 0, 0), QQ().set(je.v_, 0, 0, 0), QQ().copy(je.TN, ee), je.S_()
        })), (0, le.onGameResetOnce)((() => {
          (0, MQ.setFloatingYValue)(Qe.qL.getState(Qe.TE, "physics"), Qe.qL.Iee(Qe.TE), null)
        })), ee.uN(re.ac, (ee => {
          let {
            SQ: je,
            hQ: le,
            GQ: Me
          } = ee;
          const ae = (0, Le.c)(je);
          if (ae === Qe.TE) {
            const ee = Qe.qL.Iee(Qe.TE).position;
            Me ??= Math.floor(ee[1]) - 1, (0, MQ.setFloatingYValue)(Qe.qL.getState(Qe.TE, "physics"), Qe.qL.Iee(Qe.TE), le ? Me : null)
          }(0, ze.c)(Qe).setFloating(ae, le, Me);
          const Re = Qe.qL.getState(ae, "floating");
          Re && (Re.isFloating = le, Re.GQ = le ? Me : null)
        }))
      }
    }

    function nQ(ee, Qe, je, le, Me) {
      let ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!ee.qL.kMe(ee.TE)) return console.log("Got resync inven but don't have inven component"), void Qe.acknowledge(le);
      ae && console.error("Had to sync inven"), Qe.wle(le, Me) && je.iK("chestToggleFromServer", !1, !0), je.iK("syncedInvenFromServer")
    }
    var YQ = je(43024),
      rQ = je(11301),
      oQ = je(43031),
      KQ = je(2412);
    var iQ = je(6130);

    function AQ(ee) {
      const Qe = ee.dK;
      let je = 0,
        Me = -1,
        Re = -1 / 0,
        ne = null,
        Ye = !0;
      const oe = () => {
        if (++je % 10 !== 0) return;
        const oe = (0, le.getLastReceivedPacketId)();
        if (oe <= Me) return;
        const [Ke, ie, Ae] = ee.qL.nG(ee.TE), we = ! function(ee) {
          var Qe;
          let je = null === (Qe = ee.qL.Bae(ee.TE)) || void 0 === Qe ? void 0 : Qe.Jw;
          if (void 0 === je) return !1;
          const le = new Set;
          for (; void 0 !== je && !le.has(je);) {
            var Me;
            le.add(je);
            const Qe = ee.qL.getState(je, "smoothToServerPos"),
              ae = Array.isArray(Qe) ? null : null === Qe || void 0 === Qe ? void 0 : Qe.serverPosition;
            if (ae) {
              const Qe = ee.qL.nG(je);
              if (Math.abs(Qe[0] - ae[0]) > 10 || Math.abs(Qe[1] - ae[1]) > 10 || Math.abs(Qe[2] - ae[2]) > 10) return !0
            }
            je = null === (Me = ee.qL.Bae(je)) || void 0 === Me ? void 0 : Me.Jw
          }
          return !1
        }(ee) && function(ee, Qe, je, le) {
          const Me = ae.h.tK;
          for (let ae = 0; ae < ee.length; ae++) {
            const Re = ee[ae];
            if (!(0, iQ.i)(Qe, je, le, Re[0] * Me, Re[1] * Me, Re[2] * Me)) return !1
          }
          return !0
        }(Qe.vN.mK, Ke, ie, Ae), fe = null === ne || Math.abs(Ke - ne[0]) > 8 || Math.abs(ie - ne[1]) > 8 || Math.abs(Ae - ne[2]) > 8, Ne = !Ye || fe || performance.now() - Re >= 1e4;
        Ye = we, we && Ne && (Me = oe, Re = performance.now(), ne = [Ke, ie, Ae], (0, le.sendColyMessage)(re.Og, {
          Go: oe
        }))
      };
      return ee.on("IK", oe), () => {
        ee.off("IK", oe)
      }
    }
    var wQ = je(43040),
      fQ = je(1850),
      NQ = je(4950),
      PQ = je(2220),
      mQ = je(5121),
      pQ = je(6819);
    class cQ {
      constructor(ee, Qe, je) {
        this.xi = ee, this.gameNameWithVariation = Qe, this.connectionResume = je, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        pQ.d.reset(), (0, YQ.b)()
      }
      startChunkReports() {
        const ee = function(ee) {
            let Qe = null,
              je = -1 / 0,
              Me = null;
            const ae = () => {
                Me = null;
                const ae = Math.ceil(ee.JC[0]),
                  Re = Math.ceil(ee.JC[1]);
                Qe && Qe[0] === ae && Qe[1] === Re || (Qe = [ae, Re], je = performance.now(), (0, le.sendColyMessage)(re.Ng, {
                  Vn: ae,
                  un: Re
                }))
              },
              Re = () => {
                null === Me && (Me = setTimeout(ae, Math.max(0, je + 250 - performance.now())))
              };
            return ae(), ee.on("addRemoveDistanceChanged", Re), () => {
              ee.off("addRemoveDistanceChanged", Re), null !== Me && (clearTimeout(Me), Me = null)
            }
          }(this.xi.dK),
          Qe = AQ(this.xi);
        this.stopChunkReports = () => {
          ee(), Qe()
        }
      }
      restartChunkStreaming() {
        (0, lQ.l)(this.xi, (0, Ye.e)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - wQ.c)), this.startChunkReports()
      }
      register(ee) {
        const Qe = this.xi,
          je = (0, Ye.e)();
        ee.uN(re._c, (ee => {
          me.e.applyNewClientOptions(ee)
        })), ee.uN(re.zd, (ee => {
          NQ.d.onReceiveColyseusPing(ee)
        })), ee.uN(re.Te, (ee => {
          let {
            key: Qe,
            value: je
          } = ee;
          (0, pe.setCookie)(this.gameNameWithVariation, Qe, je)
        })), ee.uN(re.We, (ee => {
          Pe.i.iK("setDiscordReportKey", ee)
        })), (0, le.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), ee.uN(re.tc, (Me => {
          const {
            va: ae,
            Sa: Re
          } = Me;
          if ((0, le.setAdjustment)(Re), this.connectionResume.onInitialInfo(Me.ha, Me.Ga), le.offlineInputReplay.sG(Me.Fa), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", ae);
            try {
              null === Me.ga && (0, Ye.e)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), te(Qe.dK), me.e.apply({
                shopInfo: null,
                _shopVersion: KQ.b
              });
              const je = Qe.qL.XMe(Qe.TE);
              je.Ma && (je.chestClosed(), Pe.i.iK("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), Pe.i.iK("initInfoReceived", ee)
            } finally {
              const ee = null === Me.ga ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = ee, this.connectionResume.onResumeInitialInfo(Me.ga, (() => {
                ee.endSeq = (0, Ye.e)().client.inventoryPrediction.lastActionSeq
              })), null === ee && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", ae), Pe.i.iK("sessionReplayJoinTicket", Me.La), PQ.e.markAdmitted(), (0, lQ.p)(Qe), Pe.i.iK("loadingScreenState", "loadingPage:loadingWorld"), Qe.Ix = ae, Qe.qL.aMe(Qe.TE, Qe.qL.names.entityName) && Qe.qL.cV(Qe.TE, Qe.qL.names.entityName), (0, Ye.e)().setEntityName(Qe.Ix, (0, Ye.e)().getRawEntityName(Qe.TE)), Qe.DN[Qe.Ix] = {}, Qe.qL.KV(Qe.TE, Qe.qL.names.entityName), Pe.i.iK("initInfoReceived", ee), this.startChunkReports(), je.client.onServerConnectionFinalised()
        })), ee.uN(re.Ce, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const ee = this.replayResume;
            if (this.replayResume = null, !ee) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: je
            } = (0, Ye.e)().client, {
              sync: Me
            } = ee, ae = new Set(le.offlineInputReplay.takeDroppedActions());
            if (Me) {
              var Re;
              const le = null !== (Re = ee.endSeq) && void 0 !== Re ? Re : je.lastActionSeq;
              je.forget((ee => ee > Me.ra && ee <= le || ae.has(ee))), nQ(Qe, je, Pe.i, Me.ra, Me.load)
            } else je.dropPending(), je.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), ee.uN(re.mf, (ee => {
          let {
            ja: je,
            Ya: le,
            ra: Me
          } = ee;
          const {
            inventoryPrediction: ae
          } = (0, Ye.e)().client, Re = () => {
            Qe.qL.XMe(Qe.TE).loadFromString(je)
          };
          this.replayResume && (this.replayResume.sync = {
            ra: Me,
            load: Re
          }), nQ(Qe, ae, Pe.i, Me, Re, le)
        })), ee.uN(re.Td, (ee => {
          let {
            type: Qe,
            location1: je,
            location2: le,
            location3: Me,
            score: ae
          } = ee;
          (0, mQ.logProgressionEvent)({
            type: Qe,
            location1: je,
            location2: le,
            location3: Me,
            score: ae
          })
        })), ee.uN(re.ye, (ee => {
          let {
            type: Qe,
            resourceType: je,
            amount: le,
            category: Me,
            itemName: ae
          } = ee;
          (0, mQ.logResourceEvent)({
            type: Qe,
            resourceType: je,
            amount: le,
            category: Me,
            itemName: ae
          })
        })), ee.uN(re.Mc, (ee => {
          let {
            leaveEventType: Qe,
            category: je,
            subCategory: le,
            value: Me
          } = ee;
          (0, mQ.updateLeaveValue)({
            leaveEventType: Qe,
            category: je,
            subCategory: le,
            value: Me
          })
        })), ee.uN(re.Sb, (ee => {
          let {
            cat1: Qe,
            cat2: je,
            cat3: le,
            value: Me
          } = ee;
          (0, mQ.logCustomAnalyticsEvent)({
            cat1: Qe,
            cat2: je,
            cat3: le,
            value: Me
          })
        })), ee.uN(re.Hc, (ee => {
          (0, Ye.e)().client.leaveGameUnwanted({
            reason: (0, rQ.b)(ee),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, fQ.navigatePreserveSearch)("/")
        })), ee.uN(re.Ke, (ee => {
          Pe.i.iK("serverUpdating", Date.now() + ee, !0)
        })), ee.uN(re.Xc, oQ.d), ee.uN(re.Vc, (ee => {
          console.error(`[logErrorToConsole]: ${ee}`)
        }))
      }
    }
    var vQ = je(43047),
      SQ = je(43056),
      hQ = je(746),
      GQ = je(40615),
      FQ = je(3872),
      gQ = je(4727);
    class tQ {
      constructor(ee, Qe) {
        this.xi = ee, this.clientApi = Qe
      }
      register(ee) {
        const Qe = this.xi,
          je = (0, Ye.e)();
        ee.uN(re.xb, (ee => {
          let {
            chatMsgId: Qe,
            worldCodeLineId: je,
            content: le,
            chatterEId: Me,
            chatterObjectsToReplay: ae
          } = ee;
          Pe.i.iK("chat", {
            serverChatMsgId: Qe,
            worldCodeLineId: je,
            content: le,
            chatterEId: Me,
            chatterObjectsToReplay: ae
          }, !0)
        })), ee.uN(re.tb, (ee => {
          let {
            chatMsgId: Qe
          } = ee;
          Pe.i.iK("chatRemoved", Qe, !0)
        })), ee.uN(re.uf, (ee => {
          Pe.i.iK("TopRightHelper", ee, !0)
        })), ee.uN(re.of, (ee => {
          (0, vQ.c)(ee)
        })), ee.uN(re.Kc, (ee => {
          let {
            category: Qe,
            timeframe: je,
            seeTop: le,
            data: Me
          } = ee;
          Pe.i.iK("leaderboardResponse", {
            category: Qe,
            timeframe: je,
            seeTop: le,
            data: Me
          })
        })), ee.uN(re.lf, (() => {
          Pe.i.iK("showShopTutorial", null, !0)
        })), ee.uN(re.Qd, (ee => {
          Pe.i.iK("progressBarUpdate", ee, !0)
        })), ee.uN(re.vc, (ee => {
          Pe.i.iK("middleScreenBarInitiate", {
            duration: ee.eQ,
            QQ: ee.QQ,
            horizBarRemOffset: ee.jQ
          }, !0)
        })), ee.uN(re.ce, (() => {
          Pe.i.iK("middleScreenBarRemove", !0)
        })), ee.uN(re.Ve, (ee => {
          let {
            id: Qe,
            position: je,
            style: le,
            sa: Me,
            da: ae
          } = ee;
          Pe.i.iK("setDirectionArrow", {
            id: Qe,
            position: je,
            style: le,
            text: (0, re.t)(Me),
            da: ae
          }, !0)
        })), ee.uN(re.Db, (ee => {
          let {
            id: Qe
          } = ee;
          Pe.i.iK("clearDirectionArrow", {
            id: Qe
          }, !0)
        })), ee.uN(re.Qb, (ee => {
          (0, gQ.onCosmeticPackGranted)(ee)
        })), ee.uN(re.kd, (ee => {
          let {
            id: Qe,
            GM: je
          } = ee;
          const {
            type: Me,
            params: ae
          } = (0, SQ.f)(je), Re = {
            ...ae
          };
          for (const le of SQ.b) le in Re && Re[le] && (Re[le] = (0, re.t)(Re[le]));
          pQ.d.queueQTE(Qe, Me, Re).getResult().then((ee => {
            "boolean" === typeof ee && (0, le.sendColyMessage)(re.Pi, {
              qteId: Qe,
              qteResponse: ee
            })
          }))
        })), ee.uN(re.ee, (ee => {
          pQ.d.cancelQTE(ee)
        })), (0, le.onGameResetOnce)((() => {
          pQ.d.reset()
        })), ee.uN(re.od, (ee => {
          let {
            id: Qe,
            clientParameters: je
          } = ee;
          (0, YQ.c)(Qe, je)
        })), ee.uN(re.ge, (ee => {
          (0, YQ.d)(ee)
        })), ee.uN(re.Cf, (ee => {
          let {
            text: Qe,
            id: je,
            destructive: Me
          } = ee;
          (0, YQ.f)(je, Qe, Me, (ee => {
            (0, le.sendColyMessage)(re.bk, {
              co: je,
              vo: ee,
              ho: 5
            })
          }))
        })), ee.uN(re.td, (ee => {
          let {
            info: Qe
          } = ee;
          Pe.i.iK("overShopInfo", Qe, !0)
        })), ee.uN(re.ic, (ee => {
          let {
            yQ: je,
            IQ: le
          } = ee;
          this.clientApi.openShop(Qe.TE, je, le)
        })), ee.uN(re.ec, (ee => {
          let {
            je: Qe,
            Re: je,
            ne: le
          } = ee;
          Pe.i.iK("flyingMiddleMessage", {
            content: (0, re.t)(Qe),
            Re: je,
            ne: le
          }, !0)
        })), ee.uN(re.Uf, (ee => {
          const Qe = ee === hQ.f ? null : {
            message: `Currently loaded as variation: ${ee}`,
            type: "Warning"
          };
          Pe.i.iK("showPermanentBottomMessage", Qe, !0)
        })), ee.uN(re.jc, (ee => {
          let {
            messageType: Qe,
            data: le
          } = ee;
          (0, GQ.d)(Qe) ? (0, GQ.c)(Qe, le) : ("freeCamPerms" === Qe && je.client.freeCameraController.setPerms(le.key, le.value), je.client.triggerGameCallback("onReceivedMessageFromServer", Qe, le))
        })), ee.uN(re.Jb, FQ.i)
      }
    }
    class BQ {
      constructor(ee, Qe, je, le) {
        this.gameNameWithVariation = ee, this.xi = je, this.connectionResume = le, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new ve.b(Qe, this.xi)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, le.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      JAe(ee) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new ve.b(ee, this.xi), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(ee, Qe) {
        const je = this.xi,
          le = ee => {
            this.stateReplicationHandler.setUpIfQueued(ee)
          };
        new cQ(je, this.gameNameWithVariation, this.connectionResume).register(ee), new Be(je).register(ee), new ue(je).register(ee), new We(je, le).register(ee), new xe(je, le).register(ee), new tQ(je, Qe).register(ee), new RQ(je, le).register(ee)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var zQ = je(43058),
      LQ = je(43063),
      TQ = je(1039),
      UQ = je(2174);
    class qQ {
      constructor(ee, Qe, je, le) {
        this.msgHandler = je, this.listener = le, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new zQ.d({
          reconnect: ee,
          isLive: () => le.isLive(),
          onReconnected: ee => {
            this.resumeOnRoom(ee)
          },
          onGaveUp: (ee, Qe) => {
            le.onGaveUp(ee, Qe)
          },
          freeze: Qe,
          releaseSeat: Qe => {
            ee(Qe).then((ee => {
              ee.leave(!0)
            }), (ee => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", ee)
            }))
          }
        })
      }
      onInitialInfo(ee, Qe) {
        this.session.onInitialInfo(ee, Qe)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(ee, Qe) {
        if (this.session.onResuming(), null === ee) {
          try {
            (0, Ye.e)().client.itemDropPrediction.reset()
          } catch (je) {
            console.error("Error dropping the item drop predictions on resuming", je)
          }
          return le.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, Ye.e)().client.itemDropPrediction.onResumeReplayOffered(), le.offlineInputReplay.replayFrom(ee.Ba, Qe)
      }
      onResumed(ee) {
        this.setSuspended(!1), (0, le.resendBeacons)();
        try {
          ee()
        } catch (Qe) {
          console.error("Error completing the resume", Qe)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(ee) {
        const Qe = (0, TQ.onVisitSessionGameServerConnected)((() => ee.connection.isOpen));
        ee.rG(Qe);
        const je = new LQ.e((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(ee, "silent"), ee.leave(!1))
        }));
        ee.onStateChange((() => {
          je.heard()
        }));
        const le = Qe => {
          Qe.persisted || ee.leave(!0)
        };
        window.addEventListener("pagehide", le), ee.rG(((Qe, je) => {
          if (ee === this.attachedRoom && this.listener.isLive()) return (0, ae.k)(Qe) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${Qe}, reconnecting`), this.listener.onDropped(Qe, je), void this.onConnectionDropped(ee, String(Qe))) : void this.listener.onRoomLeft(Qe, je)
        })), this.attachedRoom = ee, this.detachRoomListeners = () => {
          Qe(), je.dispose(), window.removeEventListener("pagehide", le)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(ee) {
        ee !== this.suspended && (this.suspended = ee, (0, le.setConnectionSuspended)(ee), (0, Ye.e)().client.itemDropPrediction.setSuspended(ee))
      }
      detachRoom() {
        var ee;
        null === (ee = this.detachRoomListeners) || void 0 === ee || ee.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(ee, Qe) {
        (0, UQ.reportClientError)("disconnect", "Left room", Qe), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), le.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(ee.reconnectionToken)
      }
      resumeOnRoom(ee) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), ee.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, Xe.l)(), le.offlineInputReplay.onConnectionReplaced(), this.msgHandler.JAe(ee), this.listener.onReconnected(ee), this.attachRoom(ee)
      }
    }
    var JQ = je(3062),
      WQ = je(3067),
      CQ = je(1624),
      yQ = je(1532),
      IQ = je(6401),
      HQ = je(5312),
      sQ = je(1539),
      bQ = je(41550),
      dQ = je(43072),
      kQ = je(11305),
      OQ = je(43078),
      XQ = je(1441),
      xQ = je(8515),
      EQ = je(39749),
      VQ = je(2095),
      uQ = je(4953),
      ZQ = je(1626),
      DQ = je(1837);

    function ej(ee) {
      var Qe, je;
      if ("object" !== typeof ee || null === ee) return {
        errType: typeof ee
      };
      const le = ee;
      return {
        errType: null !== (Qe = null === (je = ee.constructor) || void 0 === je ? void 0 : je.name) && void 0 !== Qe ? Qe : "",
        errName: "string" === typeof le.name ? le.name : "",
        eventType: "string" === typeof le.type ? le.type : "",
        errStack: "string" === typeof le.stack ? le.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function Qj(ee) {
      if ("undefined" !== typeof ProgressEvent && ee instanceof ProgressEvent) return !0;
      if (!(ee instanceof Error)) return !1;
      const Qe = ee.code;
      return "ServerError" === ee.name && void 0 === Qe || "AbortError" === ee.name || "seat reservation expired." === ee.message || "early_leave" === ee.message
    }(0, fe.p)((ee => {
      (0, UQ.reportClientError)("wasm_net", ee)
    }));
    let jj = !0;

    function lj() {
      jj = !1
    }
    class Mj {
      constructor(ee) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.xi = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = ee.gameNameWithVariation, this.lobbyName = ee.lobbyName, this.colyClient = ee.colyClient, this.userContext = ee.userContext
      }
      async connectToServer(ee, Qe, je) {
        me.e.reset(), ee.DN = {
          [ee.TE]: {}
        }, ee.Ix = void 0, (0, Xe.l)(), (0, Ye.e)().removeAllEntityNames(), (0, Ye.e)().setEntityName(ee.TE, this.userContext.getPlayerName()), (0, CQ.t)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, VQ.f)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const Re = performance.now();
        je.aborted || (0, yQ.M)("wasm_core_ready", Re);
        const ne = (0, OQ.f)(this.userContext, (() => {
          const {
            roomName: le,
            joinOptions: Me
          } = (0, ce.i)(this.userContext, this.gameNameWithVariation, this.lobbyName, Qe, (ee => HQ.d.isUsingCustomGameTexturePack(ee)));
          return Me.joinAdHold = this.joinAdHold, Me.renderBackend = (0, uQ.d)(ee.CK), (0, ZQ.o)((() => (0, uQ.d)(ee.CK))), (0, dQ.g)((() => this.colyClient.joinOrCreateUntil(je, le, Me)), je)
        }));
        return Pe.i.iK("loadingScreenState", "loadingPage:joiningLobby"), await ne.then((Qe => {
          if (this.joinedAt = performance.now(), (0, yQ.M)("wasm_joined", this.joinedAt), this.xi = ee, this.joinAdHold) {
            const ee = (0, VQ.p)((() => {
              Qe.send(Me.g), (0, yQ.C)(), PQ.e.markJoinAdEnded()
            }));
            Qe.rG(ee), (0, le.onGameResetOnce)(ee)
          }
          const je = new Ne(Qe);
          this.connectionResume = new qQ((ee => this.colyClient.reconnect(ee)), (Qe => {
            ee.zC(Qe)
          }), je, {
            isLive: () => (0, Ye.e)().client.getMsgHandler() === je,
            onDropped: (ee, Qe) => {
              (0, WQ.g)(ee) || this.logUnrecognisedConnectionLoss(ee, void 0, {
                site: "drop",
                closeReason: null !== Qe && void 0 !== Qe ? Qe : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (ee, Qe) => {
              this.onRoomLeft(ee, Qe)
            },
            onReconnected: ee => {
              this.incomingMsgInitialisor.JAe(ee), this.checkSendPath = (0, bQ.e)(je, ee, fe.s)
            },
            onGaveUp: (ee, Qe) => {
              this.onResumeGaveUp(ee, Qe)
            }
          }), this.connectionResume.attachRoom(Qe), (0, le.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const ae = je.send,
            Re = je.uN,
            ne = je.Vae.send,
            re = je.Vae.uN,
            oe = je.UAe;
          this.checkSendPath = (0, bQ.e)(je, Qe, fe.s);
          const Ke = setInterval((() => {
            ae === je.send && Re === je.uN && ne === je.Vae.send && re === je.Vae.uN && oe === je.UAe || lj(), this.checkSendPath()
          }), 1e4);
          return (0, le.onGameResetOnce)((() => {
            clearInterval(Ke)
          })), {
            success: !0,
            successDetails: je
          }
        })).catch((Qe => {
          if (je.aborted && Qe === (0, XQ.g)(je)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (Qe instanceof xQ.h) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: Qe.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, EQ.c)(Qe, Qe.leg)
            }
          };
          ee.xf(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${Qe.code}\n`, Qe);
          const le = Qe.code;
          return le !== ae.e.serverUpdating.code || (0, CQ.n)() ? {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(le, Qe.message, {
                site: "join",
                sinceJoinStart: (0, WQ.b)(performance.now() - Re),
                ...ej(Qe)
              }, Qj(Qe)),
              rematch: (0, dQ.d)(Qe),
              gameRefused: (0, kQ.c)(Qe),
              joinFailure: (0, EQ.c)(Qe, this.colyClient.legReached())
            }
          } : (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: ae.e.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          })
        }))
      }
      setupServerListeners(ee, Qe, je) {
        Pe.i.iK("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new BQ(this.gameNameWithVariation, Qe.Vae, ee, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const Me = Qe.IAe();
        this.incomingMsgInitialisor.setupOnMessageListeners(Me, je), (0, le.onConnectionToServerReady)(Me, Qe), this.joinAdHold && PQ.e.markAdmissionAwaited(), Me.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(ee, Qe) {
        (0, sQ.Ef)(new Error("Reconnect failed"), {
          ...(0, JQ.s)(Qe),
          game: this.gameNameWithVariation
        }), (0, UQ.reportClientError)("disconnect", "Reconnect failed", Qe.reason), (0, Ye.e)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !ee,
          canPlayAgain: ee,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, fQ.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, WQ.b)(performance.now() - this.joinedAt)
      }
      onRoomLeft(ee, Qe) {
        var je;
        if (ee === ae.e.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${ee}`), ee === ae.e.serverUpdating.code && !(0, CQ.n)()) return (0, UQ.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, Ye.e)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.xi.xf(`Kicked from server with code ${ee}`, new Error);
        const le = Object.keys(ae.e).find((Qe => ae.e[Qe].code === ee));
        (0, UQ.reportClientError)("disconnect", "Left room", null !== le && void 0 !== le ? le : String(ee)), DQ.b.leftGame(this.gameNameWithVariation, ee);
        const Me = this.onConnectionToServerLost(ee, void 0, {
          site: "leave",
          closeReason: null !== Qe && void 0 !== Qe ? Qe : "",
          sinceJoined: this.sinceJoined()
        });
        (0, Ye.e)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${Me.reason}`,
          canReconnect: Me.canReconnect,
          requiresRefresh: Me.requiresRefresh,
          automaticallyReconnect: null !== (je = Me.automaticallyReconnect) && void 0 !== je && je,
          leaveCode: ee
        }), (0, fQ.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, IQ.x)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, fQ.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(ee, Qe, je) {
        var le;
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (le = Qe) && void 0 !== le && le.endsWith(ae.o) && (this.userContext.invalidateTrafficCode(), Qe = Qe.replace(ae.o, "")), ee === ae.e.outdatedVersion.code) return console.error("Outdated client with version ", Re.b, ", refreshing page"), (0, pe.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (ee === ae.e.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, pe.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const Re in ae.e) {
          const {
            code: je,
            text: le,
            canReconnect: Me
          } = ae.e[Re];
          if (je === ee) {
            console.log("matched known error", ee, "leaving game");
            return {
              reason: "" !== le ? le : Qe || `Code: ${ee}`,
              requiresRefresh: !1,
              canReconnect: Me,
              automaticallyReconnect: (0, JQ.o)(je)
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, WQ.f)(ee) || Me ? console.warn("Connection lost", ee, Qe) : this.logUnrecognisedConnectionLoss(ee, Qe, je), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${ee}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: Me ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(ee, Qe, je) {
        (0, sQ.Ef)(new Error("Unrecognised connection loss"), {
          code: String(ee),
          cause: null !== Qe && void 0 !== Qe ? Qe : "",
          ...je,
          game: this.gameNameWithVariation,
          ...(0, WQ.k)()
        })
      }
    }
  },
  42995: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Xj,
      d: () => Dj
    });
    var le, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, Fe, ge, te, Be, ze, Le, Te, Ue, qe, Je, We, Ce, ye, Ie, He, se, be, de, ke, Oe, Xe, xe, Ee, Ve, ue, Ze, De, eQ, QQ, jQ, lQ, MQ, aQ, RQ, nQ, YQ, rQ, oQ, KQ, iQ, AQ, wQ, fQ, NQ, PQ, mQ, pQ, cQ, vQ, SQ, hQ, GQ, FQ, gQ, tQ, BQ, zQ, LQ, TQ, UQ, qQ, JQ, WQ, CQ, yQ, IQ, HQ, sQ, bQ, dQ, kQ, OQ, XQ, xQ, EQ, VQ, uQ, ZQ = je(28),
      DQ = je(40978),
      ej = je(43004),
      Qj = je(43007),
      jj = je(11556),
      lj = je(726),
      Mj = je(718),
      aj = je(40048);
    let Rj = (le = (0, jj.type)("number"), Me = (0, jj.type)("number"), ae = (0, jj.type)("number"), Re = (0, jj.type)("number"), ne = (0, jj.type)("number"), Ye = (0, jj.type)("number"), re = (0, jj.type)("string"), oe = class extends jj.Schema {
        constructor() {
          super(...arguments), (0, ej.e)(this, "id", Ke, this), (0, ej.e)(this, "amount", ie, this), (0, ej.e)(this, "x", Ae, this), (0, ej.e)(this, "y", we, this), (0, ej.e)(this, "z", fe, this), (0, ej.e)(this, "size", Ne, this), (0, ej.e)(this, "attributes", Pe, this)
        }
      }, Ke = (0, Qj.c)(oe.prototype, "id", [le], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ie = (0, Qj.c)(oe.prototype, "amount", [Me], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ae = (0, Qj.c)(oe.prototype, "x", [ae], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), we = (0, Qj.c)(oe.prototype, "y", [Re], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), fe = (0, Qj.c)(oe.prototype, "z", [ne], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ne = (0, Qj.c)(oe.prototype, "size", [Ye], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), Pe = (0, Qj.c)(oe.prototype, "attributes", [re], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), oe),
      nj = (me = (0, jj.type)("string"), pe = (0, jj.type)("string"), ce = class extends jj.Schema {
        constructor() {
          super(...arguments), (0, ej.e)(this, "itemName", ve, this), (0, ej.e)(this, "enchantmentTier", Se, this)
        }
      }, ve = (0, Qj.c)(ce.prototype, "itemName", [me], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Se = (0, Qj.c)(ce.prototype, "enchantmentTier", [pe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), ce),
      Yj = (he = (0, jj.type)("string"), Ge = (0, jj.type)("string"), Fe = (0, jj.type)("number"), ge = (0, jj.type)("number"), te = (0, jj.type)("number"), Be = (0, jj.type)("float32"), ze = (0, jj.type)("float32"), Le = (0, jj.type)("float32"), Te = (0, jj.type)("string"), Ue = (0, jj.type)(["number"]), qe = (0, jj.type)("boolean"), Je = class extends jj.Schema {
        constructor() {
          super(...arguments), (0, ej.e)(this, "type", We, this), (0, ej.e)(this, "name", Ce, this), (0, ej.e)(this, "x", ye, this), (0, ej.e)(this, "y", Ie, this), (0, ej.e)(this, "z", He, this), (0, ej.e)(this, "xRotation", se, this), (0, ej.e)(this, "yRotation", be, this), (0, ej.e)(this, "zRotation", de, this), (0, ej.e)(this, "followingEId", ke, this), (0, ej.e)(this, "followingOffset", Oe, this), (0, ej.e)(this, "shouldMatchFollowingEntityRotation", Xe, this)
        }
      }, We = (0, Qj.c)(Je.prototype, "type", [he], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Ce = (0, Qj.c)(Je.prototype, "name", [Ge], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), ye = (0, Qj.c)(Je.prototype, "x", [Fe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ie = (0, Qj.c)(Je.prototype, "y", [ge], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), He = (0, Qj.c)(Je.prototype, "z", [te], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), se = (0, Qj.c)(Je.prototype, "xRotation", [Be], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), be = (0, Qj.c)(Je.prototype, "yRotation", [ze], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), de = (0, Qj.c)(Je.prototype, "zRotation", [Le], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ke = (0, Qj.c)(Je.prototype, "followingEId", [Te], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Oe = (0, Qj.c)(Je.prototype, "followingOffset", [Ue], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new jj.ArraySchema(0, 0, 0)
        }
      }), Xe = (0, Qj.c)(Je.prototype, "shouldMatchFollowingEntityRotation", [qe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), Je),
      rj = (xe = (0, jj.type)("float32"), Ee = (0, jj.type)("float32"), Ve = (0, jj.type)("boolean"), ue = (0, jj.type)("boolean"), Ze = (0, jj.type)("float32"), De = (0, jj.type)("boolean"), eQ = (0, jj.type)("string"), QQ = (0, jj.type)("string"), jQ = (0, jj.type)("string"), lQ = (0, jj.type)("string"), MQ = (0, jj.type)(["number"]), aQ = (0, jj.type)("number"), RQ = (0, jj.type)({
        map: nj
      }), nQ = class extends Yj {
        constructor() {
          super(...arguments), (0, ej.e)(this, "scale", YQ, this), (0, ej.e)(this, "speed", rQ, this), (0, ej.e)(this, "jumping", oQ, this), (0, ej.e)(this, "crouching", KQ, this), (0, ej.e)(this, "cameraPitch", iQ, this), (0, ej.e)(this, "armSwinging", AQ, this), (0, ej.e)(this, "heldItemName", wQ, this), (0, ej.e)(this, "heldItemEnchantmentTier", fQ, this), (0, ej.e)(this, "pose", NQ, this), (0, ej.e)(this, "ridingVehicleEId", PQ, this), (0, ej.e)(this, "meshOffset", mQ, this), (0, ej.e)(this, "baseRenderHeading", pQ, this), (0, ej.e)(this, "armour", cQ, this)
        }
      }, YQ = (0, Qj.c)(nQ.prototype, "scale", [xe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), rQ = (0, Qj.c)(nQ.prototype, "speed", [Ee], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), oQ = (0, Qj.c)(nQ.prototype, "jumping", [Ve], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), KQ = (0, Qj.c)(nQ.prototype, "crouching", [ue], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), iQ = (0, Qj.c)(nQ.prototype, "cameraPitch", [Ze], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), AQ = (0, Qj.c)(nQ.prototype, "armSwinging", [De], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), wQ = (0, Qj.c)(nQ.prototype, "heldItemName", [eQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), fQ = (0, Qj.c)(nQ.prototype, "heldItemEnchantmentTier", [QQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), NQ = (0, Qj.c)(nQ.prototype, "pose", [jQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), PQ = (0, Qj.c)(nQ.prototype, "ridingVehicleEId", [lQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), mQ = (0, Qj.c)(nQ.prototype, "meshOffset", [MQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new jj.ArraySchema(0, 0, 0)
        }
      }), pQ = (0, Qj.c)(nQ.prototype, "baseRenderHeading", [aQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), cQ = (0, Qj.c)(nQ.prototype, "armour", [RQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new jj.MapSchema
        }
      }), nQ),
      oj = (vQ = (0, jj.type)("string"), SQ = (0, jj.type)("string"), hQ = (0, jj.type)("string"), GQ = (0, jj.type)("uint8"), FQ = class extends rj {
        constructor() {
          super(...arguments), (0, ej.e)(this, "variation", gQ, this), (0, ej.e)(this, "ownerDbId", tQ, this), (0, ej.e)(this, "metaInfo", BQ, this), (0, ej.e)(this, "aiState", zQ, this)
        }
      }, gQ = (0, Qj.c)(FQ.prototype, "variation", [vQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), tQ = (0, Qj.c)(FQ.prototype, "ownerDbId", [SQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), BQ = (0, Qj.c)(FQ.prototype, "metaInfo", [hQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), zQ = (0, Qj.c)(FQ.prototype, "aiState", [GQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), FQ);
    LQ = (0, jj.type)("string"), TQ = (0, jj.type)("string"), UQ = (0, jj.type)("string"), qQ = (0, jj.type)("string"), JQ = class extends Yj {
      constructor() {
        super(...arguments), (0, ej.e)(this, "meshKind", WQ, this), (0, ej.e)(this, "meshOpts", CQ, this), (0, ej.e)(this, "pose", yQ, this), (0, ej.e)(this, "leaderboardTop", IQ, this)
      }
    }, WQ = (0, Qj.c)(JQ.prototype, "meshKind", [LQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), CQ = (0, Qj.c)(JQ.prototype, "meshOpts", [TQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), yQ = (0, Qj.c)(JQ.prototype, "pose", [UQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), IQ = (0, Qj.c)(JQ.prototype, "leaderboardTop", [qQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function Kj(ee) {
      return Object.keys(jj.Metadata.getFields(ee))
    }
    const ij = Kj(oj);
    for (const el of lj.u)
      if (!ij.includes(el)) throw new Error(`Mob Schema is missing a networked property: "${el}"`);
    const Aj = Kj((HQ = (0, jj.type)("string"), sQ = (0, jj.type)("float32"), bQ = (0, jj.type)("float32"), dQ = (0, jj.type)("float32"), kQ = (0, jj.type)("float32"), OQ = class extends Yj {
      constructor() {
        super(...arguments), (0, ej.e)(this, "soundName", XQ, this), (0, ej.e)(this, "volume", xQ, this), (0, ej.e)(this, "refDistance", EQ, this), (0, ej.e)(this, "maxHearDist", VQ, this), (0, ej.e)(this, "rate", uQ, this)
      }
    }, XQ = (0, Qj.c)(OQ.prototype, "soundName", [HQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), xQ = (0, Qj.c)(OQ.prototype, "volume", [sQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), EQ = (0, Qj.c)(OQ.prototype, "refDistance", [bQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return aj.l
      }
    }), VQ = (0, Qj.c)(OQ.prototype, "maxHearDist", [dQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return aj.e
      }
    }), uQ = (0, Qj.c)(OQ.prototype, "rate", [kQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), OQ));
    for (const el of Mj.f)
      if (!Aj.includes(el)) throw new Error(`AudioEntity Schema is missing a replicated property: "${el}"`);
    var wj = je(42326),
      fj = je(767),
      Nj = je(735),
      Pj = je(42082),
      mj = je(3600),
      pj = je(450),
      cj = je(41040),
      vj = je(41962),
      Sj = je(2913),
      hj = je(41004),
      Gj = je(42342),
      Fj = je(41441),
      gj = je(458),
      tj = je.n(gj),
      Bj = je(41818),
      zj = je(40895),
      Lj = je(41939),
      Tj = je(41984);
    class Uj {
      constructor(ee, Qe) {
        this.bloxd = ee, this.eId = Qe, this.xi = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.sw = !1, this.xi = ee.xi
      }
      initClient(ee) {
        var Qe, je, le;
        this.colyseusEntity = ee, this.meshKind = ee.meshKind, this.meshOpts = ee.meshOpts, this.leaderboardTop = ee.leaderboardTop, this.xi.qL.add([ee.x, ee.y, ee.z], 1, 1, null, null, !1, !1, this.eId), this.xi.qL.KV(this.eId, "smoothToServerPos");
        const Me = "Person" === this.meshKind;
        this.xi.qL.KV(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...Me ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: Me ? [{
            nodeName: "HeadMesh",
            softTolerance: Gj.j,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = ZQ.i.subscribe(`otherEntitySettings|${this.eId}|canSee`, (ee => {
          this.updateHidingMeshMgr()
        }));
        const ae = () => {
          const ee = this.xi.qL.WMe(this.eId);
          if (!ee) return;
          const Qe = (0, Fj.h)(this.eId);
          if ("number" === typeof ee.uE) {
            var je, le, Me, ae;
            const Re = null === (je = (0, Sj.m)("head", null === (Me = this.getSpec()) || void 0 === Me || null === (ae = Me.opts.textures) || void 0 === ae ? void 0 : ae.head)) || void 0 === je || null === (le = je.personModel) || void 0 === le ? void 0 : le.fullBody;
            return this.xi.CK.XE.setPickable(ee.uE, Qe && !Re), void(0, zj.updatePersonAttachmentPickability)(this.xi, this.eId, Qe)
          }
          const Re = ee.mesh;
          if (Re)
            for (const ne of [Re, ...Re.getChildMeshes(!1)]) "AN" in ne && !ne.name.startsWith("Cape|") && (ne.AN = Qe)
        };
        this.canAttackSub = ZQ.i.subscribe(`otherEntitySettings|${this.eId}|canAttack`, ae), this.interactableSub = ZQ.i.subscribe(`otherEntitySettings|${this.eId}|interactable`, ae), this.overlayColourSub = ZQ.i.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (ee => {
          this.updateOverlayColour(ee)
        })), this.opacitySub = ZQ.i.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (ee => {
          this.updateOpacity(ee)
        })), this.zIndexSub = ZQ.i.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (ee => {
          this.updateZIndex(ee)
        }));
        const Re = this.xi.DN[this.xi.TE][this.eId];
        this.updateOverlayColour(null !== (Qe = null === Re || void 0 === Re ? void 0 : Re.overlayColour) && void 0 !== Qe ? Qe : null), this.updateOpacity(null !== (je = null === Re || void 0 === Re ? void 0 : Re.opacity) && void 0 !== je ? je : 1), this.updateZIndex(null !== (le = null === Re || void 0 === Re ? void 0 : Re.zIndex) && void 0 !== le ? le : 0), this.multilineTextBoxSub = (0, hj.o)(this.xi, this.eId)
      }
      onChangeClient(ee, Qe) {
        if ("xRotation" === ee || "yRotation" === ee || "zRotation" === ee)(0, hj.s)(this.xi, this.eId, ee, Qe);
        else if ("pose" === ee) {
          const ee = this.xi.qL.dMe(this.eId);
          ee && (ee.pose = Qe || "standing")
        } else "meshKind" === ee || "meshOpts" === ee ? (this[ee] = Qe, this.queueMeshRebuild()) : "name" === ee && "" !== Qe ? this.updateHidingMeshMgr() : "leaderboardTop" === ee && (this.leaderboardTop = Qe, ZQ.i.iK(`leaderboardTop|${this.eId}`, Qe))
      }
      disposeClient() {
        this.sw = !0, this.xi.qL.deleteEntity(this.eId), ZQ.i.unsubscribe(this.canSeeSub), ZQ.i.unsubscribe(this.canAttackSub), ZQ.i.unsubscribe(this.interactableSub), ZQ.i.unsubscribe(this.overlayColourSub), ZQ.i.unsubscribe(this.opacitySub), ZQ.i.unsubscribe(this.zIndexSub), ZQ.i.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var ee, Qe;
        return {
          canSee: null !== (ee = null === (Qe = this.xi.DN[this.xi.TE][this.eId]) || void 0 === Qe ? void 0 : Qe.canSee) && void 0 !== ee && ee,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var ee, Qe, je;
        const {
          xi: le
        } = this, {
          qL: Me
        } = le, ae = this.getCurrentHidingMeshMgrState();
        if ((0, pj.re)(this.previousHidingMeshManagerState, ae)) return;
        if (this.previousHidingMeshManagerState = ae, Me.cV(this.eId, "hidingMeshManager"), null === (ee = le.DN[le.TE][this.eId]) || void 0 === ee || !ee.canSee) return;
        const Re = this.getSpec();
        if (!Re) return;
        const {
          type: ne,
          opts: Ye
        } = Re;
        "Person" === ne && (Ye.textures = (0, Sj.x)(Ye.textures)), Ye.eId = this.eId, Me.KV(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var ee, Qe, je;
            "Leaderboard" === ne && (Ye.leaderboardTop = this.leaderboardTop);
            const ae = this.bloxd.client.meshCreator.getEntityMesh(ne, Ye, (ee => {
              var Qe, je;
              if ("number" === typeof ee) {
                var Me, ae, Re;
                const Qe = le.CK.XE;
                Qe.setEntityId(ee, this.eId);
                const je = "Person" === ne && (null === (Me = (0, Sj.m)("head", null === (Re = Ye.textures) || void 0 === Re ? void 0 : Re.head)) || void 0 === Me || null === (ae = Me.personModel) || void 0 === ae ? void 0 : ae.fullBody);
                return void Qe.setPickable(ee, (0, Fj.h)(this.eId) && !je)
              }
              const re = ee;
              for (const ne of [re, ...re.getChildMeshes(!1)]) void 0 === ne.AN || ne.name.startsWith("Cape|") || (ne.AN = (0, Fj.h)(this.eId), ne.metadata ??= new le.CK.wN, ne.metadata.eId = this.eId);
              this.updateOpacity(null !== (Qe = null === (je = le.DN[le.TE][this.eId]) || void 0 === je ? void 0 : je.opacity) && void 0 !== Qe ? Qe : 1)
            }));
            if (!ae) return;
            const {
              uE: Re,
              mesh: re,
              meshOffset: oe,
              nameYOffset: Ke,
              modelLoaded: ie
            } = ae;
            null === ie || void 0 === ie || ie.then((() => {
              var ee;
              (null === (ee = Me.WMe(this.eId)) || void 0 === ee ? void 0 : ee.mesh) === re && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const Ae = null === Re ? null : le.CK.XE.wRe(Re, 0);
            if (Me.KV(this.eId, Me.names.mesh, {
                uE: Re,
                QRe: Ae,
                mesh: re,
                uoe: !1,
                Zoe: "Leaderboard" !== ne,
                offset: oe.slice(),
                Voe: "ParticleEmitter" === ne && Ye.followTargetMeshOffset ? ee => {
                  var Qe;
                  tj().copy(ee, oe);
                  const je = null === (Qe = Me.Bae(this.eId)) || void 0 === Qe ? void 0 : Qe.Jw,
                    le = void 0 === je ? null : Me.dMe(je);
                  if (le) {
                    var ae, Re;
                    const Qe = this.bloxd.getEntityHeading(null !== (ae = le.ridingVehicleEId) && void 0 !== ae ? ae : je, !0),
                      Me = Math.sin(Qe),
                      ne = Math.cos(Qe);
                    ee[0] += le.meshOffset[0] * ne + le.meshOffset[2] * Me, ee[1] += le.meshOffset[1], ee[2] += le.meshOffset[2] * ne - le.meshOffset[0] * Me;
                    const Ye = null !== (Re = le.ridingVehicleEId) && void 0 !== Re ? Re : null;
                    null !== Ye && (0, Tj.b)(this.xi, Ye, ee)
                  }
                } : null
              }), "Person" === ne) {
              var we, fe, Ne, Pe;
              Me.KV(this.eId, Me.names.meshAttachments, {
                personFullBody: null !== (we = null === (fe = (0, Sj.m)("head", null === (Pe = Ye.textures) || void 0 === Pe ? void 0 : Pe.head)) || void 0 === fe || null === (Ne = fe.personModel) || void 0 === Ne ? void 0 : Ne.fullBody) && void 0 !== we && we
              });
              for (const ee of fj.v) {
                var me, pe, ce;
                const Qe = null === (me = Ye.textures) || void 0 === me ? void 0 : me[ee];
                Qe && null !== (pe = (0, Sj.m)(ee, Qe)) && void 0 !== pe && null !== (ce = pe.attachments) && void 0 !== ce && ce.length && vj.c.Player.meshApi.updatePlayerCosmetic(this.eId, Re, ee, Qe)
              }
              Me.KV(this.eId, Me.names.moveState), Me.KV(this.eId, "updateWalkingState", {
                uE: Re,
                QRe: Ae,
                walkingLegSwingDuration: Gj.s
              }), Me.KV(this.eId, "humanoidMesh", {
                uE: Re,
                QRe: Ae,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), Me.KV(this.eId, "animator", {
                uE: Re,
                QRe: Ae,
                modelLifeformType: "Player"
              }), Lj.e.hasAnimation("Person") && Me.KV(this.eId, "rigAnimation", {
                target: "Person",
                uE: Re
              }), Me.dMe(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === ne && null !== Re) {
              Me.KV(this.eId, "animator", {
                uE: Re,
                QRe: Ae,
                modelLifeformType: null
              });
              const ee = (0, Pj.w)(Ye.blockName);
              null !== ee && Me.KV(this.eId, "rigAnimation", {
                target: ee,
                uE: Re
              })
            }
            Me.cKe(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: Ke
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === Ye.autoRotate && (Me.cV(this.eId, "meshRotation"), Me.KV(this.eId, "autoRotate"));
            const {
              lineToEId: ve
            } = Ye;
            (0, Nj.F)(ve) || Me.KV(this.eId, "lineToEntity", {
              lineToEId: ve
            });
            const Se = le.DN[le.TE][this.eId];
            this.updateOverlayColour(null !== (ee = null === Se || void 0 === Se ? void 0 : Se.overlayColour) && void 0 !== ee ? ee : null), this.updateOpacity(null !== (Qe = null === Se || void 0 === Se ? void 0 : Se.opacity) && void 0 !== Qe ? Qe : 1), this.updateZIndex(null !== (je = null === Se || void 0 === Se ? void 0 : Se.zIndex) && void 0 !== je ? je : 0)
          },
          removeMeshComponent: () => {
            "Person" !== ne && "BloxdBlock" !== ne || Me.cV(this.eId, "rigAnimation"), Me.cV(this.eId, Me.names.mesh), Me.aMe(this.eId, Me.names.meshAttachments) && Me.cV(this.eId, Me.names.meshAttachments), Me.cV(this.eId, "entityName"), Me.cV(this.eId, "autoRotate"), Me.cV(this.eId, "lineToEntity"), "Person" === ne ? (Me.cV(this.eId, Me.names.moveState), Me.cV(this.eId, "updateWalkingState"), Me.cV(this.eId, "humanoidMesh"), Me.cV(this.eId, "animator")) : "BloxdBlock" === ne && Me.cV(this.eId, "animator")
          },
          hideDist: null !== (Qe = Ye.hideDist) && void 0 !== Qe ? Qe : 80,
          movingHideDist: null !== (je = Ye.hideDist) && void 0 !== je ? je : 120,
          displayOutsideLoadedChunk: Ye.hideDist > 100,
          immediatelyUpdate: !0,
          uR: "BloxdBlock" === ne ? Ye.blockName : ne
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.sw || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, mj.h)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(ee) {
        var Qe, je;
        if ("Person" !== this.meshKind) return;
        let le = new cj.e(0, 0, 0, 0);
        if (null !== ee) {
          const Qe = (0, pj.W)(ee);
          le = new cj.e(Qe[0] / 255, Qe[1] / 255, Qe[2] / 255, .5)
        }
        const Me = null !== (Qe = null === (je = this.xi.qL.WMe(this.eId)) || void 0 === je ? void 0 : je.uE) && void 0 !== Qe ? Qe : null;
        null !== Me && vj.c.Player.meshApi.updateMeshOverlayColour(Me, le)
      }
      updateZIndex(ee) {
        var Qe;
        if ("Person" !== this.meshKind) return;
        const je = null === (Qe = this.xi.qL.WMe(this.eId)) || void 0 === Qe ? void 0 : Qe.uE;
        "number" === typeof je && this.xi.CK.XE.setRenderingGroupId(je, ee)
      }
      updateOpacity(ee) {
        const Qe = this.xi.qL.WMe(this.eId);
        Qe && ("number" !== typeof Qe.uE ? Qe.mesh && "ParticleEmitter" !== this.meshKind && (0, Bj.f)(Qe.mesh, ee) : vj.c.Player.meshApi.updateMeshOpacity(Qe.uE, ee))
      }
    }
    var qj = je(43002);
    class Jj {
      constructor(ee, Qe) {
        this.eId = Qe, this.xi = void 0, this.schema = void 0, this.xi = ee.xi
      }
      initClient(ee) {
        this.schema = ee, this.xi.qL.add([ee.x, ee.y, ee.z], .1, .1, null, null, !1, !1, this.eId), this.xi.qL.KV(this.eId, "smoothToServerPos"), qj.d.add(this.eId, this.copyOpts())
      }
      onChangeClient(ee) {
        Mj.f.includes(ee) && qj.d.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        qj.d.remove(this.eId), this.xi.qL.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: ee,
          volume: Qe,
          refDistance: je,
          maxHearDist: le,
          rate: Me
        } = this.schema;
        return {
          soundName: ee,
          volume: Qe,
          refDistance: je,
          maxHearDist: le,
          rate: Me
        }
      }
    }
    var Wj = je(2960),
      Cj = je(39995),
      yj = je(8486),
      Ij = je(41656),
      Hj = je(2981),
      sj = je(42020),
      bj = je(11509),
      dj = je(42356),
      kj = je(41601),
      Oj = je(2174);
    class Xj {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.Vae = ee, this.xi = Qe, this.setupBudgetMs = je, this.now = le, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.sw = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.QG = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const ee of this.promotedSetups) {
            this.promotedSetups.delete(ee);
            const Qe = this.queuedSetups.get(ee);
            Qe && (this.queuedSetups.delete(ee), this.timedSetup(Qe, ee))
          }
        }, this.createStateCallbacks = (0, bj.getStateCallbacks)(ee), this.roomStateCallbacks = this.createStateCallbacks(ee.state), this.roomState = ee.state, this.setupBudgetLeftMs = je, this.lastRefillMs = le()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.Vae.onStateChange(this.setUpPromoted), this.xi.on("beforeInputs", this.onFrame), this.xi.on("IK", this.QG)
      }
      setUpQueuedEntities(ee) {
        var Qe;
        if ((null === (Qe = (0, Hj.e)().client.getMsgHandler()) || void 0 === Qe ? void 0 : Qe.Vae) !== this.Vae) return this.xi.off("beforeInputs", this.onFrame), this.xi.off("IK", this.QG), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (ee && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (tj().copy(xj, this.xi.qL.nG(this.xi.TE)); this.setupBudgetLeftMs > 0;) {
            const ee = this.nearestQueued(xj);
            if (null === ee) return;
            this.setUpIfQueued(ee), this.setUpPromoted()
          }
      }
      nearestQueued(ee) {
        let Qe = null,
          je = 1 / 0;
        return this.queuedSetups.forEach(((le, Me) => {
          const ae = function(ee, Qe) {
            return (Qe.x - ee[0]) ** 2 + (Qe.y - ee[1]) ** 2 + (Qe.z - ee[2]) ** 2
          }(ee, le);
          (null === Qe || ae < je) && (Qe = Me, je = ae)
        })), Qe
      }
      setUpOrQueue(ee, Qe) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(ee, Qe) ? this.timedSetup(ee, Qe) : this.queuedSetups.set(Qe, ee)
      }
      mustSetUpNow(ee, Qe) {
        const je = this.xi.Ix;
        if (Qe === je) return !0;
        const le = this.roomState.entities.get(je);
        return !(!le || le.ridingVehicleEId !== Qe && le.followingEId !== Qe) || (Ej(ee.type) === wj.c || (0, Hj.e)().getFollowingEntities(Qe).length > 0)
      }
      setUpIfQueued(ee) {
        const Qe = this.queuedSetups.get(ee);
        Qe && (this.queuedSetups.delete(ee), this.timedSetup(Qe, ee))
      }
      promoteIfQueued(ee) {
        null !== ee && this.queuedSetups.has(ee) && this.promotedSetups.add(ee)
      }
      timedSetup(ee, Qe) {
        const je = this.now();
        this.setupEntity(ee, Qe), this.setupBudgetLeftMs -= this.now() - je
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.cL(((ee, Qe) => {
          this.xi.Ix ? this.setUpOrQueue(ee, Qe) : this.deferEntitySetupUntilInitInfo(ee, Qe)
        })), this.roomStateCallbacks.entities.YH(((ee, Qe) => {
          const je = this.deferredSetups.get(Qe);
          je && (ZQ.i.unsubscribe(je), this.deferredSetups.delete(Qe)), this.queuedSetups.delete(Qe), this.detach(Qe), (0, Hj.e)().client.disposeEntity(Qe)
        }))
      }
      deferEntitySetupUntilInitInfo(ee, Qe) {
        const je = ZQ.i.qm("initInfoReceived", (() => {
          this.deferredSetups.delete(Qe), this.setUpOrQueue(ee, Qe)
        }));
        this.deferredSetups.set(Qe, je), (0, Wj.onGameResetOnce)((() => {
          this.deferredSetups.get(Qe) === je && (ZQ.i.unsubscribe(je), this.deferredSetups.delete(Qe)), (0, Hj.e)().updatePositionAndPhysics(this.xi.TE, {
            type: yj.r.DEFAULT,
            tier: null
          }, !0), (0, Hj.e)().takeHeldPlayerBodySize(this.xi.TE);
          const ee = this.xi.qL.vMe(this.xi.TE);
          ee && (ee.movementType = yj.n.NORMAL)
        }))
      }
      setupEntity(ee, Qe) {
        const je = Qe === this.xi.Ix;
        if (je)(0, Hj.e)().client.yee(this.xi.TE, null, null);
        else {
          const {
            type: je
          } = ee, le = Ej(je);
          if (void 0 === le) return void
          function(ee, Qe) {
            const je = String(ee);
            if (Vj.has(je)) return;
            Vj.add(je);
            const le = je.length > 80 ? `${je.slice(0,80)}...` : je,
              Me = `No client handler for entity type ${JSON.stringify(le)}, so entity ${Qe} is not set up`;
            console.warn(Me), (0, Oj.reportClientError)("uncaught", Me, "unknown_entity_type")
          }(je, Qe);
          (0, Hj.e)().client.yee(Qe, ee, new le((0, Hj.e)(), Qe, je))
        }
        const le = this.createStateCallbacks(ee);
        if (je) return this.setupMapSchemaCallbacks(Qe, ee, le, "armour"), this.setupScalarField(Qe, ee, le, "scale"), this.setupScalarField(Qe, ee, le, "ridingVehicleEId"), this.setupScalarField(Qe, ee, le, "followingEId"), this.setupScalarField(Qe, ee, le, "followingOffset"), void this.setupScalarField(Qe, ee, le, "shouldMatchFollowingEntityRotation");
        for (const Me of Kj(ee.constructor)) ee[Me] instanceof jj.MapSchema ? this.setupMapSchemaCallbacks(Qe, ee, le, Me) : this.setupScalarField(Qe, ee, le, Me)
      }
      setupMapSchemaCallbacks(ee, Qe, je, le) {
        const Me = je[le],
          ae = new Map;
        Me.cL(((je, Me) => {
          if (this.onEntityFieldChange(ee, Qe, le, {
              key: Me,
              value: je
            }), !(je instanceof jj.Schema)) return;
          const Re = this.createStateCallbacks(je),
            ne = [];
          for (const ae of Kj(je.constructor)) ne.push(this.listenForFutureChanges(Re, ae, (() => {
            this.onEntityFieldChange(ee, Qe, le, {
              key: Me,
              value: je
            })
          })));
          ae.set(Me, (() => {
            for (const ee of ne) ee()
          }))
        })), Me.YH(((je, Me) => {
          var Re;
          null === (Re = ae.get(Me)) || void 0 === Re || Re(), ae.delete(Me), this.onEntityFieldChange(ee, Qe, le, {
            key: Me,
            value: null
          })
        })), this.addDetacher(ee, (() => {
          for (const ee of ae.values()) ee();
          ae.clear()
        }))
      }
      setupScalarField(ee, Qe, je, le) {
        this.onEntityFieldChange(ee, Qe, le, Qe[le]);
        const Me = this.listenForFutureChanges(je, le, (je => {
          this.onEntityFieldChange(ee, Qe, le, je)
        }));
        this.addDetacher(ee, Me)
      }
      addDetacher(ee, Qe) {
        let je = this.detachers.get(ee);
        je || (je = [], this.detachers.set(ee, je)), je.push(Qe)
      }
      detach(ee) {
        for (const je of null !== (Qe = this.detachers.get(ee)) && void 0 !== Qe ? Qe : []) {
          var Qe;
          je()
        }
        this.detachers.delete(ee)
      }
      listenForFutureChanges(ee, Qe, je) {
        return ee.listen(Qe, je, !1)
      }
      onEntityFieldChange(ee, Qe, je, le) {
        switch (je) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(le);
            const Qe = this.xi.qL.dMe((0, Cj.c)(ee));
            Qe && (Qe.ridingVehicleEId = le);
            break
          }
          case "armour":
            this.handleArmourChange(ee, le);
            break;
          case "followingEId":
            this.promoteIfQueued(le), this.handleFollowingEIdChange(ee, Qe, le);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(ee, je, le);
            break;
          case "scale":
            this.handleScaleChange(ee, le);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(ee, le);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(ee, le);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(ee, le);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(ee, je, le)
        }(0, Hj.e)().client.updateEntityField(ee, je, le)
      }
      handleArmourChange(ee, Qe) {
        var je, le;
        const {
          key: Me,
          value: ae
        } = Qe;
        (0, vj.t)(ee, Me, null !== (je = null === ae || void 0 === ae ? void 0 : ae.itemName) && void 0 !== je ? je : null, null !== (le = null === ae || void 0 === ae ? void 0 : ae.enchantmentTier) && void 0 !== le ? le : null)
      }
      handleFollowingEIdChange(ee, Qe, je) {
        const le = (0, Cj.c)(ee),
          Me = le === this.xi.TE;
        if (this.xi.qL.cV(le, this.xi.qL.names.iL), je) this.xi.qL.cV(le, "smoothToServerPos"), this.xi.qL.KV(le, this.xi.qL.names.iL, {
          Jw: (0, Cj.c)(je),
          offset: Array.from(Qe.followingOffset),
          zae: Qe.shouldMatchFollowingEntityRotation,
          qae: !0,
          Jae: (ee, le) => {
            if (tj().copy(ee, Qe.followingOffset), Qe.ridingVehicleEId === je) {
              const Qe = (0, Cj.c)(je),
                Me = (0, Hj.e)().getEntityHeading(Qe, le);
              tj().GA(ee, ee, tj().ZERO, Me)
            }
          }
        });
        else if (!Me) {
          this.xi.qL.aMe(le, "smoothToServerPos") || this.xi.qL.KV(le, "smoothToServerPos");
          const ee = this.xi.qL.getState(le, "smoothToServerPos"),
            Qe = this.xi.qL.Iee(le).position;
          (0, kj.setServerPosition)(ee, Qe[0], Qe[1], Qe[2])
        }
      }
      handleRotationChange(ee, Qe, je) {
        const le = "xRotation" === Qe ? 0 : "yRotation" === Qe ? 1 : 2;
        for (const Me of (0, Hj.e)().getFollowingEntities(ee)) {
          const ee = this.xi.qL.getState(Me, "meshRotation"),
            Qe = this.xi.qL.Bae(Me);
          ee && Qe.zae && (ee.serverSetRotation[le] = je)
        }
      }
      handleScaleChange(ee, Qe) {
        const je = (0, Cj.c)(ee);
        if (ZQ.i.iK(`entityScale|${je}`, Qe), je === this.xi.TE) {
          var le;
          (0, Hj.e)().removeFromEyeHeightCache(je);
          const ee = this.xi.qL.vMe(this.xi.TE),
            Qe = null !== (le = null === ee || void 0 === ee ? void 0 : ee.physicsState) && void 0 !== le ? le : {
              type: yj.r.DEFAULT,
              tier: null
            };
          return void(0, Hj.e)().updatePositionAndPhysics(this.xi.TE, Qe, !1)
        }
        const Me = (0, Hj.e)().getLifeformType(je);
        if (null === Me) return;
        const {
          physicsBodyWidth: ae,
          physicsBodyHeight: Re
        } = (0, dj.g)(Qe, Me);
        this.xi.qL.gae(je, ae, Re, ae)
      }
      handleBaseRenderHeadingChange(ee, Qe) {
        const je = this.xi.qL.getState(ee, "meshRotation");
        je && (je.baseRenderRotation[1] = Qe);
        for (const le of (0, Hj.e)().getFollowingEntities(ee)) {
          const ee = this.xi.qL.getState(le, "meshRotation"),
            je = this.xi.qL.Bae(le);
          ee && je.zae && (ee.baseRenderRotation[1] = Qe)
        }
      }
      handleFollowingOffsetChange(ee, Qe) {
        const je = this.xi.qL.Bae((0, Cj.c)(ee));
        if (je && je.offset) {
          const ee = Qe ? Array.from(Qe) : tj().ZERO;
          je.offset[0] = ee[0], je.offset[1] = ee[1], je.offset[2] = ee[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(ee, Qe) {
        const je = this.xi.qL.Bae((0, Cj.c)(ee));
        je && (je.zae = null === Qe || void 0 === Qe || Qe)
      }
      handlePositionChange(ee, Qe, je) {
        if (this.xi.qL.aMe(ee, "smoothToServerPos")) {
          const le = this.xi.qL.getState(ee, "smoothToServerPos");
          (0, kj.setServerPositionAxis)(le, uj[Qe], je)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.cL(((ee, Qe) => {
          this.allItems[Qe] = ee, (0, Ij.j)(this.xi, Qe, [ee.x, ee.y, ee.z], ee.id, {
            amount: ee.amount,
            attributes: JSON.parse(ee.attributes),
            ij: (0, DQ.c)(this.xi).cantPickUpItem(Qe),
            size: ee.size,
            predictedAt: (0, Hj.e)().client.itemDropPrediction.onServerItemAdded(Qe)
          });
          const je = this.createStateCallbacks(ee);
          for (const le of Kj(Rj)) this.onItemFieldChange(Qe, le, ee[le]), this.addDetacher(Qe, this.listenForFutureChanges(je, le, (ee => {
            this.onItemFieldChange(Qe, le, ee)
          })))
        })), this.roomStateCallbacks.items.YH(((ee, Qe) => {
          delete this.allItems[Qe], this.detach(Qe), (0, Hj.e)().client.itemDropPrediction.onServerItemRemoved(Qe), this.xi.qL.aMe(Qe, this.xi.qL.names.itemState) && this.xi.qL.deleteEntity(Qe), (0, DQ.c)(this.xi).disposeEntity(Qe)
        }))
      }
      onItemFieldChange(ee, Qe, je) {
        if (Qe in uj) {
          if (this.xi.qL.aMe(ee, "itemState")) {
            const le = this.xi.qL.getState(ee, "smoothToServerPos");
            (0, kj.setServerPositionAxis)(le, uj[Qe], je), (0, Hj.e)().client.itemDropPrediction.onServerItemMoved(ee)
          }
          return
        }
        if (!this.xi.qL.aMe(ee, "itemState")) return;
        const le = this.xi.qL.getState(ee, "itemState");
        "amount" === Qe && je !== le.amount && (le.creationTime = Date.now()), le[Qe] = "attributes" === Qe ? JSON.parse(je) : je
      }
      dispose() {
        if (!this.sw) {
          this.sw = !0, this.xi.off("beforeInputs", this.onFrame), this.xi.off("IK", this.QG), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const ee of this.deferredSetups.values()) ZQ.i.unsubscribe(ee);
          this.deferredSetups.clear(), this.xi.qL.cV(this.xi.TE, this.xi.qL.names.iL);
          for (const ee in this.allItems) this.xi.qL.deleteEntity(ee), delete this.allItems[ee];
          for (const ee of [...this.detachers.keys()]) this.detach(ee);
          (0, DQ.c)(this.xi).clear();
          for (const ee of (0, Hj.e)().client.iterateEntityIds())(0, Hj.e)().client.disposeEntity(ee)
        }
      }
    }
    const xj = [0, 0, 0];

    function Ej(ee) {
      if ("string" !== typeof ee) return;
      const Qe = ee.indexOf("|"),
        je = -1 === Qe ? ee : ee.slice(0, Qe),
        le = Dj();
      return Object.hasOwn(le, je) ? le[je] : void 0
    }
    const Vj = new Set;
    const uj = {
      x: 0,
      y: 1,
      z: 2
    };
    let Zj = null;

    function Dj() {
      return null !== Zj || (Zj = {
        ...Object.fromEntries(Mj.h.map((ee => {
          const {
            uR: Qe
          } = (0, sj.e)(ee);
          return [ee, Qe]
        }))),
        Pebble: wj.c,
        Snowball: wj.c,
        "Snowball Launcher": wj.c,
        "Reinforced Pebble": wj.c,
        Bullet: wj.c,
        "Reinforced Ball": wj.c,
        Ball: wj.c,
        Mango: wj.c,
        "Moonstone Orb": wj.c,
        ...Object.fromEntries(lj.w.map((ee => [(0, pj.kc)(ee), wj.c]))),
        Arrow: wj.c,
        "Arrow of Speed": wj.c,
        "Arrow of Poison": wj.c,
        "Arrow of Slowness": wj.c,
        "Arrow of Weakness": wj.c,
        "Arrow of Knockback": wj.c,
        "Arrow of Strength": wj.c,
        "Arrow of Invisibility": wj.c,
        "Arrow of Jumping": wj.c,
        "Arrow of Defense": wj.c,
        "Arrow of Instant Healing": wj.c,
        "Arrow of Instant Damage": wj.c,
        "Arrow of Regeneration": wj.c,
        "Arrow of Haste": wj.c,
        "Arrow of Shield": wj.c,
        "Arrow of Double Jump": wj.c,
        "Arrow of Heat Resistance": wj.c,
        "Arrow of X-Ray Vision": wj.c,
        "Arrow of Mining Yield": wj.c,
        "Arrow of Brain Rot": wj.c,
        "Arrow of Milk": wj.c,
        Fireball: wj.c,
        "Bouncy Bomb": wj.c,
        RPG: wj.c,
        "Obby RPG": wj.c,
        "Super RPG": wj.c,
        "Grenade Launcher": wj.c,
        Iceball: wj.c,
        Coconut: wj.c,
        "Splash Speed Potion": wj.c,
        "Splash Defense Potion": wj.c,
        "Splash Strength Potion": wj.c,
        "Splash Invisibility Potion": wj.c,
        "Splash Jump Potion": wj.c,
        "Splash Knockback Potion": wj.c,
        "Splash Poison Potion": wj.c,
        "Splash Speed Potion II": wj.c,
        "Splash Defense Potion II": wj.c,
        "Splash Strength Potion II": wj.c,
        "Splash Jump Potion II": wj.c,
        "Splash Knockback Potion II": wj.c,
        "Splash Poison Potion II": wj.c,
        "Splash Slowness Potion": wj.c,
        "Splash Slowness Potion II": wj.c,
        "Splash Weakness Potion": wj.c,
        "Splash Weakness Potion II": wj.c,
        "Splash Milk Potion": wj.c,
        "Splash Instant Damage Potion": wj.c,
        "Splash Instant Damage Potion II": wj.c,
        "Splash Instant Healing Potion": wj.c,
        "Splash Instant Healing Potion II": wj.c,
        "Splash Regeneration Potion": wj.c,
        "Splash Regeneration Potion II": wj.c,
        "Splash Haste Potion": wj.c,
        "Splash Haste Potion II": wj.c,
        "Splash Shield Potion": wj.c,
        "Splash Shield Potion II": wj.c,
        "Splash Double Jump Potion": wj.c,
        "Splash Heat Resistance Potion": wj.c,
        "Splash X-Ray Vision Potion": wj.c,
        "Splash Mining Yield Potion": wj.c,
        "Splash Mining Yield Potion II": wj.c,
        "Splash Brain Rot Potion": wj.c,
        "Yellow Paintball Gun": wj.c,
        "White Paintball Gun": wj.c,
        "Red Paintball Gun": wj.c,
        "Purple Paintball Gun": wj.c,
        "Pink Paintball Gun": wj.c,
        "Orange Paintball Gun": wj.c,
        "Magenta Paintball Gun": wj.c,
        "Lime Paintball Gun": wj.c,
        "Light Gray Paintball Gun": wj.c,
        "Light Blue Paintball Gun": wj.c,
        "Green Paintball Gun": wj.c,
        "Gray Paintball Gun": wj.c,
        "Cyan Paintball Gun": wj.c,
        "Brown Paintball Gun": wj.c,
        "Blue Paintball Gun": wj.c,
        "Black Paintball Gun": wj.c,
        "Yellow Heavy Paintball Gun": wj.c,
        "White Heavy Paintball Gun": wj.c,
        "Red Heavy Paintball Gun": wj.c,
        "Purple Heavy Paintball Gun": wj.c,
        "Pink Heavy Paintball Gun": wj.c,
        "Orange Heavy Paintball Gun": wj.c,
        "Magenta Heavy Paintball Gun": wj.c,
        "Lime Heavy Paintball Gun": wj.c,
        "Light Gray Heavy Paintball Gun": wj.c,
        "Light Blue Heavy Paintball Gun": wj.c,
        "Green Heavy Paintball Gun": wj.c,
        "Gray Heavy Paintball Gun": wj.c,
        "Cyan Heavy Paintball Gun": wj.c,
        "Brown Heavy Paintball Gun": wj.c,
        "Blue Heavy Paintball Gun": wj.c,
        "Black Heavy Paintball Gun": wj.c,
        "Toxin Ball": wj.c,
        "Splash Aura XP Potion": wj.c,
        "Splash Aura XP Potion II": wj.c,
        "Arrow of Aura XP": wj.c,
        Firecracker: wj.c,
        "Rainbow Firecracker": wj.c,
        "White Firecracker": wj.c,
        "Orange Firecracker": wj.c,
        "Magenta Firecracker": wj.c,
        "Light Blue Firecracker": wj.c,
        "Yellow Firecracker": wj.c,
        "Lime Firecracker": wj.c,
        "Pink Firecracker": wj.c,
        "Gray Firecracker": wj.c,
        "Light Gray Firecracker": wj.c,
        "Cyan Firecracker": wj.c,
        "Purple Firecracker": wj.c,
        "Blue Firecracker": wj.c,
        "Brown Firecracker": wj.c,
        "Green Firecracker": wj.c,
        "Red Firecracker": wj.c,
        "Black Firecracker": wj.c,
        "Firecracker Pebble": wj.c,
        "Rainbow Firecracker Pebble": wj.c,
        "White Firecracker Pebble": wj.c,
        "Orange Firecracker Pebble": wj.c,
        "Magenta Firecracker Pebble": wj.c,
        "Light Blue Firecracker Pebble": wj.c,
        "Yellow Firecracker Pebble": wj.c,
        "Lime Firecracker Pebble": wj.c,
        "Pink Firecracker Pebble": wj.c,
        "Gray Firecracker Pebble": wj.c,
        "Light Gray Firecracker Pebble": wj.c,
        "Cyan Firecracker Pebble": wj.c,
        "Purple Firecracker Pebble": wj.c,
        "Blue Firecracker Pebble": wj.c,
        "Brown Firecracker Pebble": wj.c,
        "Green Firecracker Pebble": wj.c,
        "Red Firecracker Pebble": wj.c,
        "Black Firecracker Pebble": wj.c,
        "Blinding Pebble": wj.c,
        Poop: wj.c,
        "Wood Boomerang": wj.c,
        "Stone Boomerang": wj.c,
        "Iron Boomerang": wj.c,
        "Gold Boomerang": wj.c,
        "Diamond Boomerang": wj.c,
        "Amethite Boomerang": wj.c,
        "Magmasteel Boomerang": wj.c,
        "Rubellite Boomerang": wj.c,
        "Serpentite Boomerang": wj.c,
        "Moonstone Boomerang": wj.c,
        "67 Base Projectile": wj.c,
        "67 Boosted Projectile": wj.c,
        "Capitano Grenade": wj.c,
        "Scatter Pellet": wj.c,
        "Lucky Bomb": wj.c,
        "Unlucky Bomb": wj.c,
        "Swap Orb": wj.c,
        Mesh: Uj,
        AudioEntity: Jj
      }), Zj
    }
  },
  43040: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      e: () => Re
    });
    var le = je(735),
      Me = je(41569);
    const ae = 4e4;
    class Re {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = ee, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(ee, Qe, je) {
        const ae = (0, le.T)(ee),
          Re = (0, le.T)(Qe),
          ne = (0, le.T)(je),
          Ye = this.now();
        if (ae !== this.lastChunkX || Re !== this.lastChunkY || ne !== this.lastChunkZ) {
          this.lastChunkX = ae, this.lastChunkY = Re, this.lastChunkZ = ne, this.lastChunkId = (0, Me.e)(ae, Re, ne), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, Ye);
          for (const [ee, Qe] of this.editedAt) {
            if (Qe >= Ye - 3e5) break;
            this.editedAt.delete(ee)
          }
        } else this.editedAt.set(this.lastChunkId, Ye)
      }
      chunksEditedSince(ee) {
        const Qe = [];
        for (const [je, le] of this.editedAt) le >= ee && Qe.push(je);
        return Qe
      }
    }
  },
  43082: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => wQ,
      f: () => bQ,
      i: () => UQ,
      k: () => dQ
    });
    var le = je(2960),
      Me = je(11097),
      ae = je(40491),
      Re = je(40494),
      ne = je(1752),
      Ye = je(39972),
      re = je(43002),
      oe = je(42988),
      Ke = je(3077),
      ie = je(41751),
      Ae = je(43089),
      we = je(767),
      fe = je(439),
      Ne = je(28),
      Pe = je(2407),
      me = je(3927),
      pe = je(42),
      ce = je(2342),
      ve = je(2311),
      Se = je(5219);
    class he {
      constructor(ee) {
        this.storeForMs = ee, this.clicks = new Se.c
      }
      click() {
        this.clicks.enqueue(Date.now());
        const ee = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < ee;) this.clicks.dequeue()
      }
      getNumClicksInMs(ee) {
        let Qe = 0;
        return this.clicks.forEach((je => {
          je > Date.now() - ee && Qe++
        })), Qe
      }
      getMaxClickSeparationInMs(ee) {
        if (0 === this.clicks.size) return this.storeForMs;
        let Qe = 0,
          je = Date.now() - ee;
        this.clicks.forEach((le => {
          le < Date.now() - ee || (Qe = Math.max(Qe, Math.abs(le - je)), je = le)
        }));
        const le = Math.abs(Date.now() - je);
        return Math.max(Qe, le)
      }
    }
    class Ge {
      constructor(ee) {
        this.storeForMs = ee, this.clickDownDurations = new Se.c
      }
      registerClickDownDuration(ee) {
        this.clickDownDurations.enqueue({
          dur: ee,
          atTime: Date.now()
        });
        const Qe = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < Qe;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(ee) {
        if (ee > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let Qe = 0,
          je = 0;
        return this.clickDownDurations.forEach((le => {
          le.atTime > Date.now() - ee && (Qe++, je = Math.max(je, le.dur))
        })), `${Qe}:${je}`
      }
    }
    var Fe = je(40200),
      ge = je(43091),
      te = je(20),
      Be = je(2981),
      ze = je(1624),
      Le = je(3872),
      Te = je(6045),
      Ue = je(799),
      qe = je(42022),
      Je = je(42252),
      We = je(735),
      Ce = je(40191),
      ye = je(10),
      Ie = je(11649),
      He = je(430),
      se = je(862),
      be = je(43095),
      de = je(43104),
      ke = je(43107),
      Oe = je(42058),
      Xe = je(43118),
      xe = je(41955),
      Ee = je(5544),
      Ve = je(1974),
      ue = je(3916),
      Ze = je(4462),
      De = je(39940),
      eQ = je(39947),
      QQ = je(43116),
      jQ = je(41820);
    const lQ = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function MQ() {
      var ee, Qe;
      return !(null === (ee = (0, Be.e)().client) || void 0 === ee || null === (Qe = ee.freeCameraController) || void 0 === Qe || !Qe.movesFly())
    }

    function aQ(ee) {
      const Qe = ee.on.bind(ee);
      ee.on = (ee, je) => {
        ce.x.has(ee) ? Qe(ee, je) : Qe(ee, (Qe => {
          var le;
          return null !== (le = (0, Be.e)().client) && void 0 !== le && le.isReplayMode() ? function(ee) {
            return ee in lQ
          }(ee) && MQ() ? je(Qe) : void 0 : je(Qe)
        }))
      }
    }
    const RQ = 5e3,
      nQ = 1;
    let YQ, rQ = nQ,
      oQ = 0;
    const KQ = !0;
    let iQ = KQ;
    Pe.e.subscribe("_ignoreBasicBoards", (ee => {
      iQ = ee
    })), (0, le.onGameReset)((() => {
      iQ = KQ
    }));
    let AQ = null;
    const wQ = () => AQ;
    let fQ, NQ, PQ;
    var mQ, pQ, cQ, vQ, SQ, hQ, GQ, FQ, gQ;
    const tQ = [0, 1, 8, 255, 11, 2, "e", "b", "length", 4, "undefined", void 0, "c", 166, 239, 154, 63, 6, "fromCodePoint", 7, 12, "push", 246, 113, 3, 91, 8191, 88, 13, 14, "h", "a", 21, "f", 52, 67, 22, 45, 245, 95, 196, 28, "d", 5, 9, 118, 74, 199, null, 163, 141, 119, 170, "i", 232, 181, 71, 79, 26, 214, "g", 224, 143, !1, 186, 134, 132, !0, 120, 200, 212, 194, 16, 237, 100, 29, 228, 512, 256, 87, 38, 209, 72, 24, 15, 182, 191, 62, 179, 206, 1023, 127, 31, 128, 18, 99, 32, 10, 19, 64, 65535, 53, 93, 243, 144, 222, 82, 140, 68];

    function BQ(...ee) {
      return ee[tQ[8]] = tQ[1], typeof vQ !== tQ[10] && vQ ? (new vQ).decode(new SQ(ee[tQ[0]])) : typeof hQ !== tQ[10] && hQ ? hQ.from(ee[tQ[0]]).toString("utf-8") : gQ(ee[tQ[0]])
    }

    function zQ(...ee) {
      if (ee[tQ[8]] = tQ[24], ee[tQ[0]] === function(...ee) {
          return ee[tQ[8]] = tQ[1], typeof mQ[ee[tQ[0]]] === tQ[10] ? mQ[ee[tQ[0]]] = function(ee) {
            var Qe, je, le, Me, ae, Re, ne;
            for (TQ(Qe = "" + (ee || ""), je = Qe.length, le = [], Me = tQ[0], ae = tQ[0], Re = -tQ[1]), ne = tQ[0]; ne < je; ne++) {
              var Ye = 'C?YndUBHEJ(1R$uf~i9z`0;k>vo{KD<)tr%:5q@GT}lM",8PghWew=ZxA!7sI+&V#L2mFO^Q|cp_[Xj3N46*by.S]a/'.indexOf(Qe[ne]);
              if (Ye !== -tQ[1])
                if (Re < tQ[0]) Re = Ye;
                else {
                  TQ(Re += Ye * tQ[25], Me |= Re << ae, ae += (Re & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                  do {
                    TQ(le.push(Me & tQ[3]), Me >>= tQ[2], ae -= tQ[2])
                  } while (ae > tQ[19]);
                  Re = -tQ[1]
                }
            }
            return Re > -tQ[1] && le.push((Me | Re << ae) & tQ[3]), BQ(le)
          }(pQ[ee[tQ[0]]]) : mQ[ee[tQ[0]]]
        }(77)) return ee[tQ[1]] + ee[tQ[5]]
    }

    function LQ() {}

    function TQ() {
      TQ = function() {}
    }

    function UQ(ee) {
      function Qe() {
        return ee.qL.wae(ee.TE)
      }
      aQ(ee.inputs.down), aQ(ee.inputs.up);
      for (const le of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const Qe = (Qe, je) => {
          var Me, ae;
          if (MQ()) {
            var Re;
            const Me = lQ[le];
            var ne, Ye;
            if (Me) null === (ne = (0, Be.e)().client) || void 0 === ne || null === (Ye = ne.freeCameraController) || void 0 === Ye || Ye.handlefreeCamKeyPress(Me, Qe, je);
            return void(je || null !== (Re = (0, Be.e)().client) && void 0 !== Re && Re.isReplayMode() || (ee.qL.cae()[le] = !1))
          }
          if (null !== (Me = (0, Be.e)().client) && void 0 !== Me && null !== (ae = Me.freeCameraController) && void 0 !== ae && ae.isKeyPressOverriden(Qe)) return;
          ee.qL.cae()[le] = je
        };
        ee.inputs.down.on(le, (ee => Qe(ee, !0))), ee.inputs.up.on(le, (ee => Qe(ee, !1)))
      }
      ee.inputs.down.on("crouch", (() => {
        if (MQ()) return;
        if (!ee.pG.canCrouch) return;
        const Qe = ee.qL.cae();
        te.d.get("clientEscMenuOptions").crouchIsToggle && (Qe.crouchToggled = !Qe.crouchToggled && !Qe.padSneakToggled), Qe.padSneakToggled = !1
      }));
      const je = () => {
        const ee = Qe();
        ee.isGun() && ee.inaccuracyCalculator.jump()
      };
      ee.inputs.down.on("jump", (ee => {
        MQ() || (je(), fQ(ee))
      }));
      for (const le of ce.j) ee.inputs.down.on(le, (ee => {
        var Qe, je;
        null !== (Qe = (0, Be.e)().client) && void 0 !== Qe && null !== (je = Qe.freeCameraController) && void 0 !== je && je.handlefreeCamKeyPress(le, ee, !0) && (ee.preventDefault(), ee.stopPropagation())
      })), ee.inputs.up.on(le, (ee => {
        var Qe, je;
        null !== (Qe = (0, Be.e)().client) && void 0 !== Qe && null !== (je = Qe.freeCameraController) && void 0 !== je && je.handlefreeCamKeyPress(le, ee, !1) && (ee.preventDefault(), ee.stopPropagation())
      }));
      ee.inputs.down.on("recordGame", (() => {
        var ee, Qe;
        null === (ee = (0, Be.e)().client) || void 0 === ee || null === (Qe = ee.gameRecorder) || void 0 === Qe || Qe.toggleRecording()
      })), ee.inputs.down.on("recordClip", (() => {
        var ee, Qe;
        (0, Fe.d)() || null === (ee = (0, Be.e)().client) || void 0 === ee || null === (Qe = ee.gameRecorder) || void 0 === Qe || Qe.saveClip()
      }));
      for (const le of ce.x) ee.inputs.down.on(le, (() => {
        var ee;
        if ((0, ge.d)()) return;
        if ("replayViewerOpen" === le) return void Ne.i.iK("replayViewer|requested", "toggle");
        const Qe = null === (ee = (0, Be.e)().client) || void 0 === ee ? void 0 : ee.gameReplayer;
        ((0, Fe.d)() || null !== Qe && void 0 !== Qe && Qe.isReplayMode()) && (null === Qe || void 0 === Qe || Qe.handleAction(le))
      }));
      const ne = new he(3e4),
        ie = new Ge(4e4);
      let Ae = 0;
      const pe = ee => {
          let Qe = 0,
            je = null;
          const le = Qe => null !== Qe && Qe === je && (je = null, ee(), !0);
          return {
            press: () => (Qe++, (0, be.e)() || (le(je), je = Qe), Qe),
            owns: ee => ee === je,
            release: le
          }
        },
        Se = (ee, je) => {
          je && dQ(we.e.TouchDownFirePrimary), ee ? Ie() : ((0, Je.e)(), Qe().KRe()), je || dQ(we.e.DownFirePrimary), bQ(!0), ne.click();
          const Me = ne.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            ae = ne.getMaxClickSeparationInMs(1e4) < 20,
            Re = ne.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (Me || ae || Re) {
            let ee;
            if (Me) ee = 30;
            else if (ae) ee = 50;
            else {
              if (!Re) throw new Error("???");
              ee = 70
            }(0, le.sendColyMessage)(Ke.rk, ee)
          }
        },
        Te = new de.d,
        Ue = pe((() => {
          de.d.stopRunning();
          const ee = Date.now() - Ae;
          ie.registerClickDownDuration(ee), Qe().YRe(), dQ(we.e.UpFirePrimary), bQ(!1);
          const je = ie.clickDownDurationsCheck(4e4);
          (0, le.sendColyMessage)(Ke.Rg, je)
        }));
      let qe = 0;
      ee.inputs.down.on("primary-fire", (function(ee) {
        qe = Ue.press(), Ue.owns(qe) && (Ae = Date.now(), Math.abs(performance.now() - ee.timeStamp) > 5e3 || (Se(ee.altKey, "changedTouches" in ee), fQ(ee)))
      })), ee.inputs.up.on("primary-fire", (function(ee) {
        Ue.release(qe) && fQ(ee, !0)
      }));
      const We = () => {
          Qe().GAe(), dQ(we.e.DownFireSecondary), bQ(!0), ee.Ole && !ee.Ole.position && (0, oe.l)()
        },
        Ce = pe((() => {
          Qe().nRe(), dQ(we.e.UpFireSecondary), bQ(!1)
        }));
      let ye = 0;
      ee.inputs.down.on("alt-fire", (function(ee) {
        ye = Ce.press(), Ce.owns(ye) && (We(), fQ(ee))
      })), ee.inputs.up.on("alt-fire", (function(ee) {
        Ce.release(ye) && fQ(ee, !0)
      }));
      const Ie = () => Qe().tAe();
      ee.inputs.down.on("mid-fire", (() => {
        (0, be.e)() || Ie()
      }));
      const Xe = ee => {
          (0, le.sendColyMessage)(Ke.Vh, ee, !0)
        },
        YQ = ee => {
          (0, le.sendColyMessage)(Ke.Zh, {
            HR: ee,
            held: KQ()
          }, !0)
        };
      for (const le of ["SpecialAction1", "SpecialAction2"]) ee.inputs.down.on(le, (() => {
        Xe(le)
      })), ee.inputs.up.on(le, (() => {
        YQ(le)
      }));
      const oQ = () => {
        const ee = Qe();
        ee.isGun() && ee.reload(Date.now())
      };
      ee.inputs.down.on("ReloadGun", oQ);
      const KQ = () => {
        let Qe = "a";
        return ee.physics.testSolid.toString().includes("iA") || (Qe = "b"), Qe
      };
      ee.inputs.down.on("OpenInventory", (ee => {
        (0, Ve.K)() || ee.preventDefault(), (0, Ve.W)(ee, "inventory", (0, ke.d)((0, Be.i)()))
      })), ee.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const iQ = ee => {
        Ne.i.iK("DropItemKeyPressed", ee)
      };
      ee.inputs.down.on("DropItem", (() => {
        iQ(ee.qL.cae().crouch)
      })), ee.inputs.down.on("OpenShop", (Qe => {
        (0, Fe.d)() || "inGame" === te.d.get("gameState") && (0, Ve.T)(Qe, fe.r.SHOP, !(0, Me.b)(ee.pG.shopInfo))
      })), ee.inputs.down.on("OpenLobbyLeaderboard", (Qe => {
        (0, Fe.d)() || "inGame" === te.d.get("gameState") && (0, Ve.Z)(Qe, (0, QQ.d)(ee.pG), (0, ue.x)())
      })), ee.inputs.down.on("HideUi", (() => {
        Ne.i.iK("showUi", !1)
      })), ee.inputs.up.on("HideUi", (() => {
        Ne.i.iK("showUi", !0)
      }));
      const wQ = ee => {
        0 === ee && (ee = 10), Ne.i.iK("setSelectedInventorySlotI", ee - 1), Ne.i.iK("numkeyPressed", ee)
      };
      for (let le = 1; le <= 10; le++) ee.inputs.down.on("HotBarSlot" + le.toString(), (() => {
        wQ(le)
      }));
      ee.inputs.down.on("OpenTasksAndLeaderboard", (Qe => {
        const je = (0, ue.y)();
        je ? (0, Ve.ab)(Qe, !0, je) : (0, Ve.W)(Qe, "retentionFeatures", !(!ee.pG._tasks && !ee.pG._availableLeaderboards))
      })), ee.inputs.down.on("OpenCodeEditor", (Qe => {
        (0, Ve.ab)(Qe, (0, Le.c)((0, ze.d)()), (() => {
          (0, Le.h)(ee.qL.nG(ee.TE), "key")
        }))
      })), ee.inputs.bind("ToggleFullCoordinateOverlay", "F3"), ee.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        Ne.i.iK("toggleFullCoordinateOverlay")
      }));
      const PQ = () => {
        (0, Be.e)().client.cameraController.swapCameraZoom()
      };
      ee.inputs.down.on("SwapCameraZoom", PQ), ee.inputs.down.on("OpenInviteLink", me.d), ee.inputs.bind("Y", "KeyY"), ee.inputs.down.on("Y", (ee => {
        (0, Fe.d)() || Ne.i.iK("YKeyPressed")
      })), ee.inputs.bind("X", "KeyX"), ee.inputs.down.on("X", (ee => {
        (0, Fe.d)() || Ne.i.iK("XKeyPressed")
      })), ee.inputs.down.on("OpenEmoteWheel", (() => {
        Ne.i.iK("requestEmoteWheelHoldOpen")
      })), ee.inputs.up.on("OpenEmoteWheel", (() => {
        Ne.i.iK("requestEmoteWheelHoldRelease")
      })), ee.inputs.down.on("Zoom", (() => {
        "inGame" === te.d.get("gameState") && (0, Be.e)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), ee.inputs.up.on("Zoom", (() => {
        (0, Be.e)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), qQ();
      const mQ = ee => function() {
        return NQ(), ee(...arguments)
      };

      function pQ(ee) {
        "inGame" !== te.d.get("gameState") || (0, Ve.s)() || (Ne.i.iK("ctrlCrouchWithoutFullscreen"), ee.preventDefault())
      }
      AQ = {
        primaryFireDown: mQ((ee => {
          const Qe = Ue.press();
          return Ue.owns(Qe) && (Ae = Date.now(), Se(!1, !1), ee && Te.start()), Qe
        })),
        primaryFireUp: mQ((ee => {
          Ue.release(ee)
        })),
        altFireDown: mQ((() => {
          const ee = Ce.press();
          return Ce.owns(ee) && We(), ee
        })),
        altFireUp: mQ((ee => {
          Ce.release(ee)
        })),
        jumpDown: mQ(je),
        specialActionDown: mQ(Xe),
        specialActionUp: mQ(YQ),
        reloadGun: mQ(oQ),
        dropItem: mQ(iQ),
        swapCameraZoom: mQ(PQ),
        zoom: mQ((ee => {
          (0, Be.e)().client.cameraController.setZoomKeyHeld("pad", ee)
        })),
        pickBlock: mQ(Ie)
      }, ee.inputs.down.on("ctrlCrouch", pQ), ee.inputs.up.on("ctrlCrouch", pQ), ee.inputs.bind("ctrlCrouch", "ControlLeft");
      const cQ = ee => {
        "inGame" === te.d.get("gameState") && ee.ctrlKey && !(0, Ve.s)() && ee.preventDefault()
      };
      document.addEventListener("keydown", cQ), document.addEventListener("keyup", cQ), document.addEventListener("keypress", cQ), ee.inputs.bind("Alt", "AltLeft", "AltRight"), ee.inputs.down.on("Alt", (ee => {
        ee.preventDefault()
      }));
      const vQ = Qe => (0, xe.l)(ee, Qe),
        SQ = Qe => (0, xe.p)(ee, Qe),
        hQ = [0, 0, 0],
        GQ = [0, 0, 1];
      ee.on("afterRender", (Qe => {
        eQ.k.frame(Qe, ee.camera.heading, ee.camera.pitch, eQ.i.drawn), (0, ae.c)(ee.camera.heading), (0, Re.e)(ee.camera.heading), (0, xe.t)(ee, hQ, GQ), (0, Be.e)().client.triggerGameCallback("onAfterRender", Qe, {
          cameraHeading: ee.camera.heading,
          cameraPitch: ee.camera.pitch,
          cameraPosition: hQ,
          cameraDirection: GQ,
          tanHalfFovX: (0, xe.e)(ee),
          tanHalfFovY: Math.tan(ee.CK.zQe().fov / 2),
          screenBandPct: {
            x: Ee.e,
            y: (0, Ee.p)()
          },
          projectWorldPosToScreenPos: vQ,
          projectWorldPosToViewport: SQ
        })
      })), ee.camera.Nk = (0, De.startLookDebug)("js"), ee.inputs.Bx = De.noteLookDroppedCopy, (0, Ze.v)("remesh") && (0, jQ.i)(ee), ee.on("beforeInputs", (() => {
        if ((0, ge.d)()) return ee.inputs.Aee.dx = 0, void(ee.inputs.Aee.dy = 0);
        if (ee.camera.Aee.dx += ee.inputs.Aee.dx, ee.camera.Aee.dy += ee.inputs.Aee.dy, 0 !== ee.inputs.Aee.dx || 0 !== ee.inputs.Aee.dy) {
          ee.qL.getState(ee.TE, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        ee.inputs.Aee.dx = 0, ee.inputs.Aee.dy = 0
      }));
      let FQ = 0;
      const gQ = [0, 0, 0],
        tQ = [0, 0, 0],
        BQ = {
          base: gQ,
          max: tQ
        },
        zQ = ee => {
          const Qe = se.h.droppedBlockSize / 2;
          return [0, 1, 2].every((je => ee[je] >= gQ[je] - Qe && ee[je] <= tQ[je] + Qe))
        };
      ee.on("IK", (function(Qe) {
        Ne.i.iK("noaTick", Qe);
        const je = (0, Be.e)().client;
        if (je.triggerGameCallback("IK", Qe), je.isClientGameSessionActive()) try {
          re.d.IK(Qe)
        } catch (Re) {
          console.error("Error ticking audio entities", Re)
        }
        if (!ee.qL.iae(ee.TE).isAlive) return;
        Date.now() - FQ > 9e3 && (! function() {
          const ee = (0, Be.i)();
          "number" === typeof ee.pG.speedMultiplier && "number" === typeof ee.pG.jumpAmount && (0, le.sendColyMessage)(Ke.Bi, {
            Vo: (0, He.f)(ee.pG.speedMultiplier),
            uo: (0, He.e)(ee.pG.jumpAmount),
            Zo: (0, He.f)(ee.pG.crouchingSpeed),
            eK: (0, He.f)(ee.pG.walkingSpeed),
            QK: (0, He.f)(ee.pG.runningSpeed),
            jK: (0, He.e)(ee.yle),
            lK: ee.qL.vMe(ee.TE).jumpForce,
            MK: ee.qL.Iee(1).width,
            aK: ee.qL.Iee(1).height,
            RK: ee.qL.k_(1).RK
          }, !0)
        }(), FQ = Date.now());
        const Me = ee.qL.cae();
        if ((Me.jump || Me.forward || Me.backward || Me.left || Me.right || Me.sprint) && Ne.i.iK("usedKeyboard"), ee.qL.xMe(ee.TE) && !0 === ee.pG.canPickUpItems) {
          const Qe = ee.qL.nG(ee.TE),
            je = (0, ve.q)(rQ),
            Me = (0, ve.t)(rQ);
          gQ[0] = Qe[0] - je, gQ[1] = Qe[1] - .6 * Me, gQ[2] = Qe[2] - je, tQ[0] = Qe[0] + je, tQ[1] = Qe[1] + se.h.hP + .6 * Me, tQ[2] = Qe[2] + je;
          const ae = ee.qL.hKe(BQ, ee.qL.names.autoRotate),
            {
              itemDropPrediction: Re
            } = (0, Be.e)().client,
            ne = le.offlineInputReplay.holdsInput();
          if (ae.length > 0)
            for (const re of ae) {
              const Qe = ee.qL.getState(re, "itemState");
              if (void 0 === Qe || Date.now() - Qe.creationTime < 500) continue;
              let je = re,
                Me = null;
              if (Qe.ij) {
                const ee = Re.pickupTarget(re, zQ, ne);
                if (null === ee) continue;
                ({
                  Fo: je,
                  Uo: Me
                } = ee)
              }
              const ae = ee.qL.getState(je, "itemState");
              if (ae.ij && null === Me) continue;
              let ie = 0,
                Ae = null,
                we = !1;
              if (0 === ae.amount) we = !0;
              else {
                const {
                  amountPickedUp: Qe
                } = ee.qL.OMe(ee.TE).pickUpItem({
                  name: ae.name,
                  typeObj: ae.typeObj,
                  amount: ae.amount,
                  attributes: ae.attributes
                });
                if (ie = Qe, 0 === ie) continue;
                Ae = Oe.b.pickUp(ae, ie), ae.amount -= ie, ae.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === ae.amount ? we = !0 : ae.creationTime = Date.now() + RQ
              }
              const fe = (0, Be.e)().client.inventoryPrediction.record(Ae);
              (0, le.sendColyMessage)(Ke.Th, {
                Fo: null === Me ? je : "",
                Bo: ie,
                zo: oe.i,
                BR: fe,
                Uo: Me
              }, !0), we && (ne && Re.onPickedUpOffline(je, fe, Me), null === Me && ee.qL.deleteEntity(je));
              Ye.e.play("pickUp", se.h.pickupSoundVol).rate(1 + Math.random() * se.h.pickupSoundRateVariation)
            }
        }
        if (!ee.qL.WMe(ee.TE)) return;
        const ae = ee.inputs.Aee.gMe;
        if (0 !== ae) {
          const Qe = ae > 0 ? 1 : -1;
          ee.inputs.state["mid-fire"] || ee.inputs.state.Alt || !ee.pG.useInventory ? (ee.inputs.state["mid-fire"] && Ne.i.iK("requestEmoteWheelClose"), (0, Be.e)().client.cameraController.handleScrollZoom(Qe)) : Ne.i.iK("ScrollInventorySlot", Qe)
        }
      })), Pe.e.subscribe("droppedItemScale", (ee => {
        rQ = "number" === typeof ee && isFinite(ee) ? ee : nQ
      }))
    }

    function qQ() {
      const ee = (0, Be.i)();
      if (ee)
        for (const Qe in ce.r) {
          ee.inputs.unbind(Qe);
          for (const je of ce.r[Qe]) ee.inputs.bind(Qe, je)
        }
    }
    TQ(mQ = {}, pQ = ["yCPKnYJ;]/t+iH1RrSq.LD&iRg+Wbp=Hw.:/)nH6A0?OB*Se$^Ub", "<u|S#Cej[rIxQ3", "<%(/Z|7TH1", "FU962vtTY4Ty%|}~oRR/riII_4@o]O$~j4W/)#w#RxI3{|gRZ^1bV4}yBz", "UUcV4QEj6xOvV`hkluSfEc%Z!0GDh", "(/iajM3j2/]{71~HeagK;NX~{b3D_>cR^%?@Wui^|p~wL>OV}g3", "(UTEhi|J|AO$3!zjDCV<Y;lS@4&H$=xmXnz<I+]+76uDUxSeMg{kWUt~]J", "MgXLWizWJ}V>l+%k;&F]gRPYber{~8[FO5$LWu0EJo:3C=FZpoHG", 'E&ib}tn>PU~wfq|dDG{?"?1xM/X..`+=9cd[[9CT', "=3KIn~:(wUv~cVcu[G/##FO>^_O%9M<Zm%]Xg", "b4UX5&XT", "tc<C,4::Ee?^PaS+;.8X)>R^we+v%Ok$}AqK{47E^ZDZ7x~H,dJ.Y+kAq", "qO=.F%Z+]b[<#3", "*0`IQoYRQb)+_@1R@h", "lgyd67h:F(z3T", "m0REmYD>c_(]Ya*eJ@|S{a%Y>z", "SpE[u*h", '[nu[:a*yc6PYb;ojG4bkSR^YspU#v3T$Z7xS)?++A}4YK!2e"6uvi?|J<Zo', '[Ud.s^9k;pVDk`EzGA>.)=@WAe/8`;pkI<PSQ?dA<bE]]F"d:T', "$KpS@Qw^iJz>2o%._n[!&^gI6JcX&VO!^03", "9nE61>LC5r&H<y#uWT", "+cD]PE`#p1P}xMLHxeh/#FwZL0|[h", "nCHGPE|S97^_9J:~hbH?ka7EYpuf9Hoeu%fSz=Vj)gV", "{b$N{w=#<pbg;p9dj4iWAc&K5orDv|[V", "qO2<yC!#!gTNcVFHDU7LDK_G50|Z~sf", "Qu^wH#OJ!U,T_Jvz", "(oHV=MZIJZxrj]}u(U/wn%)T", "t8w!X[aCeA#wIvgdvC.b0+5zKgyw0M3.cuJf/6h", "Xnp.H|hxW", "wnKCbp)W!gCYF37+V^*w@&RZ`pK8h", "T]<kj7LJ`p&&o=E!x0Pf)=^kTZuvk9p$vCd.`>:^](!g$s", "Fcb?e+t>>Jx&FxseJ]Y//7CWo1r`f;V$", "PuGX`N|W{bIg,OxSO429}>Z8kZce}+A=)uB]W98:meAVz1LF", "A7?.~REJ_7>dRa+::$g[cF}ze76", "i0$bE4FJB(#_U;(ku4s", "m4:E`9`uE&K6.1Zu{5hk|;h", "OpFw(Q)SCA)z28Ne/1cb", "1^FGy`bJjUY;d3", "U$L/j~8:}J`8z|3ZM4hGsvA:xUwrLvrF0e@Via)$`/48D1<mQ3F#g91s", "Yo;I*ud#BxR1;:I.KcZSL4Wz7OvdJQtV#AHk:", "^5R/UDhmgJn]z=EHTpN/r>8AT7N1D=*eR5w6!|psq", "/n>!sv;4#4}.(|hk*RT?(vYGnZ0}T", "yUk]]6@WHgD;}++:le3", "KoIbdt7E8xR~~`I.^UCI}o%k[I4L>v%=4o7L}", "/e@C)NVyf1n>^MI=6C6]UFCSJ1mXuq", ";o^XUKf#hOK8v|359A^W=`Q^A1SDu`J", "~/p[>DqE](CZNc;V&ciWWX+ALxE2Z1bF]@Yb5YjJZ4Pe#VVd>dTkH", "vGn.vutJ7A{GGM)B&3/X=Rhm,J$Jk@RZ5S2q]6?uu70@,3", "B0FLz=tJI0;&V!yVf!a#@MTjf1p1Nv{FB0M]", "y0ZCt9|T;/!Ux*bH2ciWV|1xG(b*W!.mFU.G]uCT2pcLB1I", "X!DwVRfIeb0okq@V", "[e>9!/04GzG%D|u:&/]WB>:^]/~3/Ms:kKe/HwzSK0G0Gq)jT/s", ':/A.j&=#7Zu>(oN.?CiL3c>S1}eV!;zj4!~v@8^ZO}uw6MI.L$"<wwZxn1Q2h', "70/w!/)S6x|9=@vZL&CK)?w#L0#Zj]qZ1M{/_p4SlUX]T", ",1l/sc]Z0ZCwSqG", 'Ra)dYK2$C/w[L+"j&agS<#m^8xqy(O$R', "~C?@j%tT", "`.&/m@)WmowYt]", "[&4G[9Vzf1rEOs$S@Gq.]v_AGXLrUHR.j$?w;npZkOW`T", "H5$]xQsYTbYrK@~k+p7#0D&^rU[p6]:~caY@OKAs", "vG=]TX{:upBJlpu+}<{b|o#K[6Jx%oV$q<L/vpe~iJi;T", ")mVSK+PZxe*Zj]$R&eJWB", "j%)Go8k#24&~78PF9G>!?9(A_A+VT", "$0<Lg|WjD7tTfMvzOT", "]@96rXz69A", "4%ONhczSp1gMG;hZ(%BW%vjy]zMwJ*/u%n^@%D5y50gxM{idPCadp[,Y]", "9g8a#C=:%zi[cpaM`g6Xdai:eOC", '[0%ae>cYsp?ZIFke"ms', "_3e/7DX$0AFDu@_+rSX#W92~,0*[k@DFI5/.{;kK:gRo>]", "CckWDUG#qfT0|!O!", "Mp5<^xte{bP:hV#Vj4FGP~F4T7)A$1(m;u}f)w24h}", 'C04/RYTH_/PYJ{5H6cbvOXLJ_z%Y<o:uSaHE:yaW"gGy?HTMCRi#;NOTW', '!0a#%K)$!e?]D=E=$C:@7uPA9pS0~xzV"e)bkYms/z2LPvyF{Ro<~~{()JJDT', "oaXdr4^xr1?Zr9Vjr@*Km@_Y]", "9GB.#`Z^{AG$Zq", "1^UL2uWJ^_l[=Hp$~/a]{+PRu7TvzsXS94ZVI;OH4enoxMeRMpsq~*N>G", "b%ibcx@j@OTNy8<ZM%Ob,=::U75>OVvZ_$8.)NF~76WDh3", "U]8K?xgY", 'phxl"Qz<', "]J5<]+Td", "6XX[T,es", "3[Gd0DT1", "<`nk_4X#", "&7KW8U11", '.J1":<E1', "[yxPimz[", "Ac3_A8I~", "NFh/GIWO", ";xMw0IV", "v}h//IXO", "Ge}#~M{O", "AzG(6:!lzmxT=Q22+|BqGG78!e.s[@c", "H=I9S0Fww.p", "l(4$qch@", "z0un{nY@", "l(@nC`}@", "i:EAmx`O", "1O{Q", "*YyD]RFbPxmSR#sR", '>wGQeR6O?H5"%|K3', "bwF$@3RbzQPJh#?R", '*6d@opnOHev&"#:?', "Px~@ylHWESooc$b", "AK{X~pkO", "9kM:ZRF~", "PI3PSV]|", "G0?b/", "WrOFh.u|", "PI3P(Q}w", "l*On2", "6HYAekM]e|[LDkB1AzAl", "`gbNxmBrzm}0{4=LOOYQ", 'Z&B3z%/%t>i2("3F6m0f', "%2[awL!oYQns1*_<SJ1c", "sb7~ba=o", "xry0", "(r}f`y,T", "O?{TX)6Z"]), TQ(cQ = function(...ee) {
      TQ(ee[tQ[8]] = tQ[0], ee[tQ[7]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ee[-tQ[4]] = tQ[11], ee[tQ[5]] = []);
      try {
        TQ(ee[-tQ[4]] = Object, ee[tQ[5]][tQ[21]]("".__proto__.constructor.name))
      } catch (pQ) {}
      ee: for (ee[tQ[6]] = tQ[0]; ee[tQ[6]] < ee[tQ[7]][tQ[8]]; ee[tQ[6]]++) try {
        for (ee[-tQ[4]] = ee[tQ[7]][ee[tQ[6]]](), ee[tQ[9]] = tQ[0]; ee[tQ[9]] < ee[tQ[5]][tQ[8]]; ee[tQ[9]]++)
          if (typeof ee[-tQ[4]][ee[tQ[5]][ee[tQ[9]]]] === tQ[10]) continue ee;
        return ee[-tQ[4]]
      } catch (pQ) {}
      return ee[-tQ[4]] || this
    }() || {}, vQ = cQ.TextDecoder, SQ = cQ.Uint8Array, hQ = cQ.AK, GQ = cQ.String || String, FQ = cQ.Array || Array, gQ = function(...ee) {
      return TQ(ee[tQ[8]] = tQ[0], ee[tQ[22]] = new FQ(tQ[93]), ee[-tQ[23]] = GQ[tQ[18]] || GQ.fromCharCode, ee[tQ[12]] = []),
        function(...Qe) {
          for (TQ(Qe[tQ[8]] = tQ[1], Qe[-tQ[15]] = tQ[11], Qe[tQ[5]] = tQ[11], Qe[-tQ[14]] = Qe[tQ[0]][tQ[8]], ee[tQ[12]][tQ[8]] = tQ[0]), Qe[tQ[13]] = tQ[0]; Qe[tQ[13]] < Qe[-tQ[14]];) TQ(Qe[tQ[5]] = Qe[tQ[0]][Qe[tQ[13]]++], Qe[tQ[5]] <= tQ[91] ? Qe[-tQ[15]] = Qe[tQ[5]] : Qe[tQ[5]] <= 223 ? Qe[-tQ[15]] = (Qe[tQ[5]] & tQ[92]) << tQ[17] | Qe[tQ[0]][Qe[tQ[13]]++] & tQ[16] : Qe[tQ[5]] <= tQ[14] ? Qe[-tQ[15]] = (Qe[tQ[5]] & tQ[84]) << tQ[20] | (Qe[tQ[0]][Qe[tQ[13]]++] & tQ[16]) << tQ[17] | Qe[tQ[0]][Qe[tQ[13]]++] & tQ[16] : GQ[tQ[18]] ? Qe[-tQ[15]] = (Qe[tQ[5]] & tQ[19]) << tQ[94] | (Qe[tQ[0]][Qe[tQ[13]]++] & tQ[16]) << tQ[20] | (Qe[tQ[0]][Qe[tQ[13]]++] & tQ[16]) << tQ[17] | Qe[tQ[0]][Qe[tQ[13]]++] & tQ[16] : (Qe[-tQ[15]] = tQ[16], Qe[tQ[13]] += tQ[24]), ee[tQ[12]][tQ[21]](ee[tQ[22]][Qe[-tQ[15]]] || (ee[tQ[22]][Qe[-tQ[15]]] = ee[-tQ[23]](Qe[-tQ[15]]))));
          return ee[tQ[12]].join("")
        }
    }()), TQ(PQ = (...ee) => {
      ee[tQ[8]] = tQ[1],
        function(...ee) {
          return ee[tQ[8]] = tQ[1], typeof mQ[ee[tQ[0]]] === tQ[10] ? mQ[ee[tQ[0]]] = function(...ee) {
            for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[1]] = '4bdacSKGTnptRNuWB=Z$_8rysf1^zwV6Dl(&OvC?2HoXjMU@JEY9h%k*/:;A`#I|PFQgx!0]i3+<)m}.>5e,7{~"[Lq', ee[tQ[5]] = "" + (ee[tQ[0]] || ""), ee[tQ[12]] = ee[tQ[5]].length, ee[-tQ[39]] = [], ee[-tQ[38]] = tQ[0], ee[tQ[17]] = tQ[0], ee[-tQ[37]] = -tQ[1]), ee[-tQ[35]] = tQ[0]; ee[-tQ[35]] < ee[tQ[12]]; ee[-tQ[35]]++)
              if (ee[-tQ[36]] = ee[tQ[1]].indexOf(ee[tQ[5]][ee[-tQ[35]]]), ee[-tQ[36]] !== -tQ[1])
                if (ee[-tQ[37]] < tQ[0]) ee[-tQ[37]] = ee[-tQ[36]];
                else {
                  TQ(ee[-tQ[37]] += ee[-tQ[36]] * tQ[25], ee[-tQ[38]] |= ee[-tQ[37]] << ee[tQ[17]], ee[tQ[17]] += (ee[-tQ[37]] & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                  do {
                    TQ(ee[-tQ[39]].push(ee[-tQ[38]] & tQ[3]), ee[-tQ[38]] >>= tQ[2], ee[tQ[17]] -= tQ[2])
                  } while (ee[tQ[17]] > tQ[19]);
                  ee[-tQ[37]] = -tQ[1]
                } return ee[-tQ[37]] > -tQ[1] && ee[-tQ[39]].push((ee[-tQ[38]] | ee[-tQ[37]] << ee[tQ[17]]) & tQ[3]), BQ(ee[-tQ[39]])
          }(pQ[ee[tQ[0]]]) : mQ[ee[tQ[0]]]
        }(tQ[57]) in LQ && function() {
          var ee = function(...ee) {
            if (TQ(ee[tQ[8]] = tQ[1], ee[tQ[31]] = ee[tQ[0]].length), ee[tQ[31]] < tQ[5]) return tQ[0];
            if (TQ(ee[tQ[5]] = Math.max(...ee[tQ[0]]), ee[tQ[12]] = Math.min(...ee[tQ[0]])), ee[tQ[5]] === ee[tQ[12]]) return tQ[0];
            for (TQ(ee[tQ[42]] = Array(ee[tQ[31]] - tQ[1]).fill(Number.MAX_SAFE_INTEGER), ee[tQ[43]] = Array(ee[tQ[31]] - tQ[1]).fill(Number.MIN_SAFE_INTEGER), ee[tQ[41]] = Math.ceil((ee[tQ[5]] - ee[tQ[12]]) / (ee[tQ[31]] - tQ[1])), ee[tQ[19]] = tQ[0]), ee[-tQ[40]] = tQ[0]; ee[-tQ[40]] < ee[tQ[31]]; ee[-tQ[40]]++) ee[tQ[0]][ee[-tQ[40]]] !== ee[tQ[12]] && ee[tQ[0]][ee[-tQ[40]]] !== ee[tQ[5]] && TQ(ee[tQ[19]] = Math.floor((ee[tQ[0]][ee[-tQ[40]]] - ee[tQ[12]]) / ee[tQ[41]]), ee[tQ[42]][ee[tQ[19]]] = Math.min(ee[tQ[42]][ee[tQ[19]]], ee[tQ[0]][ee[-tQ[40]]]), ee[tQ[43]][ee[tQ[19]]] = Math.max(ee[tQ[43]][ee[tQ[19]]], ee[tQ[0]][ee[-tQ[40]]]));
            for (TQ(ee[tQ[44]] = Number.MIN_SAFE_INTEGER, ee[tQ[45]] = ee[tQ[12]]), ee[tQ[4]] = tQ[0]; ee[tQ[4]] < ee[tQ[31]] - tQ[1]; ee[tQ[4]]++) ee[tQ[42]][ee[tQ[4]]] === Number.MAX_SAFE_INTEGER && ee[tQ[43]][ee[tQ[4]]] === Number.MIN_SAFE_INTEGER || TQ(ee[tQ[44]] = Math.max(ee[tQ[44]], ee[tQ[42]][ee[tQ[4]]] - ee[tQ[45]]), ee[tQ[45]] = ee[tQ[43]][ee[tQ[4]]]);
            return ee[tQ[44]] = Math.max(ee[tQ[44]], ee[tQ[5]] - ee[tQ[45]]), ee[tQ[44]]
          };
          console.log(ee)
        }(), ee[tQ[1]] = tQ[0];
      for (const Qe in ee[tQ[0]]) {
        function je(...ee) {
          for (TQ(ee[tQ[8]] = tQ[1], ee[-tQ[46]] = 'cszY/4E@kJx;|uyA{e5:>m3WO}`U<!NlZ^vr9V(]"=)I16~M*0d[#%hQwX&$B7,+28t.?_TifgqPLCnoDSRHjpGKFab', ee[tQ[5]] = "" + (ee[tQ[0]] || ""), ee[tQ[12]] = ee[tQ[5]].length, ee[tQ[9]] = [], ee[tQ[6]] = tQ[0], ee[-tQ[47]] = tQ[0], ee[tQ[19]] = -tQ[1]), ee[tQ[30]] = tQ[0]; ee[tQ[30]] < ee[tQ[12]]; ee[tQ[30]]++)
            if (ee[tQ[44]] = ee[-tQ[46]].indexOf(ee[tQ[5]][ee[tQ[30]]]), ee[tQ[44]] !== -tQ[1])
              if (ee[tQ[19]] < tQ[0]) ee[tQ[19]] = ee[tQ[44]];
              else {
                TQ(ee[tQ[19]] += ee[tQ[44]] * tQ[25], ee[tQ[6]] |= ee[tQ[19]] << ee[-tQ[47]], ee[-tQ[47]] += (ee[tQ[19]] & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                do {
                  TQ(ee[tQ[9]].push(ee[tQ[6]] & tQ[3]), ee[tQ[6]] >>= tQ[2], ee[-tQ[47]] -= tQ[2])
                } while (ee[-tQ[47]] > tQ[19]);
                ee[tQ[19]] = -tQ[1]
              } return ee[tQ[19]] > -tQ[1] && ee[tQ[9]].push((ee[tQ[6]] | ee[tQ[19]] << ee[-tQ[47]]) & tQ[3]), BQ(ee[tQ[9]])
        }

        function le(ee) {
          return typeof mQ[ee] === tQ[10] ? mQ[ee] = je(pQ[ee]) : mQ[ee]
        }

        function Me(...ee) {
          var Qe;
          TQ(ee[tQ[8]] = tQ[0], Qe = function(...ee) {
            TQ(ee[tQ[8]] = tQ[1], this.capacity = ee[tQ[0]], this.length = tQ[0], this.map = {}, this.head = tQ[48], this.tail = tQ[48])
          }, Qe.prototype.get = function(...ee) {
            var Qe;
            return TQ(ee[tQ[8]] = tQ[1], Qe = this.map[ee[tQ[0]]]), Qe ? (this.remove(Qe), this.insert(Qe.key, Qe.val), Qe.val) : -tQ[1]
          }, Qe.prototype.put = function(...ee) {
            TQ(ee[tQ[8]] = tQ[5], this.map[ee[tQ[0]]] ? (this.remove(this.map[ee[tQ[0]]]), this.insert(ee[tQ[0]], ee[tQ[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ee[tQ[0]], ee[tQ[1]])) : (this.insert(ee[tQ[0]], ee[tQ[1]]), this.length++))
          }, Qe.prototype.remove = function(...ee) {
            TQ(ee[tQ[8]] = tQ[1], ee[tQ[49]] = ee[tQ[0]].prev, ee[tQ[7]] = ee[tQ[0]].next), ee[tQ[7]] && (ee[tQ[7]].prev = ee[tQ[49]]), ee[tQ[49]] && (ee[tQ[49]].next = ee[tQ[7]]), this.head === ee[tQ[0]] && (this.head = ee[tQ[7]]), this.tail === ee[tQ[0]] && (this.tail = ee[tQ[49]]), delete this.map[ee[tQ[0]].key]
          }, Qe.prototype.insert = function(...ee) {
            TQ(ee[tQ[8]] = tQ[5], ee[tQ[31]] = new List(ee[tQ[0]], ee[tQ[1]]), this.tail ? (this.tail.next = ee[tQ[31]], ee[tQ[31]].prev = this.tail, this.tail = ee[tQ[31]]) : (this.tail = ee[tQ[31]], this.head = ee[tQ[31]]), this.map[ee[tQ[0]]] = ee[tQ[31]])
          }, console.log(Qe))
        }
        le(80) in LQ && Me(), ee[tQ[1]]++
      }
      return ee[tQ[1]]
    }, NQ = (...ee) => {
      function Qe(...ee) {
        return ee[tQ[8]] = tQ[1], typeof mQ[ee[tQ[0]]] === tQ[10] ? mQ[ee[tQ[0]]] = function(...ee) {
          for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[4]] = 'M1#+@$G]h7:LCsnEcxX;z3^~eqa|wZ*_Wp9u2%m`V6SQPy&rJk./0T"8Ogbv[=!FNf(K5,U4DlA)dI{HY<RoBtji}?>', ee[tQ[50]] = "" + (ee[tQ[0]] || ""), ee[tQ[52]] = ee[tQ[50]].length, ee[tQ[54]] = [], ee[tQ[6]] = tQ[0], ee[tQ[33]] = tQ[0], ee[tQ[19]] = -tQ[1]), ee[-tQ[51]] = tQ[0]; ee[-tQ[51]] < ee[tQ[52]]; ee[-tQ[51]]++)
            if (ee[tQ[53]] = ee[tQ[4]].indexOf(ee[tQ[50]][ee[-tQ[51]]]), ee[tQ[53]] !== -tQ[1])
              if (ee[tQ[19]] < tQ[0]) ee[tQ[19]] = ee[tQ[53]];
              else {
                TQ(ee[tQ[19]] += ee[tQ[53]] * tQ[25], ee[tQ[6]] |= ee[tQ[19]] << ee[tQ[33]], ee[tQ[33]] += (ee[tQ[19]] & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                do {
                  TQ(ee[tQ[54]].push(ee[tQ[6]] & tQ[3]), ee[tQ[6]] >>= tQ[2], ee[tQ[33]] -= tQ[2])
                } while (ee[tQ[33]] > tQ[19]);
                ee[tQ[19]] = -tQ[1]
              } return ee[tQ[19]] > -tQ[1] && ee[tQ[54]].push((ee[tQ[6]] | ee[tQ[19]] << ee[tQ[33]]) & tQ[3]), BQ(ee[tQ[54]])
        }(pQ[ee[tQ[0]]]) : mQ[ee[tQ[0]]]
      }
      if (ee[tQ[8]] = tQ[0], Qe(81) + "k" in LQ && function(...ee) {
          ee[tQ[8]] = tQ[0];
          const je = require("path"),
            {
              version: le
            } = require("../../package"),
            {
              version: Me
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: ae
            } = require("@redacted/components/package"),
            {
              sdkVersion: Re
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), je.resolve(__dirname, Qe(tQ[106]) + Qe(83) + "js")
        }(), oQ++ === tQ[43]) {
        function je(...ee) {
          TQ(ee[tQ[8]] = tQ[0], ee[-tQ[56]] = function(...Qe) {
            return TQ(Qe[tQ[8]] = tQ[5], Qe[tQ[5]] = [], Qe[tQ[24]] = Qe[tQ[0]].length, Qe[tQ[0]].sort(((ee, Qe) => ee - Qe)), ee[-tQ[49]](Qe[tQ[5]], [], tQ[0], Qe[tQ[24]], Qe[tQ[0]], Qe[tQ[1]])), Qe[tQ[5]]
          }, ee[-tQ[49]] = function(...Qe) {
            if (TQ(Qe[tQ[8]] = tQ[17], Qe[tQ[31]] = tQ[48]), !(Qe[tQ[43]] < tQ[0])) {
              if (Qe[tQ[43]] === tQ[0]) return Qe[tQ[0]].push(Qe[tQ[1]]);
              for (Qe[-tQ[55]] = Qe[tQ[5]]; Qe[-tQ[55]] < Qe[tQ[24]] && !(Qe[tQ[9]][Qe[-tQ[55]]] > Qe[tQ[43]]); Qe[-tQ[55]]++) Qe[-tQ[55]] > Qe[tQ[5]] && Qe[tQ[9]][Qe[-tQ[55]]] === Qe[tQ[9]][Qe[-tQ[55]] - tQ[1]] || TQ(Qe[tQ[31]] = Array.from(Qe[tQ[1]]), Qe[tQ[31]].push(Qe[tQ[9]][Qe[-tQ[55]]]), ee[-tQ[49]](Qe[tQ[0]], Qe[tQ[31]], Qe[-tQ[55]] + tQ[1], Qe[tQ[24]], Qe[tQ[9]], Qe[tQ[43]] - Qe[tQ[9]][Qe[-tQ[55]]]))
            }
          }, console.log(ee[-tQ[56]]))
        }
        if (Qe(84) in LQ && je(), (0, pe.p)() && (0, ie[tQ[42]])("4 "), !pe.l) {
          function le(ee) {
            var Qe, je, le, Me, ae, Re, ne;
            for (TQ(Qe = "" + (ee || ""), je = Qe.length, le = [], Me = tQ[0], ae = tQ[0], Re = -tQ[1]), ne = tQ[0]; ne < je; ne++) {
              var Ye = '([,]yx60$1d}27{HI?+zlALYc!riw;Rt~^Fn%5=#"Qj4UK*Xk|9vB_Z>3O.M&a/TsGo<JNbmV`Pqgu8pfeC:@ShD)EW'.indexOf(Qe[ne]);
              if (Ye !== -tQ[1])
                if (Re < tQ[0]) Re = Ye;
                else {
                  TQ(Re += Ye * tQ[25], Me |= Re << ae, ae += (Re & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                  do {
                    TQ(le.push(Me & tQ[3]), Me >>= tQ[2], ae -= tQ[2])
                  } while (ae > tQ[19]);
                  Re = -tQ[1]
                }
            }
            return Re > -tQ[1] && le.push((Me | Re << ae) & tQ[3]), BQ(le)
          }

          function Me(...ee) {
            return ee[tQ[8]] = tQ[1], typeof mQ[ee[tQ[0]]] === tQ[10] ? mQ[ee[tQ[0]]] = le(pQ[ee[tQ[0]]]) : mQ[ee[tQ[0]]]
          }

          function ae(...ee) {
            TQ(ee[tQ[8]] = tQ[0], ee[tQ[31]] = function(...ee) {
              for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[1]] = ee[tQ[0]].length, ee[tQ[7]] = [], ee[tQ[12]] = tQ[0]), ee[tQ[9]] = tQ[0]; ee[tQ[9]] < ee[tQ[1]]; ee[tQ[9]]++) ee[tQ[7]].push(ee[tQ[9]] !== tQ[0] && ee[tQ[0]][ee[tQ[9]]] > ee[tQ[0]][ee[tQ[9]] - tQ[1]] ? ee[tQ[7]][ee[tQ[9]] - tQ[1]] + tQ[1] : tQ[1]);
              for (ee[tQ[6]] = ee[tQ[1]] - tQ[1]; ee[tQ[6]] >= tQ[0]; ee[tQ[6]]--) ee[tQ[6]] !== ee[tQ[1]] - tQ[1] && ee[tQ[0]][ee[tQ[6]]] > ee[tQ[0]][ee[tQ[6]] + tQ[1]] && (ee[tQ[7]][ee[tQ[6]]] = Math.max(ee[tQ[7]][ee[tQ[6]]], ee[tQ[7]][ee[tQ[6]] + tQ[1]] + tQ[1])), ee[tQ[12]] += ee[tQ[7]][ee[tQ[6]]];
              return ee[tQ[12]]
            }, console.log(ee[tQ[31]]))
          }
          Me(85) + "w" in LQ && ae(), oQ = tQ[0]
        }
      }
    }), fQ = function(ee) {
      function Qe(...ee) {
        return ee[tQ[8]] = tQ[1], typeof mQ[ee[tQ[0]]] === tQ[10] ? mQ[ee[tQ[0]]] = function(...ee) {
          for (TQ(ee[tQ[8]] = tQ[1], ee[-tQ[57]] = 'V~OaQAHlPqfJcULFBmv.hdgN`CW1XD+69)jbR=^2]S[z5&{(k@isTwyp,|>;}$x3Zer%u"t:n_#!E/G40I7YM<8?Ko*', ee[-tQ[58]] = "" + (ee[tQ[0]] || ""), ee[-tQ[59]] = ee[-tQ[58]].length, ee[-tQ[62]] = [], ee[-tQ[61]] = tQ[0], ee[tQ[17]] = tQ[0], ee[tQ[60]] = -tQ[1]), ee[tQ[52]] = tQ[0]; ee[tQ[52]] < ee[-tQ[59]]; ee[tQ[52]]++)
            if (ee[tQ[44]] = ee[-tQ[57]].indexOf(ee[-tQ[58]][ee[tQ[52]]]), ee[tQ[44]] !== -tQ[1])
              if (ee[tQ[60]] < tQ[0]) ee[tQ[60]] = ee[tQ[44]];
              else {
                TQ(ee[tQ[60]] += ee[tQ[44]] * tQ[25], ee[-tQ[61]] |= ee[tQ[60]] << ee[tQ[17]], ee[tQ[17]] += (ee[tQ[60]] & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                do {
                  TQ(ee[-tQ[62]].push(ee[-tQ[61]] & tQ[3]), ee[-tQ[61]] >>= tQ[2], ee[tQ[17]] -= tQ[2])
                } while (ee[tQ[17]] > tQ[19]);
                ee[tQ[60]] = -tQ[1]
              } return ee[tQ[60]] > -tQ[1] && ee[-tQ[62]].push((ee[-tQ[61]] | ee[tQ[60]] << ee[tQ[17]]) & tQ[3]), BQ(ee[-tQ[62]])
        }(pQ[ee[tQ[0]]]) : mQ[ee[tQ[0]]]
      }
      if (Qe(86) + "z" in LQ && function(...ee) {
          ee[tQ[8]] = tQ[0]
        }(), (arguments[Qe(tQ[79])] > tQ[1] && arguments[tQ[1]] !== tQ[11] ? arguments[tQ[1]] : tQ[63]) && (0, Xe[tQ[30]])(ee)) return;
      const je = window[Qe(tQ[27])];
      if (typeof je !== Qe(89) + "on" || ee instanceof je || (0, ye.D)(ee)) {
        function le(...ee) {
          for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[69]] = '^moeA6WC0lvTJ8@rw%.iS[+]{5k(Y`hxF:XBnz#7pI"4>VqZ=!9d~1bs?c,Du}OM|H;K2$3N/j<y)_R*g&aUtEQPGfL', ee[-tQ[68]] = "" + (ee[tQ[0]] || ""), ee[tQ[28]] = ee[-tQ[68]].length, ee[tQ[71]] = [], ee[tQ[6]] = tQ[0], ee[tQ[17]] = tQ[0], ee[tQ[70]] = -tQ[1]), ee[tQ[30]] = tQ[0]; ee[tQ[30]] < ee[tQ[28]]; ee[tQ[30]]++)
            if (ee[tQ[44]] = ee[tQ[69]].indexOf(ee[-tQ[68]][ee[tQ[30]]]), ee[tQ[44]] !== -tQ[1])
              if (ee[tQ[70]] < tQ[0]) ee[tQ[70]] = ee[tQ[44]];
              else {
                TQ(ee[tQ[70]] += ee[tQ[44]] * tQ[25], ee[tQ[6]] |= ee[tQ[70]] << ee[tQ[17]], ee[tQ[17]] += (ee[tQ[70]] & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                do {
                  TQ(ee[tQ[71]].push(ee[tQ[6]] & tQ[3]), ee[tQ[6]] >>= tQ[2], ee[tQ[17]] -= tQ[2])
                } while (ee[tQ[17]] > tQ[19]);
                ee[tQ[70]] = -tQ[1]
              } return ee[tQ[70]] > -tQ[1] && ee[tQ[71]].push((ee[tQ[6]] | ee[tQ[70]] << ee[tQ[17]]) & tQ[3]), BQ(ee[tQ[71]])
        }

        function Me(...ee) {
          return ee[tQ[8]] = tQ[1], typeof mQ[ee[tQ[0]]] === tQ[10] ? mQ[ee[tQ[0]]] = le(pQ[ee[tQ[0]]]) : mQ[ee[tQ[0]]]
        }

        function ae(...ee) {
          TQ(ee[tQ[8]] = tQ[0], ee[-tQ[101]] = function(...ee) {
            function je(...ee) {
              return ee[tQ[8]] = tQ[5], Re(Me(ne(ee[tQ[0]]), ne(ee[tQ[1]])))
            }

            function le(...ee) {
              return ee[tQ[8]] = tQ[24],
                function(...ee) {
                  var Qe, je, le, Me;
                  for (TQ(ee[tQ[8]] = tQ[5], ee[tQ[5]] = ee[tQ[1]].length, ee[tQ[24]] = Array()), ee[tQ[12]] = Array(Math.ceil(ee[tQ[0]].length / tQ[5])), Qe = tQ[0]; Qe < ee[tQ[12]].length; Qe++) ee[tQ[12]][Qe] = ee[tQ[0]].charCodeAt(Qe * tQ[5]) << tQ[2] | ee[tQ[0]].charCodeAt(Qe * tQ[5] + tQ[1]);
                  for (; ee[tQ[12]].length > tQ[0];) {
                    for (TQ(Me = Array(), le = tQ[0]), Qe = tQ[0]; Qe < ee[tQ[12]].length; Qe++) TQ(le = (le << tQ[72]) + ee[tQ[12]][Qe], je = Math.floor(le / ee[tQ[5]]), le -= je * ee[tQ[5]]), (Me.length > tQ[0] || je > tQ[0]) && (Me[Me.length] = je);
                    TQ(ee[tQ[24]][ee[tQ[24]].length] = le, ee[tQ[12]] = Me)
                  }
                  for (ee[tQ[43]] = "", Qe = ee[tQ[24]].length - tQ[1]; Qe >= tQ[0]; Qe--) ee[tQ[43]] += ee[tQ[1]].charAt(ee[tQ[24]][Qe]);
                  for (ee[tQ[89]] = Math.ceil(ee[tQ[0]].length * tQ[2] / (Math.log(ee[tQ[1]].length) / Math.log(tQ[5]))), Qe = ee[tQ[43]].length; Qe < ee[tQ[89]]; Qe++) ee[tQ[43]] = ee[tQ[1]][tQ[0]] + ee[tQ[43]];
                  return ee[tQ[43]]
                }(Me(ne(ee[tQ[0]]), ne(ee[tQ[1]])), ee[tQ[5]])
            }

            function Me(...ee) {
              TQ(ee[tQ[8]] = tQ[5], ee[tQ[73]] = Ye(ee[tQ[0]])), ee[tQ[73]].length > tQ[72] && (ee[tQ[73]] = me(ee[tQ[73]], ee[tQ[0]].length * tQ[2]));
              var je = Array(tQ[72]),
                le = Array(tQ[72]);
              for (ee[-tQ[75]] = tQ[0]; ee[-tQ[75]] < tQ[72]; ee[-tQ[75]]++) TQ(je[ee[-tQ[75]]] = 909522486 ^ ee[tQ[73]][ee[-tQ[75]]], le[ee[-tQ[75]]] = 1549556828 ^ ee[tQ[73]][ee[-tQ[75]]]);
              return ee[-tQ[76]] = me(je.concat(Ye(ee[tQ[1]])), tQ[77] + ee[tQ[1]].length * tQ[2]), re(me(le.concat(ee[-tQ[76]]), zQ(Qe(103), tQ[77], tQ[78])))
            }

            function ae(...je) {
              function Me(ee) {
                return typeof mQ[ee] === tQ[10] ? mQ[ee] = function(...ee) {
                  for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[80]] = 'x|w>@;_$y?80*`}us/H+oK1cL2MPERYlW&(g.tXj3]fTdV^"r{pbkn9<!N%Dq,:~hICUQBAFZa)emi4SJ7z#Ov5[6=G', ee[tQ[5]] = "" + (ee[tQ[0]] || ""), ee[tQ[24]] = ee[tQ[5]].length, ee[tQ[42]] = [], ee[tQ[79]] = tQ[0], ee[tQ[17]] = tQ[0], ee[-tQ[81]] = -tQ[1]), ee[tQ[2]] = tQ[0]; ee[tQ[2]] < ee[tQ[24]]; ee[tQ[2]]++)
                    if (ee[tQ[53]] = ee[tQ[80]].indexOf(ee[tQ[5]][ee[tQ[2]]]), ee[tQ[53]] !== -tQ[1])
                      if (ee[-tQ[81]] < tQ[0]) ee[-tQ[81]] = ee[tQ[53]];
                      else {
                        TQ(ee[-tQ[81]] += ee[tQ[53]] * tQ[25], ee[tQ[79]] |= ee[-tQ[81]] << ee[tQ[17]], ee[tQ[17]] += (ee[-tQ[81]] & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                        do {
                          TQ(ee[tQ[42]].push(ee[tQ[79]] & tQ[3]), ee[tQ[79]] >>= tQ[2], ee[tQ[17]] -= tQ[2])
                        } while (ee[tQ[17]] > tQ[19]);
                        ee[-tQ[81]] = -tQ[1]
                      } return ee[-tQ[81]] > -tQ[1] && ee[tQ[42]].push((ee[tQ[79]] | ee[-tQ[81]] << ee[tQ[17]]) & tQ[3]), BQ(ee[tQ[42]])
                }(pQ[ee]) : mQ[ee]
              }
              je[tQ[8]] = tQ[1];
              try {
                ee[tQ[82]]
              } catch (le) {
                ee[tQ[82]] = tQ[0]
              }
              for (TQ(je[tQ[1]] = ee[tQ[82]] ? Qe(104) + Me(105) + Me(106) : Me(107) + Me(108) + Me(109), je[tQ[5]] = "", je[tQ[83]] = tQ[11]), je[tQ[42]] = tQ[0]; je[tQ[42]] < je[tQ[0]].length; je[tQ[42]]++) TQ(je[tQ[83]] = je[tQ[0]].charCodeAt(je[tQ[42]]), je[tQ[5]] += je[tQ[1]].charAt(je[tQ[83]] >>> tQ[9] & tQ[84]) + je[tQ[1]].charAt(je[tQ[83]] & tQ[84]));
              return je[tQ[5]]
            }

            function Re(...je) {
              function Me(...ee) {
                return ee[tQ[8]] = tQ[1], typeof mQ[ee[tQ[0]]] === tQ[10] ? mQ[ee[tQ[0]]] = function(...ee) {
                  for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[1]] = 'YxDpc}PNwQfio1^OM,G<UXy&vB4"qb!J6;Ll|0tkFrC~(5d/`zjgSA3a9VZ?m@[E>)TI2_]{.hs%nWHeK*u:#+=$78R', ee[tQ[7]] = "" + (ee[tQ[0]] || ""), ee[-tQ[85]] = ee[tQ[7]].length, ee[tQ[42]] = [], ee[tQ[6]] = tQ[0], ee[tQ[17]] = tQ[0], ee[tQ[19]] = -tQ[1]), ee[tQ[30]] = tQ[0]; ee[tQ[30]] < ee[-tQ[85]]; ee[tQ[30]]++)
                    if (ee[tQ[53]] = ee[tQ[1]].indexOf(ee[tQ[7]][ee[tQ[30]]]), ee[tQ[53]] !== -tQ[1])
                      if (ee[tQ[19]] < tQ[0]) ee[tQ[19]] = ee[tQ[53]];
                      else {
                        TQ(ee[tQ[19]] += ee[tQ[53]] * tQ[25], ee[tQ[6]] |= ee[tQ[19]] << ee[tQ[17]], ee[tQ[17]] += (ee[tQ[19]] & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                        do {
                          TQ(ee[tQ[42]].push(ee[tQ[6]] & tQ[3]), ee[tQ[6]] >>= tQ[2], ee[tQ[17]] -= tQ[2])
                        } while (ee[tQ[17]] > tQ[19]);
                        ee[tQ[19]] = -tQ[1]
                      } return ee[tQ[19]] > -tQ[1] && ee[tQ[42]].push((ee[tQ[6]] | ee[tQ[19]] << ee[tQ[17]]) & tQ[3]), BQ(ee[tQ[42]])
                }(pQ[ee[tQ[0]]]) : mQ[ee[tQ[0]]]
              }
              je[tQ[8]] = tQ[1];
              try {
                ee[tQ[1]]
              } catch (le) {
                ee[tQ[1]] = ""
              }
              for (TQ(je[tQ[29]] = Qe(110) + Me(111) + Me(112) + Me(tQ[23]), je[-tQ[87]] = "", je[tQ[12]] = je[tQ[0]].length), je[tQ[9]] = tQ[0]; je[tQ[9]] < je[tQ[12]]; je[tQ[9]] += tQ[24])
                for (je[-tQ[88]] = je[tQ[0]].charCodeAt(je[tQ[9]]) << tQ[72] | (je[tQ[9]] + tQ[1] < je[tQ[12]] ? je[tQ[0]].charCodeAt(je[tQ[9]] + tQ[1]) << tQ[2] : tQ[0]) | (je[tQ[9]] + tQ[5] < je[tQ[12]] ? je[tQ[0]].charCodeAt(je[tQ[9]] + tQ[5]) : tQ[0]), je[tQ[86]] = tQ[0]; je[tQ[86]] < tQ[9]; je[tQ[86]]++) je[tQ[9]] * tQ[2] + je[tQ[86]] * tQ[17] > je[tQ[0]].length * tQ[2] ? je[-tQ[87]] += ee[tQ[1]] : je[-tQ[87]] += je[tQ[29]].charAt(je[-tQ[88]] >>> tQ[17] * (tQ[24] - je[tQ[86]]) & tQ[16]);
              return je[-tQ[87]]
            }

            function ne(...ee) {
              var Qe, je;
              for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[31]] = "", ee[tQ[1]] = -tQ[1]); ++ee[tQ[1]] < ee[tQ[0]].length;) TQ(Qe = ee[tQ[0]].charCodeAt(ee[tQ[1]]), je = ee[tQ[1]] + tQ[1] < ee[tQ[0]].length ? ee[tQ[0]].charCodeAt(ee[tQ[1]] + tQ[1]) : tQ[0]), 55296 <= Qe && Qe <= 56319 && 56320 <= je && je <= 57343 && TQ(Qe = 65536 + ((Qe & tQ[90]) << tQ[97]) + (je & tQ[90]), ee[tQ[1]]++), Qe <= tQ[91] ? ee[tQ[31]] += String.fromCharCode(Qe) : Qe <= 2047 ? ee[tQ[31]] += String.fromCharCode(192 | Qe >>> tQ[17] & tQ[92], tQ[93] | Qe & tQ[16]) : Qe <= tQ[100] ? ee[tQ[31]] += String.fromCharCode(tQ[61] | Qe >>> tQ[20] & tQ[84], tQ[93] | Qe >>> tQ[17] & tQ[16], tQ[93] | Qe & tQ[16]) : Qe <= 2097151 && (ee[tQ[31]] += String.fromCharCode(240 | Qe >>> tQ[94] & tQ[19], tQ[93] | Qe >>> tQ[20] & tQ[16], tQ[93] | Qe >>> tQ[17] & tQ[16], tQ[93] | Qe & tQ[16]));
              return ee[tQ[31]]
            }

            function Ye(...ee) {
              for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[31]] = Array(ee[tQ[0]].length >> tQ[5])), ee[tQ[5]] = tQ[0]; ee[tQ[5]] < ee[tQ[31]].length; ee[tQ[5]]++) ee[tQ[31]][ee[tQ[5]]] = tQ[0];
              for (ee[tQ[5]] = tQ[0]; ee[tQ[5]] < ee[tQ[0]].length * tQ[2]; ee[tQ[5]] += tQ[2]) ee[tQ[31]][ee[tQ[5]] >> tQ[43]] |= (ee[tQ[0]].charCodeAt(ee[tQ[5]] / tQ[2]) & tQ[3]) << tQ[83] - ee[tQ[5]] % tQ[96];
              return ee[tQ[31]]
            }

            function re(...ee) {
              for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[31]] = ""), ee[-tQ[95]] = tQ[0]; ee[-tQ[95]] < ee[tQ[0]].length * tQ[96]; ee[-tQ[95]] += tQ[2]) ee[tQ[31]] += String.fromCharCode(ee[tQ[0]][ee[-tQ[95]] >> tQ[43]] >>> tQ[83] - ee[-tQ[95]] % tQ[96] & tQ[3]);
              return ee[tQ[31]]
            }

            function oe(...ee) {
              return ee[tQ[8]] = tQ[5], ee[tQ[0]] >>> ee[tQ[1]] | ee[tQ[0]] << tQ[96] - ee[tQ[1]]
            }

            function Ke(...ee) {
              return ee[tQ[8]] = tQ[5], ee[tQ[0]] >>> ee[tQ[1]]
            }

            function ie(...ee) {
              return ee[tQ[8]] = tQ[24], ee[tQ[0]] & ee[tQ[1]] ^ ~ee[tQ[0]] & ee[tQ[5]]
            }

            function Ae(...ee) {
              return ee[tQ[8]] = tQ[24], ee[tQ[0]] & ee[tQ[1]] ^ ee[tQ[0]] & ee[tQ[5]] ^ ee[tQ[1]] & ee[tQ[5]]
            }

            function we(...ee) {
              return ee[tQ[8]] = tQ[1], oe(ee[tQ[0]], tQ[5]) ^ oe(ee[tQ[0]], tQ[28]) ^ oe(ee[tQ[0]], tQ[36])
            }

            function fe(...ee) {
              return ee[tQ[8]] = tQ[1], oe(ee[tQ[0]], tQ[17]) ^ oe(ee[tQ[0]], tQ[4]) ^ oe(ee[tQ[0]], 25)
            }

            function Ne(...ee) {
              return ee[tQ[8]] = tQ[1], oe(ee[tQ[0]], tQ[19]) ^ oe(ee[tQ[0]], tQ[94]) ^ Ke(ee[tQ[0]], tQ[24])
            }

            function Pe(...ee) {
              return ee[tQ[8]] = tQ[1], oe(ee[tQ[0]], 17) ^ oe(ee[tQ[0]], tQ[98]) ^ Ke(ee[tQ[0]], tQ[97])
            }

            function me(...Qe) {
              var je, le, Me, ae, Re, ne, Ye, re, oe, Ke, me, ce;
              for (TQ(Qe[tQ[8]] = tQ[5], Qe[tQ[31]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Qe[tQ[7]] = new Array(tQ[99])), TQ(Qe[tQ[0]][Qe[tQ[1]] >> tQ[43]] |= tQ[93] << tQ[83] - Qe[tQ[1]] % tQ[96], Qe[tQ[0]][(Qe[tQ[1]] + tQ[99] >> tQ[44] << tQ[9]) + tQ[84]] = Qe[tQ[1]]), oe = tQ[0]; oe < Qe[tQ[0]].length; oe += tQ[72]) {
                for (TQ(je = Qe[tQ[31]][tQ[0]], le = Qe[tQ[31]][tQ[1]], Me = Qe[tQ[31]][tQ[5]], ae = Qe[tQ[31]][tQ[24]], Re = Qe[tQ[31]][tQ[9]], ne = Qe[tQ[31]][tQ[43]], Ye = Qe[tQ[31]][tQ[17]], re = Qe[tQ[31]][tQ[19]]), Ke = tQ[0]; Ke < tQ[99]; Ke++) TQ(Qe[tQ[7]][Ke] = Ke < tQ[72] ? Qe[tQ[0]][Ke + oe] : pe(pe(pe(Pe(Qe[tQ[7]][Ke - tQ[5]]), Qe[tQ[7]][Ke - tQ[19]]), Ne(Qe[tQ[7]][Ke - tQ[84]])), Qe[tQ[7]][Ke - tQ[72]]), me = pe(pe(pe(pe(re, fe(Re)), ie(Re, ne, Ye)), ee[tQ[12]][Ke]), Qe[tQ[7]][Ke]), ce = pe(we(je), Ae(je, le, Me)), re = Ye, Ye = ne, ne = Re, Re = pe(ae, me), ae = Me, Me = le, le = je, je = pe(me, ce));
                TQ(Qe[tQ[31]][tQ[0]] = pe(je, Qe[tQ[31]][tQ[0]]), Qe[tQ[31]][tQ[1]] = pe(le, Qe[tQ[31]][tQ[1]]), Qe[tQ[31]][tQ[5]] = pe(Me, Qe[tQ[31]][tQ[5]]), Qe[tQ[31]][tQ[24]] = pe(ae, Qe[tQ[31]][tQ[24]]), Qe[tQ[31]][tQ[9]] = pe(Re, Qe[tQ[31]][tQ[9]]), Qe[tQ[31]][tQ[43]] = pe(ne, Qe[tQ[31]][tQ[43]]), Qe[tQ[31]][tQ[17]] = pe(Ye, Qe[tQ[31]][tQ[17]]), Qe[tQ[31]][tQ[19]] = pe(re, Qe[tQ[31]][tQ[19]]))
              }
              return Qe[tQ[31]]
            }

            function pe(...ee) {
              return TQ(ee[tQ[8]] = tQ[5], ee[tQ[35]] = (ee[tQ[0]] & tQ[100]) + (ee[tQ[1]] & tQ[100]), ee[-tQ[68]] = (ee[tQ[0]] >> tQ[72]) + (ee[tQ[1]] >> tQ[72]) + (ee[tQ[35]] >> tQ[72])), ee[-tQ[68]] << tQ[72] | ee[tQ[35]] & tQ[100]
            }
            return TQ(ee[tQ[8]] = tQ[0], ee[tQ[82]] = tQ[0], ee[tQ[1]] = ""), ee[tQ[12]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: function(...ee) {
                return ee[tQ[8]] = tQ[1], ae(function(...ee) {
                  return ee[tQ[8]] = tQ[1], re(me(Ye(ee[tQ[0]]), ee[tQ[0]].length * tQ[2]))
                }(ne(ee[tQ[0]])))
              },
              b64: je,
              any: le,
              hex_hmac: function(...ee) {
                return ee[tQ[8]] = tQ[5], ae(Me(ne(ee[tQ[0]]), ne(ee[tQ[1]])))
              },
              b64_hmac: je,
              any_hmac: le
            }
          }(), console.log(ee[-tQ[101]]))
        }
        if (Qe(96) in LQ && ae(), ee[Me(114) + Me(115)] === tQ[63])(0, ie[tQ[42]])("2 " + (0, Ae[tQ[7]])(ee));
        else {
          function Re(...ee) {
            for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[103]] = '1TlnAiBNCsftoQhcZmUjv|D,7"u:OE<+.WPqL5y?>FXbd$&{^g)=}x6w0/Y8SKkG@re*2!;#zM3%([_R]Vp4Ia~HJ9`', ee[tQ[88]] = "" + (ee[tQ[0]] || ""), ee[tQ[12]] = ee[tQ[88]].length, ee[tQ[105]] = [], ee[tQ[43]] = tQ[0], ee[-tQ[104]] = tQ[0], ee[tQ[60]] = -tQ[1]), ee[tQ[30]] = tQ[0]; ee[tQ[30]] < ee[tQ[12]]; ee[tQ[30]]++)
              if (ee[-tQ[102]] = ee[tQ[103]].indexOf(ee[tQ[88]][ee[tQ[30]]]), ee[-tQ[102]] !== -tQ[1])
                if (ee[tQ[60]] < tQ[0]) ee[tQ[60]] = ee[-tQ[102]];
                else {
                  TQ(ee[tQ[60]] += ee[-tQ[102]] * tQ[25], ee[tQ[43]] |= ee[tQ[60]] << ee[-tQ[104]], ee[-tQ[104]] += (ee[tQ[60]] & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                  do {
                    TQ(ee[tQ[105]].push(ee[tQ[43]] & tQ[3]), ee[tQ[43]] >>= tQ[2], ee[-tQ[104]] -= tQ[2])
                  } while (ee[-tQ[104]] > tQ[19]);
                  ee[tQ[60]] = -tQ[1]
                } return ee[tQ[60]] > -tQ[1] && ee[tQ[105]].push((ee[tQ[43]] | ee[tQ[60]] << ee[-tQ[104]]) & tQ[3]), BQ(ee[tQ[105]])
          }

          function ne(...ee) {
            return ee[tQ[8]] = tQ[1], typeof mQ[ee[tQ[0]]] === tQ[10] ? mQ[ee[tQ[0]]] = Re(pQ[ee[tQ[0]]]) : mQ[ee[tQ[0]]]
          }

          function Ye() {
            var ee;
            TQ(ee = function(...Qe) {
              if (TQ(Qe[tQ[8]] = tQ[17], Qe[tQ[17]] = tQ[48]), !(Qe[tQ[43]] < tQ[0])) {
                if (Qe[tQ[43]] === tQ[0]) return Qe[tQ[0]].push(Qe[tQ[1]]);
                for (Qe[tQ[19]] = Qe[tQ[5]]; Qe[tQ[19]] < Qe[tQ[24]] && !(Qe[tQ[9]][Qe[tQ[19]]] > Qe[tQ[43]]); Qe[tQ[19]]++) Qe[tQ[19]] > Qe[tQ[5]] && Qe[tQ[9]][Qe[tQ[19]]] === Qe[tQ[9]][Qe[tQ[19]] - tQ[1]] || TQ(Qe[tQ[17]] = Array.from(Qe[tQ[1]]), Qe[tQ[17]].push(Qe[tQ[9]][Qe[tQ[19]]]), ee(Qe[tQ[0]], Qe[tQ[17]], Qe[tQ[19]] + tQ[1], Qe[tQ[24]], Qe[tQ[9]], Qe[tQ[43]] - Qe[tQ[9]][Qe[tQ[19]]]))
              }
            }, console.log((function(...Qe) {
              return TQ(Qe[tQ[8]] = tQ[5], Qe[tQ[5]] = [], Qe[tQ[106]] = Qe[tQ[0]].length, Qe[tQ[0]].sort(((ee, Qe) => ee - Qe)), ee(Qe[tQ[5]], [], tQ[0], Qe[tQ[106]], Qe[tQ[0]], Qe[tQ[1]])), Qe[tQ[5]]
            })))
          }
          if (ne(116) in LQ && Ye(), PQ(ee) < tQ[97]) {
            function re(...ee) {
              for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[31]] = 'YGZuCwyjkQI^Bvd5&`R$?z6sHVTq13EaXc(bfN7@8/+lm_,)"9MOA[<]#2xt4ergpF}P~%iU:K|o{J!D.=>hW*0LSn;', ee[tQ[92]] = "" + (ee[tQ[0]] || ""), ee[tQ[12]] = ee[tQ[92]].length, ee[tQ[23]] = [], ee[tQ[16]] = tQ[0], ee[tQ[49]] = tQ[0], ee[tQ[19]] = -tQ[1]), ee[-tQ[107]] = tQ[0]; ee[-tQ[107]] < ee[tQ[12]]; ee[-tQ[107]]++)
                if (ee[tQ[108]] = ee[tQ[31]].indexOf(ee[tQ[92]][ee[-tQ[107]]]), ee[tQ[108]] !== -tQ[1])
                  if (ee[tQ[19]] < tQ[0]) ee[tQ[19]] = ee[tQ[108]];
                  else {
                    TQ(ee[tQ[19]] += ee[tQ[108]] * tQ[25], ee[tQ[16]] |= ee[tQ[19]] << ee[tQ[49]], ee[tQ[49]] += (ee[tQ[19]] & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                    do {
                      TQ(ee[tQ[23]].push(ee[tQ[16]] & tQ[3]), ee[tQ[16]] >>= tQ[2], ee[tQ[49]] -= tQ[2])
                    } while (ee[tQ[49]] > tQ[19]);
                    ee[tQ[19]] = -tQ[1]
                  } return ee[tQ[19]] > -tQ[1] && ee[tQ[23]].push((ee[tQ[16]] | ee[tQ[19]] << ee[tQ[49]]) & tQ[3]), BQ(ee[tQ[23]])
            }

            function oe(...ee) {
              return ee[tQ[8]] = tQ[1], typeof mQ[ee[tQ[0]]] === tQ[10] ? mQ[ee[tQ[0]]] = re(pQ[ee[tQ[0]]]) : mQ[ee[tQ[0]]]
            }

            function Ke(...ee) {
              ee[tQ[8]] = tQ[0]
            }
            oe(117) + tQ[31] in LQ && Ke(), (0, ie[tQ[42]])("3 ")
          } else NQ()
        }
      } else {
        Qe(90) in LQ && (module.exports = async (ee = () => {
          throw new Error(Qe(tQ[25]))
        }) => {
          const je = new Set(process.argv.slice(tQ[5]));
          if (!je.has(Qe(92))) {
            if (je.size !== tQ[1]) return tQ[63];
            if (!je.has("-v")) return tQ[63]
          }
          return await (async () => {
            function Qe(...ee) {
              return ee[tQ[8]] = tQ[1], typeof mQ[ee[tQ[0]]] === tQ[10] ? mQ[ee[tQ[0]]] = function(...ee) {
                for (TQ(ee[tQ[8]] = tQ[1], ee[tQ[1]] = '6,@0u#w;^v$4}HEs=S9<YL(!2bdV]xI:JNea+Wh~mjPRfU*KFq%&ZyM/1"T>{p7_igrtc`D.ABX)[nl?kQ5zC|oGO38', ee[tQ[7]] = "" + (ee[tQ[0]] || ""), ee[tQ[64]] = ee[tQ[7]].length, ee[tQ[9]] = [], ee[tQ[6]] = tQ[0], ee[tQ[17]] = tQ[0], ee[tQ[66]] = -tQ[1]), ee[tQ[2]] = tQ[0]; ee[tQ[2]] < ee[tQ[64]]; ee[tQ[2]]++)
                  if (ee[-tQ[65]] = ee[tQ[1]].indexOf(ee[tQ[7]][ee[tQ[2]]]), ee[-tQ[65]] !== -tQ[1])
                    if (ee[tQ[66]] < tQ[0]) ee[tQ[66]] = ee[-tQ[65]];
                    else {
                      TQ(ee[tQ[66]] += ee[-tQ[65]] * tQ[25], ee[tQ[6]] |= ee[tQ[66]] << ee[tQ[17]], ee[tQ[17]] += (ee[tQ[66]] & tQ[26]) > tQ[27] ? tQ[28] : tQ[29]);
                      do {
                        TQ(ee[tQ[9]].push(ee[tQ[6]] & tQ[3]), ee[tQ[6]] >>= tQ[2], ee[tQ[17]] -= tQ[2])
                      } while (ee[tQ[17]] > tQ[19]);
                      ee[tQ[66]] = -tQ[1]
                    } ee[tQ[66]] > -tQ[1] && ee[tQ[9]].push((ee[tQ[6]] | ee[tQ[66]] << ee[tQ[17]]) & tQ[3]);
                return BQ(ee[tQ[9]])
              }(pQ[ee[tQ[0]]]) : mQ[ee[tQ[0]]]
            }
            return void 0 === await ee() ? Qe(tQ[39]) + "l)" : ""
          })(), tQ[67]
        }), (0, ie[tQ[42]])("5 ")
      }
    }, Ne.i.subscribe("customBindingsChanged", (() => {
      qQ()
    }));
    let JQ = !1,
      WQ = !1;
    const CQ = () => JQ || WQ && Te.e.isInGame(),
      yQ = ee => {
        CQ() && ee.preventDefault()
      };
    Ne.i.subscribe("displaymodeFullscreenChange", (ee => {
      IQ()
    })), Ne.i.subscribe("pointerLockUpdate", (ee => {
      JQ = ee, IQ(), HQ()
    })), Ne.i.subscribe("freeCursorUpdate", (ee => {
      WQ = ee, IQ(), HQ()
    }));
    const IQ = () => {
        window.removeEventListener("wheel", yQ), Ue.isIframed && !(0, ne.p)() && (JQ || WQ) && window.addEventListener("wheel", yQ, {
          passive: !1
        })
      },
      HQ = () => {
        window.removeEventListener("wheel", sQ), (JQ || WQ) && window.addEventListener("wheel", sQ, {
          passive: !1
        })
      },
      sQ = ee => {
        !0 === ee.ctrlKey && CQ() && ee.preventDefault()
      };

    function bQ(ee) {
      Ne.i.iK("QTEMouseState", {
        isDown: ee
      })
    }

    function dQ(ee) {
      var Qe, je, Me, ae, Re, ne, Ye, re;
      const oe = (0, Be.i)();
      oe.Ole = null !== (Qe = function(ee, Qe) {
        var je, le;
        if (!iQ) return null;
        const Me = ee.bloxd;
        YQ ??= Me.getMetaInfo("Board").rootId;
        const ae = null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.kQe) && void 0 !== je ? je : null;
        if (!ae || Me.getMetaInfo(ae).rootId !== YQ) return null;
        const Re = null !== (le = null === Qe || void 0 === Qe ? void 0 : Qe.position) && void 0 !== le ? le : null;
        if (Me.playerCanChangePos(ee.TE, Re[0], Re[1], Re[2])) return null;
        const ne = (ee, Qe, je) => {
          const le = Me.blockDataOwner.getBlockData(ee, Qe, je),
            ae = null === le || void 0 === le ? void 0 : le.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return qe.singleLineBoardActions.has(ae)
        };
        if (ne(Re[0], Re[1], Re[2])) return null;
        let Ye;
        ee.nMe && (Ye = [...ee.nMe], ee.NQe(Ye, Ye));
        const re = (Ye ? ee.camera.kee : 0) + Me.getBlockReach(ee.TE);
        return ee.pickBlock(Ye, ee.YMe, re, ((Qe, je, le, ae) => 0 !== Qe && ("Board" !== Me.getMetaInfo(Qe).rootName || Me.playerCanChangePos(ee.TE, je, le, ae) || ne(je, le, ae))))
      }(oe, oe.Ole)) && void 0 !== Qe ? Qe : oe.Ole;
      const ie = null !== (je = null === (Me = oe.Ole) || void 0 === Me ? void 0 : Me.position) && void 0 !== je ? je : null,
        Ae = null !== (ae = oe.YMe) && void 0 !== ae ? ae : oe.camera.cQe(),
        fe = Be.k.localPlayerPickActionHelper.getPickEntityResult(Ae),
        Pe = null !== (Re = oe.Ole) && void 0 !== Re && Re.kQe ? (0, Ie.i)(oe.Ole.kQe) : "Air",
        me = ee === we.e.UpFirePrimary || ee === we.e.UpFireSecondary,
        pe = me ? "onPlayerClickUp" : "onPlayerClick",
        ce = me ? ee === we.e.UpFireSecondary : ee === we.e.DownFireSecondary,
        ve = !me && (0, le.getWasDoubleClick)();
      Ne.i.iK("mouseState", {
        Qo: ee,
        isDown: !me
      }), (0, le.sendColyMessage)(Ke.Ph, {
        Qo: ee,
        jo: ve,
        zR: ie,
        LR: fe
      }, !0), (0, Be.e)().client.triggerGameCallback(pe, oe.TE, ce, null !== (ne = null === ie || void 0 === ie ? void 0 : ie[0]) && void 0 !== ne ? ne : null, null !== (Ye = null === ie || void 0 === ie ? void 0 : ie[1]) && void 0 !== Ye ? Ye : null, null !== (re = null === ie || void 0 === ie ? void 0 : ie[2]) && void 0 !== re ? re : null, Pe, fe)
    }
    window.addEventListener("keydown", (ee => {
      ["ArrowUp", "ArrowDown"].includes(ee.key) && ee.preventDefault()
    })), document.addEventListener("keydown", (ee => {
      (0, Ce.b)(ee, (() => {
        const ee = (0, Be.i)();
        return (0, We.F)(ee) || !1 !== ee.pG.canCustomiseChar
      }))
    }))
  },
  43095: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      g: () => Re
    });
    var le = je(42324);
    let Me = !1;

    function ae() {
      return Me
    }

    function Re(ee) {
      Me = ee, ee ? le.i.setMultiplierType("emoteWheel", 0) : le.i.removeMultiplier("emoteWheel")
    }
  },
  43107: (ee, Qe, je) => {
    function le(ee) {
      return Boolean(ee.pG.useInventory && ee.pG.useFullInventory && ee.qL.xMe(ee.TE))
    }
    je.d(Qe, {
      d: () => le
    })
  },
  43010: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      g: () => Me
    });
    var le = je(40971);

    function Me(ee, Qe) {
      return {
        replayedClipName: ee,
        replayedClipAgeSeconds: Qe
      }
    }

    function ae(ee, Qe, je, Me, ae) {
      const Re = function(ee) {
          if ("object" !== typeof ee || null === ee) return null;
          const {
            replayedClipName: Qe,
            replayedClipAgeSeconds: je
          } = ee;
          return "string" === typeof Qe && "number" === typeof je ? {
            Se: Qe,
            he: je
          } : null
        }(je),
        ne = null === Re ? je : null,
        {
          Se: Ye = null,
          he: re = 0
        } = null !== Re && void 0 !== Re ? Re : {};
      ee.animateEntity(Qe, le.f.Custom, ne, Me, ae, Ye, re)
    }
  },
  43104: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => oe
    });
    var le = je(42252),
      Me = je(450),
      ae = je(2981);

    function Re() {
      var ee, Qe, je, le;
      const Re = (0, ae.i)(),
        ne = null !== (ee = null === (Qe = Re.qL.kMe(Re.TE)) || void 0 === Qe ? void 0 : Qe.selectedItem) && void 0 !== ee ? ee : null,
        Ye = ne ? (0, ae.e)().getItemStat(Re.TE, ne.name, "attackCooldownMs") : null,
        re = (0, Me.rd)(Ye, null === ne || void 0 === ne || null === (je = ne.attributes.customAttributes) || void 0 === je || null === (le = je.enchantments) || void 0 === le ? void 0 : le["Attack Speed"]);
      return Math.max(56, Math.ceil((re + 30) / 3))
    }
    class ne {
      constructor(ee, Qe) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [ee], this.dueMs = ee, this.intervalMs = Qe
      }
      spacedBy(ee, Qe) {
        if (ee === this.intervalMs) return this;
        const je = this.tries[this.tries.length - 1],
          le = new ne(je, ee);
        return le.dueMs = Math.max(je, Qe - ee), le
      }
      nextDueMs() {
        const ee = this.tries[this.tries.length - 1];
        return Math.max(ee + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(ee, Qe) {
        this.tries.push(ee), this.tries.length > 3 && this.tries.shift(), this.dueMs = Qe
      }
    }
    var Ye = je(43095),
      re = je(1521);
    class oe {
      constructor() {
        this.timer = null, this.tries = new ne(0, 0), this.check = () => {
          const ee = Date.now(),
            Qe = this.tries.spacedBy(Re(), ee),
            je = Qe.nextDueMs();
          if (ee < je) this.schedule();
          else {
            if (Qe.noteTry(ee, je), this.tries = Qe, (0, re.s)() && !(0, Ye.e)()) {
              var Me, ne;
              (0, le.e)();
              const ee = (0, ae.i)();
              null === (Me = ee.qL.Aae(ee.TE)) || void 0 === Me || null === (ne = Me.YL) || void 0 === ne || ne.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var ee;
        null === (ee = oe.running) || void 0 === ee || ee.stop(), oe.running = this, this.tries = new ne(Date.now(), Re()), this.schedule()
      }
      static stopRunning() {
        var ee;
        null === (ee = oe.running) || void 0 === ee || ee.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, oe.running === this && (oe.running = null)
      }
      schedule() {
        const ee = Date.now(),
          Qe = this.tries.spacedBy(Re(), ee).nextDueMs() - ee;
        this.timer = setTimeout(this.check, Math.min(Qe, 100))
      }
    }
    oe.running = null
  },
  43014: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => we,
      e: () => oe,
      g: () => Ae,
      h: () => ie,
      k: () => fe,
      l: () => Ke
    });
    var le = je(43018),
      Me = je(41004),
      ae = je(2960),
      Re = je(2388),
      ne = je(28),
      Ye = je(2981);
    const re = new le.b;

    function oe() {
      return re
    }

    function Ke() {
      re.clear()
    }

    function ie() {
      for (const ee of re.ids()) {
        const Qe = re.getName(ee);
        void 0 !== Qe && Re.e.delete(Qe)
      }
      Ke(), ne.i.iK("playerRosterChanged", re.ids())
    }

    function Ae(ee, Qe) {
      var je, le;
      if (re.has(ee)) return re.getSetting(ee, Qe);
      const Me = (0, Ye.i)();
      return null === (je = Me.DN[Me.TE]) || void 0 === je || null === (le = je[ee]) || void 0 === le ? void 0 : le[Qe]
    }

    function we(ee) {
      const {
        added: Qe,
        removed: je,
        settingChanges: le
      } = re.apply(ee);
      for (const {
          playerId: Me,
          name: ae
        }
        of je) void 0 === ae || Ne(Me) || Re.e.delete(ae);
      for (const {
          playerId: ae,
          settings: Re
        }
        of le)
        if (Ne(ae)) fe(ae, Re);
        else
          for (const ee in Re)(0, Me.i)(ae, ee, Re[ee]);
      (Qe.length > 0 || je.length > 0) && ne.i.iK("playerRosterChanged", re.ids())
    }

    function fe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : re.getSettings(ee);
      if (Qe) {
        (0, Me.d)(ee);
        for (const je in Qe)(0, Me.c)(ee, je, Qe[je])
      }
    }

    function Ne(ee) {
      return ee === (0, Ye.i)().Ix || (0, Ye.e)().client.hasEntity(ee)
    }(0, ae.onGameReset)(Ke)
  },
  41955: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ge,
      i: () => Se,
      l: () => Ge,
      p: () => Fe,
      t: () => te
    });
    var le = je(40907),
      Me = je(41958),
      ae = je(458),
      Re = je.n(ae),
      ne = je(5544);
    const Ye = new le.Qf,
      re = new le.Qf,
      oe = new le.Qf,
      Ke = new le.Qf,
      ie = new le.Qf,
      Ae = [0, 0, 0],
      we = {
        x: 0,
        y: 0
      },
      fe = new le.Qf(1, 0, 0),
      Ne = new le.Qf(0, 1, 0),
      Pe = le.Matrix.Identity(),
      me = new le.Matrix,
      pe = new le.Matrix,
      ce = new le.Qf,
      ve = new Me.b(0, 0, 0, 0);

    function Se(ee, Qe) {
      var je, Me;
      const ae = he(ee, Qe);
      if (ae) {
        const ee = ae.x,
          Qe = ae.y,
          je = ee - 50,
          le = Qe - 50;
        return Math.abs(je) <= ne.e && Math.abs(le) <= (0, ne.p)() ? {
          x: ee,
          y: Qe
        } : ze(je, le)
      }
      oe.fle(Qe[0], Qe[1], Qe[2]),
        function(ee) {
          const Qe = ee.CK.aRe(),
            je = Qe ? le.Matrix.FromArrayToRef(Qe.worldMatrix, 0, pe) : ee.CK.yE().activeCamera.getWorldMatrix();
          le.Qf.TransformNormalToRef(fe, je, Ke), Ke.normalize(), le.Qf.TransformNormalToRef(Ne, je, ie), ie.normalize()
        }(ee);
      const Re = le.Qf.Dot(oe, Ke);
      let Ye = -le.Qf.Dot(oe, ie);
      Math.abs(Re) < .001 && Math.abs(Ye) < .001 && (Ye = -1);
      const re = null !== (je = null === (Me = ee.CK.aRe()) || void 0 === Me ? void 0 : Me.projectionMatrix) && void 0 !== je ? je : ee.CK.yE().activeCamera.getProjectionMatrix().m;
      return ze(Re * re[0], Ye * re[5])
    }

    function he(ee, Qe) {
      const je = ee.CK.yE(),
        Me = je.Dw(),
        ae = Me.getRenderWidth(),
        Re = Me.getRenderHeight();
      ve.width = ae, ve.height = Re;
      const ne = ee.CK.aRe(),
        oe = ne ? ce.fle(ne.eye[0], ne.eye[1], ne.eye[2]) : ee.CK.camera.globalPosition;
      Ye.fle(oe.x + 10 * Qe[0], oe.y + 10 * Qe[1], oe.z + 10 * Qe[2]);
      const Ke = ne ? le.Matrix.FromArrayToRef(ne.viewProjectionMatrix, 0, me) : je.getTransformMatrix();
      return le.Qf.ProjectToRef(Ye, Pe, Ke, ve, re), re.z < 0 || re.z > 1 ? null : (we.x = re.x / ae * 100, we.y = re.y / Re * 100, we)
    }

    function Ge(ee, Qe) {
      return Se(ee, Be(ee, Qe))
    }

    function Fe(ee, Qe) {
      const je = he(ee, Be(ee, Qe));
      return je && {
        x: je.x,
        y: je.y
      }
    }

    function ge(ee) {
      var Qe, je;
      return 1 / (null !== (Qe = null === (je = ee.CK.aRe()) || void 0 === je ? void 0 : je.projectionMatrix[0]) && void 0 !== Qe ? Qe : ee.CK.yE().activeCamera.getProjectionMatrix().m[0])
    }

    function te(ee, Qe, je) {
      const le = ee.CK.aRe(),
        Me = le ? le.worldMatrix : ee.CK.yE().activeCamera.getWorldMatrix().m,
        ae = ee.oA;
      for (let Re = 0; Re < 3; Re++) Qe[Re] = Me[12 + Re] + ae[Re], je[Re] = Me[8 + Re];
      Re().normalize(je, je)
    }

    function Be(ee, Qe) {
      const je = ee.oA,
        le = ee.CK.aRe(),
        Me = le ? ce.fle(le.eye[0], le.eye[1], le.eye[2]) : ee.CK.camera.globalPosition;
      return Ae[0] = Qe[0] - je[0] - Me.x, Ae[1] = Qe[1] - je[1] - Me.y, Ae[2] = Qe[2] - je[2] - Me.z, Re().normalize(Ae, Ae), Ae
    }

    function ze(ee, Qe) {
      return (0, ne.i)(ee, Qe, ne.e, (0, ne.p)())
    }
  },
  43002: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie
    });
    var le = je(862),
      Me = je(458),
      ae = je.n(Me),
      Re = je(39972),
      ne = je(39981),
      Ye = je(2981);
    const re = le.h.hP * le.h.playerEyeToHeightRatio,
      oe = 250,
      Ke = 1.1,
      ie = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(ee, Qe) {
          this.entities.set(ee, Qe)
        }
        update(ee, Qe) {
          const je = this.entities.get(ee);
          this.entities.set(ee, Qe);
          const le = this.playing.get(ee);
          le && (je && je.soundName === Qe.soundName ? (le.sound.setRelativeVolume(Qe.volume), le.sound.rate(Qe.rate), le.sound.setPannerAttr({
            refDistance: Qe.refDistance
          })) : this.stopEntity(ee))
        }
        remove(ee) {
          this.stopEntity(ee), this.entities.delete(ee)
        }
        IK(ee) {
          this.msSinceLastScan += ee, this.msSinceLastScan < oe || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(ee) {
          const Qe = this.playing.get(ee);
          Qe && (Qe.sound.stop(), this.playing.delete(ee))
        }
        startEntity(ee, Qe, je) {
          const le = (0, ne.f)(Qe.soundName);
          if (!le) return console.error(`AudioEntityManager: no sound found for "${Qe.soundName}", dropping audio entity ${ee}`), void this.remove(ee);
          const Me = Re.e.play(le, Qe.volume, je, Qe.maxHearDist, Qe.refDistance, !0);
          Me.rate(Qe.rate), this.playing.set(ee, {
            sound: Me,
            lastPos: ae().clone(je)
          })
        }
        scan() {
          const ee = (0, Ye.i)();
          if (!ee) return;
          const Qe = ee.qL.nG(ee.TE);
          if (Qe)
            for (const [je, le] of this.entities) {
              if (!ee.qL.aMe(je, "position")) continue;
              const Me = ee.qL.nG(je),
                Re = ae().sqrDist(Qe, Me),
                ne = this.playing.get(je);
              if (ne) {
                const ee = le.maxHearDist * Ke;
                Re > ee * ee ? this.stopEntity(je) : ae().equals(Me, ne.lastPos) || (ne.sound.setPosition([Me[0], Me[1] + re, Me[2]]), ae().copy(ne.lastPos, Me))
              } else Re <= le.maxHearDist * le.maxHearDist && this.startEntity(je, le, Me)
            }
        }
      }
  },
  39749: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye
    });
    var le = je(11305),
      Me = je(8515),
      ae = je(39754);
    const Re = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      ne = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Ye(ee, Qe) {
      if (ee instanceof Me.h) return {
        at: Re[Qe],
        code: 0
      };
      const je = (0, le.h)(ee),
        Ye = "number" === typeof je ? je : 0;
      return null !== (0, ae.f)(Ye).name ? {
        at: "refused",
        code: Ye
      } : {
        at: ne[Qe],
        code: Ye
      }
    }
  },
  11305: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => Ye,
      h: () => Re,
      l: () => oe,
      n: () => Ke,
      r: () => Ae,
      t: () => ie
    });
    var le = je(862),
      Me = je(6265);

    function ae(ee) {
      return Re(ee) === le.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Re(ee) {
      return "object" === typeof ee && null !== ee ? ee.code : void 0
    }
    const ne = new Set([le.e.failedConnectionArgs.code, le.e.failedConnectionArgs2.code, le.e.failedConnectionArgs4.code, le.e.failedConnectionArgs5.code]);

    function Ye(ee) {
      return "refused" === (null === ee || void 0 === ee ? void 0 : ee.at) && ne.has(ee.code)
    }
    let re = 0;

    function oe() {
      return re++, 1 === re ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Ke(ee) {
      var Qe;
      return null !== (Qe = Object.keys(Me.c).find((Qe => Me.c[Qe] === ee))) && void 0 !== Qe ? Qe : null
    }

    function ie(ee) {
      return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ae = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  43031: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => oe
    });
    var le = je(430),
      Me = je(136),
      ae = je(20),
      Re = je(1616),
      ne = je(1624),
      Ye = je(1850),
      re = je(40175);

    function oe(ee) {
      let {
        WQ: Qe,
        CQ: je
      } = ee;
      const oe = null !== Qe && void 0 !== Qe ? Qe : (0, ne.d)().gameNameWithVariation;
      (0, le.F)(oe) && ((0, re.h)(), (0, Re.W)((() => {
        console.log("Received matchmaking order from game server to game", Qe), (0, ae.k)("inGameReplay"), (0, Ye.navigatePreserveSearch)((0, Me.b)(oe, null !== je && void 0 !== je ? je : void 0))
      }), "video_start"))
    }
  },
  43024: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      c: () => Ye,
      d: () => re,
      f: () => Ke
    });
    var le = je(2379),
      Me = je(28),
      ae = je(1638),
      Re = je(1486);
    const ne = new Map;

    function Ye(ee, Qe) {
      Me.i.iK("newUiRequest", {
        id: ee,
        clientParameters: Qe
      }, !0)
    }

    function re(ee) {
      Me.i.iK("removeUiRequest", ee, !0);
      const Qe = ne.get(ee);
      Qe && (Qe.tearDownNotification(), ne.delete(ee))
    }

    function oe() {
      Me.i.iK("clearUiRequests");
      for (const ee of ne.values()) ee.tearDownNotification();
      ne.clear()
    }

    function Ke(ee, Qe, je, Me) {
      const Ye = "string" === typeof Qe ? {
          translationKey: Qe
        } : Qe,
        re = ae.NotificationProvider.showPromptPopup({
          title: Ye.translationKey,
          textOpts: {
            title: (0, Re.i)(Ye.params, le.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: je,
          unlockPointerKey: "uiRequestPopup"
        });
      ne.set(ee, re), re.getResult().then((Qe => {
        ne.delete(ee), "notificationTornDown" !== Qe && Me(Qe)
      }))
    }
  },
  39754: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => re,
      j: () => ne,
      l: () => ae
    });
    var le = je(862),
      Me = je(3062);

    function ae(ee) {
      const Qe = ee.endsWith(le.o);
      return {
        text: (Qe ? ee.slice(0, -le.o.length) : ee) || null,
        dropsCache: Qe
      }
    }
    const Re = "Either your internet isn't working or this is a bug.";

    function ne(ee, Qe) {
      const je = re(ee);
      return null !== je.name && "" === le.e[je.name].text && null !== Qe ? Qe : je.reason
    }
    const Ye = "You were removed from the game.";

    function re(ee) {
      var Qe;
      let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const ae = null !== (Qe = Object.keys(le.e).find((Qe => le.e[Qe].code === ee))) && void 0 !== Qe ? Qe : null;
      if (null === ae) return {
        code: ee,
        name: ae,
        reason: null !== je && void 0 !== je ? je : `${Re}\nCode: ${ee}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: ne,
        canReconnect: re = !1
      } = le.e[ae], oe = ee === le.e.outdatedVersion.code || ee === le.e.loadRecaptchaError.code;
      return {
        code: ee,
        name: ae,
        reason: "" !== ne ? ne : null !== je && void 0 !== je ? je : ee === le.e.gameOrPluginKick.code ? Ye : `Code: ${ee}`,
        canReconnect: re,
        automaticallyReconnect: (0, Me.o)(ee),
        requiresRefresh: oe
      }
    }
  },
  43018: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor() {
        this.members = new Map
      }
      apply(ee) {
        const Qe = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const le of ee.Ye) {
          let ee = this.members.get(le.oe);
          if (ee || (ee = {
              name: null,
              settings: {}
            }, this.members.set(le.oe, ee), Qe.added.push(le.oe)), null !== le.Ke && (ee.name = le.Ke), null !== le.ie || le.Ae.length > 0) {
            const je = null === le.ie ? {} : JSON.parse(le.ie);
            Object.assign(ee.settings, je);
            for (const Qe of le.Ae) delete ee.settings[Qe], je[Qe] = void 0;
            Qe.settingChanges.push({
              playerId: le.oe,
              settings: je
            })
          }
        }
        for (const le of ee.fe) {
          const ee = this.members.get(le);
          var je;
          if (ee) this.members.delete(le), Qe.removed.push({
            playerId: le,
            name: null !== (je = ee.name) && void 0 !== je ? je : void 0
          })
        }
        return Qe
      }
      has(ee) {
        return this.members.has(ee)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ee) {
        var Qe, je;
        return null !== (Qe = null === (je = this.members.get(ee)) || void 0 === je ? void 0 : je.name) && void 0 !== Qe ? Qe : void 0
      }
      getSettings(ee) {
        var Qe;
        return null === (Qe = this.members.get(ee)) || void 0 === Qe ? void 0 : Qe.settings
      }
      getSetting(ee, Qe) {
        var je;
        return null === (je = this.members.get(ee)) || void 0 === je ? void 0 : je.settings[Qe]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  43056: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le,
      f: () => Me
    });
    const le = ["description", "label"];

    function Me(ee) {
      const Qe = ee.type;
      return {
        type: Qe,
        params: ee[Qe]
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);