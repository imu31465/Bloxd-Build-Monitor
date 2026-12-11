export const id = 173;
export const ids = [173];
export const modules = {
  9104: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Zx,
      h: () => ux,
      i: () => jx,
      k: () => Gx
    });
    var Kx = Hx(76),
      rx = Hx(9112),
      vx = Hx(6256),
      Bx = Hx(1670),
      ox = Hx(4667),
      fx = Hx(1311),
      cx = Hx.n(fx),
      Tx = Hx(1662),
      px = Hx(2185),
      hx = Hx(9095),
      Px = Hx(1482);

    function Zx(xx) {
      let {
        label: Ex,
        onClick: Hx,
        checked: Kx,
        circleInfoText: rx,
        className: ox,
        disabled: fx,
        note: Tx
      } = xx;
      return (0, Px.jsxs)("div", {
        "aria-disabled": fx || void 0,
        "data-pad-focusable": !0,
        className: cx()("SettingBox CheckboxContainer", {
          [ox]: ox,
          SettingBoxDisabled: fx
        }),
        onClick: () => {
          fx || Hx(!Kx)
        },
        children: [(0, Px.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Px.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Px.jsx)(vx.d, {
              className: "SettingsCheckbox",
              checked: Kx,
              disabled: fx,
              onChange: () => {}
            })
          }), (0, Px.jsxs)("div", {
            className: "CheckboxText",
            children: [Ex, rx && (0, Px.jsx)("span", {
              onClick: xx => xx.stopPropagation(),
              children: (0, Px.jsx)(Bx.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: rx
              })
            })]
          })]
        }), Tx && (0, Px.jsx)("div", {
          className: "SettingNote",
          children: Tx
        })]
      })
    }

    function jx(xx) {
      let {
        name: Ex,
        onChange: Hx,
        min: rx,
        max: vx,
        step: ox,
        initValue: fx,
        circleInfoText: Tx,
        format: px,
        formatLabel: hx = px,
        className: Zx,
        padStep: jx,
        disabled: Yx = !1,
        selectableMax: Sx,
        cappedNote: Gx,
        cappedNoteOnPush: ux = !1,
        note: ax,
        onChangeComplete: Rx,
        labelAction: tx
      } = xx;
      const [Ax, bx] = (0, Kx.useState)(fx), Qx = (0, Kx.useRef)(fx), [nx, wx] = (0, Kx.useState)(!1);
      (0, Kx.useEffect)((() => {
        fx !== Qx.current && wx(!1), Qx.current = fx, bx(fx)
      }), [fx]), (0, Kx.useEffect)((() => {
        wx(!1)
      }), [Sx]);
      const Dx = void 0 !== Sx && Sx < vx,
        Fx = Dx ? {
          "--slider-selectable": (Sx - rx) / (vx - rx)
        } : void 0,
        Xx = Dx && Gx && (!ux || nx) ? Gx : ax,
        qx = (0, Px.jsxs)("div", {
          className: "SliderText",
          children: [`${Ex}: ${hx?hx(Ax):Ax}`, Tx && (0, Px.jsx)(Bx.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Tx
          })]
        });
      return (0, Px.jsxs)("div", {
        className: cx()("SettingBox SettingsSliderDiv", {
          [Zx]: Zx,
          SettingBoxDisabled: Yx,
          SliderCapped: Dx
        }),
        style: Fx,
        children: [void 0 === tx && qx, void 0 !== tx && (0, Px.jsxs)("div", {
          className: "SliderHeader",
          children: [qx, tx]
        }), (0, Px.jsx)("div", {
          className: "SliderDiv",
          children: (0, Px.jsx)(dx, {
            value: Ax,
            min: rx,
            max: vx,
            step: ox,
            onChange: xx => {
              if (Dx && xx > Sx && wx(!0), Dx && xx >= Sx && Ax === Sx) return;
              const Ex = Dx ? Math.min(xx, Sx) : xx;
              Dx && Ex < Sx && wx(!1), Qx.current = Ex, bx(Ex), Hx(Ex)
            },
            onChangeComplete: Rx && (() => {
              Rx(Qx.current)
            }),
            format: px,
            padStep: jx,
            disabled: Yx
          })
        }), Xx && (0, Px.jsx)("div", {
          className: "SettingNote",
          children: Xx
        })]
      })
    }
    const Yx = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Sx(xx) {
      var Ex;
      return (null !== (Ex = String(xx).split(".")[1]) && void 0 !== Ex ? Ex : "").length
    }

    function dx(xx) {
      let {
        value: Ex,
        min: Hx,
        max: vx,
        step: Bx,
        onChange: ox,
        orientation: fx,
        reverse: cx,
        setIsChanging: Tx,
        tooltip: px,
        labels: Zx,
        handleLabel: jx,
        format: dx,
        onChangeStart: Gx,
        onChangeComplete: ux,
        padStep: ax,
        disabled: Rx = !1
      } = xx;
      const tx = (0, Kx.useRef)(null),
        Ax = (0, Kx.useRef)(null);
      (0, Kx.useLayoutEffect)((() => {
        var xx, Ex, Hx;
        const Kx = null !== (xx = null === (Ex = tx.current) || void 0 === Ex ? void 0 : Ex.querySelector(".rangeslider")) && void 0 !== xx ? xx : null;
        null === Kx || void 0 === Kx || Kx.setAttribute("data-pad-slider", ""), null === Kx || void 0 === Kx || Kx.setAttribute("data-pad-focusable", ""), null === Kx || void 0 === Kx || null === (Hx = Kx.querySelector(".rangeslider__handle")) || void 0 === Hx || Hx.setAttribute("data-pad-slider-handle", ""), Ax.current = Kx
      }), []), (0, Kx.useLayoutEffect)((() => {
        var xx, Ex;
        Rx ? null === (xx = Ax.current) || void 0 === xx || xx.setAttribute("aria-disabled", "true") : null === (Ex = Ax.current) || void 0 === Ex || Ex.removeAttribute("aria-disabled")
      }), [Rx]);
      const bx = Math.max(Sx(Bx), Sx(Hx)),
        Qx = xx => {
          if (xx >= vx) return vx;
          if (xx <= Hx) return Hx;
          const Ex = Number((Math.round((xx - Hx) / Bx) * Bx + Hx).toFixed(bx));
          return Math.min(vx, Math.max(Hx, Ex))
        },
        nx = (0, Kx.useRef)(ux);
      nx.current = ux, (0, Kx.useEffect)((() => {
        const xx = tx.current;
        if (!xx) return;
        const Ex = xx => {
          var Ex;
          Yx.has(xx.key) && (null === (Ex = nx.current) || void 0 === Ex || Ex.call(nx))
        };
        return xx.addEventListener("keyup", Ex), () => {
          xx.removeEventListener("keyup", Ex)
        }
      }), []);
      const wx = (0, Kx.useRef)(null),
        Dx = (0, Kx.useRef)((() => {}));
      Dx.current = () => {
        null === Tx || void 0 === Tx || Tx(!1), null === ux || void 0 === ux || ux()
      }, (0, Kx.useLayoutEffect)((() => {
        const xx = wx.current,
          Ex = tx.current;
        let Hx = !1;
        const Kx = () => {
            xx.state.active && xx.handleEnd()
          },
          rx = xx => {
            Hx = Array.from(xx.touches).some((xx => xx.target instanceof Node && Ex.contains(xx.target))), "touchcancel" !== xx.type || Hx || Kx()
          },
          vx = () => {
            Hx || document.hasFocus() || Kx()
          },
          Bx = xx => {
            Hx || xx.buttons !== 1 << [0, 2, 1][xx.button] || Kx()
          };
        return Ex.addEventListener("touchstart", rx, !0), Ex.addEventListener("touchend", rx, !0), Ex.addEventListener("touchcancel", rx, !0), window.addEventListener("blur", vx), document.addEventListener("mousedown", Bx, !0), () => {
          Ex.removeEventListener("touchstart", rx, !0), Ex.removeEventListener("touchend", rx, !0), Ex.removeEventListener("touchcancel", rx, !0), window.removeEventListener("blur", vx), document.removeEventListener("mousedown", Bx, !0), document.removeEventListener("mousemove", xx.handleDrag), document.removeEventListener("mouseup", xx.handleEnd), xx.state.active && Dx.current()
        }
      }), []);
      const Fx = (0, Kx.useRef)(!1);
      return (0, hx.f)(Ax, {
        adjust: xx => {
          if (Rx) return;
          const Kx = null !== ax && void 0 !== ax ? ax : Math.max(Bx, Math.round((vx - Hx) / 20 / Bx) * Bx),
            rx = Qx(Ex + xx * Kx * (cx ? -1 : 1));
          rx !== Ex && (null === Gx || void 0 === Gx || Gx(), ox(rx), null === ux || void 0 === ux || ux())
        },
        setFraction: xx => {
          if (Rx) return;
          const Kx = Qx(Hx + (cx ? 1 - xx : xx) * (vx - Hx));
          Kx !== Ex && (Fx.current || (Fx.current = !0, null === Gx || void 0 === Gx || Gx()), ox(Kx))
        },
        endDrag: () => {
          Fx.current && (Fx.current = !1, null === ux || void 0 === ux || ux())
        }
      }), (0, Px.jsx)("div", {
        ref: tx,
        style: {
          display: "contents"
        },
        children: (0, Px.jsx)(rx.e, {
          ref: wx,
          value: Ex,
          min: Hx,
          max: vx,
          step: Bx,
          onChange: (xx, Ex) => {
            if ("keydown" !== Ex.type) {
              if ("mousemove" === Ex.type && 0 === Ex.buttons) return void wx.current.handleEnd();
              if (wx.current.state.limit <= 0) return
            }
            ox(Qx(xx))
          },
          orientation: fx,
          reverse: cx,
          tooltip: px,
          labels: Zx,
          handleLabel: jx,
          format: dx,
          onChangeStart: () => {
            null === Gx || void 0 === Gx || Gx(), null === Tx || void 0 === Tx || Tx(!0)
          },
          onChangeComplete: () => {
            Dx.current()
          }
        })
      })
    }
    async function Gx() {
      const xx = Tx.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await xx.getResult() && (0, px.reloadBloxd)()
    }

    function ux(xx) {
      let {
        label: Ex,
        options: Hx,
        value: Kx,
        onChange: rx,
        circleInfoText: vx
      } = xx;
      return (0, Px.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Px.jsxs)("div", {
          className: "SliderText",
          children: [Ex, vx && (0, Px.jsx)(Bx.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: vx
          })]
        }), (0, Px.jsx)(ox.d, {
          ariaLabel: Ex,
          options: Hx,
          value: Kx,
          onChange: rx
        })]
      })
    }
  },
  9081: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => sx
    });
    var Kx = Hx(76),
      rx = Hx(1857),
      vx = Hx(8978),
      Bx = Hx(444),
      ox = Hx(468),
      fx = Hx(1873),
      cx = Hx(1781),
      Tx = Hx(1845),
      px = Hx(1772),
      hx = Hx(1670),
      Px = Hx(1957),
      Zx = Hx(4559),
      jx = Hx(5129),
      Yx = Hx(6449),
      Sx = Hx(1326),
      dx = Hx(1834),
      Gx = Hx(113),
      ux = Hx(1391);
    const ax = Hx.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Rx = Hx(1311),
      tx = Hx.n(Rx),
      Ax = Hx(1700),
      bx = Hx(1662),
      Qx = Hx(8972),
      nx = Hx(1482);
    const wx = (0, Kx.lazy)((() => Promise.all([Hx.e(142), Hx.e(104), Hx.e(174), Hx.e(175), Hx.e(151), Hx.e(688)]).then((() => Hx(9013))).then((xx => ({
      default: xx.ShaderPackPublishForm
    })))));

    function Dx(xx) {
      let {
        details: Ex,
        owner: Hx,
        onChanged: rx
      } = xx;
      const {
        t: Bx
      } = (0, ux.J)(), ox = (0, Tx.useNavigatePreserveSearch)(), {
        userContext: fx
      } = (0, Sx.c)(), [hx, Px] = (0, Kx.useState)(!1), [Zx, jx] = (0, Kx.useState)(null), [Yx, Gx] = (0, Kx.useState)(!1), {
        packId: ax,
        name: Rx,
        description: Dx,
        live: Fx
      } = Ex;
      async function Xx(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx;
        Px(!0), jx(null);
        try {
          await xx(), Ex()
        } catch (Hx) {
          console.error("Failed to change a shader pack", Hx), jx((0, Qx.D)(Hx, Bx, "shaderPackListing:ownerActionFailed"))
        } finally {
          Px(!1)
        }
      }
      const qx = (0, Qx.x)(fx);
      return (0, nx.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, nx.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Bx("general:manage")
        }), (0, Qx.eb)(Hx, !(null === Fx || void 0 === Fx || !Fx.renderId), Date.now(), Bx).map((xx => (0, nx.jsxs)("div", {
          className: tx()("ShaderPackOwnerNotice", {
            Warning: "warning" === xx.tone
          }),
          children: [(0, nx.jsx)(Ax.c, {
            name: "warning" === xx.tone ? "triangle-exclamation" : "circle-info"
          }), (0, nx.jsxs)("div", {
            children: [xx.text, xx.detail && (0, nx.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: xx.detail
            })]
          })]
        }, xx.text))), Ex.ban && (0, nx.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, nx.jsx)(Ax.c, {
            name: "ban"
          }), (0, nx.jsxs)("div", {
            children: ["Banned by ", Ex.ban.byName, " on ", new Date(Ex.ban.at).toLocaleString()]
          })]
        }), Zx && (0, nx.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Zx
        }), (0, nx.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, nx.jsxs)(px.ab, {
            disabled: hx,
            onClick: () => {
              !async function() {
                const xx = await bx.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Rx,
                  maxLength: vx.D,
                  submitText: "general:save",
                  validate: xx => xx.trim().length < vx.G ? Bx("shaderPackListing:nameTooShort", {
                    min: String(vx.G)
                  }) : null
                }).getResult();
                "notificationTornDown" !== xx && "submit" === (null === xx || void 0 === xx ? void 0 : xx.type) && xx.value.trim() !== Rx && await Xx((() => dx.d.updateShaderPack(fx, {
                  packId: ax,
                  name: xx.value.trim()
                })))
              }()
            },
            children: [(0, nx.jsx)(Ax.c, {
              name: "pen"
            }), " ", Bx("shaderPackListing:rename")]
          }), (0, nx.jsxs)(px.ab, {
            disabled: hx,
            onClick: () => {
              !async function() {
                const xx = await bx.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Dx,
                  maxLength: vx.u,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== xx && "submit" === (null === xx || void 0 === xx ? void 0 : xx.type) && xx.value.trim() !== Dx && await Xx((() => dx.d.updateShaderPack(fx, {
                  packId: ax,
                  description: xx.value.trim()
                })))
              }()
            },
            children: [(0, nx.jsx)(Ax.c, {
              name: "file-lines"
            }), " ", Bx("shaderPackListing:editDescription")]
          }), (0, nx.jsxs)(px.ab, {
            disabled: hx || Hx.isBanned && !Hx.listed,
            onClick: () => {
              Xx((() => dx.d.updateShaderPack(fx, {
                packId: ax,
                listed: !Hx.listed
              })))
            },
            children: [(0, nx.jsx)(Ax.c, {
              name: Hx.listed ? "eye-slash" : "eye"
            }), " ", Bx(Hx.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Hx.isBanned && (0, nx.jsxs)(px.f, {
            disabled: hx,
            onClick: () => {
              Gx(!Yx)
            },
            children: [(0, nx.jsx)(Ax.c, {
              name: "upload"
            }), " ", Bx("shaderPackListing:uploadVersion")]
          }), (0, nx.jsxs)(px._, {
            disabled: hx || Hx.isBanned,
            onClick: () => {
              !async function() {
                !0 === await bx.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await Xx((() => dx.d.deleteShaderPack(fx, ax)), (() => {
                  ox(`${Qx.db}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, nx.jsx)(Ax.c, {
              name: "trash-can"
            }), " ", Bx("general:delete")]
          }), qx && (0, nx.jsxs)(px._, {
            disabled: hx,
            onClick: () => {
              Xx((() => dx.d.setShaderPackBanned(fx, ax, !Hx.isBanned)))
            },
            children: [(0, nx.jsx)(Ax.c, {
              name: Hx.isBanned ? "circle-check" : "ban"
            }), " ", Hx.isBanned ? "Unban" : "Ban"]
          })]
        }), Yx && (0, nx.jsx)(Kx.Suspense, {
          fallback: (0, nx.jsx)(cx.d, {}),
          children: (0, nx.jsx)(wx, {
            existing: {
              packId: ax,
              name: Rx,
              description: Dx
            },
            onPublished: () => {
              Gx(!1), rx()
            }
          })
        })]
      })
    }
    var Fx = Hx(89),
      Xx = Hx(2391),
      qx = Hx(1497),
      gx = Hx(9095),
      Vx = Hx(1404),
      Ix = Hx(8991),
      lx = Hx(8986),
      yx = Hx(9e3),
      Ux = Hx(1475);

    function kx(xx) {
      let {
        item: Ex
      } = xx;
      const {
        t: Hx
      } = (0, ux.J)(), [rx] = (0, Ix.i)(), [Bx, ox] = (0, Kx.useState)(rx), [fx, cx] = (0, Kx.useState)(!1), [Tx, px] = (0, Kx.useState)(!1), {
        s3Url: hx
      } = Vx.clientSideServerUrls, {
        width: Px,
        height: Zx
      } = vx.w.large, jx = (0, vx.z)(hx, Ex, Bx, "large"), {
        renderVersion: Yx
      } = Ex;
      return (0, nx.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, nx.jsx)(yx.e, {
          selected: Bx,
          onSelect: xx => {
            ox(xx), cx(!1)
          },
          imageUrl: xx => (0, vx.z)(hx, Ex, xx, "thumb")
        }), (0, nx.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!fx && (0, nx.jsxs)(Ux.b, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Yx ? void 0 : Hx("shaderPackListing:fullSize"),
            disabled: null === Yx,
            onClick: () => {
              px(!0)
            },
            children: [(0, nx.jsx)("img", {
              src: jx,
              width: Px,
              height: Zx,
              alt: Hx(Qx.tb[Bx]),
              draggable: !1
            }), (0, nx.jsx)(lx.e, {
              item: Ex
            })]
          }), !fx && null !== Yx && (0, nx.jsxs)(mx, {
            side: "Right",
            onClick: () => {
              cx(!0)
            },
            children: [(0, nx.jsx)(Ax.c, {
              name: "arrows-left-right"
            }), " ", Hx("shaderPackListing:compare")]
          }), fx && null !== Yx && (0, nx.jsx)(ex, {
            item: Ex,
            packUrl: jx,
            baselineUrl: (0, vx.s)(hx, Yx, Bx, "large")
          }), fx && (0, nx.jsx)(mx, {
            side: "Left",
            onClick: () => {
              cx(!1)
            },
            children: Hx("shaderPackListing:withPack")
          }), fx && (0, nx.jsx)(mx, {
            side: "Right",
            onClick: () => {
              cx(!1)
            },
            children: Hx("shaderPackListing:withoutPack")
          })]
        }), Tx && (0, nx.jsx)(Mx, {
          fullUrl: (0, vx.z)(hx, Ex, Bx, "full"),
          largeUrl: jx,
          alt: Hx(Qx.tb[Bx]),
          onClose: () => {
            px(!1)
          }
        })]
      })
    }

    function Mx(xx) {
      let {
        fullUrl: Ex,
        largeUrl: Hx,
        alt: rx,
        onClose: vx
      } = xx;
      const Bx = (0, Kx.useRef)(null);
      return (0, qx.t)("popup", Bx, vx), (0, Kx.useEffect)((() => {
        function xx(xx) {
          "Escape" === xx.key && (xx.stopPropagation(), vx())
        }
        return window.addEventListener("keydown", xx, !0), () => {
          window.removeEventListener("keydown", xx, !0)
        }
      }), [vx]), (0, Fx.createPortal)((0, nx.jsxs)("div", {
        ref: Bx,
        className: "ShaderPackFullSize",
        onClick: vx,
        children: [(0, nx.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Ex,
          alt: rx,
          draggable: !1,
          style: {
            backgroundImage: `url(${Hx})`
          }
        }), (0, nx.jsx)(px.k, {
          className: "ShaderPackFullSizeClose",
          onClick: vx
        })]
      }), document.body)
    }
    const Jx = 5;

    function ex(xx) {
      let {
        item: Ex,
        packUrl: Hx,
        baselineUrl: rx
      } = xx;
      const {
        t: Bx
      } = (0, ux.J)(), [ox, fx] = (0, Kx.useState)(50), cx = (0, Kx.useRef)(!1), Tx = (0, Kx.useRef)(null), {
        width: px,
        height: hx
      } = vx.w.large;

      function Px(xx) {
        fx((Ex => (0, Xx.g)(Ex + xx, 0, 100)))
      }

      function Zx(xx) {
        const Ex = xx.currentTarget.getBoundingClientRect();
        fx((0, Xx.g)((xx.clientX - Ex.left) / Ex.width * 100, 0, 100))
      }
      return (0, gx.f)(Tx, {
        adjust: xx => {
          Px(xx * Jx)
        },
        setFraction: xx => {
          fx(100 * xx)
        },
        endDrag: () => {}
      }), (0, nx.jsxs)(Ux.b, {
        level: 3,
        surface: "raised",
        ref: Tx,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Bx("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(ox),
        style: {
          "--split": `${ox}%`
        },
        onKeyDown: function(xx) {
          const Ex = "ArrowLeft" === xx.key ? -Jx : "ArrowRight" === xx.key ? Jx : 0;
          0 !== Ex && (xx.preventDefault(), Px(Ex))
        },
        onPointerDown: xx => {
          cx.current = !0, xx.currentTarget.setPointerCapture(xx.pointerId), Zx(xx)
        },
        onPointerMove: xx => {
          cx.current && Zx(xx)
        },
        onPointerUp: () => {
          cx.current = !1
        },
        onPointerCancel: () => {
          cx.current = !1
        },
        children: [(0, nx.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: rx,
          width: px,
          height: hx,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Hx})`
          }
        }), (0, nx.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, nx.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Hx,
          width: px,
          height: hx,
          alt: "",
          draggable: !1
        }), (0, nx.jsx)(lx.e, {
          item: Ex,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function mx(xx) {
      let {
        side: Ex,
        onClick: Hx,
        children: Kx
      } = xx;
      return (0, nx.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Ex}`,
        onClick: Hx,
        children: (0, nx.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Kx
        })
      })
    }
    var Lx = Hx(9104),
      Ox = Hx(982),
      Wx = Hx(1046),
      ix = Hx(5330);
    const zx = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Nx(xx) {
      const {
        userContext: Ex
      } = (0, Sx.c)(), [rx, vx] = (0, Kx.useState)(null), [Bx, ox] = (0, Kx.useState)(!1), [fx, cx] = (0, Kx.useState)(!1), [Tx, px] = (0, Kx.useState)(null), hx = null === xx || void 0 === xx ? void 0 : xx.packId, Px = null === xx || void 0 === xx ? void 0 : xx.sourceHash;
      return (0, Kx.useEffect)((() => {
        if (ox(!1), px(null), void 0 === hx) return;
        let xx = !1;
        return Promise.all([(0, Gx.hasUsableWebGpuAdapter)(), (0, ix.g)()]).then((Ex => {
          let [Hx, Kx] = Ex;
          var rx;
          xx || (vx(Hx), ox((null === Kx || void 0 === Kx || null === (rx = Kx.listing) || void 0 === rx ? void 0 : rx.packId) === hx && Kx.listing.sourceHash === Px))
        })).catch((Ex => {
          console.error("Failed to check whether this shader pack can be used", Ex), xx || vx(!1)
        })), () => {
          xx = !0
        }
      }), [hx, Px]), {
        webGpuUsable: rx,
        inUse: Bx,
        busy: fx,
        errorKey: Tx,
        use: () => {
          null !== xx && async function(xx) {
            cx(!0), px(null);
            try {
              const {
                installListedShaderPack: Kx
              } = await Promise.all([Hx.e(104), Hx.e(174), Hx.e(175), Hx.e(181)]).then((() => Hx(42008))), rx = await Kx({
                packId: xx.packId,
                sourceHash: xx.sourceHash,
                name: xx.name,
                ownerName: xx.ownerName,
                description: xx.description
              });
              if ("failed" === rx.kind) return void px(zx[rx.reason]);
              ox(!0), dx.d.recordShaderPackDownload(Ex, xx.packId).catch((xx => {
                console.error("Failed to count a shader pack's download", xx)
              })), (0, Lx.k)()
            } catch (Kx) {
              console.error("Failed to use the shader pack", Kx), px("shaderPack:unexpectedError")
            } finally {
              cx(!1)
            }
          }(xx)
        }
      }
    }

    function Cx(xx) {
      let {
        packUse: Ex
      } = xx;
      const {
        t: Hx
      } = (0, ux.J)(), {
        webGpuUsable: Kx,
        inUse: rx,
        busy: vx,
        errorKey: Bx,
        use: ox
      } = Ex, fx = (0, Wx.d)(), cx = rx && !fx;
      return (0, nx.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, nx.jsxs)(px.m, {
          disabled: !0 !== Kx || rx || fx,
          loading: vx,
          onClick: ox,
          children: [(0, nx.jsx)(Ax.c, {
            name: cx ? "check" : "download"
          }), " ", Hx(cx ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), fx && (0, nx.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Hx("shaderPack:pausedOnIos")
        }), !fx && !1 === Kx && (0, nx.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Hx((0, Ox.l)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Bx && (0, nx.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Hx(Bx)
        })]
      })
    }

    function sx() {
      var xx;
      const {
        t: Ex
      } = (0, ux.J)(), Hx = (0, Tx.useNavigatePreserveSearch)(), {
        packId: vx
      } = (0, rx.w)(), {
        userContext: Bx,
        isUserContextUpdating: ox
      } = (0, Sx.c)(), [hx, Zx] = (0, Kx.useState)(null), [jx, Gx] = (0, Kx.useState)(null), [ax, Rx] = (0, Kx.useState)(0), tx = (0, Kx.useRef)(0);

      function Ax() {
        var xx;
        null !== (xx = (0, Tx.getPreviousLocation)()) && void 0 !== xx && xx.startsWith(Qx.db) ? Hx(-1) : Hx(Qx.db)
      }(0, Yx.e)(Ax), (0, Ix.e)(), (0, Kx.useEffect)((() => {
        if (ox || void 0 === vx) return;
        const xx = ++tx.current;
        Gx(null), dx.d.getShaderPack(Bx, vx).then((Ex => {
          tx.current === xx && Zx(Ex)
        })).catch((Ex => {
          tx.current === xx && (console.error("Failed to get the shader pack", Ex), Zx(null), Gx({
            error: Ex
          }))
        }))
      }), [vx, Bx, ox, ax]);
      const bx = () => {
          Rx((xx => xx + 1))
        },
        wx = (null === hx || void 0 === hx ? void 0 : hx.packId) === vx ? hx : null,
        Fx = (0, Ix.k)(),
        Xx = Nx(null !== (xx = null === wx || void 0 === wx ? void 0 : wx.live) && void 0 !== xx ? xx : null),
        qx = null !== wx && void 0 !== wx && wx.live ? (0, nx.jsx)(xE, {
          item: wx.live,
          favourites: Fx,
          packUse: Xx
        }) : null;
      return (0, nx.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== wx && (0, nx.jsx)(Px.b, {
          meta: (0, fx.P)(wx.name)
        }), (0, nx.jsx)(px.c, {
          onClick: Ax,
          children: Ex("shaderPackListing:backToPacks")
        }), null === wx && null === jx && (0, nx.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, nx.jsx)(cx.d, {})
        }), null !== jx && (0, nx.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Qx.D)(jx.error, Ex, "shaderPackListing:loadPackFailed"), (0, nx.jsx)(px.f, {
            onClick: bx,
            children: Ex("general:tryAgain")
          })]
        }), null !== wx && null === jx && (0, nx.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, nx.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, nx.jsx)("h1", {
              className: "FullyFancyText",
              children: wx.name
            }), qx]
          }), wx.live && (0, nx.jsx)(kx, {
            item: wx.live
          }), wx.live && (0, nx.jsx)(EE, {
            item: wx.live,
            ownerPreview: wx.ownerPreview,
            bloxdhubSlug: wx.bloxdhubSlug,
            actions: qx
          }), wx.owner && (0, nx.jsx)(Dx, {
            details: wx,
            owner: wx.owner,
            onChanged: bx
          })]
        })]
      })
    }

    function xE(xx) {
      let {
        item: Ex,
        favourites: Hx,
        packUse: Kx
      } = xx;
      const rx = Hx.isFavourite(Ex.packId);
      return (0, nx.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Gx.featureFlags.settings.canUseShaderPacks && (0, nx.jsx)(Cx, {
          packUse: Kx
        }), (0, nx.jsx)(px.C, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Hx.toggle(Ex.packId)
          },
          isLiked: !0 === rx,
          isLoading: null === rx
        })]
      })
    }

    function EE(xx) {
      let {
        item: Ex,
        ownerPreview: Hx,
        bloxdhubSlug: Kx,
        actions: rx
      } = xx;
      const {
        t: ox
      } = (0, ux.J)(), fx = (0, jx.x)(), cx = null === Kx ? null : (0, vx.i)(Kx);
      return (0, nx.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Ex.description && (0, nx.jsx)("p", {
          className: "ShaderPackDescription",
          children: Ex.description
        }), (0, nx.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Hx || null !== cx) && (0, nx.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Hx ? (0, nx.jsxs)(nx.Fragment, {
              children: [(0, nx.jsx)(Zx.d, {
                playerSocialPreview: Hx,
                showLocation: !1,
                linkToProfile: !0
              }), null !== cx && (0, nx.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: cx,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, nx.jsx)("img", {
                  src: ax,
                  alt: vx.e
                })
              })]
            }) : (0, nx.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: cx,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [vx.e, (0, nx.jsx)("img", {
                src: ax,
                alt: ""
              })]
            })
          }), Qx.G.filter((xx => Ex.features.includes(xx))).map((xx => (0, nx.jsx)(Tx.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Qx.V)(xx),
            children: ox(Qx.Y[xx])
          }, xx)))]
        }), rx, (0, nx.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, nx.jsxs)("div", {
            children: [(0, nx.jsx)("dt", {
              children: ox("shaderPackListing:downloads")
            }), (0, nx.jsx)("dd", {
              children: (0, Bx.L)(Ex.downloads)
            })]
          }), (0, nx.jsx)(HE, {
            label: ox("shaderPackListing:updated"),
            time: Ex.listedUpdatedAt,
            now: fx
          }), (0, nx.jsx)(HE, {
            label: ox("shaderPackListing:created"),
            time: Ex.publishedAt,
            now: fx
          }), null !== Ex.gpuCost && (0, nx.jsxs)("div", {
            children: [(0, nx.jsx)("dt", {
              children: ox("shaderPackListing:lag")
            }), (0, nx.jsx)("dd", {
              children: ox("shaderPackListing:lagPercent", {
                percent: String((0, Qx.$)(Ex.gpuCost))
              })
            })]
          }), (0, nx.jsxs)("div", {
            children: [(0, nx.jsx)("dt", {
              children: ox("shaderPackListing:size")
            }), (0, nx.jsx)("dd", {
              children: ox("shaderPackListing:sizeValue", {
                kilobytes: String((0, Qx.Z)(Ex.sourceBytes))
              })
            })]
          }), (0, nx.jsxs)("div", {
            children: [(0, nx.jsx)("dt", {
              children: ox("shaderPackListing:files")
            }), (0, nx.jsx)("dd", {
              children: Ex.fileCount
            })]
          })]
        })]
      })
    }

    function HE(xx) {
      let {
        label: Ex,
        time: Hx,
        now: Kx
      } = xx;
      const {
        t: rx,
        selectedLanguage: vx
      } = (0, ux.J)(), Bx = new Date(Hx);
      let fx = Bx.toLocaleDateString();
      if (Kx - Hx <= 30 * ox.j) {
        const xx = (0, ux.r)(vx.code, "shaderPackListing:timeAgo");
        fx = rx("shaderPackListing:timeAgo", {
          time: (0, ox.cb)(xx, Hx, Kx)
        })
      }
      return (0, nx.jsx)(hx.g, {
        tooltipInner: Bx.toLocaleString(),
        children: (0, nx.jsxs)("div", {
          children: [(0, nx.jsx)("dt", {
            children: Ex
          }), (0, nx.jsx)("dd", {
            children: fx
          })]
        })
      })
    }
  },
  8986: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1391),
      Bx = Hx(1482);

    function ox(xx) {
      let {
        item: Ex,
        className: Hx
      } = xx;
      const {
        t: Kx
      } = (0, vx.J)();
      return null === Ex.renderId || Ex.previewsOutdated ? (0, Bx.jsx)("div", {
        className: rx()("ShaderPackPreviewsNotice", Hx),
        children: (0, Bx.jsx)("span", {
          children: Kx(null === Ex.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9e3: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => cx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(8978),
      Bx = Hx(1391),
      ox = Hx(8972),
      fx = Hx(1482);

    function cx(xx) {
      let {
        selected: Ex,
        onSelect: Hx,
        imageUrl: Kx
      } = xx;
      const {
        t: cx
      } = (0, Bx.J)();
      return (0, fx.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: vx.K.map((xx => {
          const vx = Kx(xx);
          return (0, fx.jsxs)("button", {
            type: "button",
            "aria-pressed": xx === Ex,
            className: rx()("ShaderPackViewOption", {
              Selected: xx === Ex
            }),
            onClick: () => {
              Hx(xx)
            },
            children: [null !== vx && (0, fx.jsx)("img", {
              src: vx,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, fx.jsx)("span", {
              className: "SmallTextBold",
              children: cx(ox.tb[xx])
            })]
          }, xx)
        }))
      })
    }
  },
  9095: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      f: () => Bx
    });
    var Kx = Hx(76);
    const rx = new WeakMap,
      vx = xx => {
        var Ex;
        const Hx = xx.closest("[data-pad-slider]");
        return Hx && null !== (Ex = rx.get(Hx)) && void 0 !== Ex ? Ex : null
      },
      Bx = (xx, Ex) => {
        const Hx = (0, Kx.useRef)(Ex);
        Hx.current = Ex, (0, Kx.useEffect)((() => {
          if (xx.current) return ((xx, Ex) => (rx.set(xx, Ex), () => {
            rx.get(xx) === Ex && rx.delete(xx)
          }))(xx.current, {
            adjust: xx => {
              Hx.current.adjust(xx)
            },
            setFraction: xx => {
              Hx.current.setFraction(xx)
            },
            endDrag: () => {
              Hx.current.endDrag()
            }
          })
        }), [xx])
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);