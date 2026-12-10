export const id = 168;
export const ids = [168];
export const modules = {
  8896: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Br,
      f: () => Kr,
      i: () => Nr,
      l: () => pr
    });
    var mr = or(68),
      xr = or(8902),
      Vr = or(6137),
      Zr = or(1618),
      dr = or(4618),
      Rr = or(1247),
      gr = or.n(Rr),
      Xr = or(1604),
      nr = or(2083),
      Sr = or(8890),
      Er = or(1425);

    function Br(rr) {
      let {
        label: Wr,
        onClick: or,
        checked: mr,
        circleInfoText: xr,
        className: dr,
        disabled: Rr,
        note: Xr
      } = rr;
      return (0, Er.jsxs)("div", {
        "aria-disabled": Rr || void 0,
        "data-pad-focusable": !0,
        className: gr()("SettingBox CheckboxContainer", {
          [dr]: dr,
          SettingBoxDisabled: Rr
        }),
        onClick: () => {
          Rr || or(!mr)
        },
        children: [(0, Er.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Er.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Er.jsx)(Vr.e, {
              className: "SettingsCheckbox",
              checked: mr,
              disabled: Rr,
              onChange: () => {}
            })
          }), (0, Er.jsxs)("div", {
            className: "CheckboxText",
            children: [Wr, xr && (0, Er.jsx)("span", {
              onClick: rr => rr.stopPropagation(),
              children: (0, Er.jsx)(Zr.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: xr
              })
            })]
          })]
        }), Xr && (0, Er.jsx)("div", {
          className: "SettingNote",
          children: Xr
        })]
      })
    }

    function Nr(rr) {
      let {
        name: Wr,
        onChange: or,
        min: xr,
        max: Vr,
        step: dr,
        initValue: Rr,
        circleInfoText: Xr,
        format: nr,
        formatLabel: Sr = nr,
        className: Br,
        padStep: Nr,
        disabled: Ur = !1,
        selectableMax: zr,
        cappedNote: pr,
        cappedNoteOnPush: Kr = !1,
        note: Lr,
        onChangeComplete: lr,
        labelAction: Qr
      } = rr;
      const [Fr, ar] = (0, mr.useState)(Rr), Cr = (0, mr.useRef)(Rr), [Ar, fr] = (0, mr.useState)(!1);
      (0, mr.useEffect)((() => {
        Rr !== Cr.current && fr(!1), Cr.current = Rr, ar(Rr)
      }), [Rr]), (0, mr.useEffect)((() => {
        fr(!1)
      }), [zr]);
      const wr = void 0 !== zr && zr < Vr,
        Or = wr ? {
          "--slider-selectable": (zr - xr) / (Vr - xr)
        } : void 0,
        kr = wr && pr && (!Kr || Ar) ? pr : Lr,
        hr = (0, Er.jsxs)("div", {
          className: "SliderText",
          children: [`${Wr}: ${Sr?Sr(Fr):Fr}`, Xr && (0, Er.jsx)(Zr.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Xr
          })]
        });
      return (0, Er.jsxs)("div", {
        className: gr()("SettingBox SettingsSliderDiv", {
          [Br]: Br,
          SettingBoxDisabled: Ur,
          SliderCapped: wr
        }),
        style: Or,
        children: [void 0 === Qr && hr, void 0 !== Qr && (0, Er.jsxs)("div", {
          className: "SliderHeader",
          children: [hr, Qr]
        }), (0, Er.jsx)("div", {
          className: "SliderDiv",
          children: (0, Er.jsx)(Dr, {
            value: Fr,
            min: xr,
            max: Vr,
            step: dr,
            onChange: rr => {
              if (wr && rr > zr && fr(!0), wr && rr >= zr && Fr === zr) return;
              const Wr = wr ? Math.min(rr, zr) : rr;
              wr && Wr < zr && fr(!1), Cr.current = Wr, ar(Wr), or(Wr)
            },
            onChangeComplete: lr && (() => {
              lr(Cr.current)
            }),
            format: nr,
            padStep: Nr,
            disabled: Ur
          })
        }), kr && (0, Er.jsx)("div", {
          className: "SettingNote",
          children: kr
        })]
      })
    }
    const Ur = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function zr(rr) {
      var Wr;
      return (null !== (Wr = String(rr).split(".")[1]) && void 0 !== Wr ? Wr : "").length
    }

    function Dr(rr) {
      let {
        value: Wr,
        min: or,
        max: Vr,
        step: Zr,
        onChange: dr,
        orientation: Rr,
        reverse: gr,
        setIsChanging: Xr,
        tooltip: nr,
        labels: Br,
        handleLabel: Nr,
        format: Dr,
        onChangeStart: pr,
        onChangeComplete: Kr,
        padStep: Lr,
        disabled: lr = !1
      } = rr;
      const Qr = (0, mr.useRef)(null),
        Fr = (0, mr.useRef)(null);
      (0, mr.useLayoutEffect)((() => {
        var rr, Wr, or;
        const mr = null !== (rr = null === (Wr = Qr.current) || void 0 === Wr ? void 0 : Wr.querySelector(".rangeslider")) && void 0 !== rr ? rr : null;
        null === mr || void 0 === mr || mr.setAttribute("data-pad-slider", ""), null === mr || void 0 === mr || mr.setAttribute("data-pad-focusable", ""), null === mr || void 0 === mr || null === (or = mr.querySelector(".rangeslider__handle")) || void 0 === or || or.setAttribute("data-pad-slider-handle", ""), Fr.current = mr
      }), []), (0, mr.useLayoutEffect)((() => {
        var rr, Wr;
        lr ? null === (rr = Fr.current) || void 0 === rr || rr.setAttribute("aria-disabled", "true") : null === (Wr = Fr.current) || void 0 === Wr || Wr.removeAttribute("aria-disabled")
      }), [lr]);
      const ar = Math.max(zr(Zr), zr(or)),
        Cr = rr => {
          if (rr >= Vr) return Vr;
          if (rr <= or) return or;
          const Wr = Number((Math.round((rr - or) / Zr) * Zr + or).toFixed(ar));
          return Math.min(Vr, Math.max(or, Wr))
        },
        Ar = (0, mr.useRef)(Kr);
      Ar.current = Kr, (0, mr.useEffect)((() => {
        const rr = Qr.current;
        if (!rr) return;
        const Wr = rr => {
          var Wr;
          Ur.has(rr.key) && (null === (Wr = Ar.current) || void 0 === Wr || Wr.call(Ar))
        };
        return rr.addEventListener("keyup", Wr), () => {
          rr.removeEventListener("keyup", Wr)
        }
      }), []);
      const fr = (0, mr.useRef)(null),
        wr = (0, mr.useRef)((() => {}));
      wr.current = () => {
        null === Xr || void 0 === Xr || Xr(!1), null === Kr || void 0 === Kr || Kr()
      }, (0, mr.useLayoutEffect)((() => {
        const rr = fr.current,
          Wr = Qr.current;
        let or = !1;
        const mr = () => {
            rr.state.active && rr.handleEnd()
          },
          xr = rr => {
            or = Array.from(rr.touches).some((rr => rr.target instanceof Node && Wr.contains(rr.target))), "touchcancel" !== rr.type || or || mr()
          },
          Vr = () => {
            or || document.hasFocus() || mr()
          },
          Zr = rr => {
            or || rr.buttons !== 1 << [0, 2, 1][rr.button] || mr()
          };
        return Wr.addEventListener("touchstart", xr, !0), Wr.addEventListener("touchend", xr, !0), Wr.addEventListener("touchcancel", xr, !0), window.addEventListener("blur", Vr), document.addEventListener("mousedown", Zr, !0), () => {
          Wr.removeEventListener("touchstart", xr, !0), Wr.removeEventListener("touchend", xr, !0), Wr.removeEventListener("touchcancel", xr, !0), window.removeEventListener("blur", Vr), document.removeEventListener("mousedown", Zr, !0), document.removeEventListener("mousemove", rr.handleDrag), document.removeEventListener("mouseup", rr.handleEnd), rr.state.active && wr.current()
        }
      }), []);
      const Or = (0, mr.useRef)(!1);
      return (0, Sr.g)(Fr, {
        adjust: rr => {
          if (lr) return;
          const mr = null !== Lr && void 0 !== Lr ? Lr : Math.max(Zr, Math.round((Vr - or) / 20 / Zr) * Zr),
            xr = Cr(Wr + rr * mr * (gr ? -1 : 1));
          xr !== Wr && (null === pr || void 0 === pr || pr(), dr(xr), null === Kr || void 0 === Kr || Kr())
        },
        setFraction: rr => {
          if (lr) return;
          const mr = Cr(or + (gr ? 1 - rr : rr) * (Vr - or));
          mr !== Wr && (Or.current || (Or.current = !0, null === pr || void 0 === pr || pr()), dr(mr))
        },
        endDrag: () => {
          Or.current && (Or.current = !1, null === Kr || void 0 === Kr || Kr())
        }
      }), (0, Er.jsx)("div", {
        ref: Qr,
        style: {
          display: "contents"
        },
        children: (0, Er.jsx)(xr.c, {
          ref: fr,
          value: Wr,
          min: or,
          max: Vr,
          step: Zr,
          onChange: (rr, Wr) => {
            if ("keydown" !== Wr.type) {
              if ("mousemove" === Wr.type && 0 === Wr.buttons) return void fr.current.handleEnd();
              if (fr.current.state.limit <= 0) return
            }
            dr(Cr(rr))
          },
          orientation: Rr,
          reverse: gr,
          tooltip: nr,
          labels: Br,
          handleLabel: Nr,
          format: Dr,
          onChangeStart: () => {
            null === pr || void 0 === pr || pr(), null === Xr || void 0 === Xr || Xr(!0)
          },
          onChangeComplete: () => {
            wr.current()
          }
        })
      })
    }
    async function pr() {
      const rr = Xr.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await rr.getResult() && (0, nr.reloadBloxd)()
    }

    function Kr(rr) {
      let {
        label: Wr,
        options: or,
        value: mr,
        onChange: xr,
        circleInfoText: Vr
      } = rr;
      return (0, Er.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Er.jsxs)("div", {
          className: "SliderText",
          children: [Wr, Vr && (0, Er.jsx)(Zr.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Vr
          })]
        }), (0, Er.jsx)(dr.e, {
          ariaLabel: Wr,
          options: or,
          value: mr,
          onChange: xr
        })]
      })
    }
  },
  8875: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Pr
    });
    var mr = or(68),
      xr = or(1820),
      Vr = or(8783),
      Zr = or(400),
      dr = or(423),
      Rr = or(1842),
      gr = or(1743),
      Xr = or(1806),
      nr = or(1733),
      Sr = or(1618),
      Er = or(1904),
      Br = or(4494),
      Nr = or(5048),
      Ur = or(6299),
      zr = or(1267),
      Dr = or(1793),
      pr = or(103),
      Kr = or(1329);
    const Lr = or.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var lr = or(1247),
      Qr = or.n(lr),
      Fr = or(1644),
      ar = or(1604),
      Cr = or(8778),
      Ar = or(1425);
    const fr = (0, mr.lazy)((() => Promise.all([or.e(141), or.e(104), or.e(171), or.e(169), or.e(150)]).then((() => or(8807))).then((rr => ({
      default: rr.ShaderPackPublishForm
    })))));

    function wr(rr) {
      let {
        details: Wr,
        owner: or,
        onChanged: xr
      } = rr;
      const {
        t: Zr
      } = (0, Kr.v)(), dr = (0, Xr.useNavigatePreserveSearch)(), {
        userContext: Rr
      } = (0, zr.d)(), [Sr, Er] = (0, mr.useState)(!1), [Br, Nr] = (0, mr.useState)(null), [Ur, pr] = (0, mr.useState)(!1), {
        packId: Lr,
        name: lr,
        description: wr,
        live: Or
      } = Wr;
      async function kr(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xr;
        Er(!0), Nr(null);
        try {
          await rr(), Wr()
        } catch (or) {
          console.error("Failed to change a shader pack", or), Nr((0, Cr.t)(or, Zr, "shaderPackListing:ownerActionFailed"))
        } finally {
          Er(!1)
        }
      }
      const hr = (0, Cr.n)(Rr);
      return (0, Ar.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Ar.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Zr("general:manage")
        }), (0, Cr.O)(or, !(null === Or || void 0 === Or || !Or.renderId), Date.now(), Zr).map((rr => (0, Ar.jsxs)("div", {
          className: Qr()("ShaderPackOwnerNotice", {
            Warning: "warning" === rr.tone
          }),
          children: [(0, Ar.jsx)(Fr.e, {
            name: "warning" === rr.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Ar.jsxs)("div", {
            children: [rr.text, rr.detail && (0, Ar.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: rr.detail
            })]
          })]
        }, rr.text))), Wr.ban && (0, Ar.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Ar.jsx)(Fr.e, {
            name: "ban"
          }), (0, Ar.jsxs)("div", {
            children: ["Banned by ", Wr.ban.byName, " on ", new Date(Wr.ban.at).toLocaleString()]
          })]
        }), Br && (0, Ar.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Br
        }), (0, Ar.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Ar.jsxs)(nr.cb, {
            disabled: Sr,
            onClick: () => {
              !async function() {
                const rr = await ar.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: lr,
                  maxLength: Vr.E,
                  submitText: "general:save",
                  validate: rr => rr.trim().length < Vr.G ? Zr("shaderPackListing:nameTooShort", {
                    min: String(Vr.G)
                  }) : null
                }).getResult();
                "notificationTornDown" !== rr && "submit" === (null === rr || void 0 === rr ? void 0 : rr.type) && rr.value.trim() !== lr && await kr((() => Dr.e.updateShaderPack(Rr, {
                  packId: Lr,
                  name: rr.value.trim()
                })))
              }()
            },
            children: [(0, Ar.jsx)(Fr.e, {
              name: "pen"
            }), " ", Zr("shaderPackListing:rename")]
          }), (0, Ar.jsxs)(nr.cb, {
            disabled: Sr,
            onClick: () => {
              !async function() {
                const rr = await ar.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: wr,
                  maxLength: Vr.u,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== rr && "submit" === (null === rr || void 0 === rr ? void 0 : rr.type) && rr.value.trim() !== wr && await kr((() => Dr.e.updateShaderPack(Rr, {
                  packId: Lr,
                  description: rr.value.trim()
                })))
              }()
            },
            children: [(0, Ar.jsx)(Fr.e, {
              name: "file-lines"
            }), " ", Zr("shaderPackListing:editDescription")]
          }), (0, Ar.jsxs)(nr.cb, {
            disabled: Sr || or.isBanned && !or.listed,
            onClick: () => {
              kr((() => Dr.e.updateShaderPack(Rr, {
                packId: Lr,
                listed: !or.listed
              })))
            },
            children: [(0, Ar.jsx)(Fr.e, {
              name: or.listed ? "eye-slash" : "eye"
            }), " ", Zr(or.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !or.isBanned && (0, Ar.jsxs)(nr.e, {
            disabled: Sr,
            onClick: () => {
              pr(!Ur)
            },
            children: [(0, Ar.jsx)(Fr.e, {
              name: "upload"
            }), " ", Zr("shaderPackListing:uploadVersion")]
          }), (0, Ar.jsxs)(nr.X, {
            disabled: Sr || or.isBanned,
            onClick: () => {
              !async function() {
                !0 === await ar.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await kr((() => Dr.e.deleteShaderPack(Rr, Lr)), (() => {
                  dr(`${Cr.M}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Ar.jsx)(Fr.e, {
              name: "trash-can"
            }), " ", Zr("general:delete")]
          }), hr && (0, Ar.jsxs)(nr.X, {
            disabled: Sr,
            onClick: () => {
              kr((() => Dr.e.setShaderPackBanned(Rr, Lr, !or.isBanned)))
            },
            children: [(0, Ar.jsx)(Fr.e, {
              name: or.isBanned ? "circle-check" : "ban"
            }), " ", or.isBanned ? "Unban" : "Ban"]
          })]
        }), Ur && (0, Ar.jsx)(mr.Suspense, {
          fallback: (0, Ar.jsx)(gr.d, {}),
          children: (0, Ar.jsx)(fr, {
            existing: {
              packId: Lr,
              name: lr,
              description: wr
            },
            onPublished: () => {
              pr(!1), xr()
            }
          })
        })]
      })
    }
    var Or = or(79),
      kr = or(2280),
      hr = or(1407),
      cr = or(8890),
      br = or(1343),
      Gr = or(8788),
      tr = or(8785),
      er = or(8797);

    function Ir(rr) {
      let {
        item: Wr
      } = rr;
      const {
        t: or
      } = (0, Kr.v)(), [xr] = (0, Gr.i)(), [Zr, dr] = (0, mr.useState)(xr), [Rr, gr] = (0, mr.useState)(!1), [Xr, nr] = (0, mr.useState)(!1), {
        s3Url: Sr
      } = br.clientSideServerUrls, {
        width: Er,
        height: Br
      } = Vr.v.large, Nr = (0, Vr.z)(Sr, Wr, Zr, "large"), {
        renderVersion: Ur
      } = Wr;
      return (0, Ar.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Ar.jsx)(er.e, {
          selected: Zr,
          onSelect: rr => {
            dr(rr), gr(!1)
          },
          imageUrl: rr => (0, Vr.z)(Sr, Wr, rr, "thumb")
        }), (0, Ar.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!Rr && (0, Ar.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Ur ? void 0 : or("shaderPackListing:fullSize"),
            disabled: null === Ur,
            onClick: () => {
              nr(!0)
            },
            children: [(0, Ar.jsx)("img", {
              src: Nr,
              width: Er,
              height: Br,
              alt: or(Cr._[Zr]),
              draggable: !1
            }), (0, Ar.jsx)(tr.e, {
              item: Wr
            })]
          }), !Rr && null !== Ur && (0, Ar.jsxs)(qr, {
            side: "Right",
            onClick: () => {
              gr(!0)
            },
            children: [(0, Ar.jsx)(Fr.e, {
              name: "arrows-left-right"
            }), " ", or("shaderPackListing:compare")]
          }), Rr && null !== Ur && (0, Ar.jsx)(Jr, {
            item: Wr,
            packUrl: Nr,
            baselineUrl: (0, Vr.q)(Sr, Ur, Zr, "large")
          }), Rr && (0, Ar.jsx)(qr, {
            side: "Left",
            onClick: () => {
              gr(!1)
            },
            children: or("shaderPackListing:withPack")
          }), Rr && (0, Ar.jsx)(qr, {
            side: "Right",
            onClick: () => {
              gr(!1)
            },
            children: or("shaderPackListing:withoutPack")
          })]
        }), Xr && (0, Ar.jsx)(vr, {
          fullUrl: (0, Vr.z)(Sr, Wr, Zr, "full"),
          largeUrl: Nr,
          alt: or(Cr._[Zr]),
          onClose: () => {
            nr(!1)
          }
        })]
      })
    }

    function vr(rr) {
      let {
        fullUrl: Wr,
        largeUrl: or,
        alt: xr,
        onClose: Vr
      } = rr;
      const Zr = (0, mr.useRef)(null);
      return (0, hr.s)("popup", Zr, Vr), (0, mr.useEffect)((() => {
        function rr(rr) {
          "Escape" === rr.key && (rr.stopPropagation(), Vr())
        }
        return window.addEventListener("keydown", rr, !0), () => {
          window.removeEventListener("keydown", rr, !0)
        }
      }), [Vr]), (0, Or.createPortal)((0, Ar.jsxs)("div", {
        ref: Zr,
        className: "ShaderPackFullSize",
        onClick: Vr,
        children: [(0, Ar.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Wr,
          alt: xr,
          draggable: !1,
          style: {
            backgroundImage: `url(${or})`
          }
        }), (0, Ar.jsx)(nr.k, {
          className: "ShaderPackFullSizeClose",
          onClick: Vr
        })]
      }), document.body)
    }
    const Mr = 5;

    function Jr(rr) {
      let {
        item: Wr,
        packUrl: or,
        baselineUrl: xr
      } = rr;
      const {
        t: Zr
      } = (0, Kr.v)(), [dr, Rr] = (0, mr.useState)(50), gr = (0, mr.useRef)(!1), Xr = (0, mr.useRef)(null), {
        width: nr,
        height: Sr
      } = Vr.v.large;

      function Er(rr) {
        Rr((Wr => (0, kr.h)(Wr + rr, 0, 100)))
      }

      function Br(rr) {
        const Wr = rr.currentTarget.getBoundingClientRect();
        Rr((0, kr.h)((rr.clientX - Wr.left) / Wr.width * 100, 0, 100))
      }
      return (0, cr.g)(Xr, {
        adjust: rr => {
          Er(rr * Mr)
        },
        setFraction: rr => {
          Rr(100 * rr)
        },
        endDrag: () => {}
      }), (0, Ar.jsxs)("div", {
        ref: Xr,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Zr("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(dr),
        style: {
          "--split": `${dr}%`
        },
        onKeyDown: function(rr) {
          const Wr = "ArrowLeft" === rr.key ? -Mr : "ArrowRight" === rr.key ? Mr : 0;
          0 !== Wr && (rr.preventDefault(), Er(Wr))
        },
        onPointerDown: rr => {
          gr.current = !0, rr.currentTarget.setPointerCapture(rr.pointerId), Br(rr)
        },
        onPointerMove: rr => {
          gr.current && Br(rr)
        },
        onPointerUp: () => {
          gr.current = !1
        },
        onPointerCancel: () => {
          gr.current = !1
        },
        children: [(0, Ar.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: xr,
          width: nr,
          height: Sr,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${or})`
          }
        }), (0, Ar.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Ar.jsx)("img", {
          className: "ShaderPackComparePack",
          src: or,
          width: nr,
          height: Sr,
          alt: "",
          draggable: !1
        }), (0, Ar.jsx)(tr.e, {
          item: Wr,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function qr(rr) {
      let {
        side: Wr,
        onClick: or,
        children: mr
      } = rr;
      return (0, Ar.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Wr}`,
        onClick: or,
        children: (0, Ar.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: mr
        })
      })
    }
    var Hr = or(8896),
      ur = or(958),
      Tr = or(1028),
      Yr = or(5223);
    const sr = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function yr(rr) {
      const {
        userContext: Wr
      } = (0, zr.d)(), [xr, Vr] = (0, mr.useState)(null), [Zr, dr] = (0, mr.useState)(!1), [Rr, gr] = (0, mr.useState)(!1), [Xr, nr] = (0, mr.useState)(null), Sr = null === rr || void 0 === rr ? void 0 : rr.packId, Er = null === rr || void 0 === rr ? void 0 : rr.sourceHash;
      return (0, mr.useEffect)((() => {
        if (dr(!1), nr(null), void 0 === Sr) return;
        let rr = !1;
        return Promise.all([(0, pr.hasUsableWebGpuAdapter)(), (0, Yr.f)()]).then((Wr => {
          let [or, mr] = Wr;
          var xr;
          rr || (Vr(or), dr((null === mr || void 0 === mr || null === (xr = mr.listing) || void 0 === xr ? void 0 : xr.packId) === Sr && mr.listing.sourceHash === Er))
        })).catch((Wr => {
          console.error("Failed to check whether this shader pack can be used", Wr), rr || Vr(!1)
        })), () => {
          rr = !0
        }
      }), [Sr, Er]), {
        webGpuUsable: xr,
        inUse: Zr,
        busy: Rr,
        errorKey: Xr,
        use: () => {
          null !== rr && async function(rr) {
            gr(!0), nr(null);
            try {
              const {
                installListedShaderPack: mr
              } = await Promise.all([or.e(104), or.e(171), or.e(169), or.e(303)]).then((() => or(41864))), xr = await mr({
                packId: rr.packId,
                sourceHash: rr.sourceHash,
                name: rr.name,
                ownerName: rr.ownerName,
                description: rr.description
              });
              if ("failed" === xr.kind) return void nr(sr[xr.reason]);
              dr(!0), Dr.e.recordShaderPackDownload(Wr, rr.packId).catch((rr => {
                console.error("Failed to count a shader pack's download", rr)
              })), (0, Hr.l)()
            } catch (mr) {
              console.error("Failed to use the shader pack", mr), nr("shaderPack:unexpectedError")
            } finally {
              gr(!1)
            }
          }(rr)
        }
      }
    }

    function ir(rr) {
      let {
        packUse: Wr
      } = rr;
      const {
        t: or
      } = (0, Kr.v)(), {
        webGpuUsable: mr,
        inUse: xr,
        busy: Vr,
        errorKey: Zr,
        use: dr
      } = Wr, Rr = (0, Tr.b)(), gr = xr && !Rr;
      return (0, Ar.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Ar.jsxs)(nr.n, {
          disabled: !0 !== mr || xr || Rr,
          loading: Vr,
          onClick: dr,
          children: [(0, Ar.jsx)(Fr.e, {
            name: gr ? "check" : "download"
          }), " ", or(gr ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), Rr && (0, Ar.jsx)("div", {
          className: "ShaderPackUseNote",
          children: or("shaderPack:pausedOnIos")
        }), !Rr && !1 === mr && (0, Ar.jsx)("div", {
          className: "ShaderPackUseNote",
          children: or((0, ur.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Zr && (0, Ar.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: or(Zr)
        })]
      })
    }

    function Pr() {
      var rr;
      const {
        t: Wr
      } = (0, Kr.v)(), or = (0, Xr.useNavigatePreserveSearch)(), {
        packId: Vr
      } = (0, xr.q)(), {
        userContext: Zr,
        isUserContextUpdating: dr
      } = (0, zr.d)(), [Sr, Br] = (0, mr.useState)(null), [Nr, pr] = (0, mr.useState)(null), [Lr, lr] = (0, mr.useState)(0), Qr = (0, mr.useRef)(0);

      function Fr() {
        var rr;
        null !== (rr = (0, Xr.getPreviousLocation)()) && void 0 !== rr && rr.startsWith(Cr.M) ? or(-1) : or(Cr.M)
      }(0, Ur.c)(Fr), (0, Gr.c)(), (0, mr.useEffect)((() => {
        if (dr || void 0 === Vr) return;
        const rr = ++Qr.current;
        pr(null), Dr.e.getShaderPack(Zr, Vr).then((Wr => {
          Qr.current === rr && Br(Wr)
        })).catch((Wr => {
          Qr.current === rr && (console.error("Failed to get the shader pack", Wr), Br(null), pr({
            error: Wr
          }))
        }))
      }), [Vr, Zr, dr, Lr]);
      const ar = () => {
          lr((rr => rr + 1))
        },
        fr = (null === Sr || void 0 === Sr ? void 0 : Sr.packId) === Vr ? Sr : null,
        Or = (0, Gr.j)(),
        kr = yr(null !== (rr = null === fr || void 0 === fr ? void 0 : fr.live) && void 0 !== rr ? rr : null),
        hr = null !== fr && void 0 !== fr && fr.live ? (0, Ar.jsx)(jr, {
          item: fr.live,
          favourites: Or,
          packUse: kr
        }) : null;
      return (0, Ar.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== fr && (0, Ar.jsx)(Er.d, {
          meta: (0, Rr.W)(fr.name)
        }), (0, Ar.jsx)(nr.b, {
          onClick: Fr,
          children: Wr("shaderPackListing:backToPacks")
        }), null === fr && null === Nr && (0, Ar.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Ar.jsx)(gr.d, {})
        }), null !== Nr && (0, Ar.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Cr.t)(Nr.error, Wr, "shaderPackListing:loadPackFailed"), (0, Ar.jsx)(nr.e, {
            onClick: ar,
            children: Wr("general:tryAgain")
          })]
        }), null !== fr && null === Nr && (0, Ar.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Ar.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Ar.jsx)("h1", {
              className: "FullyFancyText",
              children: fr.name
            }), hr]
          }), fr.live && (0, Ar.jsx)(Ir, {
            item: fr.live
          }), fr.live && (0, Ar.jsx)(rW, {
            item: fr.live,
            ownerPreview: fr.ownerPreview,
            bloxdhubSlug: fr.bloxdhubSlug,
            actions: hr
          }), fr.owner && (0, Ar.jsx)(wr, {
            details: fr,
            owner: fr.owner,
            onChanged: ar
          })]
        })]
      })
    }

    function jr(rr) {
      let {
        item: Wr,
        favourites: or,
        packUse: mr
      } = rr;
      const xr = or.isFavourite(Wr.packId);
      return (0, Ar.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [pr.featureFlags.settings.canUseShaderPacks && (0, Ar.jsx)(ir, {
          packUse: mr
        }), (0, Ar.jsx)(nr.D, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            or.toggle(Wr.packId)
          },
          isLiked: !0 === xr,
          isLoading: null === xr
        })]
      })
    }

    function rW(rr) {
      let {
        item: Wr,
        ownerPreview: or,
        bloxdhubSlug: mr,
        actions: xr
      } = rr;
      const {
        t: dr
      } = (0, Kr.v)(), Rr = (0, Nr.r)(), gr = null === mr ? null : (0, Vr.g)(mr);
      return (0, Ar.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Wr.description && (0, Ar.jsx)("p", {
          className: "ShaderPackDescription",
          children: Wr.description
        }), (0, Ar.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== or || null !== gr) && (0, Ar.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== or ? (0, Ar.jsxs)(Ar.Fragment, {
              children: [(0, Ar.jsx)(Br.e, {
                playerSocialPreview: or,
                showLocation: !1,
                linkToProfile: !0
              }), null !== gr && (0, Ar.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: gr,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Ar.jsx)("img", {
                  src: Lr,
                  alt: Vr.c
                })
              })]
            }) : (0, Ar.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: gr,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Vr.c, (0, Ar.jsx)("img", {
                src: Lr,
                alt: ""
              })]
            })
          }), Cr.u.filter((rr => Wr.features.includes(rr))).map((rr => (0, Ar.jsx)(Xr.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Cr.C)(rr),
            children: dr(Cr.G[rr])
          }, rr)))]
        }), xr, (0, Ar.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Ar.jsxs)("div", {
            children: [(0, Ar.jsx)("dt", {
              children: dr("shaderPackListing:downloads")
            }), (0, Ar.jsx)("dd", {
              children: (0, Zr.D)(Wr.downloads)
            })]
          }), (0, Ar.jsx)(WW, {
            label: dr("shaderPackListing:updated"),
            time: Wr.listedUpdatedAt,
            now: Rr
          }), (0, Ar.jsx)(WW, {
            label: dr("shaderPackListing:created"),
            time: Wr.publishedAt,
            now: Rr
          }), null !== Wr.gpuCost && (0, Ar.jsxs)("div", {
            children: [(0, Ar.jsx)("dt", {
              children: dr("shaderPackListing:lag")
            }), (0, Ar.jsx)("dd", {
              children: dr("shaderPackListing:lagPercent", {
                percent: String((0, Cr.I)(Wr.gpuCost))
              })
            })]
          }), (0, Ar.jsxs)("div", {
            children: [(0, Ar.jsx)("dt", {
              children: dr("shaderPackListing:size")
            }), (0, Ar.jsx)("dd", {
              children: dr("shaderPackListing:sizeValue", {
                kilobytes: String((0, Cr.H)(Wr.sourceBytes))
              })
            })]
          }), (0, Ar.jsxs)("div", {
            children: [(0, Ar.jsx)("dt", {
              children: dr("shaderPackListing:files")
            }), (0, Ar.jsx)("dd", {
              children: Wr.fileCount
            })]
          })]
        })]
      })
    }

    function WW(rr) {
      let {
        label: Wr,
        time: or,
        now: mr
      } = rr;
      const {
        t: xr,
        selectedLanguage: Vr
      } = (0, Kr.v)(), Zr = new Date(or);
      let Rr = Zr.toLocaleDateString();
      if (mr - or <= 30 * dr.i) {
        const rr = (0, Kr.l)(Vr.code, "shaderPackListing:timeAgo");
        Rr = xr("shaderPackListing:timeAgo", {
          time: (0, dr.hb)(rr, or, mr)
        })
      }
      return (0, Ar.jsx)(Sr.e, {
        tooltipInner: Zr.toLocaleString(),
        children: (0, Ar.jsxs)("div", {
          children: [(0, Ar.jsx)("dt", {
            children: Wr
          }), (0, Ar.jsx)("dd", {
            children: Rr
          })]
        })
      })
    }
  },
  8785: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1329),
      Zr = or(1425);

    function dr(rr) {
      let {
        item: Wr,
        className: or
      } = rr;
      const {
        t: mr
      } = (0, Vr.v)();
      return null === Wr.renderId || Wr.previewsOutdated ? (0, Zr.jsx)("div", {
        className: xr()("ShaderPackPreviewsNotice", or),
        children: (0, Zr.jsx)("span", {
          children: mr(null === Wr.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8797: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(8783),
      Zr = or(1329),
      dr = or(8778),
      Rr = or(1425);

    function gr(rr) {
      let {
        selected: Wr,
        onSelect: or,
        imageUrl: mr
      } = rr;
      const {
        t: gr
      } = (0, Zr.v)();
      return (0, Rr.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Vr.H.map((rr => {
          const Vr = mr(rr);
          return (0, Rr.jsxs)("button", {
            type: "button",
            "aria-pressed": rr === Wr,
            className: xr()("ShaderPackViewOption", {
              Selected: rr === Wr
            }),
            onClick: () => {
              or(rr)
            },
            children: [null !== Vr && (0, Rr.jsx)("img", {
              src: Vr,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Rr.jsx)("span", {
              className: "SmallTextBold",
              children: gr(dr._[rr])
            })]
          }, rr)
        }))
      })
    }
  },
  8890: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      g: () => Zr
    });
    var mr = or(68);
    const xr = new WeakMap,
      Vr = rr => {
        var Wr;
        const or = rr.closest("[data-pad-slider]");
        return or && null !== (Wr = xr.get(or)) && void 0 !== Wr ? Wr : null
      },
      Zr = (rr, Wr) => {
        const or = (0, mr.useRef)(Wr);
        or.current = Wr, (0, mr.useEffect)((() => {
          if (rr.current) return ((rr, Wr) => (xr.set(rr, Wr), () => {
            xr.get(rr) === Wr && xr.delete(rr)
          }))(rr.current, {
            adjust: rr => {
              or.current.adjust(rr)
            },
            setFraction: rr => {
              or.current.setFraction(rr)
            },
            endDrag: () => {
              or.current.endDrag()
            }
          })
        }), [rr])
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);