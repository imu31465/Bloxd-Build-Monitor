export const id = 140;
export const ids = [140];
export const modules = {
  7045: (xx, px, gx) => {
    gx.d(px, {
      b: () => Nx,
      f: () => Yx,
      h: () => lx,
      i: () => dx
    });
    var Zx = gx(74),
      Px = gx(7048),
      Ux = gx(5872),
      bx = gx(1662),
      Fx = gx(4507),
      fx = gx(1352),
      zx = gx.n(fx),
      kx = gx(1648),
      sx = gx(2157),
      ax = gx(7070),
      wx = gx(1526);

    function Nx(xx) {
      let {
        label: px,
        onClick: gx,
        checked: Zx,
        circleInfoText: Px,
        className: Fx,
        disabled: fx,
        note: kx
      } = xx;
      return (0, wx.jsxs)("div", {
        "aria-disabled": fx || void 0,
        "data-pad-focusable": !0,
        className: zx()("SettingBox CheckboxContainer", {
          [Fx]: Fx,
          SettingBoxDisabled: fx
        }),
        onClick: () => {
          fx || gx(!Zx)
        },
        children: [(0, wx.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, wx.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, wx.jsx)(Ux.b, {
              className: "SettingsCheckbox",
              checked: Zx,
              disabled: fx,
              onChange: () => {}
            })
          }), (0, wx.jsxs)("div", {
            className: "CheckboxText",
            children: [px, Px && (0, wx.jsx)("span", {
              onClick: xx => xx.stopPropagation(),
              children: (0, wx.jsx)(bx.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Px
              })
            })]
          })]
        }), kx && (0, wx.jsx)("div", {
          className: "SettingNote",
          children: kx
        })]
      })
    }

    function lx(xx) {
      let {
        name: px,
        onChange: gx,
        min: Px,
        max: Ux,
        step: Fx,
        initValue: fx,
        circleInfoText: kx,
        format: sx,
        formatLabel: ax = sx,
        className: Nx,
        padStep: lx,
        disabled: Ix = !1,
        selectableMax: cx,
        cappedNote: dx,
        cappedNoteOnPush: Yx = !1,
        note: qx,
        onChangeComplete: hx,
        labelAction: nx
      } = xx;
      const [ox, Lx] = (0, Zx.useState)(fx), Tx = (0, Zx.useRef)(fx), [Cx, Hx] = (0, Zx.useState)(!1);
      (0, Zx.useEffect)((() => {
        fx !== Tx.current && Hx(!1), Tx.current = fx, Lx(fx)
      }), [fx]), (0, Zx.useEffect)((() => {
        Hx(!1)
      }), [cx]);
      const Bx = void 0 !== cx && cx < Ux,
        ex = Bx ? {
          "--slider-selectable": (cx - Px) / (Ux - Px)
        } : void 0,
        Xx = Bx && dx && (!Yx || Cx) ? dx : qx,
        yx = (0, wx.jsxs)("div", {
          className: "SliderText",
          children: [`${px}: ${ax?ax(ox):ox}`, kx && (0, wx.jsx)(bx.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: kx
          })]
        });
      return (0, wx.jsxs)("div", {
        className: zx()("SettingBox SettingsSliderDiv", {
          [Nx]: Nx,
          SettingBoxDisabled: Ix,
          SliderCapped: Bx
        }),
        style: ex,
        children: [void 0 === nx && yx, void 0 !== nx && (0, wx.jsxs)("div", {
          className: "SliderHeader",
          children: [yx, nx]
        }), (0, wx.jsx)("div", {
          className: "SliderDiv",
          children: (0, wx.jsx)(vx, {
            value: ox,
            min: Px,
            max: Ux,
            step: Fx,
            onChange: xx => {
              if (Bx && xx > cx && Hx(!0), Bx && xx >= cx && ox === cx) return;
              const px = Bx ? Math.min(xx, cx) : xx;
              Bx && px < cx && Hx(!1), Tx.current = px, Lx(px), gx(px)
            },
            onChangeComplete: hx && (() => {
              hx(Tx.current)
            }),
            format: sx,
            padStep: lx,
            disabled: Ix
          })
        }), Xx && (0, wx.jsx)("div", {
          className: "SettingNote",
          children: Xx
        })]
      })
    }
    const Ix = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function cx(xx) {
      var px;
      return (null !== (px = String(xx).split(".")[1]) && void 0 !== px ? px : "").length
    }

    function vx(xx) {
      let {
        value: px,
        min: gx,
        max: Ux,
        step: bx,
        onChange: Fx,
        orientation: fx,
        reverse: zx,
        setIsChanging: kx,
        tooltip: sx,
        labels: Nx,
        handleLabel: lx,
        format: vx,
        onChangeStart: dx,
        onChangeComplete: Yx,
        padStep: qx,
        disabled: hx = !1
      } = xx;
      const nx = (0, Zx.useRef)(null),
        ox = (0, Zx.useRef)(null);
      (0, Zx.useLayoutEffect)((() => {
        var xx, px, gx;
        const Zx = null !== (xx = null === (px = nx.current) || void 0 === px ? void 0 : px.querySelector(".rangeslider")) && void 0 !== xx ? xx : null;
        null === Zx || void 0 === Zx || Zx.setAttribute("data-pad-slider", ""), null === Zx || void 0 === Zx || Zx.setAttribute("data-pad-focusable", ""), null === Zx || void 0 === Zx || null === (gx = Zx.querySelector(".rangeslider__handle")) || void 0 === gx || gx.setAttribute("data-pad-slider-handle", ""), ox.current = Zx
      }), []), (0, Zx.useLayoutEffect)((() => {
        var xx, px;
        hx ? null === (xx = ox.current) || void 0 === xx || xx.setAttribute("aria-disabled", "true") : null === (px = ox.current) || void 0 === px || px.removeAttribute("aria-disabled")
      }), [hx]);
      const Lx = Math.max(cx(bx), cx(gx)),
        Tx = xx => {
          if (xx >= Ux) return Ux;
          if (xx <= gx) return gx;
          const px = Number((Math.round((xx - gx) / bx) * bx + gx).toFixed(Lx));
          return Math.min(Ux, Math.max(gx, px))
        },
        Cx = (0, Zx.useRef)(Yx);
      Cx.current = Yx, (0, Zx.useEffect)((() => {
        const xx = nx.current;
        if (!xx) return;
        const px = xx => {
          var px;
          Ix.has(xx.key) && (null === (px = Cx.current) || void 0 === px || px.call(Cx))
        };
        return xx.addEventListener("keyup", px), () => {
          xx.removeEventListener("keyup", px)
        }
      }), []);
      const Hx = (0, Zx.useRef)(null),
        Bx = (0, Zx.useRef)((() => {}));
      Bx.current = () => {
        null === kx || void 0 === kx || kx(!1), null === Yx || void 0 === Yx || Yx()
      }, (0, Zx.useLayoutEffect)((() => {
        const xx = Hx.current,
          px = nx.current;
        let gx = !1;
        const Zx = () => {
            xx.state.active && xx.handleEnd()
          },
          Px = xx => {
            gx = Array.from(xx.touches).some((xx => xx.target instanceof Node && px.contains(xx.target))), "touchcancel" !== xx.type || gx || Zx()
          },
          Ux = () => {
            gx || document.hasFocus() || Zx()
          },
          bx = xx => {
            gx || xx.buttons !== 1 << [0, 2, 1][xx.button] || Zx()
          };
        return px.addEventListener("touchstart", Px, !0), px.addEventListener("touchend", Px, !0), px.addEventListener("touchcancel", Px, !0), window.addEventListener("blur", Ux), document.addEventListener("mousedown", bx, !0), () => {
          px.removeEventListener("touchstart", Px, !0), px.removeEventListener("touchend", Px, !0), px.removeEventListener("touchcancel", Px, !0), window.removeEventListener("blur", Ux), document.removeEventListener("mousedown", bx, !0), document.removeEventListener("mousemove", xx.handleDrag), document.removeEventListener("mouseup", xx.handleEnd), xx.state.active && Bx.current()
        }
      }), []);
      const ex = (0, Zx.useRef)(!1);
      return (0, ax.h)(ox, {
        adjust: xx => {
          if (hx) return;
          const Zx = null !== qx && void 0 !== qx ? qx : Math.max(bx, Math.round((Ux - gx) / 20 / bx) * bx),
            Px = Tx(px + xx * Zx * (zx ? -1 : 1));
          Px !== px && (null === dx || void 0 === dx || dx(), Fx(Px), null === Yx || void 0 === Yx || Yx())
        },
        setFraction: xx => {
          if (hx) return;
          const Zx = Tx(gx + (zx ? 1 - xx : xx) * (Ux - gx));
          Zx !== px && (ex.current || (ex.current = !0, null === dx || void 0 === dx || dx()), Fx(Zx))
        },
        endDrag: () => {
          ex.current && (ex.current = !1, null === Yx || void 0 === Yx || Yx())
        }
      }), (0, wx.jsx)("div", {
        ref: nx,
        style: {
          display: "contents"
        },
        children: (0, wx.jsx)(Px.d, {
          ref: Hx,
          value: px,
          min: gx,
          max: Ux,
          step: bx,
          onChange: (xx, px) => {
            if ("keydown" !== px.type) {
              if ("mousemove" === px.type && 0 === px.buttons) return void Hx.current.handleEnd();
              if (Hx.current.state.limit <= 0) return
            }
            Fx(Tx(xx))
          },
          orientation: fx,
          reverse: zx,
          tooltip: sx,
          labels: Nx,
          handleLabel: lx,
          format: vx,
          onChangeStart: () => {
            null === dx || void 0 === dx || dx(), null === kx || void 0 === kx || kx(!0)
          },
          onChangeComplete: () => {
            Bx.current()
          }
        })
      })
    }
    async function dx() {
      const xx = kx.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await xx.getResult() && (0, sx.reloadBloxd)()
    }

    function Yx(xx) {
      let {
        label: px,
        options: gx,
        value: Zx,
        onChange: Px,
        circleInfoText: Ux
      } = xx;
      return (0, wx.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, wx.jsxs)("div", {
          className: "SliderText",
          children: [px, Ux && (0, wx.jsx)(bx.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ux
          })]
        }), (0, wx.jsx)(Fx.e, {
          ariaLabel: px,
          options: gx,
          value: Zx,
          onChange: Px
        })]
      })
    }
  },
  8733: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Rx
    });
    var Zx = gx(74),
      Px = gx(1855),
      Ux = gx(8645),
      bx = gx(462),
      Fx = gx(488),
      fx = gx(1870),
      zx = gx(1780),
      kx = gx(1844),
      sx = gx(1770),
      ax = gx(1662),
      wx = gx(1953),
      Nx = gx(4384),
      lx = gx(4758),
      Ix = gx(6142),
      cx = gx(1369),
      vx = gx(1834),
      dx = gx(110),
      Yx = gx(1429);
    const qx = gx.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var hx = gx(1352),
      nx = gx.n(hx),
      ox = gx(1693),
      Lx = gx(1648),
      Tx = gx(8642),
      Cx = gx(1526);
    const Hx = (0, Zx.lazy)((() => Promise.all([gx.e(134), gx.e(100), gx.e(163), gx.e(161), gx.e(141)]).then((() => gx(8671))).then((xx => ({
      default: xx.ShaderPackPublishForm
    })))));

    function Bx(xx) {
      let {
        details: px,
        owner: gx,
        onChanged: Px
      } = xx;
      const {
        t: bx
      } = (0, Yx.D)(), Fx = (0, kx.useNavigatePreserveSearch)(), {
        userContext: fx
      } = (0, cx.c)(), [ax, wx] = (0, Zx.useState)(!1), [Nx, lx] = (0, Zx.useState)(null), [Ix, dx] = (0, Zx.useState)(!1), {
        packId: qx,
        name: hx,
        description: Bx,
        live: ex
      } = px;
      async function Xx(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px;
        wx(!0), lx(null);
        try {
          await xx(), px()
        } catch (gx) {
          console.error("Failed to change a shader pack", gx), lx((0, Tx.y)(gx, bx, "shaderPackListing:ownerActionFailed"))
        } finally {
          wx(!1)
        }
      }
      const yx = (0, Tx.v)(fx);
      return (0, Cx.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Cx.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: bx("general:manage")
        }), (0, Tx.ab)(gx, !(null === ex || void 0 === ex || !ex.renderId), Date.now(), bx).map((xx => (0, Cx.jsxs)("div", {
          className: nx()("ShaderPackOwnerNotice", {
            Warning: "warning" === xx.tone
          }),
          children: [(0, Cx.jsx)(ox.b, {
            name: "warning" === xx.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Cx.jsxs)("div", {
            children: [xx.text, xx.detail && (0, Cx.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: xx.detail
            })]
          })]
        }, xx.text))), px.ban && (0, Cx.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Cx.jsx)(ox.b, {
            name: "ban"
          }), (0, Cx.jsxs)("div", {
            children: ["Banned by ", px.ban.byName, " on ", new Date(px.ban.at).toLocaleString()]
          })]
        }), Nx && (0, Cx.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Nx
        }), (0, Cx.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Cx.jsxs)(sx.S, {
            disabled: ax,
            onClick: () => {
              !async function() {
                const xx = await Lx.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: hx,
                  maxLength: Ux.E,
                  submitText: "general:save",
                  validate: xx => xx.trim().length < Ux.F ? bx("shaderPackListing:nameTooShort", {
                    min: String(Ux.F)
                  }) : null
                }).getResult();
                "notificationTornDown" !== xx && "submit" === (null === xx || void 0 === xx ? void 0 : xx.type) && xx.value.trim() !== hx && await Xx((() => vx.e.updateShaderPack(fx, {
                  packId: qx,
                  name: xx.value.trim()
                })))
              }()
            },
            children: [(0, Cx.jsx)(ox.b, {
              name: "pen"
            }), " ", bx("shaderPackListing:rename")]
          }), (0, Cx.jsxs)(sx.S, {
            disabled: ax,
            onClick: () => {
              !async function() {
                const xx = await Lx.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Bx,
                  maxLength: Ux.u,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== xx && "submit" === (null === xx || void 0 === xx ? void 0 : xx.type) && xx.value.trim() !== Bx && await Xx((() => vx.e.updateShaderPack(fx, {
                  packId: qx,
                  description: xx.value.trim()
                })))
              }()
            },
            children: [(0, Cx.jsx)(ox.b, {
              name: "file-lines"
            }), " ", bx("shaderPackListing:editDescription")]
          }), (0, Cx.jsxs)(sx.S, {
            disabled: ax || gx.isBanned && !gx.listed,
            onClick: () => {
              Xx((() => vx.e.updateShaderPack(fx, {
                packId: qx,
                listed: !gx.listed
              })))
            },
            children: [(0, Cx.jsx)(ox.b, {
              name: gx.listed ? "eye-slash" : "eye"
            }), " ", bx(gx.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !gx.isBanned && (0, Cx.jsxs)(sx.g, {
            disabled: ax,
            onClick: () => {
              dx(!Ix)
            },
            children: [(0, Cx.jsx)(ox.b, {
              name: "upload"
            }), " ", bx("shaderPackListing:uploadVersion")]
          }), (0, Cx.jsxs)(sx.M, {
            disabled: ax || gx.isBanned,
            onClick: () => {
              !async function() {
                !0 === await Lx.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await Xx((() => vx.e.deleteShaderPack(fx, qx)), (() => {
                  Fx(`${Tx.$}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Cx.jsx)(ox.b, {
              name: "trash-can"
            }), " ", bx("general:delete")]
          }), yx && (0, Cx.jsxs)(sx.M, {
            disabled: ax,
            onClick: () => {
              Xx((() => vx.e.setShaderPackBanned(fx, qx, !gx.isBanned)))
            },
            children: [(0, Cx.jsx)(ox.b, {
              name: gx.isBanned ? "circle-check" : "ban"
            }), " ", gx.isBanned ? "Unban" : "Ban"]
          })]
        }), Ix && (0, Cx.jsx)(Zx.Suspense, {
          fallback: (0, Cx.jsx)(zx.e, {}),
          children: (0, Cx.jsx)(Hx, {
            existing: {
              packId: qx,
              name: hx,
              description: Bx
            },
            onPublished: () => {
              dx(!1), Px()
            }
          })
        })]
      })
    }
    var ex = gx(92),
      Xx = gx(2355),
      yx = gx(1511),
      Dx = gx(7070),
      Jx = gx(1444),
      Qx = gx(8652),
      Kx = gx(8649),
      Wx = gx(8662);

    function tx(xx) {
      let {
        item: px
      } = xx;
      const {
        t: gx
      } = (0, Yx.D)(), [Px] = (0, Qx.h)(), [bx, Fx] = (0, Zx.useState)(Px), [fx, zx] = (0, Zx.useState)(!1), [kx, sx] = (0, Zx.useState)(!1), {
        s3Url: ax
      } = Jx.clientSideServerUrls, {
        width: wx,
        height: Nx
      } = Ux.w.large, lx = (0, Ux.x)(ax, px, bx, "large"), {
        renderVersion: Ix
      } = px;
      return (0, Cx.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Cx.jsx)(Wx.e, {
          selected: bx,
          onSelect: xx => {
            Fx(xx), zx(!1)
          },
          imageUrl: xx => (0, Ux.x)(ax, px, xx, "thumb")
        }), (0, Cx.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!fx && (0, Cx.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Ix ? void 0 : gx("shaderPackListing:fullSize"),
            disabled: null === Ix,
            onClick: () => {
              sx(!0)
            },
            children: [(0, Cx.jsx)("img", {
              src: lx,
              width: wx,
              height: Nx,
              alt: gx(Tx.ib[bx]),
              draggable: !1
            }), (0, Cx.jsx)(Kx.d, {
              item: px
            })]
          }), !fx && null !== Ix && (0, Cx.jsxs)(Gx, {
            side: "Right",
            onClick: () => {
              zx(!0)
            },
            children: [(0, Cx.jsx)(ox.b, {
              name: "arrows-left-right"
            }), " ", gx("shaderPackListing:compare")]
          }), fx && null !== Ix && (0, Cx.jsx)(Mx, {
            item: px,
            packUrl: lx,
            baselineUrl: (0, Ux.s)(ax, Ix, bx, "large")
          }), fx && (0, Cx.jsx)(Gx, {
            side: "Left",
            onClick: () => {
              zx(!1)
            },
            children: gx("shaderPackListing:withPack")
          }), fx && (0, Cx.jsx)(Gx, {
            side: "Right",
            onClick: () => {
              zx(!1)
            },
            children: gx("shaderPackListing:withoutPack")
          })]
        }), kx && (0, Cx.jsx)(Ox, {
          fullUrl: (0, Ux.x)(ax, px, bx, "full"),
          largeUrl: lx,
          alt: gx(Tx.ib[bx]),
          onClose: () => {
            sx(!1)
          }
        })]
      })
    }

    function Ox(xx) {
      let {
        fullUrl: px,
        largeUrl: gx,
        alt: Px,
        onClose: Ux
      } = xx;
      const bx = (0, Zx.useRef)(null);
      return (0, yx.s)("popup", bx, Ux), (0, Zx.useEffect)((() => {
        function xx(xx) {
          "Escape" === xx.key && (xx.stopPropagation(), Ux())
        }
        return window.addEventListener("keydown", xx, !0), () => {
          window.removeEventListener("keydown", xx, !0)
        }
      }), [Ux]), (0, ex.createPortal)((0, Cx.jsxs)("div", {
        ref: bx,
        className: "ShaderPackFullSize",
        onClick: Ux,
        children: [(0, Cx.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: px,
          alt: Px,
          draggable: !1,
          style: {
            backgroundImage: `url(${gx})`
          }
        }), (0, Cx.jsx)(sx.m, {
          className: "ShaderPackFullSizeClose",
          onClick: Ux
        })]
      }), document.body)
    }
    const Vx = 5;

    function Mx(xx) {
      let {
        item: px,
        packUrl: gx,
        baselineUrl: Px
      } = xx;
      const {
        t: bx
      } = (0, Yx.D)(), [Fx, fx] = (0, Zx.useState)(50), zx = (0, Zx.useRef)(!1), kx = (0, Zx.useRef)(null), {
        width: sx,
        height: ax
      } = Ux.w.large;

      function wx(xx) {
        fx((px => (0, Xx.e)(px + xx, 0, 100)))
      }

      function Nx(xx) {
        const px = xx.currentTarget.getBoundingClientRect();
        fx((0, Xx.e)((xx.clientX - px.left) / px.width * 100, 0, 100))
      }
      return (0, Dx.h)(kx, {
        adjust: xx => {
          wx(xx * Vx)
        },
        setFraction: xx => {
          fx(100 * xx)
        },
        endDrag: () => {}
      }), (0, Cx.jsxs)("div", {
        ref: kx,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": bx("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Fx),
        style: {
          "--split": `${Fx}%`
        },
        onKeyDown: function(xx) {
          const px = "ArrowLeft" === xx.key ? -Vx : "ArrowRight" === xx.key ? Vx : 0;
          0 !== px && (xx.preventDefault(), wx(px))
        },
        onPointerDown: xx => {
          zx.current = !0, xx.currentTarget.setPointerCapture(xx.pointerId), Nx(xx)
        },
        onPointerMove: xx => {
          zx.current && Nx(xx)
        },
        onPointerUp: () => {
          zx.current = !1
        },
        onPointerCancel: () => {
          zx.current = !1
        },
        children: [(0, Cx.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: Px,
          width: sx,
          height: ax,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${gx})`
          }
        }), (0, Cx.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Cx.jsx)("img", {
          className: "ShaderPackComparePack",
          src: gx,
          width: sx,
          height: ax,
          alt: "",
          draggable: !1
        }), (0, Cx.jsx)(Kx.d, {
          item: px,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Gx(xx) {
      let {
        side: px,
        onClick: gx,
        children: Zx
      } = xx;
      return (0, Cx.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${px}`,
        onClick: gx,
        children: (0, Cx.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Zx
        })
      })
    }
    var Sx = gx(7045),
      ux = gx(1018),
      ix = gx(1176),
      rx = gx(4902);
    const mx = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Ex(xx) {
      const {
        userContext: px
      } = (0, cx.c)(), [Px, Ux] = (0, Zx.useState)(null), [bx, Fx] = (0, Zx.useState)(!1), [fx, zx] = (0, Zx.useState)(!1), [kx, sx] = (0, Zx.useState)(null), ax = null === xx || void 0 === xx ? void 0 : xx.packId, wx = null === xx || void 0 === xx ? void 0 : xx.sourceHash;
      return (0, Zx.useEffect)((() => {
        if (Fx(!1), sx(null), void 0 === ax) return;
        let xx = !1;
        return Promise.all([(0, dx.hasUsableWebGpuAdapter)(), (0, rx.f)()]).then((px => {
          let [gx, Zx] = px;
          var Px;
          xx || (Ux(gx), Fx((null === Zx || void 0 === Zx || null === (Px = Zx.listing) || void 0 === Px ? void 0 : Px.packId) === ax && Zx.listing.sourceHash === wx))
        })).catch((px => {
          console.error("Failed to check whether this shader pack can be used", px), xx || Ux(!1)
        })), () => {
          xx = !0
        }
      }), [ax, wx]), {
        webGpuUsable: Px,
        inUse: bx,
        busy: fx,
        errorKey: kx,
        use: () => {
          null !== xx && async function(xx) {
            zx(!0), sx(null);
            try {
              const {
                installListedShaderPack: Zx
              } = await Promise.all([gx.e(100), gx.e(163), gx.e(161), gx.e(335)]).then((() => gx(44591))), Px = await Zx({
                packId: xx.packId,
                sourceHash: xx.sourceHash,
                name: xx.name,
                ownerName: xx.ownerName,
                description: xx.description
              });
              if ("failed" === Px.kind) return void sx(mx[Px.reason]);
              Fx(!0), vx.e.recordShaderPackDownload(px, xx.packId).catch((xx => {
                console.error("Failed to count a shader pack's download", xx)
              })), (0, Sx.i)()
            } catch (Zx) {
              console.error("Failed to use the shader pack", Zx), sx("shaderPack:unexpectedError")
            } finally {
              zx(!1)
            }
          }(xx)
        }
      }
    }

    function jx(xx) {
      let {
        packUse: px
      } = xx;
      const {
        t: gx
      } = (0, Yx.D)(), {
        webGpuUsable: Zx,
        inUse: Px,
        busy: Ux,
        errorKey: bx,
        use: Fx
      } = px, fx = (0, ix.e)(), zx = Px && !fx;
      return (0, Cx.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Cx.jsxs)(sx.p, {
          disabled: !0 !== Zx || Px || fx,
          loading: Ux,
          onClick: Fx,
          children: [(0, Cx.jsx)(ox.b, {
            name: zx ? "check" : "download"
          }), " ", gx(zx ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), fx && (0, Cx.jsx)("div", {
          className: "ShaderPackUseNote",
          children: gx("shaderPack:pausedOnIos")
        }), !fx && !1 === Zx && (0, Cx.jsx)("div", {
          className: "ShaderPackUseNote",
          children: gx((0, ux.i)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), bx && (0, Cx.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: gx(bx)
        })]
      })
    }

    function Rx() {
      var xx;
      const {
        t: px
      } = (0, Yx.D)(), gx = (0, kx.useNavigatePreserveSearch)(), {
        packId: Ux
      } = (0, Px.y)(), {
        userContext: bx,
        isUserContextUpdating: Fx
      } = (0, cx.c)(), [ax, Nx] = (0, Zx.useState)(null), [lx, dx] = (0, Zx.useState)(null), [qx, hx] = (0, Zx.useState)(0), nx = (0, Zx.useRef)(0);

      function ox() {
        var xx;
        null !== (xx = (0, kx.getPreviousLocation)()) && void 0 !== xx && xx.startsWith(Tx.$) ? gx(-1) : gx(Tx.$)
      }(0, Ix.c)(ox), (0, Qx.b)(), (0, Zx.useEffect)((() => {
        if (Fx || void 0 === Ux) return;
        const xx = ++nx.current;
        dx(null), vx.e.getShaderPack(bx, Ux).then((px => {
          nx.current === xx && Nx(px)
        })).catch((px => {
          nx.current === xx && (console.error("Failed to get the shader pack", px), Nx(null), dx({
            error: px
          }))
        }))
      }), [Ux, bx, Fx, qx]);
      const Lx = () => {
          hx((xx => xx + 1))
        },
        Hx = (null === ax || void 0 === ax ? void 0 : ax.packId) === Ux ? ax : null,
        ex = (0, Qx.j)(),
        Xx = Ex(null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.live) && void 0 !== xx ? xx : null),
        yx = null !== Hx && void 0 !== Hx && Hx.live ? (0, Cx.jsx)(Ax, {
          item: Hx.live,
          favourites: ex,
          packUse: Xx
        }) : null;
      return (0, Cx.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Hx && (0, Cx.jsx)(wx.b, {
          meta: (0, fx.$)(Hx.name)
        }), (0, Cx.jsx)(sx.e, {
          onClick: ox,
          children: px("shaderPackListing:backToPacks")
        }), null === Hx && null === lx && (0, Cx.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Cx.jsx)(zx.e, {})
        }), null !== lx && (0, Cx.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Tx.y)(lx.error, px, "shaderPackListing:loadPackFailed"), (0, Cx.jsx)(sx.g, {
            onClick: Lx,
            children: px("general:tryAgain")
          })]
        }), null !== Hx && null === lx && (0, Cx.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Cx.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Cx.jsx)("h1", {
              className: "FullyFancyText",
              children: Hx.name
            }), yx]
          }), Hx.live && (0, Cx.jsx)(tx, {
            item: Hx.live
          }), Hx.live && (0, Cx.jsx)(xp, {
            item: Hx.live,
            ownerPreview: Hx.ownerPreview,
            bloxdhubSlug: Hx.bloxdhubSlug,
            actions: yx
          }), Hx.owner && (0, Cx.jsx)(Bx, {
            details: Hx,
            owner: Hx.owner,
            onChanged: Lx
          })]
        })]
      })
    }

    function Ax(xx) {
      let {
        item: px,
        favourites: gx,
        packUse: Zx
      } = xx;
      const Px = gx.isFavourite(px.packId);
      return (0, Cx.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [dx.featureFlags.settings.canUseShaderPacks && (0, Cx.jsx)(jx, {
          packUse: Zx
        }), (0, Cx.jsx)(sx.y, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            gx.toggle(px.packId)
          },
          isLiked: !0 === Px,
          isLoading: null === Px
        })]
      })
    }

    function xp(xx) {
      let {
        item: px,
        ownerPreview: gx,
        bloxdhubSlug: Zx,
        actions: Px
      } = xx;
      const {
        t: Fx
      } = (0, Yx.D)(), fx = (0, lx.s)(), zx = null === Zx ? null : (0, Ux.i)(Zx);
      return (0, Cx.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [px.description && (0, Cx.jsx)("p", {
          className: "ShaderPackDescription",
          children: px.description
        }), (0, Cx.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== gx || null !== zx) && (0, Cx.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== gx ? (0, Cx.jsxs)(Cx.Fragment, {
              children: [(0, Cx.jsx)(Nx.d, {
                playerSocialPreview: gx,
                showLocation: !1,
                linkToProfile: !0
              }), null !== zx && (0, Cx.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: zx,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Cx.jsx)("img", {
                  src: qx,
                  alt: Ux.e
                })
              })]
            }) : (0, Cx.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: zx,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Ux.e, (0, Cx.jsx)("img", {
                src: qx,
                alt: ""
              })]
            })
          }), Tx.B.filter((xx => px.features.includes(xx))).map((xx => (0, Cx.jsx)(kx.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Tx.O)(xx),
            children: Fx(Tx.S[xx])
          }, xx)))]
        }), Px, (0, Cx.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Cx.jsxs)("div", {
            children: [(0, Cx.jsx)("dt", {
              children: Fx("shaderPackListing:downloads")
            }), (0, Cx.jsx)("dd", {
              children: (0, bx.S)(px.downloads)
            })]
          }), (0, Cx.jsx)(pp, {
            label: Fx("shaderPackListing:updated"),
            time: px.listedUpdatedAt,
            now: fx
          }), (0, Cx.jsx)(pp, {
            label: Fx("shaderPackListing:created"),
            time: px.publishedAt,
            now: fx
          }), null !== px.gpuCost && (0, Cx.jsxs)("div", {
            children: [(0, Cx.jsx)("dt", {
              children: Fx("shaderPackListing:lag")
            }), (0, Cx.jsx)("dd", {
              children: Fx("shaderPackListing:lagPercent", {
                percent: String((0, Tx.Y)(px.gpuCost))
              })
            })]
          }), (0, Cx.jsxs)("div", {
            children: [(0, Cx.jsx)("dt", {
              children: Fx("shaderPackListing:size")
            }), (0, Cx.jsx)("dd", {
              children: Fx("shaderPackListing:sizeValue", {
                kilobytes: String((0, Tx.W)(px.sourceBytes))
              })
            })]
          }), (0, Cx.jsxs)("div", {
            children: [(0, Cx.jsx)("dt", {
              children: Fx("shaderPackListing:files")
            }), (0, Cx.jsx)("dd", {
              children: px.fileCount
            })]
          })]
        })]
      })
    }

    function pp(xx) {
      let {
        label: px,
        time: gx,
        now: Zx
      } = xx;
      const {
        t: Px,
        selectedLanguage: Ux
      } = (0, Yx.D)(), bx = new Date(gx);
      let fx = bx.toLocaleDateString();
      if (Zx - gx <= 30 * Fx.h) {
        const xx = (0, Yx.o)(Ux.code, "shaderPackListing:timeAgo");
        fx = Px("shaderPackListing:timeAgo", {
          time: (0, Fx.bb)(xx, gx, Zx)
        })
      }
      return (0, Cx.jsx)(ax.h, {
        tooltipInner: bx.toLocaleString(),
        children: (0, Cx.jsxs)("div", {
          children: [(0, Cx.jsx)("dt", {
            children: px
          }), (0, Cx.jsx)("dd", {
            children: fx
          })]
        })
      })
    }
  },
  8649: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1429),
      bx = gx(1526);

    function Fx(xx) {
      let {
        item: px,
        className: gx
      } = xx;
      const {
        t: Zx
      } = (0, Ux.D)();
      return null === px.renderId || px.previewsOutdated ? (0, bx.jsx)("div", {
        className: Px()("ShaderPackPreviewsNotice", gx),
        children: (0, bx.jsx)("span", {
          children: Zx(null === px.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8662: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(8645),
      bx = gx(1429),
      Fx = gx(8642),
      fx = gx(1526);

    function zx(xx) {
      let {
        selected: px,
        onSelect: gx,
        imageUrl: Zx
      } = xx;
      const {
        t: zx
      } = (0, bx.D)();
      return (0, fx.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Ux.G.map((xx => {
          const Ux = Zx(xx);
          return (0, fx.jsxs)("button", {
            type: "button",
            "aria-pressed": xx === px,
            className: Px()("ShaderPackViewOption", {
              Selected: xx === px
            }),
            onClick: () => {
              gx(xx)
            },
            children: [null !== Ux && (0, fx.jsx)("img", {
              src: Ux,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, fx.jsx)("span", {
              className: "SmallTextBold",
              children: zx(Fx.ib[xx])
            })]
          }, xx)
        }))
      })
    }
  },
  7070: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      h: () => bx
    });
    var Zx = gx(74);
    const Px = new WeakMap,
      Ux = xx => {
        var px;
        const gx = xx.closest("[data-pad-slider]");
        return gx && null !== (px = Px.get(gx)) && void 0 !== px ? px : null
      },
      bx = (xx, px) => {
        const gx = (0, Zx.useRef)(px);
        gx.current = px, (0, Zx.useEffect)((() => {
          if (xx.current) return ((xx, px) => (Px.set(xx, px), () => {
            Px.get(xx) === px && Px.delete(xx)
          }))(xx.current, {
            adjust: xx => {
              gx.current.adjust(xx)
            },
            setFraction: xx => {
              gx.current.setFraction(xx)
            },
            endDrag: () => {
              gx.current.endDrag()
            }
          })
        }), [xx])
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);