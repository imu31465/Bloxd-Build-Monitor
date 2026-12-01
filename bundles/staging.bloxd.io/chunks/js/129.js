export const id = 129;
export const ids = [129];
export const modules = {
  6192: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Ix,
      f: () => ax,
      j: () => jx,
      n: () => Tx
    });
    var rx = Ox(64),
      Kx = Ox(6198),
      hx = Ox(5416),
      cx = Ox(1672),
      Jx = Ox(4492),
      tx = Ox(1271),
      Sx = Ox.n(tx),
      Dx = Ox(1662),
      ox = Ox(2082),
      ix = Ox(6223),
      Xx = Ox(1484);

    function Ix(xx) {
      let {
        label: Hx,
        onClick: Ox,
        checked: rx,
        circleInfoText: Kx,
        className: Jx,
        disabled: tx,
        note: Dx
      } = xx;
      return (0, Xx.jsxs)("div", {
        "aria-disabled": tx || void 0,
        "data-pad-focusable": !0,
        className: Sx()("SettingBox CheckboxContainer", {
          [Jx]: Jx,
          SettingBoxDisabled: tx
        }),
        onClick: () => {
          tx || Ox(!rx)
        },
        children: [(0, Xx.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Xx.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Xx.jsx)(hx.c, {
              className: "SettingsCheckbox",
              checked: rx,
              disabled: tx,
              onChange: () => {}
            })
          }), (0, Xx.jsxs)("div", {
            className: "CheckboxText",
            children: [Hx, Kx && (0, Xx.jsx)("span", {
              onClick: xx => xx.stopPropagation(),
              children: (0, Xx.jsx)(cx.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Kx
              })
            })]
          })]
        }), Dx && (0, Xx.jsx)("div", {
          className: "SettingNote",
          children: Dx
        })]
      })
    }

    function jx(xx) {
      let {
        name: Hx,
        onChange: Ox,
        min: Kx,
        max: hx,
        step: Jx,
        initValue: tx,
        circleInfoText: Dx,
        format: ox,
        className: ix,
        padStep: Ix,
        disabled: jx = !1,
        selectableMax: Nx,
        cappedNote: Ax,
        note: Tx,
        onChangeComplete: ax,
        labelAction: Px
      } = xx;
      const [zx, Wx] = (0, rx.useState)(tx), Yx = (0, rx.useRef)(tx);
      (0, rx.useEffect)((() => {
        Yx.current = tx, Wx(tx)
      }), [tx]);
      const Fx = void 0 !== Nx && Nx < hx,
        ux = Fx ? {
          "--slider-selectable": (Nx - Kx) / (hx - Kx)
        } : void 0,
        dx = Fx && Ax ? Ax : Tx,
        Gx = (0, Xx.jsxs)("div", {
          className: "SliderText",
          children: [`${Hx}: ${ox?ox(zx):zx}`, Dx && (0, Xx.jsx)(cx.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Dx
          })]
        });
      return (0, Xx.jsxs)("div", {
        className: Sx()("SettingBox SettingsSliderDiv", {
          [ix]: ix,
          SettingBoxDisabled: jx,
          SliderCapped: Fx
        }),
        style: ux,
        children: [void 0 === Px && Gx, void 0 !== Px && (0, Xx.jsxs)("div", {
          className: "SliderHeader",
          children: [Gx, Px]
        }), (0, Xx.jsx)("div", {
          className: "SliderDiv",
          children: (0, Xx.jsx)(fx, {
            value: zx,
            min: Kx,
            max: hx,
            step: Jx,
            onChange: xx => {
              if (Fx && xx >= Nx && zx === Nx) return;
              const Hx = Fx ? Math.min(xx, Nx) : xx;
              Yx.current = Hx, Wx(Hx), Ox(Hx)
            },
            onChangeComplete: ax && (() => {
              ax(Yx.current)
            }),
            format: ox,
            padStep: Ix,
            disabled: jx
          })
        }), dx && (0, Xx.jsx)("div", {
          className: "SettingNote",
          children: dx
        })]
      })
    }
    const Nx = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ax(xx) {
      var Hx;
      return (null !== (Hx = String(xx).split(".")[1]) && void 0 !== Hx ? Hx : "").length
    }

    function fx(xx) {
      let {
        value: Hx,
        min: Ox,
        max: hx,
        step: cx,
        onChange: Jx,
        orientation: tx,
        reverse: Sx,
        setIsChanging: Dx,
        tooltip: ox,
        labels: Ix,
        handleLabel: jx,
        format: fx,
        onChangeStart: Tx,
        onChangeComplete: ax,
        padStep: Px,
        disabled: zx = !1
      } = xx;
      const Wx = (0, rx.useRef)(null),
        Yx = (0, rx.useRef)(null);
      (0, rx.useLayoutEffect)((() => {
        var xx, Hx, Ox;
        const rx = null !== (xx = null === (Hx = Wx.current) || void 0 === Hx ? void 0 : Hx.querySelector(".rangeslider")) && void 0 !== xx ? xx : null;
        null === rx || void 0 === rx || rx.setAttribute("data-pad-slider", ""), null === rx || void 0 === rx || rx.setAttribute("data-pad-focusable", ""), null === rx || void 0 === rx || null === (Ox = rx.querySelector(".rangeslider__handle")) || void 0 === Ox || Ox.setAttribute("data-pad-slider-handle", ""), Yx.current = rx
      }), []), (0, rx.useLayoutEffect)((() => {
        var xx, Hx;
        zx ? null === (xx = Yx.current) || void 0 === xx || xx.setAttribute("aria-disabled", "true") : null === (Hx = Yx.current) || void 0 === Hx || Hx.removeAttribute("aria-disabled")
      }), [zx]);
      const Fx = Math.max(Ax(cx), Ax(Ox)),
        ux = xx => {
          if (xx >= hx) return hx;
          if (xx <= Ox) return Ox;
          const Hx = Number((Math.round((xx - Ox) / cx) * cx + Ox).toFixed(Fx));
          return Math.min(hx, Math.max(Ox, Hx))
        },
        dx = (0, rx.useRef)(ax);
      dx.current = ax, (0, rx.useEffect)((() => {
        const xx = Wx.current;
        if (!xx) return;
        const Hx = xx => {
          var Hx;
          Nx.has(xx.key) && (null === (Hx = dx.current) || void 0 === Hx || Hx.call(dx))
        };
        return xx.addEventListener("keyup", Hx), () => {
          xx.removeEventListener("keyup", Hx)
        }
      }), []);
      const Gx = (0, rx.useRef)(null),
        bx = (0, rx.useRef)((() => {}));
      bx.current = () => {
        null === Dx || void 0 === Dx || Dx(!1), null === ax || void 0 === ax || ax()
      }, (0, rx.useLayoutEffect)((() => {
        const xx = Gx.current,
          Hx = Wx.current;
        let Ox = !1;
        const rx = () => {
            xx.state.active && xx.handleEnd()
          },
          Kx = xx => {
            Ox = Array.from(xx.touches).some((xx => xx.target instanceof Node && Hx.contains(xx.target))), "touchcancel" !== xx.type || Ox || rx()
          },
          hx = () => {
            Ox || document.hasFocus() || rx()
          },
          cx = xx => {
            Ox || xx.buttons !== 1 << [0, 2, 1][xx.button] || rx()
          };
        return Hx.addEventListener("touchstart", Kx, !0), Hx.addEventListener("touchend", Kx, !0), Hx.addEventListener("touchcancel", Kx, !0), window.addEventListener("blur", hx), document.addEventListener("mousedown", cx, !0), () => {
          Hx.removeEventListener("touchstart", Kx, !0), Hx.removeEventListener("touchend", Kx, !0), Hx.removeEventListener("touchcancel", Kx, !0), window.removeEventListener("blur", hx), document.removeEventListener("mousedown", cx, !0), document.removeEventListener("mousemove", xx.handleDrag), document.removeEventListener("mouseup", xx.handleEnd), xx.state.active && bx.current()
        }
      }), []);
      const Mx = (0, rx.useRef)(!1);
      return (0, ix.i)(Yx, {
        adjust: xx => {
          if (zx) return;
          const rx = null !== Px && void 0 !== Px ? Px : Math.max(cx, Math.round((hx - Ox) / 20 / cx) * cx),
            Kx = ux(Hx + xx * rx * (Sx ? -1 : 1));
          Kx !== Hx && (null === Tx || void 0 === Tx || Tx(), Jx(Kx), null === ax || void 0 === ax || ax())
        },
        setFraction: xx => {
          if (zx) return;
          const rx = ux(Ox + (Sx ? 1 - xx : xx) * (hx - Ox));
          rx !== Hx && (Mx.current || (Mx.current = !0, null === Tx || void 0 === Tx || Tx()), Jx(rx))
        },
        endDrag: () => {
          Mx.current && (Mx.current = !1, null === ax || void 0 === ax || ax())
        }
      }), (0, Xx.jsx)("div", {
        ref: Wx,
        style: {
          display: "contents"
        },
        children: (0, Xx.jsx)(Kx.d, {
          ref: Gx,
          value: Hx,
          min: Ox,
          max: hx,
          step: cx,
          onChange: (xx, Hx) => {
            if ("keydown" !== Hx.type) {
              if ("mousemove" === Hx.type && 0 === Hx.buttons) return void Gx.current.handleEnd();
              if (Gx.current.state.limit <= 0) return
            }
            Jx(ux(xx))
          },
          orientation: tx,
          reverse: Sx,
          tooltip: ox,
          labels: Ix,
          handleLabel: jx,
          format: fx,
          onChangeStart: () => {
            null === Tx || void 0 === Tx || Tx(), null === Dx || void 0 === Dx || Dx(!0)
          },
          onChangeComplete: () => {
            bx.current()
          }
        })
      })
    }
    async function Tx() {
      const xx = Dx.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await xx.getResult() && (0, ox.reloadBloxd)()
    }

    function ax(xx) {
      let {
        label: Hx,
        options: Ox,
        value: rx,
        onChange: Kx,
        circleInfoText: hx
      } = xx;
      return (0, Xx.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Xx.jsxs)("div", {
          className: "SliderText",
          children: [Hx, hx && (0, Xx.jsx)(cx.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: hx
          })]
        }), (0, Xx.jsx)(Jx.b, {
          ariaLabel: Hx,
          options: Ox,
          value: rx,
          onChange: Kx
        })]
      })
    }
  },
  7987: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => kx
    });
    var rx = Ox(64),
      Kx = Ox(1857),
      hx = Ox(7884),
      cx = Ox(1399),
      Jx = Ox(409),
      tx = Ox(1881),
      Sx = Ox(1636),
      Dx = Ox(1844),
      ox = Ox(1778),
      ix = Ox(1672),
      Xx = Ox(1948),
      Ix = Ox(3913),
      jx = Ox(4033),
      Nx = Ox(5654),
      Ax = Ox(1289),
      fx = Ox(1824),
      Tx = Ox(99),
      ax = Ox(1360);
    const Px = Ox.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var zx = Ox(1271),
      Wx = Ox.n(zx),
      Yx = Ox(1641),
      Fx = Ox(1662),
      ux = Ox(7880),
      dx = Ox(1484);
    const Gx = (0, rx.lazy)((() => Promise.all([Ox.e(123), Ox.e(92), Ox.e(153), Ox.e(152), Ox.e(130), Ox.e(721)]).then((() => Ox(7915))).then((xx => ({
      default: xx.ShaderPackPublishForm
    })))));

    function bx(xx) {
      let {
        details: Hx,
        owner: Ox,
        onChanged: Kx
      } = xx;
      const {
        t: cx
      } = (0, ax.D)(), Jx = (0, Dx.useNavigatePreserveSearch)(), {
        userContext: tx
      } = (0, Ax.b)(), [ix, Xx] = (0, rx.useState)(!1), [Ix, jx] = (0, rx.useState)(null), [Nx, Tx] = (0, rx.useState)(!1), {
        packId: Px,
        name: zx,
        description: bx,
        live: Mx
      } = Hx;
      async function Qx(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx;
        Xx(!0), jx(null);
        try {
          await xx(), Hx()
        } catch (Ox) {
          console.error("Failed to change a shader pack", Ox), jx((0, ux.y)(Ox, cx, "shaderPackListing:ownerActionFailed"))
        } finally {
          Xx(!1)
        }
      }
      const mx = (0, ux.s)(tx);
      return (0, dx.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, dx.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: cx("general:manage")
        }), (0, ux.X)(Ox, !(null === Mx || void 0 === Mx || !Mx.renderId), Date.now(), cx).map((xx => (0, dx.jsxs)("div", {
          className: Wx()("ShaderPackOwnerNotice", {
            Warning: "warning" === xx.tone
          }),
          children: [(0, dx.jsx)(Yx.e, {
            name: "warning" === xx.tone ? "triangle-exclamation" : "circle-info"
          }), (0, dx.jsxs)("div", {
            children: [xx.text, xx.detail && (0, dx.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: xx.detail
            })]
          })]
        }, xx.text))), Hx.ban && (0, dx.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, dx.jsx)(Yx.e, {
            name: "ban"
          }), (0, dx.jsxs)("div", {
            children: ["Banned by ", Hx.ban.byName, " on ", new Date(Hx.ban.at).toLocaleString()]
          })]
        }), Ix && (0, dx.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Ix
        }), (0, dx.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, dx.jsxs)(ox.R, {
            disabled: ix,
            onClick: () => {
              !async function() {
                const xx = await Fx.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: zx,
                  maxLength: hx.z,
                  submitText: "general:save",
                  validate: xx => xx.trim().length < hx.A ? cx("shaderPackListing:nameTooShort", {
                    min: String(hx.A)
                  }) : null
                }).getResult();
                "notificationTornDown" !== xx && "submit" === (null === xx || void 0 === xx ? void 0 : xx.type) && xx.value.trim() !== zx && await Qx((() => fx.b.updateShaderPack(tx, {
                  packId: Px,
                  name: xx.value.trim()
                })))
              }()
            },
            children: [(0, dx.jsx)(Yx.e, {
              name: "pen"
            }), " ", cx("shaderPackListing:rename")]
          }), (0, dx.jsxs)(ox.R, {
            disabled: ix,
            onClick: () => {
              !async function() {
                const xx = await Fx.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: bx,
                  maxLength: hx.p,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== xx && "submit" === (null === xx || void 0 === xx ? void 0 : xx.type) && xx.value.trim() !== bx && await Qx((() => fx.b.updateShaderPack(tx, {
                  packId: Px,
                  description: xx.value.trim()
                })))
              }()
            },
            children: [(0, dx.jsx)(Yx.e, {
              name: "file-lines"
            }), " ", cx("shaderPackListing:editDescription")]
          }), (0, dx.jsxs)(ox.R, {
            disabled: ix || Ox.isBanned && !Ox.listed,
            onClick: () => {
              Qx((() => fx.b.updateShaderPack(tx, {
                packId: Px,
                listed: !Ox.listed
              })))
            },
            children: [(0, dx.jsx)(Yx.e, {
              name: Ox.listed ? "eye-slash" : "eye"
            }), " ", cx(Ox.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Ox.isBanned && (0, dx.jsxs)(ox.g, {
            disabled: ix,
            onClick: () => {
              Tx(!Nx)
            },
            children: [(0, dx.jsx)(Yx.e, {
              name: "upload"
            }), " ", cx("shaderPackListing:uploadVersion")]
          }), (0, dx.jsxs)(ox.O, {
            disabled: ix || Ox.isBanned,
            onClick: () => {
              !async function() {
                !0 === await Fx.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await Qx((() => fx.b.deleteShaderPack(tx, Px)), (() => {
                  Jx(`${ux.V}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, dx.jsx)(Yx.e, {
              name: "trash-can"
            }), " ", cx("general:delete")]
          }), mx && (0, dx.jsxs)(ox.O, {
            disabled: ix,
            onClick: () => {
              Qx((() => fx.b.setShaderPackBanned(tx, Px, !Ox.isBanned)))
            },
            children: [(0, dx.jsx)(Yx.e, {
              name: Ox.isBanned ? "circle-check" : "ban"
            }), " ", Ox.isBanned ? "Unban" : "Ban"]
          })]
        }), Nx && (0, dx.jsx)(rx.Suspense, {
          fallback: (0, dx.jsx)(Sx.c, {}),
          children: (0, dx.jsx)(Gx, {
            existing: {
              packId: Px,
              name: zx,
              description: bx
            },
            onPublished: () => {
              Tx(!1), Kx()
            }
          })
        })]
      })
    }
    var Mx = Ox(83),
      Qx = Ox(2282),
      mx = Ox(1468),
      sx = Ox(6223),
      nx = Ox(1373),
      lx = Ox(7891),
      ex = Ox(7887),
      px = Ox(7903);

    function Ex(xx) {
      let {
        item: Hx
      } = xx;
      const {
        t: Ox
      } = (0, ax.D)(), [Kx] = (0, lx.j)(), [cx, Jx] = (0, rx.useState)(Kx), [tx, Sx] = (0, rx.useState)(!1), [Dx, ox] = (0, rx.useState)(!1), {
        s3Url: ix
      } = nx.clientSideServerUrls, {
        width: Xx,
        height: Ix
      } = hx.s.large, jx = (0, hx.v)(ix, Hx, cx, "large"), {
        renderVersion: Nx
      } = Hx;
      return (0, dx.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, dx.jsx)(px.b, {
          selected: cx,
          onSelect: xx => {
            Jx(xx), Sx(!1)
          },
          imageUrl: xx => (0, hx.v)(ix, Hx, xx, "thumb")
        }), (0, dx.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!tx && (0, dx.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Nx ? void 0 : Ox("shaderPackListing:fullSize"),
            disabled: null === Nx,
            onClick: () => {
              ox(!0)
            },
            children: [(0, dx.jsx)("img", {
              src: jx,
              width: Xx,
              height: Ix,
              alt: Ox(ux.fb[cx]),
              draggable: !1
            }), (0, dx.jsx)(ex.e, {
              item: Hx
            })]
          }), !tx && null !== Nx && (0, dx.jsxs)(Lx, {
            side: "Right",
            onClick: () => {
              Sx(!0)
            },
            children: [(0, dx.jsx)(Yx.e, {
              name: "arrows-left-right"
            }), " ", Ox("shaderPackListing:compare")]
          }), tx && null !== Nx && (0, dx.jsx)(qx, {
            item: Hx,
            packUrl: jx,
            baselineUrl: (0, hx.o)(ix, Nx, cx, "large")
          }), tx && (0, dx.jsx)(Lx, {
            side: "Left",
            onClick: () => {
              Sx(!1)
            },
            children: Ox("shaderPackListing:withPack")
          }), tx && (0, dx.jsx)(Lx, {
            side: "Right",
            onClick: () => {
              Sx(!1)
            },
            children: Ox("shaderPackListing:withoutPack")
          })]
        }), Dx && (0, dx.jsx)(Rx, {
          fullUrl: (0, hx.v)(ix, Hx, cx, "full"),
          largeUrl: jx,
          alt: Ox(ux.fb[cx]),
          onClose: () => {
            ox(!1)
          }
        })]
      })
    }

    function Rx(xx) {
      let {
        fullUrl: Hx,
        largeUrl: Ox,
        alt: Kx,
        onClose: hx
      } = xx;
      const cx = (0, rx.useRef)(null);
      return (0, mx.m)("popup", cx, hx), (0, rx.useEffect)((() => {
        function xx(xx) {
          "Escape" === xx.key && (xx.stopPropagation(), hx())
        }
        return window.addEventListener("keydown", xx, !0), () => {
          window.removeEventListener("keydown", xx, !0)
        }
      }), [hx]), (0, Mx.createPortal)((0, dx.jsxs)("div", {
        ref: cx,
        className: "ShaderPackFullSize",
        onClick: hx,
        children: [(0, dx.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Hx,
          alt: Kx,
          draggable: !1,
          style: {
            backgroundImage: `url(${Ox})`
          }
        }), (0, dx.jsx)(ox.j, {
          className: "ShaderPackFullSizeClose",
          onClick: hx
        })]
      }), document.body)
    }
    const Ux = 5;

    function qx(xx) {
      let {
        item: Hx,
        packUrl: Ox,
        baselineUrl: Kx
      } = xx;
      const {
        t: cx
      } = (0, ax.D)(), [Jx, tx] = (0, rx.useState)(50), Sx = (0, rx.useRef)(!1), Dx = (0, rx.useRef)(null), {
        width: ox,
        height: ix
      } = hx.s.large;

      function Xx(xx) {
        tx((Hx => (0, Qx.f)(Hx + xx, 0, 100)))
      }

      function Ix(xx) {
        const Hx = xx.currentTarget.getBoundingClientRect();
        tx((0, Qx.f)((xx.clientX - Hx.left) / Hx.width * 100, 0, 100))
      }
      return (0, sx.i)(Dx, {
        adjust: xx => {
          Xx(xx * Ux)
        },
        setFraction: xx => {
          tx(100 * xx)
        },
        endDrag: () => {}
      }), (0, dx.jsxs)("div", {
        ref: Dx,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": cx("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Jx),
        style: {
          "--split": `${Jx}%`
        },
        onKeyDown: function(xx) {
          const Hx = "ArrowLeft" === xx.key ? -Ux : "ArrowRight" === xx.key ? Ux : 0;
          0 !== Hx && (xx.preventDefault(), Xx(Hx))
        },
        onPointerDown: xx => {
          Sx.current = !0, xx.currentTarget.setPointerCapture(xx.pointerId), Ix(xx)
        },
        onPointerMove: xx => {
          Sx.current && Ix(xx)
        },
        onPointerUp: () => {
          Sx.current = !1
        },
        onPointerCancel: () => {
          Sx.current = !1
        },
        children: [(0, dx.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: Kx,
          width: ox,
          height: ix,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Ox})`
          }
        }), (0, dx.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, dx.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Ox,
          width: ox,
          height: ix,
          alt: "",
          draggable: !1
        }), (0, dx.jsx)(ex.e, {
          item: Hx,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Lx(xx) {
      let {
        side: Hx,
        onClick: Ox,
        children: rx
      } = xx;
      return (0, dx.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Hx}`,
        onClick: Ox,
        children: (0, dx.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: rx
        })
      })
    }
    var Vx = Ox(6192),
      wx = Ox(381),
      Bx = Ox(7981);
    const Zx = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function gx(xx) {
      const {
        userContext: Hx
      } = (0, Ax.b)(), [Kx, hx] = (0, rx.useState)(null), [cx, Jx] = (0, rx.useState)(!1), [tx, Sx] = (0, rx.useState)(!1), [Dx, ox] = (0, rx.useState)(null), ix = null === xx || void 0 === xx ? void 0 : xx.packId, Xx = null === xx || void 0 === xx ? void 0 : xx.sourceHash;
      return (0, rx.useEffect)((() => {
        if (Jx(!1), ox(null), void 0 === ix) return;
        let xx = !1;
        return Promise.all([(0, Tx.hasUsableWebGpuAdapter)(), (0, Bx.e)()]).then((Hx => {
          let [Ox, rx] = Hx;
          var Kx;
          xx || (hx(Ox), Jx((null === rx || void 0 === rx || null === (Kx = rx.listing) || void 0 === Kx ? void 0 : Kx.packId) === ix && rx.listing.sourceHash === Xx))
        })).catch((Hx => {
          console.error("Failed to check whether this shader pack can be used", Hx), xx || hx(!1)
        })), () => {
          xx = !0
        }
      }), [ix, Xx]), {
        webGpuUsable: Kx,
        inUse: cx,
        busy: tx,
        errorKey: Dx,
        use: () => {
          null !== xx && async function(xx) {
            Sx(!0), ox(null);
            try {
              const {
                installListedShaderPack: rx
              } = await Promise.all([Ox.e(92), Ox.e(153), Ox.e(131)]).then((() => Ox(43252))), Kx = await rx({
                packId: xx.packId,
                sourceHash: xx.sourceHash,
                name: xx.name,
                ownerName: xx.ownerName,
                description: xx.description
              });
              if ("failed" === Kx.kind) return void ox(Zx[Kx.reason]);
              Jx(!0), fx.b.recordShaderPackDownload(Hx, xx.packId).catch((xx => {
                console.error("Failed to count a shader pack's download", xx)
              })), (0, Vx.n)()
            } catch (rx) {
              console.error("Failed to use the shader pack", rx), ox("shaderPack:unexpectedError")
            } finally {
              Sx(!1)
            }
          }(xx)
        }
      }
    }

    function Cx(xx) {
      let {
        packUse: Hx
      } = xx;
      const {
        t: Ox
      } = (0, ax.D)(), {
        webGpuUsable: rx,
        inUse: Kx,
        busy: hx,
        errorKey: cx,
        use: Jx
      } = Hx;
      return (0, dx.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, dx.jsxs)(ox.l, {
          disabled: !0 !== rx || Kx,
          loading: hx,
          onClick: Jx,
          children: [(0, dx.jsx)(Yx.e, {
            name: Kx ? "check" : "download"
          }), " ", Ox(Kx ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), !1 === rx && (0, dx.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Ox((0, wx.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), cx && (0, dx.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Ox(cx)
        })]
      })
    }

    function kx() {
      var xx;
      const {
        t: Hx
      } = (0, ax.D)(), Ox = (0, Dx.useNavigatePreserveSearch)(), {
        packId: hx
      } = (0, Kx.C)(), {
        userContext: cx,
        isUserContextUpdating: Jx
      } = (0, Ax.b)(), [ix, Ix] = (0, rx.useState)(null), [jx, Tx] = (0, rx.useState)(null), [Px, zx] = (0, rx.useState)(0), Wx = (0, rx.useRef)(0);

      function Yx() {
        var xx;
        null !== (xx = (0, Dx.getPreviousLocation)()) && void 0 !== xx && xx.startsWith(ux.V) ? Ox(-1) : Ox(ux.V)
      }(0, Nx.c)(Yx), (0, lx.e)(), (0, rx.useEffect)((() => {
        if (Jx || void 0 === hx) return;
        const xx = ++Wx.current;
        Tx(null), fx.b.getShaderPack(cx, hx).then((Hx => {
          Wx.current === xx && Ix(Hx)
        })).catch((Hx => {
          Wx.current === xx && (console.error("Failed to get the shader pack", Hx), Ix(null), Tx({
            error: Hx
          }))
        }))
      }), [hx, cx, Jx, Px]);
      const Fx = () => {
          zx((xx => xx + 1))
        },
        Gx = (null === ix || void 0 === ix ? void 0 : ix.packId) === hx ? ix : null,
        Mx = (0, lx.k)(),
        Qx = gx(null !== (xx = null === Gx || void 0 === Gx ? void 0 : Gx.live) && void 0 !== xx ? xx : null),
        mx = null !== Gx && void 0 !== Gx && Gx.live ? (0, dx.jsx)(yx, {
          item: Gx.live,
          favourites: Mx,
          packUse: Qx
        }) : null;
      return (0, dx.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Gx && (0, dx.jsx)(Xx.b, {
          meta: (0, tx.T)(Gx.name)
        }), (0, dx.jsx)(ox.e, {
          onClick: Yx,
          children: Hx("shaderPackListing:backToPacks")
        }), null === Gx && null === jx && (0, dx.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, dx.jsx)(Sx.c, {})
        }), null !== jx && (0, dx.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, ux.y)(jx.error, Hx, "shaderPackListing:loadPackFailed"), (0, dx.jsx)(ox.g, {
            onClick: Fx,
            children: Hx("general:tryAgain")
          })]
        }), null !== Gx && null === jx && (0, dx.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, dx.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, dx.jsx)("h1", {
              className: "FullyFancyText",
              children: Gx.name
            }), mx]
          }), Gx.live && (0, dx.jsx)(Ex, {
            item: Gx.live
          }), Gx.live && (0, dx.jsx)(vx, {
            item: Gx.live,
            ownerPreview: Gx.ownerPreview,
            bloxdhubSlug: Gx.bloxdhubSlug,
            actions: mx
          }), Gx.owner && (0, dx.jsx)(bx, {
            details: Gx,
            owner: Gx.owner,
            onChanged: Fx
          })]
        })]
      })
    }

    function yx(xx) {
      let {
        item: Hx,
        favourites: Ox,
        packUse: rx
      } = xx;
      const Kx = Ox.isFavourite(Hx.packId);
      return (0, dx.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Tx.featureFlags.settings.canUseShaderPacks && (0, dx.jsx)(Cx, {
          packUse: rx
        }), (0, dx.jsx)(ox.v, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Ox.toggle(Hx.packId)
          },
          isLiked: !0 === Kx,
          isLoading: null === Kx
        })]
      })
    }

    function vx(xx) {
      let {
        item: Hx,
        ownerPreview: Ox,
        bloxdhubSlug: rx,
        actions: Kx
      } = xx;
      const {
        t: Jx
      } = (0, ax.D)(), tx = (0, jx.n)(), Sx = null === rx ? null : (0, hx.f)(rx);
      return (0, dx.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Hx.description && (0, dx.jsx)("p", {
          className: "ShaderPackDescription",
          children: Hx.description
        }), (0, dx.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Ox || null !== Sx) && (0, dx.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Ox ? (0, dx.jsxs)(dx.Fragment, {
              children: [(0, dx.jsx)(Ix.g, {
                playerSocialPreview: Ox,
                showLocation: !1,
                linkToProfile: !0
              }), null !== Sx && (0, dx.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: Sx,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, dx.jsx)("img", {
                  src: Px,
                  alt: hx.e
                })
              })]
            }) : (0, dx.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: Sx,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [hx.e, (0, dx.jsx)("img", {
                src: Px,
                alt: ""
              })]
            })
          }), ux.z.filter((xx => Hx.features.includes(xx))).map((xx => (0, dx.jsx)(Dx.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, ux.N)(xx),
            children: Jx(ux.Q[xx])
          }, xx)))]
        }), Kx, (0, dx.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, dx.jsxs)("div", {
            children: [(0, dx.jsx)("dt", {
              children: Jx("shaderPackListing:downloads")
            }), (0, dx.jsx)("dd", {
              children: (0, cx.N)(Hx.downloads)
            })]
          }), (0, dx.jsx)(xH, {
            label: Jx("shaderPackListing:updated"),
            time: Hx.listedUpdatedAt,
            now: tx
          }), (0, dx.jsx)(xH, {
            label: Jx("shaderPackListing:created"),
            time: Hx.publishedAt,
            now: tx
          }), null !== Hx.gpuCost && (0, dx.jsxs)("div", {
            children: [(0, dx.jsx)("dt", {
              children: Jx("shaderPackListing:lag")
            }), (0, dx.jsx)("dd", {
              children: Jx("shaderPackListing:lagPercent", {
                percent: String((0, ux.U)(Hx.gpuCost))
              })
            })]
          }), (0, dx.jsxs)("div", {
            children: [(0, dx.jsx)("dt", {
              children: Jx("shaderPackListing:size")
            }), (0, dx.jsx)("dd", {
              children: Jx("shaderPackListing:sizeValue", {
                kilobytes: String((0, ux.T)(Hx.sourceBytes))
              })
            })]
          }), (0, dx.jsxs)("div", {
            children: [(0, dx.jsx)("dt", {
              children: Jx("shaderPackListing:files")
            }), (0, dx.jsx)("dd", {
              children: Hx.fileCount
            })]
          })]
        })]
      })
    }

    function xH(xx) {
      let {
        label: Hx,
        time: Ox,
        now: rx
      } = xx;
      const {
        t: Kx,
        selectedLanguage: hx
      } = (0, ax.D)(), cx = new Date(Ox);
      let tx = cx.toLocaleDateString();
      if (rx - Ox <= 30 * Jx.i) {
        const xx = (0, ax.p)(hx.code, "shaderPackListing:timeAgo");
        tx = Kx("shaderPackListing:timeAgo", {
          time: (0, Jx.ab)(xx, Ox, rx)
        })
      }
      return (0, dx.jsx)(ix.e, {
        tooltipInner: cx.toLocaleString(),
        children: (0, dx.jsxs)("div", {
          children: [(0, dx.jsx)("dt", {
            children: Hx
          }), (0, dx.jsx)("dd", {
            children: tx
          })]
        })
      })
    }
  },
  6223: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => cx
    });
    var rx = Ox(64);
    const Kx = new WeakMap,
      hx = xx => {
        var Hx;
        const Ox = xx.closest("[data-pad-slider]");
        return Ox && null !== (Hx = Kx.get(Ox)) && void 0 !== Hx ? Hx : null
      },
      cx = (xx, Hx) => {
        const Ox = (0, rx.useRef)(Hx);
        Ox.current = Hx, (0, rx.useEffect)((() => {
          if (xx.current) return ((xx, Hx) => (Kx.set(xx, Hx), () => {
            Kx.get(xx) === Hx && Kx.delete(xx)
          }))(xx.current, {
            adjust: xx => {
              Ox.current.adjust(xx)
            },
            setFraction: xx => {
              Ox.current.setFraction(xx)
            },
            endDrag: () => {
              Ox.current.endDrag()
            }
          })
        }), [xx])
      }
  },
  7981: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      e: () => hx
    });
    var rx = Ox(29);
    const Kx = "shaderPack";
    async function hx() {
      var xx;
      let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (xx = await rx.e.getItem(Kx, Hx)) && void 0 !== xx ? xx : null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);