export const id = 119;
export const ids = [119];
export const modules = {
  6084: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ix
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(1641),
      cx = Ox(1636),
      Jx = Ox(5085),
      tx = Ox(142),
      Sx = Ox(5132),
      Dx = Ox(5116),
      ox = Ox(1484);

    function ix(xx) {
      let {
        game: Hx
      } = xx;
      const Ox = (0, tx.is99NightsCrazyGamesBundle)() ? "large" : "small",
        rx = (0, Sx.f)(Hx, Ox),
        ix = (0, Jx.e)(rx),
        Xx = void 0 !== ix.blurhash;
      return (0, ox.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ix.isLoading && !Xx && (0, ox.jsx)(cx.c, {
          loaderType: "Secondary"
        }), !ix.failed && (null !== ix.src || Xx) && (0, ox.jsx)("div", {
          className: Kx()("SchematicImage", Dx.h, {
            SchematicImageFadeIn: ix.fadeIn && !Xx
          }),
          style: (0, Dx.g)(ix),
          children: (0, ox.jsx)(Dx.c, {
            image: ix
          })
        }), ix.failed && (0, ox.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ox.jsx)(hx.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6228: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Nx
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(6155),
      Jx = Ox(1636),
      tx = Ox(1360),
      Sx = Ox(4669),
      Dx = Ox(4797),
      ox = Ox(1641),
      ix = Ox(4678),
      Xx = Ox(6236),
      Ix = Ox(6252),
      jx = Ox(1484);

    function Nx(xx) {
      let {
        folderName: Hx,
        onTexturePackUpdated: Kx,
        disabled: Nx = !1,
        maxFileSizeMb: Ax,
        packOwner: fx
      } = xx;
      const {
        t: Tx
      } = (0, tx.D)(), [ax, Px] = (0, rx.useState)(!1), [zx, Wx] = (0, rx.useState)(null), [Yx, Fx] = (0, rx.useState)(null), ux = (0, rx.useRef)(null);
      async function dx(xx) {
        Px(!0);
        try {
          const Hx = await (0, Sx.n)(xx);
          if ("customGame" === fx && (0, Dx.g)(Hx)) return void Wx(Tx(Dx.b));
          if (void 0 !== Ax) {
            const xx = JSON.stringify(Hx).length / 1048576;
            if (xx > Ax) return void Wx(Tx("customTexturePack:packTooBig", {
              size: xx.toFixed(1),
              max: Ax
            }))
          }
          Wx(null), Fx(null), Kx(Hx), ux.current = Hx,
            function(xx, Hx) {
              const rx = xx.modelOverrides;
              rx && Promise.all([Ox.e(238), Ox.e(237)]).then((() => Ox(36153))).then((Ox => {
                let {
                  packDisplayName: Kx,
                  refusedPackModels: hx,
                  packModelSummary: cx
                } = Ox;
                const Jx = Kx(xx.metaData);
                Hx(cx(Jx, hx(Jx, rx, !1)))
              })).catch((xx => {
                console.error("Checking the texture pack's models failed:", xx)
              }))
            }(Hx, (xx => {
              ux.current === Hx && Fx(xx)
            }))
        } catch (Hx) {
          if (Hx instanceof ix.e) {
            const xx = "customTexturePack:invalidPack" !== Hx.translationKey || (0, Ix.g)() ? Hx.translationKey : "customTexturePack:invalidPackZip";
            Wx((0, Xx.g)(Tx, xx, Hx.params))
          } else console.error("Couldn't read the texture pack", Hx), Wx(Tx("customTexturePack:errorTitle"))
        } finally {
          Px(!1)
        }
      }
      const {
        getRootProps: Gx,
        getInputProps: bx,
        isDragActive: Mx,
        open: Qx
      } = (0, cx.b)({
        onDrop: dx,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Nx
      });
      return (0, jx.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, jx.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Tx("settingsMenu:customTextureWarning"), ".", (0, jx.jsx)("br", {}), Tx("settingsMenu:viewDocumentation"), ":", " ", (0, jx.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), zx && (0, jx.jsxs)("div", {
          className: "CustomTextureError",
          children: [Tx("general:error"), ": ", zx]
        }), Yx && (0, jx.jsx)("div", {
          className: "CustomTextureError",
          children: Yx
        }), (0, jx.jsxs)("div", {
          ...Gx({
            className: hx()("CustomTextureFolderUpload", {
              ActiveDrag: Mx,
              Disabled: Nx
            })
          }),
          children: [(0, jx.jsx)("input", {
            ...bx({
              webkitdirectory: "true"
            })
          }), ax && (0, jx.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, jx.jsx)(Jx.c, {})
          }), !ax && !Mx && Hx && (0, jx.jsxs)(jx.Fragment, {
            children: [(0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, jx.jsx)(ox.e, {
                name: "folder-image"
              })
            }), (0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Hx
            })]
          }), !ax && (Mx || !Hx) && (0, jx.jsxs)(jx.Fragment, {
            children: [(0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, jx.jsx)(ox.e, {
                name: "up-from-bracket"
              })
            }), (0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Tx((0, Ix.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !ax && (0, jx.jsx)(Ix.c, {
            disabled: Nx,
            openFolderPicker: Qx,
            onFiles: xx => {
              dx(xx)
            }
          })]
        })]
      })
    }
  },
  6252: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      g: () => Sx
    });
    var rx = Ox(64),
      Kx = Ox(1778),
      hx = Ox(1360),
      cx = Ox(99),
      Jx = Ox(4637),
      tx = Ox(1484);

    function Sx() {
      return !(0, cx.isMobile)()
    }

    function Dx(xx) {
      let {
        disabled: Hx,
        openFolderPicker: Ox,
        onFiles: cx
      } = xx;
      const {
        t: Dx
      } = (0, hx.D)(), ox = (0, rx.useRef)(null);
      return (0, tx.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, tx.jsx)("input", {
          ref: ox,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(xx) {
            const Hx = Array.from(xx.target.files);
            xx.target.value = "", cx(Hx)
          }
        }), Sx() && (0, tx.jsx)(Kx.g, {
          disabled: Hx,
          onClick: Ox,
          children: Dx("general:chooseFolder")
        }), (0, tx.jsx)(Kx.g, {
          disabled: Hx,
          onClick: () => {
            (0, Jx.h)(ox.current)
          },
          children: Dx("general:chooseZip")
        })]
      })
    }
  },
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
  6189: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Nx,
      h: () => Ax
    });
    var rx = Ox(4669),
      Kx = Ox(2578),
      hx = Ox(64),
      cx = Ox(1271),
      Jx = Ox.n(cx),
      tx = Ox(1636),
      Sx = Ox(4662),
      Dx = Ox(1662),
      ox = Ox(6192),
      ix = Ox(6228),
      Xx = Ox(769),
      Ix = Ox(6258),
      jx = Ox(1484);

    function Nx(xx) {
      var Hx;
      let {
        setApplySettingsCallback: Ox
      } = xx;
      const [, cx] = (0, hx.useReducer)((xx => xx + 1), 0), Jx = (0, hx.useRef)(!1), tx = (0, hx.useRef)(null);

      function Nx(xx, Hx) {
        Sx.c.setFromJson(xx, "player");
        const rx = Sx.c.saveTexturePack();
        if (Xx.G) {
          const xx = Sx.c.toJson();
          rx.then((Hx => {
            Hx && (0, Ix.c)(xx)
          }))
        } else Jx.current ||= Hx, tx.current !== Sx.c.getId() || Sx.c.getId() === Kx.p.CUSTOM && Jx.current ? Ox((() => ox.n)) : Ox(null);
        cx()
      }
      async function fx(xx) {
        if (Sx.c.getId() !== xx.metaData.id) {
          if (Sx.c.getId() === Kx.p.CUSTOM && Sx.c.getFromFolderName()) {
            const xx = Dx.NotificationProvider.showPromptPopup({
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
          Nx(xx, !1)
        }
      }(0, hx.useEffect)((() => {
        tx.current = Sx.c.getId()
      }), []);
      const Tx = rx.c,
        ax = [Tx, ...Object.values(Kx.p).filter((xx => xx !== Tx))];
      return (0, jx.jsx)(jx.Fragment, {
        children: (0, jx.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, jx.jsx)("div", {
            className: "TexturePackList",
            children: ax.map((xx => (0, jx.jsx)(Ax, {
              id: xx,
              isSelected: xx === Sx.c.getId(),
              setSelected: fx
            }, xx)))
          }), Sx.c.getId() === Kx.p.CUSTOM && (0, jx.jsx)(ix.d, {
            folderName: null !== (Hx = Sx.c.getFromFolderName()) && void 0 !== Hx ? Hx : null,
            onTexturePackUpdated: function(xx) {
              Nx(xx, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Ax(xx) {
      let {
        id: Hx,
        isSelected: Ox,
        setSelected: cx,
        disabled: Sx = !1
      } = xx;
      const [Dx, ox] = (0, hx.useState)(!0), [ix, Xx] = (0, hx.useState)(""), [Ix, Nx] = (0, hx.useState)(""), [Ax, fx] = (0, hx.useState)(""), Tx = (0, hx.useRef)({});
      return (0, hx.useEffect)((() => {
        (0, rx.l)(Hx).then((xx => {
          var Hx;
          xx && (Tx.current = xx, ox(!1), Xx(Tx.current.metaData.name), Nx(Tx.current.metaData.author), fx(null !== (Hx = Tx.current.metaData.previewImage) && void 0 !== Hx ? Hx : ""))
        })).catch((xx => {
          console.warn(`Failed to fetch texture pack ${Hx}`, xx)
        }))
      }), [Hx]), (0, jx.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": Sx || void 0,
        className: Jx()("TexturePack", {
          Selected: Ox,
          Custom: Hx === Kx.p.CUSTOM,
          Disabled: Sx
        }),
        onClick: () => {
          Dx || Sx || cx(Tx.current)
        },
        children: [(0, jx.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Ax ? `url(${Ax})` : void 0
          }
        }), Dx && (0, jx.jsx)("div", {
          className: "TexturePackName",
          children: (0, jx.jsx)(tx.c, {})
        }), !Dx && ix && (0, jx.jsx)("div", {
          className: "TexturePackName",
          children: ix
        }), !Dx && Ix && (0, jx.jsx)("div", {
          className: "TexturePackAuthor",
          children: Ix
        })]
      })
    }
  },
  6236: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      c: () => cx,
      g: () => hx
    });
    var rx = Ox(6239);
    const Kx = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];

    function hx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rx = {};
      for (const Kx in Ox) rx[Kx] = `\0${Kx}\0`;
      return xx(Hx, rx).replace(/\0(\w+)\0/g, ((xx, Hx) => Ox[Hx]))
    }

    function cx(xx) {
      return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
    }

    function Jx(xx) {
      const Hx = new Map(xx.map((xx => [tx(xx).join("."), xx])));
      if (0 === Hx.size) return [];
      const Ox = Dx([...Hx.values()]);
      return 0 === Ox[0].length ? [] : Ox
    }

    function tx(xx) {
      return Kx.map((Hx => Hx(xx)))
    }
    const Sx = Kx.map((xx => new Set(rx.i.map(xx)).size));

    function Dx(xx) {
      const Hx = Kx.map((Hx => new Set(xx.map(Hx)))),
        Ox = Hx.reduce(((xx, Hx) => xx * Hx.size), 1),
        rx = Hx.every(((xx, Hx) => 1 === xx.size || xx.size === Sx[Hx]));
      if (Ox === xx.length && rx) return [Kx.filter(((xx, Ox) => 1 === Hx[Ox].size)).map((Hx => Hx(xx[0])))];
      let hx = null;
      for (let cx = 0; cx < Kx.length; cx++) {
        if (1 === Hx[cx].size) continue;
        const Ox = ox(xx, Kx[cx]).flatMap(Dx);
        (null === hx || Ox.length < hx.length) && (hx = Ox)
      }
      return hx
    }

    function ox(xx, Hx) {
      const Ox = new Map;
      for (const Kx of xx) {
        var rx;
        const xx = Hx(Kx);
        Ox.set(xx, [...null !== (rx = Ox.get(xx)) && void 0 !== rx ? rx : [], Kx])
      }
      return [...Ox.values()]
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
  6239: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.j,
      i: () => Kx,
      j: () => rx.m
    });
    var rx = Ox(6243);
    const Kx = [!1, !0].flatMap((xx => ["terrain", "liquid", "model"].map((Hx => ({
      strict: xx,
      program: Hx
    })))))
  },
  6261: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return Kx(xx, Hx)
    }

    function Kx(xx, Hx) {
      if (xx === Hx) return !0;
      if ("object" !== typeof xx || "object" !== typeof Hx || null === xx || null === Hx || Array.isArray(xx) !== Array.isArray(Hx)) return !1;
      const Ox = xx,
        rx = Hx,
        hx = Object.keys(Ox);
      return hx.length === Object.keys(rx).length && hx.every((xx => Object.prototype.hasOwnProperty.call(rx, xx) && Kx(Ox[xx], rx[xx])))
    }
    Ox.d(Hx, {
      c: () => rx
    })
  },
  6258: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      f: () => Jx
    });
    var rx = Ox(2578),
      Kx = Ox(6261);
    let hx = null;

    function cx(xx) {
      hx = {
        pack: xx.metaData.id === rx.c ? null : xx
      }
    }

    function Jx(xx) {
      return !(null === hx || !(0, Kx.c)(hx.pack, xx)) && (hx = null, !0)
    }
  },
  6243: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => cx,
      j: () => rx,
      k: () => jx,
      l: () => ox,
      m: () => Kx,
      q: () => hx,
      s: () => Sx,
      t: () => Dx,
      u: () => ix
    });
    const rx = 5;

    function Kx(xx) {
      return xx === rx
    }

    function hx(xx) {
      return [...xx.features]
    }
    const cx = 262144,
      Jx = 256,
      tx = 256;

    function Sx(xx) {
      if ("object" !== typeof xx || null === xx || Array.isArray(xx)) return "The pack has no files.";
      const Hx = [];
      for (const [Ox, rx] of Object.entries(xx)) {
        if ("string" !== typeof rx) return `${Ox} isn't text.`;
        Hx.push({
          path: Ox,
          source: rx
        })
      }
      return Hx.sort(((xx, Hx) => ox(xx.path, Hx.path))),
        function(xx) {
          if (0 === xx.length) return "The pack has no .wgsl files.";
          if (xx.length > Jx) return `The pack has more than ${Jx} .wgsl files.`;
          const Hx = new Set;
          for (const {
              path: Ox
            }
            of xx) {
            const xx = Xx(Ox);
            if (null !== xx) return xx;
            if (Hx.has(Ox)) return `The pack has two files at ${Ox}.`;
            Hx.add(Ox)
          }
          return ix(xx) > cx ? `The pack's .wgsl files are over ${cx/1024} KB in total.` : null
        }(Hx) ?? Hx
    }

    function Dx(xx) {
      const Hx = {};
      for (const Ox of xx) Hx[Ox.path] = Ox.source;
      return Hx
    }

    function ox(xx, Hx) {
      return xx < Hx ? -1 : xx > Hx ? 1 : 0
    }

    function ix(xx) {
      const Hx = new TextEncoder;
      let Ox = 0;
      for (const {
          source: rx
        }
        of xx) Ox += Hx.encode(rx).byteLength;
      return Ox
    }

    function Xx(xx) {
      if (!xx.toLowerCase().endsWith(".wgsl")) return `${xx} isn't a .wgsl file.`;
      if (xx.length > tx) return `A file path is over ${tx} characters.`;
      if (xx.includes("\\") || /[\u0000-\u001f]/.test(xx)) return `${xx} isn't a valid file path.`;
      return xx.split("/").some((xx => "" === xx || "." === xx || ".." === xx)) ? `${xx} isn't a valid file path.` : null
    }
    const Ix = /^(.*)\[rot\[([1-4])$/;

    function jx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const rx = new Map;
      Hx.forEach(((xx, Hx) => {
        let {
          numAnimStates: Ox,
          animStartIdx: Kx
        } = xx;
        for (let hx = 1; hx < Ox; hx++) rx.set(Kx + hx - 1, Hx)
      }));
      const Kx = Object.entries(xx),
        hx = new Map;
      for (const [jx, Nx] of Kx) {
        const xx = Ix.exec(jx);
        "1" === xx?.[2] && hx.set(xx[1], Nx + 1)
      }
      const cx = xx => {
          const Hx = Ix.exec(xx);
          return Hx && hx.has(Hx[1]) ? {
            root: Hx[1],
            rotation: Number(Hx[2]) - 1
          } : null
        },
        Jx = new Set(Kx.map((xx => {
          let [Hx] = xx;
          return cx(Hx)?.root ?? Hx
        }))),
        tx = (xx, Ox) => {
          const rx = xx.replace(/_?0$/, "");
          return (Hx[Ox]?.numAnimStates ?? 0) > 1 && !Jx.has(rx) ? rx : xx
        },
        Sx = new Map;
      for (const [Ix, jx] of Kx) Sx.set(jx, tx(cx(Ix)?.root ?? Ix, jx));
      const Dx = Kx.reduce(((xx, Hx) => {
          let [, Ox] = Hx;
          return Math.max(xx, Ox + 1)
        }), 0),
        ox = Array.from({
          length: Dx
        }, ((xx, Hx) => ({
          id: Hx + 1,
          rotation: 0
        }))),
        ix = new Map,
        Xx = new Map;
      for (const [Ix, jx] of Kx) {
        const xx = cx(Ix),
          Hx = rx.get(jx);
        if (void 0 !== Hx) {
          const Ox = Sx.get(Hx);
          Xx.set(Ix, {
            name: Ix,
            texture: Ox,
            kind: "frame"
          }), xx && !Xx.has(xx.root) && Xx.set(xx.root, {
            name: xx.root,
            texture: Ox,
            kind: "frame"
          });
          continue
        }
        const Ox = Sx.get(jx),
          Kx = xx?.root ?? Ix;
        if (Ox !== Kx && Xx.set(Kx, {
            name: Kx,
            texture: Ox,
            kind: "frame"
          }), xx) {
          const Hx = hx.get(xx.root);
          ox[jx] = {
            id: Hx,
            rotation: xx.rotation
          }, ix.set(Ox, Hx), Xx.set(Ix, {
            name: Ix,
            texture: Ox,
            kind: "rotation"
          })
        } else ix.set(Ox, jx + 1)
      }
      for (const Ix of ix.keys()) Xx.delete(Ix);
      for (const [Ix, jx] of Ox) {
        const xx = ix.get(jx);
        void 0 === xx || ix.has(Ix) || (ix.set(Ix, xx), Xx.delete(Ix))
      }
      return {
        named: [...ix].sort(((xx, Hx) => {
          let [Ox] = xx, [rx] = Hx;
          return Ox < rx ? -1 : Ox > rx ? 1 : 0
        })).map((xx => {
          let [Hx, Ox] = xx;
          return {
            name: Hx,
            id: Ox
          }
        })),
        aliases: [...Xx.values()],
        layers: ox
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);