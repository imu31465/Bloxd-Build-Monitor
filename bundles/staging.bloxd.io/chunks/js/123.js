export const id = 123;
export const ids = [123];
export const modules = {
  6053: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ke
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1585),
      Ne = Pe(1576),
      Qe = Pe(4969),
      Fe = Pe(151),
      ge = Pe(5024),
      Ue = Pe(5001),
      Ke = Pe(1456);

    function ke(ee) {
      let {
        game: Me
      } = ee;
      const Pe = (0, Fe.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Be = (0, ge.g)(Me, Pe),
        ke = (0, Qe.f)(Be),
        ie = void 0 !== ke.blurhash;
      return (0, Ke.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ke.isLoading && !ie && (0, Ke.jsx)(Ne.d, {
          loaderType: "Secondary"
        }), !ke.failed && (null !== ke.src || ie) && (0, Ke.jsx)("div", {
          className: fe()("SchematicImage", Ue.h, {
            SchematicImageFadeIn: ke.fadeIn && !ie
          }),
          style: (0, Ue.f)(ke),
          children: (0, Ke.jsx)(Ue.d, {
            image: ke
          })
        }), ke.failed && (0, Ke.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ke.jsx)(Ee.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6195: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Oe
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(6122),
      Qe = Pe(1576),
      Fe = Pe(1355),
      ge = Pe(4603),
      Ue = Pe(4751),
      Ke = Pe(1585),
      ke = Pe(4612),
      ie = Pe(6197),
      de = Pe(6206),
      me = Pe(1456);

    function Oe(ee) {
      let {
        folderName: Me,
        onTexturePackUpdated: fe,
        disabled: Oe = !1,
        maxFileSizeMb: Re,
        packOwner: ue
      } = ee;
      const {
        t: Ze
      } = (0, Fe.A)(), [Se, re] = (0, Be.useState)(!1), [Ie, De] = (0, Be.useState)(null), [be, ve] = (0, Be.useState)(null), ne = (0, Be.useRef)(null);
      async function Ae(ee) {
        re(!0);
        try {
          const Me = await (0, ge.o)(ee);
          if ("customGame" === ue && (0, Ue.k)(Me)) return void De(Ze(Ue.b));
          if (void 0 !== Re) {
            const ee = JSON.stringify(Me).length / 1048576;
            if (ee > Re) return void De(Ze("customTexturePack:packTooBig", {
              size: ee.toFixed(1),
              max: Re
            }))
          }
          De(null), ve(null), fe(Me), ne.current = Me,
            function(ee, Me) {
              const Be = ee.modelOverrides;
              Be && Promise.all([Pe.e(248), Pe.e(247)]).then((() => Pe(36315))).then((Pe => {
                let {
                  packDisplayName: fe,
                  refusedPackModels: Ee,
                  packModelSummary: Ne
                } = Pe;
                const Qe = fe(ee.metaData);
                Me(Ne(Qe, Ee(Qe, Be, !1)))
              })).catch((ee => {
                console.error("Checking the texture pack's models failed:", ee)
              }))
            }(Me, (ee => {
              ne.current === Me && ve(ee)
            }))
        } catch (Me) {
          if (Me instanceof ke.d) {
            const ee = "customTexturePack:invalidPack" !== Me.translationKey || (0, de.d)() ? Me.translationKey : "customTexturePack:invalidPackZip";
            De((0, ie.d)(Ze, ee, Me.params))
          } else console.error("Couldn't read the texture pack", Me), De(Ze("customTexturePack:errorTitle"))
        } finally {
          re(!1)
        }
      }
      const {
        getRootProps: ae,
        getInputProps: oe,
        isDragActive: we,
        open: Je
      } = (0, Ne.e)({
        onDrop: Ae,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Oe
      });
      return (0, me.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, me.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Ze("settingsMenu:customTextureWarning"), ".", (0, me.jsx)("br", {}), Ze("settingsMenu:viewDocumentation"), ":", " ", (0, me.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Ie && (0, me.jsxs)("div", {
          className: "CustomTextureError",
          children: [Ze("general:error"), ": ", Ie]
        }), be && (0, me.jsx)("div", {
          className: "CustomTextureError",
          children: be
        }), (0, me.jsxs)("div", {
          ...ae({
            className: Ee()("CustomTextureFolderUpload", {
              ActiveDrag: we,
              Disabled: Oe
            })
          }),
          children: [(0, me.jsx)("input", {
            ...oe({
              webkitdirectory: "true"
            })
          }), Se && (0, me.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, me.jsx)(Qe.d, {})
          }), !Se && !we && Me && (0, me.jsxs)(me.Fragment, {
            children: [(0, me.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, me.jsx)(Ke.c, {
                name: "folder-image"
              })
            }), (0, me.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Me
            })]
          }), !Se && (we || !Me) && (0, me.jsxs)(me.Fragment, {
            children: [(0, me.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, me.jsx)(Ke.c, {
                name: "up-from-bracket"
              })
            }), (0, me.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Ze((0, de.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Se && (0, me.jsx)(de.b, {
            disabled: Oe,
            openFolderPicker: Je,
            onFiles: ee => {
              Ae(ee)
            }
          })]
        })]
      })
    }
  },
  6206: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue,
      d: () => ge
    });
    var Be = Pe(59),
      fe = Pe(1702),
      Ee = Pe(1355),
      Ne = Pe(105),
      Qe = Pe(4574),
      Fe = Pe(1456);

    function ge() {
      return !(0, Ne.isMobile)()
    }

    function Ue(ee) {
      let {
        disabled: Me,
        openFolderPicker: Pe,
        onFiles: Ne
      } = ee;
      const {
        t: Ue
      } = (0, Ee.A)(), Ke = (0, Be.useRef)(null);
      return (0, Fe.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Fe.jsx)("input", {
          ref: Ke,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ee) {
            const Me = Array.from(ee.target.files);
            ee.target.value = "", Ne(Me)
          }
        }), ge() && (0, Fe.jsx)(fe.h, {
          disabled: Me,
          onClick: Pe,
          children: Ue("general:chooseFolder")
        }), (0, Fe.jsx)(fe.h, {
          disabled: Me,
          onClick: () => {
            (0, Qe.g)(Ke.current)
          },
          children: Ue("general:chooseZip")
        })]
      })
    }
  },
  6159: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => de,
      h: () => Se,
      j: () => me,
      k: () => Ze
    });
    var Be = Pe(59),
      fe = Pe(6164),
      Ee = Pe(5298),
      Ne = Pe(1617),
      Qe = Pe(4410),
      Fe = Pe(1251),
      ge = Pe.n(Fe),
      Ue = Pe(1605),
      Ke = Pe(2034),
      ke = Pe(6189),
      ie = Pe(1456);

    function de(ee) {
      let {
        label: Me,
        onClick: Pe,
        checked: Be,
        circleInfoText: fe,
        className: Qe,
        disabled: Fe,
        note: Ue
      } = ee;
      return (0, ie.jsxs)("div", {
        "aria-disabled": Fe || void 0,
        "data-pad-focusable": !0,
        className: ge()("SettingBox CheckboxContainer", {
          [Qe]: Qe,
          SettingBoxDisabled: Fe
        }),
        onClick: () => {
          Fe || Pe(!Be)
        },
        children: [(0, ie.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, ie.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, ie.jsx)(Ee.b, {
              className: "SettingsCheckbox",
              checked: Be,
              disabled: Fe,
              onChange: () => {}
            })
          }), (0, ie.jsxs)("div", {
            className: "CheckboxText",
            children: [Me, fe && (0, ie.jsx)("span", {
              onClick: ee => ee.stopPropagation(),
              children: (0, ie.jsx)(Ne.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: fe
              })
            })]
          })]
        }), Ue && (0, ie.jsx)("div", {
          className: "SettingNote",
          children: Ue
        })]
      })
    }

    function me(ee) {
      let {
        name: Me,
        onChange: Pe,
        min: fe,
        max: Ee,
        step: Qe,
        initValue: Fe,
        circleInfoText: Ue,
        format: Ke,
        className: ke,
        padStep: de,
        disabled: me = !1,
        selectableMax: Oe,
        cappedNote: Re,
        note: Ze,
        onChangeComplete: Se,
        labelAction: re
      } = ee;
      const [Ie, De] = (0, Be.useState)(Fe), be = (0, Be.useRef)(Fe);
      (0, Be.useEffect)((() => {
        be.current = Fe, De(Fe)
      }), [Fe]);
      const ve = void 0 !== Oe && Oe < Ee,
        ne = ve ? {
          "--slider-selectable": (Oe - fe) / (Ee - fe)
        } : void 0,
        Ae = ve && Re ? Re : Ze,
        ae = (0, ie.jsxs)("div", {
          className: "SliderText",
          children: [`${Me}: ${Ke?Ke(Ie):Ie}`, Ue && (0, ie.jsx)(Ne.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ue
          })]
        });
      return (0, ie.jsxs)("div", {
        className: ge()("SettingBox SettingsSliderDiv", {
          [ke]: ke,
          SettingBoxDisabled: me,
          SliderCapped: ve
        }),
        style: ne,
        children: [void 0 === re && ae, void 0 !== re && (0, ie.jsxs)("div", {
          className: "SliderHeader",
          children: [ae, re]
        }), (0, ie.jsx)("div", {
          className: "SliderDiv",
          children: (0, ie.jsx)(ue, {
            value: Ie,
            min: fe,
            max: Ee,
            step: Qe,
            onChange: ee => {
              if (ve && ee >= Oe && Ie === Oe) return;
              const Me = ve ? Math.min(ee, Oe) : ee;
              be.current = Me, De(Me), Pe(Me)
            },
            onChangeComplete: Se && (() => {
              Se(be.current)
            }),
            format: Ke,
            padStep: de,
            disabled: me
          })
        }), Ae && (0, ie.jsx)("div", {
          className: "SettingNote",
          children: Ae
        })]
      })
    }
    const Oe = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Re(ee) {
      var Me;
      return (null !== (Me = String(ee).split(".")[1]) && void 0 !== Me ? Me : "").length
    }

    function ue(ee) {
      let {
        value: Me,
        min: Pe,
        max: Ee,
        step: Ne,
        onChange: Qe,
        orientation: Fe,
        reverse: ge,
        setIsChanging: Ue,
        tooltip: Ke,
        labels: de,
        handleLabel: me,
        format: ue,
        onChangeStart: Ze,
        onChangeComplete: Se,
        padStep: re,
        disabled: Ie = !1
      } = ee;
      const De = (0, Be.useRef)(null),
        be = (0, Be.useRef)(null);
      (0, Be.useLayoutEffect)((() => {
        var ee, Me, Pe;
        const Be = null !== (ee = null === (Me = De.current) || void 0 === Me ? void 0 : Me.querySelector(".rangeslider")) && void 0 !== ee ? ee : null;
        null === Be || void 0 === Be || Be.setAttribute("data-pad-slider", ""), null === Be || void 0 === Be || Be.setAttribute("data-pad-focusable", ""), null === Be || void 0 === Be || null === (Pe = Be.querySelector(".rangeslider__handle")) || void 0 === Pe || Pe.setAttribute("data-pad-slider-handle", ""), be.current = Be
      }), []), (0, Be.useLayoutEffect)((() => {
        var ee, Me;
        Ie ? null === (ee = be.current) || void 0 === ee || ee.setAttribute("aria-disabled", "true") : null === (Me = be.current) || void 0 === Me || Me.removeAttribute("aria-disabled")
      }), [Ie]);
      const ve = Math.max(Re(Ne), Re(Pe)),
        ne = ee => {
          if (ee >= Ee) return Ee;
          if (ee <= Pe) return Pe;
          const Me = Number((Math.round((ee - Pe) / Ne) * Ne + Pe).toFixed(ve));
          return Math.min(Ee, Math.max(Pe, Me))
        },
        Ae = (0, Be.useRef)(Se);
      Ae.current = Se, (0, Be.useEffect)((() => {
        const ee = De.current;
        if (!ee) return;
        const Me = ee => {
          var Me;
          Oe.has(ee.key) && (null === (Me = Ae.current) || void 0 === Me || Me.call(Ae))
        };
        return ee.addEventListener("keyup", Me), () => {
          ee.removeEventListener("keyup", Me)
        }
      }), []);
      const ae = (0, Be.useRef)(null),
        oe = (0, Be.useRef)((() => {}));
      oe.current = () => {
        null === Ue || void 0 === Ue || Ue(!1), null === Se || void 0 === Se || Se()
      }, (0, Be.useLayoutEffect)((() => {
        const ee = ae.current,
          Me = De.current;
        let Pe = !1;
        const Be = () => {
            ee.state.active && ee.handleEnd()
          },
          fe = ee => {
            Pe = Array.from(ee.touches).some((ee => ee.target instanceof Node && Me.contains(ee.target))), "touchcancel" !== ee.type || Pe || Be()
          },
          Ee = () => {
            Pe || document.hasFocus() || Be()
          },
          Ne = ee => {
            Pe || ee.buttons !== 1 << [0, 2, 1][ee.button] || Be()
          };
        return Me.addEventListener("touchstart", fe, !0), Me.addEventListener("touchend", fe, !0), Me.addEventListener("touchcancel", fe, !0), window.addEventListener("blur", Ee), document.addEventListener("mousedown", Ne, !0), () => {
          Me.removeEventListener("touchstart", fe, !0), Me.removeEventListener("touchend", fe, !0), Me.removeEventListener("touchcancel", fe, !0), window.removeEventListener("blur", Ee), document.removeEventListener("mousedown", Ne, !0), document.removeEventListener("mousemove", ee.handleDrag), document.removeEventListener("mouseup", ee.handleEnd), ee.state.active && oe.current()
        }
      }), []);
      const we = (0, Be.useRef)(!1);
      return (0, ke.g)(be, {
        adjust: ee => {
          if (Ie) return;
          const Be = null !== re && void 0 !== re ? re : Math.max(Ne, Math.round((Ee - Pe) / 20 / Ne) * Ne),
            fe = ne(Me + ee * Be * (ge ? -1 : 1));
          fe !== Me && (null === Ze || void 0 === Ze || Ze(), Qe(fe), null === Se || void 0 === Se || Se())
        },
        setFraction: ee => {
          if (Ie) return;
          const Be = ne(Pe + (ge ? 1 - ee : ee) * (Ee - Pe));
          Be !== Me && (we.current || (we.current = !0, null === Ze || void 0 === Ze || Ze()), Qe(Be))
        },
        endDrag: () => {
          we.current && (we.current = !1, null === Se || void 0 === Se || Se())
        }
      }), (0, ie.jsx)("div", {
        ref: De,
        style: {
          display: "contents"
        },
        children: (0, ie.jsx)(fe.c, {
          ref: ae,
          value: Me,
          min: Pe,
          max: Ee,
          step: Ne,
          onChange: (ee, Me) => {
            if ("keydown" !== Me.type) {
              if ("mousemove" === Me.type && 0 === Me.buttons) return void ae.current.handleEnd();
              if (ae.current.state.limit <= 0) return
            }
            Qe(ne(ee))
          },
          orientation: Fe,
          reverse: ge,
          tooltip: Ke,
          labels: de,
          handleLabel: me,
          format: ue,
          onChangeStart: () => {
            null === Ze || void 0 === Ze || Ze(), null === Ue || void 0 === Ue || Ue(!0)
          },
          onChangeComplete: () => {
            oe.current()
          }
        })
      })
    }
    async function Ze() {
      const ee = Ue.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ee.getResult() && (0, Ke.reloadBloxd)()
    }

    function Se(ee) {
      let {
        label: Me,
        options: Pe,
        value: Be,
        onChange: fe,
        circleInfoText: Ee
      } = ee;
      return (0, ie.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, ie.jsxs)("div", {
          className: "SliderText",
          children: [Me, Ee && (0, ie.jsx)(Ne.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ee
          })]
        }), (0, ie.jsx)(Qe.d, {
          ariaLabel: Me,
          options: Pe,
          value: Be,
          onChange: fe
        })]
      })
    }
  },
  6157: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      g: () => Re
    });
    var Be = Pe(4603),
      fe = Pe(2535),
      Ee = Pe(59),
      Ne = Pe(1251),
      Qe = Pe.n(Ne),
      Fe = Pe(1576),
      ge = Pe(4601),
      Ue = Pe(1605),
      Ke = Pe(6159),
      ke = Pe(6195),
      ie = Pe(696),
      de = Pe(6211),
      me = Pe(1456);

    function Oe(ee) {
      var Me;
      let {
        setApplySettingsCallback: Pe
      } = ee;
      const [, Ne] = (0, Ee.useReducer)((ee => ee + 1), 0), Qe = (0, Ee.useRef)(!1), Fe = (0, Ee.useRef)(null);

      function Oe(ee, Me) {
        ge.e.setFromJson(ee, "player");
        const Be = ge.e.saveTexturePack();
        if (ie.E) {
          const ee = ge.e.toJson();
          Be.then((Me => {
            Me && (0, de.d)(ee)
          }))
        } else Qe.current ||= Me, Fe.current !== ge.e.getId() || ge.e.getId() === fe.o.CUSTOM && Qe.current ? Pe((() => Ke.k)) : Pe(null);
        Ne()
      }
      async function ue(ee) {
        if (ge.e.getId() !== ee.metaData.id) {
          if (ge.e.getId() === fe.o.CUSTOM && ge.e.getFromFolderName()) {
            const ee = Ue.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ee.getResult()) return
          }
          Oe(ee, !1)
        }
      }(0, Ee.useEffect)((() => {
        Fe.current = ge.e.getId()
      }), []);
      const Ze = Be.d,
        Se = [Ze, ...Object.values(fe.o).filter((ee => ee !== Ze))];
      return (0, me.jsx)(me.Fragment, {
        children: (0, me.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, me.jsx)("div", {
            className: "TexturePackList",
            children: Se.map((ee => (0, me.jsx)(Re, {
              id: ee,
              isSelected: ee === ge.e.getId(),
              setSelected: ue
            }, ee)))
          }), ge.e.getId() === fe.o.CUSTOM && (0, me.jsx)(ke.b, {
            folderName: null !== (Me = ge.e.getFromFolderName()) && void 0 !== Me ? Me : null,
            onTexturePackUpdated: function(ee) {
              Oe(ee, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Re(ee) {
      let {
        id: Me,
        isSelected: Pe,
        setSelected: Ne,
        disabled: ge = !1
      } = ee;
      const [Ue, Ke] = (0, Ee.useState)(!0), [ke, ie] = (0, Ee.useState)(""), [de, Oe] = (0, Ee.useState)(""), [Re, ue] = (0, Ee.useState)(""), Ze = (0, Ee.useRef)({});
      return (0, Ee.useEffect)((() => {
        (0, Be.m)(Me).then((ee => {
          var Me;
          ee && (Ze.current = ee, Ke(!1), ie(Ze.current.metaData.name), Oe(Ze.current.metaData.author), ue(null !== (Me = Ze.current.metaData.previewImage) && void 0 !== Me ? Me : ""))
        })).catch((ee => {
          console.warn(`Failed to fetch texture pack ${Me}`, ee)
        }))
      }), [Me]), (0, me.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": ge || void 0,
        className: Qe()("TexturePack", {
          Selected: Pe,
          Custom: Me === fe.o.CUSTOM,
          Disabled: ge
        }),
        onClick: () => {
          Ue || ge || Ne(Ze.current)
        },
        children: [(0, me.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Re ? `url(${Re})` : void 0
          }
        }), Ue && (0, me.jsx)("div", {
          className: "TexturePackName",
          children: (0, me.jsx)(Fe.d, {})
        }), !Ue && ke && (0, me.jsx)("div", {
          className: "TexturePackName",
          children: ke
        }), !Ue && de && (0, me.jsx)("div", {
          className: "TexturePackAuthor",
          children: de
        })]
      })
    }
  },
  6197: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      c: () => Ne,
      d: () => Ee
    });
    var Be = Pe(4060);
    const fe = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];

    function Ee(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Be = {};
      for (const fe in Pe) Be[fe] = `\0${fe}\0`;
      return ee(Me, Be).replace(/\0(\w+)\0/g, ((ee, Me) => Pe[Me]))
    }

    function Ne(ee) {
      return null === ee.file ? null : ee.line > 0 ? `${ee.file}:${ee.line}` : ee.file
    }

    function Qe(ee) {
      const Me = new Map(ee.map((ee => [Fe(ee).join("."), ee])));
      if (0 === Me.size) return [];
      const Pe = Ue([...Me.values()]);
      return 0 === Pe[0].length ? [] : Pe
    }

    function Fe(ee) {
      return fe.map((Me => Me(ee)))
    }
    const ge = fe.map((ee => new Set(Be.e.map(ee)).size));

    function Ue(ee) {
      const Me = fe.map((Me => new Set(ee.map(Me)))),
        Pe = Me.reduce(((ee, Me) => ee * Me.size), 1),
        Be = Me.every(((ee, Me) => 1 === ee.size || ee.size === ge[Me]));
      if (Pe === ee.length && Be) return [fe.filter(((ee, Pe) => 1 === Me[Pe].size)).map((Me => Me(ee[0])))];
      let Ee = null;
      for (let Ne = 0; Ne < fe.length; Ne++) {
        if (1 === Me[Ne].size) continue;
        const Pe = Ke(ee, fe[Ne]).flatMap(Ue);
        (null === Ee || Pe.length < Ee.length) && (Ee = Pe)
      }
      return Ee
    }

    function Ke(ee, Me) {
      const Pe = new Map;
      for (const fe of ee) {
        var Be;
        const ee = Me(fe);
        Pe.set(ee, [...null !== (Be = Pe.get(ee)) && void 0 !== Be ? Be : [], fe])
      }
      return [...Pe.values()]
    }
  },
  6189: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      g: () => Ne
    });
    var Be = Pe(59);
    const fe = new WeakMap,
      Ee = ee => {
        var Me;
        const Pe = ee.closest("[data-pad-slider]");
        return Pe && null !== (Me = fe.get(Pe)) && void 0 !== Me ? Me : null
      },
      Ne = (ee, Me) => {
        const Pe = (0, Be.useRef)(Me);
        Pe.current = Me, (0, Be.useEffect)((() => {
          if (ee.current) return ((ee, Me) => (fe.set(ee, Me), () => {
            fe.get(ee) === Me && fe.delete(ee)
          }))(ee.current, {
            adjust: ee => {
              Pe.current.adjust(ee)
            },
            setFraction: ee => {
              Pe.current.setFraction(ee)
            },
            endDrag: () => {
              Pe.current.endDrag()
            }
          })
        }), [ee])
      }
  },
  6220: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return Ne(ee, Me)
    }

    function fe(ee, Me) {
      return Ne(Ee(ee), Ee(Me))
    }

    function Ee(ee) {
      var Me, Pe, Be, fe, Ee;
      return {
        textureOverrides: null !== (Me = ee.textureOverrides) && void 0 !== Me ? Me : {},
        modelOverrides: null !== (Pe = ee.modelOverrides) && void 0 !== Pe ? Pe : {},
        skyBoxes: null !== (Be = ee.skyBoxes) && void 0 !== Be ? Be : {},
        customCss: null !== (fe = ee.customCss) && void 0 !== fe ? fe : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Ee = ee.animations) && void 0 !== Ee ? Ee : {}
      }
    }

    function Ne(ee, Me) {
      if (ee === Me) return !0;
      if ("object" !== typeof ee || "object" !== typeof Me || null === ee || null === Me || Array.isArray(ee) !== Array.isArray(Me)) return !1;
      const Pe = ee,
        Be = Me,
        fe = Object.keys(Pe);
      return fe.length === Object.keys(Be).length && fe.every((ee => Object.prototype.hasOwnProperty.call(Be, ee) && Ne(Pe[ee], Be[ee])))
    }
    Pe.d(Me, {
      d: () => fe,
      e: () => Be
    })
  },
  6211: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      g: () => Qe
    });
    var Be = Pe(2535),
      fe = Pe(6220);
    let Ee = null;

    function Ne(ee) {
      Ee = {
        pack: ee.metaData.id === Be.b ? null : ee
      }
    }

    function Qe(ee) {
      return !(null === Ee || !(0, fe.e)(Ee.pack, ee)) && (Ee = null, !0)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);