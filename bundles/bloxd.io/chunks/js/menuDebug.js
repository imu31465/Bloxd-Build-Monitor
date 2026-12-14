export const id = 54;
export const ids = [54];
export const modules = {
  7345: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      startMenuDebug: () => pY
    });
    var lY = bY(18),
      HY = bY(2547),
      vY = bY(1688),
      qY = bY(1406),
      BY = bY(1393),
      VY = bY(7351);

    function yY(YY, QY) {
      try {
        return YY()
      } catch {
        return QY
      }
    }

    function pY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const QY = YY.document,
        bY = (0, VY.b)({
          log: YY => {
            (0, vY.j)("menu", YY)
          },
          now: () => YY.performance.now(),
          page: () => ({
            locked: null !== QY.pointerLockElement,
            hidden: "hidden" === QY.visibilityState,
            focused: QY.hasFocus()
          }),
          chestOpen: () => yY((() => null !== HY.gameBridge.latest("inventory").chest), !1),
          alive: () => yY((() => HY.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, VY.e)(BY.c.stack()),
          inGameMenu: () => (0, qY.s)(BY.c.stack()),
          defer: YY => {
            queueMicrotask(YY)
          }
        });
      return YY.addEventListener("keydown", (YY => {
        const QY = YY.repeat ? null : (0, VY.h)(YY);
        null !== QY && bY.signal(QY)
      }), {
        capture: !0,
        passive: !0
      }), YY.addEventListener("pointerdown", (() => {
        bY.signal(null === QY.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), YY.addEventListener("blur", (() => {
        bY.signal("blur")
      })), QY.addEventListener("pointerlockchange", (() => {
        null === QY.pointerLockElement && bY.signal("lockLost")
      })), QY.addEventListener("fullscreenchange", (() => {
        null === QY.fullscreenElement && bY.signal("fullscreenExit")
      })), QY.addEventListener("visibilitychange", (() => {
        "hidden" === QY.visibilityState && bY.signal("hidden")
      })), lY.n.subscribe("appManagerUpdated|menuStack", (YY => {
        bY.everythingMenuChanged((0, VY.e)(YY)), bY.inGameMenuChanged((0, qY.s)(YY))
      })), HY.gameBridge.subscribe("chestToggled", (YY => {
        bY.chestToggled(YY)
      })), HY.gameBridge.subscribe("localPlayerAliveSet", (YY => {
        YY || bY.signal("death")
      })), bY
    }
  },
  7351: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY,
      e: () => yY,
      h: () => CY
    });
    var lY = bY(2305),
      HY = bY(1406);
    const vY = 300,
      qY = 2e3,
      BY = 500,
      VY = 40;

    function yY(YY) {
      const QY = YY.findLast((YY => "dialog" !== YY.kind));
      return void 0 === QY ? null : (0, HY.p)(QY)
    }

    function pY(YY) {
      const QY = (null !== YY && void 0 !== YY ? YY : "").trim().replace(/[\s=,:]+/g, ".").slice(0, VY);
      return "" === QY ? "-" : QY
    }

    function ZY(YY) {
      return YY ? "1" : "0"
    }

    function fY(YY) {
      const QY = new Map;
      let bY = 0,
        lY = YY.everythingMenu(),
        HY = YY.inGameMenu(),
        VY = "inventory" === HY && YY.chestOpen(),
        yY = null,
        fY = !1;
      const CY = lY => {
        YY.defer((() => {
          (QY => {
            if (!fY) {
              if (bY === vY) return fY = !0, void YY.log(`menu line cap reached: ${vY} lines logged this page load`);
              bY++, YY.log(QY)
            }
          })(`${lY} ${function(YY,QY){const bY=[...YY].filter((YY=>{let[,bY]=YY;return QY-bY<=qY})).sort(((YY,QY)=>QY[1]-YY[1])).map((YY=>{let[bY,lY]=YY;return`
            $ {
              bY
            }: $ {
              Math.max(0, Math.round(QY - lY))
            }
            `}));return bY.length>0?`
            recent = $ {
              bY.join(",")
            }
            `:"via=programmatic"}(QY,YY.now())} ${(()=>{const QY=YY.page();return`locked=${ZY(QY.locked)} hidden=${ZY(QY.hidden)} focus=${ZY(QY.focused)}`})()}`)
        }))
      };
      return {
        signal: bY => {
          QY.set(bY, YY.now())
        },
        everythingMenuChanged: YY => {
          const QY = lY;
          lY = YY, null === QY && null !== YY ? CY(`menu open name=${pY(YY)}`) : null !== QY && null === YY && CY(`menu close name=${pY(QY)}`)
        },
        inGameMenuChanged: QY => {
          const bY = HY;
          if (HY = QY, "inventory" === QY) return void(VY = YY.chestOpen() || null !== yY && YY.now() - yY <= BY);
          const lY = "inventory" === bY && (VY || YY.chestOpen());
          VY = !1, lY && CY(`chest close to=${pY(QY)} menu=${pY(YY.everythingMenu())} alive=${ZY(YY.alive())}`)
        },
        chestToggled: bY => {
          if (!bY) return void QY.set("serverClose", YY.now());
          yY = YY.now();
          CY(`chest open again=${ZY("inventory"===HY)}`)
        }
      }
    }

    function CY(YY) {
      return "Escape" === YY.key ? "escape" : (0, lY.i)(YY.target) ? null : "Tab" === YY.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);