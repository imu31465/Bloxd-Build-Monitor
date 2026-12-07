export const id = 130;
export const ids = [130];
export const modules = {
  6936: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1693),
      bx = gx(1780),
      Fx = gx(4595),
      fx = gx(825),
      zx = gx(4559),
      kx = gx(5610),
      sx = gx(1526);

    function ax(xx) {
      let {
        game: px
      } = xx;
      const gx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Zx = (0, zx.e)(px, gx),
        ax = (0, Fx.g)(Zx),
        wx = void 0 !== ax.blurhash;
      return (0, sx.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ax.isLoading && !wx && (0, sx.jsx)(bx.e, {
          loaderType: "Secondary"
        }), !ax.failed && (null !== ax.src || wx) && (0, sx.jsx)("div", {
          className: Px()("SchematicImage", kx.j, {
            SchematicImageFadeIn: ax.fadeIn && !wx
          }),
          style: (0, kx.f)(ax),
          children: (0, sx.jsx)(kx.e, {
            image: ax
          })
        }), ax.failed && (0, sx.jsx)("div", {
          className: "SchematicImageError",
          children: (0, sx.jsx)(Ux.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7075: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ix
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(7013),
      Fx = gx(1780),
      fx = gx(1429),
      zx = gx(5212),
      kx = gx(5342),
      sx = gx(1693),
      ax = gx(5217),
      wx = gx(7083),
      Nx = gx(7090),
      lx = gx(1526);

    function Ix(xx) {
      let {
        folderName: px,
        onTexturePackUpdated: Px,
        disabled: Ix = !1,
        maxFileSizeMb: cx,
        packOwner: vx
      } = xx;
      const {
        t: dx
      } = (0, fx.D)(), [Yx, qx] = (0, Zx.useState)(!1), [hx, nx] = (0, Zx.useState)(null), [ox, Lx] = (0, Zx.useState)(null), Tx = (0, Zx.useRef)(null);
      async function Cx(xx) {
        qx(!0);
        try {
          const px = await (0, zx.o)(xx);
          if ("customGame" === vx && (0, kx.k)(px)) return void nx(dx(kx.c));
          if (void 0 !== cx) {
            const xx = JSON.stringify(px).length / 1048576;
            if (xx > cx) return void nx(dx("customTexturePack:packTooBig", {
              size: xx.toFixed(1),
              max: cx
            }))
          }
          nx(null), Lx(null), Px(px), Tx.current = px,
            function(xx, px) {
              const Zx = xx.modelOverrides;
              Zx && Promise.all([gx.e(261), gx.e(260)]).then((() => gx(37145))).then((gx => {
                let {
                  packDisplayName: Px,
                  refusedPackModels: Ux,
                  packModelSummary: bx
                } = gx;
                const Fx = Px(xx.metaData);
                px(bx(Fx, Ux(Fx, Zx, !1)))
              })).catch((xx => {
                console.error("Checking the texture pack's models failed:", xx)
              }))
            }(px, (xx => {
              Tx.current === px && Lx(xx)
            }))
        } catch (px) {
          if (px instanceof ax.d) {
            const xx = "customTexturePack:invalidPack" !== px.translationKey || (0, Nx.g)() ? px.translationKey : "customTexturePack:invalidPackZip";
            nx((0, wx.k)(dx, xx, px.params))
          } else console.error("Couldn't read the texture pack", px), nx(dx("customTexturePack:errorTitle"))
        } finally {
          qx(!1)
        }
      }
      const {
        getRootProps: Hx,
        getInputProps: Bx,
        isDragActive: ex,
        open: Xx
      } = (0, bx.d)({
        onDrop: Cx,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ix
      });
      return (0, lx.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, lx.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [dx("settingsMenu:customTextureWarning"), ".", (0, lx.jsx)("br", {}), dx("settingsMenu:viewDocumentation"), ":", " ", (0, lx.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), hx && (0, lx.jsxs)("div", {
          className: "CustomTextureError",
          children: [dx("general:error"), ": ", hx]
        }), ox && (0, lx.jsx)("div", {
          className: "CustomTextureError",
          children: ox
        }), (0, lx.jsxs)("div", {
          ...Hx({
            className: Ux()("CustomTextureFolderUpload", {
              ActiveDrag: ex,
              Disabled: Ix
            })
          }),
          children: [(0, lx.jsx)("input", {
            ...Bx({
              webkitdirectory: "true"
            })
          }), Yx && (0, lx.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, lx.jsx)(Fx.e, {})
          }), !Yx && !ex && px && (0, lx.jsxs)(lx.Fragment, {
            children: [(0, lx.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, lx.jsx)(sx.b, {
                name: "folder-image"
              })
            }), (0, lx.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: px
            })]
          }), !Yx && (ex || !px) && (0, lx.jsxs)(lx.Fragment, {
            children: [(0, lx.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, lx.jsx)(sx.b, {
                name: "up-from-bracket"
              })
            }), (0, lx.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: dx((0, Nx.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Yx && (0, lx.jsx)(Nx.d, {
            disabled: Ix,
            openFolderPicker: Xx,
            onFiles: xx => {
              Cx(xx)
            }
          })]
        })]
      })
    }
  },
  7090: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx,
      g: () => zx
    });
    var Zx = gx(74),
      Px = gx(1770),
      Ux = gx(1429),
      bx = gx(110),
      Fx = gx(5164),
      fx = gx(1526);

    function zx() {
      return !(0, bx.isMobile)()
    }

    function kx(xx) {
      let {
        disabled: px,
        openFolderPicker: gx,
        onFiles: bx
      } = xx;
      const {
        t: kx
      } = (0, Ux.D)(), sx = (0, Zx.useRef)(null);
      return (0, fx.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, fx.jsx)("input", {
          ref: sx,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(xx) {
            const px = Array.from(xx.target.files);
            xx.target.value = "", bx(px)
          }
        }), zx() && (0, fx.jsx)(Px.g, {
          disabled: px,
          onClick: gx,
          children: kx("general:chooseFolder")
        }), (0, fx.jsx)(Px.g, {
          disabled: px,
          onClick: () => {
            (0, Fx.f)(sx.current)
          },
          children: kx("general:chooseZip")
        })]
      })
    }
  },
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
  7043: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ix,
      f: () => cx
    });
    var Zx = gx(5212),
      Px = gx(2751),
      Ux = gx(74),
      bx = gx(1352),
      Fx = gx.n(bx),
      fx = gx(1780),
      zx = gx(5206),
      kx = gx(1648),
      sx = gx(7045),
      ax = gx(7075),
      wx = gx(1046),
      Nx = gx(7099),
      lx = gx(1526);

    function Ix(xx) {
      var px;
      let {
        setApplySettingsCallback: gx
      } = xx;
      const [, bx] = (0, Ux.useReducer)((xx => xx + 1), 0), Fx = (0, Ux.useRef)(!1), fx = (0, Ux.useRef)(null);

      function Ix(xx, px) {
        zx.c.setFromJson(xx, "player");
        const Zx = zx.c.saveTexturePack();
        if (wx.E) {
          const xx = zx.c.toJson();
          Zx.then((px => {
            px && (0, Nx.e)(xx)
          }))
        } else Fx.current ||= px, fx.current !== zx.c.getId() || zx.c.getId() === Px.o.CUSTOM && Fx.current ? gx((() => sx.i)) : gx(null);
        bx()
      }
      async function vx(xx) {
        if (zx.c.getId() !== xx.metaData.id) {
          if (zx.c.getId() === Px.o.CUSTOM && zx.c.getFromFolderName()) {
            const xx = kx.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await xx.getResult()) return
          }
          Ix(xx, !1)
        }
      }(0, Ux.useEffect)((() => {
        fx.current = zx.c.getId()
      }), []);
      const dx = Zx.e,
        Yx = [dx, ...Object.values(Px.o).filter((xx => xx !== dx))];
      return (0, lx.jsx)(lx.Fragment, {
        children: (0, lx.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, lx.jsx)("div", {
            className: "TexturePackList",
            children: Yx.map((xx => (0, lx.jsx)(cx, {
              id: xx,
              isSelected: xx === zx.c.getId(),
              setSelected: vx
            }, xx)))
          }), zx.c.getId() === Px.o.CUSTOM && (0, lx.jsx)(ax.b, {
            folderName: null !== (px = zx.c.getFromFolderName()) && void 0 !== px ? px : null,
            onTexturePackUpdated: function(xx) {
              Ix(xx, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function cx(xx) {
      let {
        id: px,
        isSelected: gx,
        setSelected: bx,
        disabled: zx = !1
      } = xx;
      const [kx, sx] = (0, Ux.useState)(!0), [ax, wx] = (0, Ux.useState)(""), [Nx, Ix] = (0, Ux.useState)(""), [cx, vx] = (0, Ux.useState)(""), dx = (0, Ux.useRef)({});
      return (0, Ux.useEffect)((() => {
        (0, Zx.m)(px).then((xx => {
          var px;
          xx && (dx.current = xx, sx(!1), wx(dx.current.metaData.name), Ix(dx.current.metaData.author), vx(null !== (px = dx.current.metaData.previewImage) && void 0 !== px ? px : ""))
        })).catch((xx => {
          console.warn(`Failed to fetch texture pack ${px}`, xx)
        }))
      }), [px]), (0, lx.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": zx || void 0,
        className: Fx()("TexturePack", {
          Selected: gx,
          Custom: px === Px.o.CUSTOM,
          Disabled: zx
        }),
        onClick: () => {
          kx || zx || bx(dx.current)
        },
        children: [(0, lx.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: cx ? `url(${cx})` : void 0
          }
        }), kx && (0, lx.jsx)("div", {
          className: "TexturePackName",
          children: (0, lx.jsx)(fx.e, {})
        }), !kx && ax && (0, lx.jsx)("div", {
          className: "TexturePackName",
          children: ax
        }), !kx && Nx && (0, lx.jsx)("div", {
          className: "TexturePackAuthor",
          children: Nx
        })]
      })
    }
  },
  7083: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      h: () => bx,
      k: () => Ux
    });
    var Zx = gx(4890);
    const Px = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];

    function Ux(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zx = {};
      for (const Px in gx) Zx[Px] = `\0${Px}\0`;
      return xx(px, Zx).replace(/\0(\w+)\0/g, ((xx, px) => gx[px]))
    }

    function bx(xx) {
      return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
    }

    function Fx(xx) {
      const px = new Map(xx.map((xx => [fx(xx).join("."), xx])));
      if (0 === px.size) return [];
      const gx = kx([...px.values()]);
      return 0 === gx[0].length ? [] : gx
    }

    function fx(xx) {
      return Px.map((px => px(xx)))
    }
    const zx = Px.map((xx => new Set(Zx.h.map(xx)).size));

    function kx(xx) {
      const px = Px.map((px => new Set(xx.map(px)))),
        gx = px.reduce(((xx, px) => xx * px.size), 1),
        Zx = px.every(((xx, px) => 1 === xx.size || xx.size === zx[px]));
      if (gx === xx.length && Zx) return [Px.filter(((xx, gx) => 1 === px[gx].size)).map((px => px(xx[0])))];
      let Ux = null;
      for (let bx = 0; bx < Px.length; bx++) {
        if (1 === px[bx].size) continue;
        const gx = sx(xx, Px[bx]).flatMap(kx);
        (null === Ux || gx.length < Ux.length) && (Ux = gx)
      }
      return Ux
    }

    function sx(xx, px) {
      const gx = new Map;
      for (const Px of xx) {
        var Zx;
        const xx = px(Px);
        gx.set(xx, [...null !== (Zx = gx.get(xx)) && void 0 !== Zx ? Zx : [], Px])
      }
      return [...gx.values()]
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
  },
  7101: (xx, px, gx) => {
    function Zx(xx, px) {
      return bx(xx, px)
    }

    function Px(xx, px) {
      return bx(Ux(xx), Ux(px))
    }

    function Ux(xx) {
      var px, gx, Zx, Px, Ux;
      return {
        textureOverrides: null !== (px = xx.textureOverrides) && void 0 !== px ? px : {},
        modelOverrides: null !== (gx = xx.modelOverrides) && void 0 !== gx ? gx : {},
        skyBoxes: null !== (Zx = xx.skyBoxes) && void 0 !== Zx ? Zx : {},
        customCss: null !== (Px = xx.customCss) && void 0 !== Px ? Px : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Ux = xx.animations) && void 0 !== Ux ? Ux : {}
      }
    }

    function bx(xx, px) {
      if (xx === px) return !0;
      if ("object" !== typeof xx || "object" !== typeof px || null === xx || null === px || Array.isArray(xx) !== Array.isArray(px)) return !1;
      const gx = xx,
        Zx = px,
        Px = Object.keys(gx);
      return Px.length === Object.keys(Zx).length && Px.every((xx => Object.prototype.hasOwnProperty.call(Zx, xx) && bx(gx[xx], Zx[xx])))
    }
    gx.d(px, {
      b: () => Px,
      c: () => Zx
    })
  },
  7099: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      i: () => Fx
    });
    var Zx = gx(2751),
      Px = gx(7101);
    let Ux = null;

    function bx(xx) {
      Ux = {
        pack: xx.metaData.id === Zx.e ? null : xx
      }
    }

    function Fx(xx) {
      return !(null === Ux || !(0, Px.c)(Ux.pack, xx)) && (Ux = null, !0)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);