export const id = 131;
export const ids = [131];
export const modules = {
  6941: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1676),
      Re = je(1782),
      ne = je(4625),
      Ye = je(799),
      re = je(4581),
      oe = je(5683),
      Ke = je(1515);

    function ie(ee) {
      let {
        game: Qe
      } = ee;
      const je = (0, Ye.is99NightsCrazyGamesBundle)() ? "large" : "small",
        le = (0, re.g)(Qe, je),
        ie = (0, ne.c)(le),
        Ae = void 0 !== ie.blurhash;
      return (0, Ke.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ie.isLoading && !Ae && (0, Ke.jsx)(Re.d, {
          loaderType: "Secondary"
        }), !ie.failed && (null !== ie.src || Ae) && (0, Ke.jsx)("div", {
          className: Me()("SchematicImage", oe.h, {
            SchematicImageFadeIn: ie.fadeIn && !Ae
          }),
          style: (0, oe.e)(ie),
          children: (0, Ke.jsx)(oe.d, {
            image: ie
          })
        }), ie.failed && (0, Ke.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ke.jsx)(ae.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7084: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(7017),
      ne = je(1782),
      Ye = je(1412),
      re = je(5315),
      oe = je(5436),
      Ke = je(1676),
      ie = je(5324),
      Ae = je(7088),
      we = je(7090),
      fe = je(1515);

    function Ne(ee) {
      let {
        folderName: Qe,
        onTexturePackUpdated: Me,
        disabled: Ne = !1,
        maxFileSizeMb: Pe,
        packOwner: me
      } = ee;
      const {
        t: pe
      } = (0, Ye.F)(), [ce, ve] = (0, le.useState)(!1), [Se, he] = (0, le.useState)(null), [Ge, Fe] = (0, le.useState)(null), ge = (0, le.useRef)(null);
      async function te(ee) {
        ve(!0);
        try {
          const Qe = await (0, re.s)(ee);
          if ("customGame" === me && (0, oe.n)(Qe)) return void he(pe(oe.c));
          if (void 0 !== Pe) {
            const ee = JSON.stringify(Qe).length / 1048576;
            if (ee > Pe) return void he(pe("customTexturePack:packTooBig", {
              size: ee.toFixed(1),
              max: Pe
            }))
          }
          he(null), Fe(null), Me(Qe), ge.current = Qe,
            function(ee, Qe) {
              const le = ee.modelOverrides;
              le && Promise.all([je.e(262), je.e(261)]).then((() => je(37322))).then((je => {
                let {
                  packDisplayName: Me,
                  refusedPackModels: ae,
                  packModelSummary: Re
                } = je;
                const ne = Me(ee.metaData);
                Qe(Re(ne, ae(ne, le, !1)))
              })).catch((ee => {
                console.error("Checking the texture pack's models failed:", ee)
              }))
            }(Qe, (ee => {
              ge.current === Qe && Fe(ee)
            }))
        } catch (Qe) {
          if (Qe instanceof ie.b) {
            const ee = "customTexturePack:invalidPack" !== Qe.translationKey || (0, we.d)() ? Qe.translationKey : "customTexturePack:invalidPackZip";
            he((0, Ae.h)(pe, ee, Qe.params))
          } else console.error("Couldn't read the texture pack", Qe), he(pe("customTexturePack:errorTitle"))
        } finally {
          ve(!1)
        }
      }
      const {
        getRootProps: Be,
        getInputProps: ze,
        isDragActive: Le,
        open: Te
      } = (0, Re.b)({
        onDrop: te,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ne
      });
      return (0, fe.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, fe.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [pe("settingsMenu:customTextureWarning"), ".", (0, fe.jsx)("br", {}), pe("settingsMenu:viewDocumentation"), ":", " ", (0, fe.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Se && (0, fe.jsxs)("div", {
          className: "CustomTextureError",
          children: [pe("general:error"), ": ", Se]
        }), Ge && (0, fe.jsx)("div", {
          className: "CustomTextureError",
          children: Ge
        }), (0, fe.jsxs)("div", {
          ...Be({
            className: ae()("CustomTextureFolderUpload", {
              ActiveDrag: Le,
              Disabled: Ne
            })
          }),
          children: [(0, fe.jsx)("input", {
            ...ze({
              webkitdirectory: "true"
            })
          }), ce && (0, fe.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, fe.jsx)(ne.d, {})
          }), !ce && !Le && Qe && (0, fe.jsxs)(fe.Fragment, {
            children: [(0, fe.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, fe.jsx)(Ke.e, {
                name: "folder-image"
              })
            }), (0, fe.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Qe
            })]
          }), !ce && (Le || !Qe) && (0, fe.jsxs)(fe.Fragment, {
            children: [(0, fe.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, fe.jsx)(Ke.e, {
                name: "up-from-bracket"
              })
            }), (0, fe.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: pe((0, we.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !ce && (0, fe.jsx)(we.c, {
            disabled: Ne,
            openFolderPicker: Te,
            onFiles: ee => {
              te(ee)
            }
          })]
        })]
      })
    }
  },
  7090: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => oe,
      d: () => re
    });
    var le = je(69),
      Me = je(1768),
      ae = je(1412),
      Re = je(117),
      ne = je(5275),
      Ye = je(1515);

    function re() {
      return !(0, Re.isMobile)()
    }

    function oe(ee) {
      let {
        disabled: Qe,
        openFolderPicker: je,
        onFiles: Re
      } = ee;
      const {
        t: oe
      } = (0, ae.F)(), Ke = (0, le.useRef)(null);
      return (0, Ye.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Ye.jsx)("input", {
          ref: Ke,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ee) {
            const Qe = Array.from(ee.target.files);
            ee.target.value = "", Re(Qe)
          }
        }), re() && (0, Ye.jsx)(Me.i, {
          disabled: Qe,
          onClick: je,
          children: oe("general:chooseFolder")
        }), (0, Ye.jsx)(Me.i, {
          disabled: Qe,
          onClick: () => {
            (0, ne.f)(Ke.current)
          },
          children: oe("general:chooseZip")
        })]
      })
    }
  },
  7046: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => we,
      h: () => ce,
      i: () => fe,
      j: () => pe
    });
    var le = je(69),
      Me = je(7054),
      ae = je(5906),
      Re = je(1652),
      ne = je(4521),
      Ye = je(1315),
      re = je.n(Ye),
      oe = je(1638),
      Ke = je(2119),
      ie = je(7081),
      Ae = je(1515);

    function we(ee) {
      let {
        label: Qe,
        onClick: je,
        checked: le,
        circleInfoText: Me,
        className: ne,
        disabled: Ye,
        note: oe
      } = ee;
      return (0, Ae.jsxs)("div", {
        "aria-disabled": Ye || void 0,
        "data-pad-focusable": !0,
        className: re()("SettingBox CheckboxContainer", {
          [ne]: ne,
          SettingBoxDisabled: Ye
        }),
        onClick: () => {
          Ye || je(!le)
        },
        children: [(0, Ae.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Ae.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Ae.jsx)(ae.b, {
              className: "SettingsCheckbox",
              checked: le,
              disabled: Ye,
              onChange: () => {}
            })
          }), (0, Ae.jsxs)("div", {
            className: "CheckboxText",
            children: [Qe, Me && (0, Ae.jsx)("span", {
              onClick: ee => ee.stopPropagation(),
              children: (0, Ae.jsx)(Re.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Me
              })
            })]
          })]
        }), oe && (0, Ae.jsx)("div", {
          className: "SettingNote",
          children: oe
        })]
      })
    }

    function fe(ee) {
      let {
        name: Qe,
        onChange: je,
        min: Me,
        max: ae,
        step: ne,
        initValue: Ye,
        circleInfoText: oe,
        format: Ke,
        formatLabel: ie = Ke,
        className: we,
        padStep: fe,
        disabled: Ne = !1,
        selectableMax: Pe,
        cappedNote: pe,
        cappedNoteOnPush: ce = !1,
        note: ve,
        onChangeComplete: Se,
        labelAction: he
      } = ee;
      const [Ge, Fe] = (0, le.useState)(Ye), ge = (0, le.useRef)(Ye), [te, Be] = (0, le.useState)(!1);
      (0, le.useEffect)((() => {
        Ye !== ge.current && Be(!1), ge.current = Ye, Fe(Ye)
      }), [Ye]), (0, le.useEffect)((() => {
        Be(!1)
      }), [Pe]);
      const ze = void 0 !== Pe && Pe < ae,
        Le = ze ? {
          "--slider-selectable": (Pe - Me) / (ae - Me)
        } : void 0,
        Te = ze && pe && (!ce || te) ? pe : ve,
        Ue = (0, Ae.jsxs)("div", {
          className: "SliderText",
          children: [`${Qe}: ${ie?ie(Ge):Ge}`, oe && (0, Ae.jsx)(Re.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: oe
          })]
        });
      return (0, Ae.jsxs)("div", {
        className: re()("SettingBox SettingsSliderDiv", {
          [we]: we,
          SettingBoxDisabled: Ne,
          SliderCapped: ze
        }),
        style: Le,
        children: [void 0 === he && Ue, void 0 !== he && (0, Ae.jsxs)("div", {
          className: "SliderHeader",
          children: [Ue, he]
        }), (0, Ae.jsx)("div", {
          className: "SliderDiv",
          children: (0, Ae.jsx)(me, {
            value: Ge,
            min: Me,
            max: ae,
            step: ne,
            onChange: ee => {
              if (ze && ee > Pe && Be(!0), ze && ee >= Pe && Ge === Pe) return;
              const Qe = ze ? Math.min(ee, Pe) : ee;
              ze && Qe < Pe && Be(!1), ge.current = Qe, Fe(Qe), je(Qe)
            },
            onChangeComplete: Se && (() => {
              Se(ge.current)
            }),
            format: Ke,
            padStep: fe,
            disabled: Ne
          })
        }), Te && (0, Ae.jsx)("div", {
          className: "SettingNote",
          children: Te
        })]
      })
    }
    const Ne = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Pe(ee) {
      var Qe;
      return (null !== (Qe = String(ee).split(".")[1]) && void 0 !== Qe ? Qe : "").length
    }

    function me(ee) {
      let {
        value: Qe,
        min: je,
        max: ae,
        step: Re,
        onChange: ne,
        orientation: Ye,
        reverse: re,
        setIsChanging: oe,
        tooltip: Ke,
        labels: we,
        handleLabel: fe,
        format: me,
        onChangeStart: pe,
        onChangeComplete: ce,
        padStep: ve,
        disabled: Se = !1
      } = ee;
      const he = (0, le.useRef)(null),
        Ge = (0, le.useRef)(null);
      (0, le.useLayoutEffect)((() => {
        var ee, Qe, je;
        const le = null !== (ee = null === (Qe = he.current) || void 0 === Qe ? void 0 : Qe.querySelector(".rangeslider")) && void 0 !== ee ? ee : null;
        null === le || void 0 === le || le.setAttribute("data-pad-slider", ""), null === le || void 0 === le || le.setAttribute("data-pad-focusable", ""), null === le || void 0 === le || null === (je = le.querySelector(".rangeslider__handle")) || void 0 === je || je.setAttribute("data-pad-slider-handle", ""), Ge.current = le
      }), []), (0, le.useLayoutEffect)((() => {
        var ee, Qe;
        Se ? null === (ee = Ge.current) || void 0 === ee || ee.setAttribute("aria-disabled", "true") : null === (Qe = Ge.current) || void 0 === Qe || Qe.removeAttribute("aria-disabled")
      }), [Se]);
      const Fe = Math.max(Pe(Re), Pe(je)),
        ge = ee => {
          if (ee >= ae) return ae;
          if (ee <= je) return je;
          const Qe = Number((Math.round((ee - je) / Re) * Re + je).toFixed(Fe));
          return Math.min(ae, Math.max(je, Qe))
        },
        te = (0, le.useRef)(ce);
      te.current = ce, (0, le.useEffect)((() => {
        const ee = he.current;
        if (!ee) return;
        const Qe = ee => {
          var Qe;
          Ne.has(ee.key) && (null === (Qe = te.current) || void 0 === Qe || Qe.call(te))
        };
        return ee.addEventListener("keyup", Qe), () => {
          ee.removeEventListener("keyup", Qe)
        }
      }), []);
      const Be = (0, le.useRef)(null),
        ze = (0, le.useRef)((() => {}));
      ze.current = () => {
        null === oe || void 0 === oe || oe(!1), null === ce || void 0 === ce || ce()
      }, (0, le.useLayoutEffect)((() => {
        const ee = Be.current,
          Qe = he.current;
        let je = !1;
        const le = () => {
            ee.state.active && ee.handleEnd()
          },
          Me = ee => {
            je = Array.from(ee.touches).some((ee => ee.target instanceof Node && Qe.contains(ee.target))), "touchcancel" !== ee.type || je || le()
          },
          ae = () => {
            je || document.hasFocus() || le()
          },
          Re = ee => {
            je || ee.buttons !== 1 << [0, 2, 1][ee.button] || le()
          };
        return Qe.addEventListener("touchstart", Me, !0), Qe.addEventListener("touchend", Me, !0), Qe.addEventListener("touchcancel", Me, !0), window.addEventListener("blur", ae), document.addEventListener("mousedown", Re, !0), () => {
          Qe.removeEventListener("touchstart", Me, !0), Qe.removeEventListener("touchend", Me, !0), Qe.removeEventListener("touchcancel", Me, !0), window.removeEventListener("blur", ae), document.removeEventListener("mousedown", Re, !0), document.removeEventListener("mousemove", ee.handleDrag), document.removeEventListener("mouseup", ee.handleEnd), ee.state.active && ze.current()
        }
      }), []);
      const Le = (0, le.useRef)(!1);
      return (0, ie.d)(Ge, {
        adjust: ee => {
          if (Se) return;
          const le = null !== ve && void 0 !== ve ? ve : Math.max(Re, Math.round((ae - je) / 20 / Re) * Re),
            Me = ge(Qe + ee * le * (re ? -1 : 1));
          Me !== Qe && (null === pe || void 0 === pe || pe(), ne(Me), null === ce || void 0 === ce || ce())
        },
        setFraction: ee => {
          if (Se) return;
          const le = ge(je + (re ? 1 - ee : ee) * (ae - je));
          le !== Qe && (Le.current || (Le.current = !0, null === pe || void 0 === pe || pe()), ne(le))
        },
        endDrag: () => {
          Le.current && (Le.current = !1, null === ce || void 0 === ce || ce())
        }
      }), (0, Ae.jsx)("div", {
        ref: he,
        style: {
          display: "contents"
        },
        children: (0, Ae.jsx)(Me.d, {
          ref: Be,
          value: Qe,
          min: je,
          max: ae,
          step: Re,
          onChange: (ee, Qe) => {
            if ("keydown" !== Qe.type) {
              if ("mousemove" === Qe.type && 0 === Qe.buttons) return void Be.current.handleEnd();
              if (Be.current.state.limit <= 0) return
            }
            ne(ge(ee))
          },
          orientation: Ye,
          reverse: re,
          tooltip: Ke,
          labels: we,
          handleLabel: fe,
          format: me,
          onChangeStart: () => {
            null === pe || void 0 === pe || pe(), null === oe || void 0 === oe || oe(!0)
          },
          onChangeComplete: () => {
            ze.current()
          }
        })
      })
    }
    async function pe() {
      const ee = oe.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ee.getResult() && (0, Ke.reloadBloxd)()
    }

    function ce(ee) {
      let {
        label: Qe,
        options: je,
        value: le,
        onChange: Me,
        circleInfoText: ae
      } = ee;
      return (0, Ae.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Ae.jsxs)("div", {
          className: "SliderText",
          children: [Qe, ae && (0, Ae.jsx)(Re.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ae
          })]
        }), (0, Ae.jsx)(ne.b, {
          ariaLabel: Qe,
          options: je,
          value: le,
          onChange: Me
        })]
      })
    }
  },
  7044: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      g: () => Pe
    });
    var le = je(5315),
      Me = je(2740),
      ae = je(69),
      Re = je(1315),
      ne = je.n(Re),
      Ye = je(1782),
      re = je(5312),
      oe = je(1638),
      Ke = je(7046),
      ie = je(7084),
      Ae = je(1019),
      we = je(7097),
      fe = je(1515);

    function Ne(ee) {
      var Qe;
      let {
        setApplySettingsCallback: je
      } = ee;
      const [, Re] = (0, ae.useReducer)((ee => ee + 1), 0), ne = (0, ae.useRef)(!1), Ye = (0, ae.useRef)(null);

      function Ne(ee, Qe) {
        re.d.setFromJson(ee, "player");
        const le = re.d.saveTexturePack();
        if (Ae.t) {
          const ee = re.d.toJson();
          le.then((Qe => {
            Qe && (0, we.e)(ee)
          }))
        } else ne.current ||= Qe, Ye.current !== re.d.getId() || re.d.getId() === Me.o.CUSTOM && ne.current ? je((() => Ke.j)) : je(null);
        Re()
      }
      async function me(ee) {
        if (re.d.getId() !== ee.metaData.id) {
          if (re.d.getId() === Me.o.CUSTOM && re.d.getFromFolderName()) {
            const ee = oe.NotificationProvider.showPromptPopup({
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
          Ne(ee, !1)
        }
      }(0, ae.useEffect)((() => {
        Ye.current = re.d.getId()
      }), []);
      const pe = le.d,
        ce = [pe, ...Object.values(Me.o).filter((ee => ee !== pe))];
      return (0, fe.jsx)(fe.Fragment, {
        children: (0, fe.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, fe.jsx)("div", {
            className: "TexturePackList",
            children: ce.map((ee => (0, fe.jsx)(Pe, {
              id: ee,
              isSelected: ee === re.d.getId(),
              setSelected: me
            }, ee)))
          }), re.d.getId() === Me.o.CUSTOM && (0, fe.jsx)(ie.c, {
            folderName: null !== (Qe = re.d.getFromFolderName()) && void 0 !== Qe ? Qe : null,
            onTexturePackUpdated: function(ee) {
              Ne(ee, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Pe(ee) {
      let {
        id: Qe,
        isSelected: je,
        setSelected: Re,
        disabled: re = !1
      } = ee;
      const [oe, Ke] = (0, ae.useState)(!0), [ie, Ae] = (0, ae.useState)(""), [we, Ne] = (0, ae.useState)(""), [Pe, me] = (0, ae.useState)(""), pe = (0, ae.useRef)({});
      return (0, ae.useEffect)((() => {
        (0, le.p)(Qe).then((ee => {
          var Qe;
          ee && (pe.current = ee, Ke(!1), Ae(pe.current.metaData.name), Ne(pe.current.metaData.author), me(null !== (Qe = pe.current.metaData.previewImage) && void 0 !== Qe ? Qe : ""))
        })).catch((ee => {
          console.warn(`Failed to fetch texture pack ${Qe}`, ee)
        }))
      }), [Qe]), (0, fe.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": re || void 0,
        className: ne()("TexturePack", {
          Selected: je,
          Custom: Qe === Me.o.CUSTOM,
          Disabled: re
        }),
        onClick: () => {
          oe || re || Re(pe.current)
        },
        children: [(0, fe.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Pe ? `url(${Pe})` : void 0
          }
        }), oe && (0, fe.jsx)("div", {
          className: "TexturePackName",
          children: (0, fe.jsx)(Ye.d, {})
        }), !oe && ie && (0, fe.jsx)("div", {
          className: "TexturePackName",
          children: ie
        }), !oe && we && (0, fe.jsx)("div", {
          className: "TexturePackAuthor",
          children: we
        })]
      })
    }
  },
  7088: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      d: () => Re,
      h: () => ae
    });
    var le = je(4982);
    const Me = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];

    function ae(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const le = {};
      for (const Me in je) le[Me] = `\0${Me}\0`;
      return ee(Qe, le).replace(/\0(\w+)\0/g, ((ee, Qe) => je[Qe]))
    }

    function Re(ee) {
      return null === ee.file ? null : ee.line > 0 ? `${ee.file}:${ee.line}` : ee.file
    }

    function ne(ee) {
      const Qe = new Map(ee.map((ee => [Ye(ee).join("."), ee])));
      if (0 === Qe.size) return [];
      const je = oe([...Qe.values()]);
      return 0 === je[0].length ? [] : je
    }

    function Ye(ee) {
      return Me.map((Qe => Qe(ee)))
    }
    const re = Me.map((ee => new Set(le.f.map(ee)).size));

    function oe(ee) {
      const Qe = Me.map((Qe => new Set(ee.map(Qe)))),
        je = Qe.reduce(((ee, Qe) => ee * Qe.size), 1),
        le = Qe.every(((ee, Qe) => 1 === ee.size || ee.size === re[Qe]));
      if (je === ee.length && le) return [Me.filter(((ee, je) => 1 === Qe[je].size)).map((Qe => Qe(ee[0])))];
      let ae = null;
      for (let Re = 0; Re < Me.length; Re++) {
        if (1 === Qe[Re].size) continue;
        const je = Ke(ee, Me[Re]).flatMap(oe);
        (null === ae || je.length < ae.length) && (ae = je)
      }
      return ae
    }

    function Ke(ee, Qe) {
      const je = new Map;
      for (const Me of ee) {
        var le;
        const ee = Qe(Me);
        je.set(ee, [...null !== (le = je.get(ee)) && void 0 !== le ? le : [], Me])
      }
      return [...je.values()]
    }
  },
  7081: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      d: () => Re
    });
    var le = je(69);
    const Me = new WeakMap,
      ae = ee => {
        var Qe;
        const je = ee.closest("[data-pad-slider]");
        return je && null !== (Qe = Me.get(je)) && void 0 !== Qe ? Qe : null
      },
      Re = (ee, Qe) => {
        const je = (0, le.useRef)(Qe);
        je.current = Qe, (0, le.useEffect)((() => {
          if (ee.current) return ((ee, Qe) => (Me.set(ee, Qe), () => {
            Me.get(ee) === Qe && Me.delete(ee)
          }))(ee.current, {
            adjust: ee => {
              je.current.adjust(ee)
            },
            setFraction: ee => {
              je.current.setFraction(ee)
            },
            endDrag: () => {
              je.current.endDrag()
            }
          })
        }), [ee])
      }
  },
  7104: (ee, Qe, je) => {
    function le(ee, Qe) {
      return Re(ee, Qe)
    }

    function Me(ee, Qe) {
      return Re(ae(ee), ae(Qe))
    }

    function ae(ee) {
      var Qe, je, le, Me, ae;
      return {
        textureOverrides: null !== (Qe = ee.textureOverrides) && void 0 !== Qe ? Qe : {},
        modelOverrides: null !== (je = ee.modelOverrides) && void 0 !== je ? je : {},
        skyBoxes: null !== (le = ee.skyBoxes) && void 0 !== le ? le : {},
        customCss: null !== (Me = ee.customCss) && void 0 !== Me ? Me : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ae = ee.animations) && void 0 !== ae ? ae : {}
      }
    }

    function Re(ee, Qe) {
      if (ee === Qe) return !0;
      if ("object" !== typeof ee || "object" !== typeof Qe || null === ee || null === Qe || Array.isArray(ee) !== Array.isArray(Qe)) return !1;
      const je = ee,
        le = Qe,
        Me = Object.keys(je);
      return Me.length === Object.keys(le).length && Me.every((ee => Object.prototype.hasOwnProperty.call(le, ee) && Re(je[ee], le[ee])))
    }
    je.d(Qe, {
      b: () => Me,
      e: () => le
    })
  },
  7097: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      g: () => ne
    });
    var le = je(2740),
      Me = je(7104);
    let ae = null;

    function Re(ee) {
      ae = {
        pack: ee.metaData.id === le.b ? null : ee
      }
    }

    function ne(ee) {
      return !(null === ae || !(0, Me.e)(ae.pack, ee)) && (ae = null, !0)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);