export const id = 132;
export const ids = [132];
export const modules = {
  6259: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Br,
      e: () => xr,
      g: () => ar,
      i: () => wr
    });
    var pr = tr(72),
      sr = tr(6266),
      Kr = tr(5429),
      Cr = tr(1595),
      br = tr(4556),
      kr = tr(1218),
      Sr = tr.n(kr),
      Rr = tr(1583),
      Nr = tr(1995),
      yr = tr(6289),
      qr = tr(1423);

    function Br(rr) {
      let {
        label: Lr,
        onClick: tr,
        checked: pr,
        circleInfoText: sr,
        className: br,
        disabled: kr,
        note: Rr
      } = rr;
      return (0, qr.jsxs)("div", {
        "aria-disabled": kr || void 0,
        "data-pad-focusable": !0,
        className: Sr()("SettingBox CheckboxContainer", {
          [br]: br,
          SettingBoxDisabled: kr
        }),
        onClick: () => {
          kr || tr(!pr)
        },
        children: [(0, qr.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, qr.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, qr.jsx)(Kr.b, {
              className: "SettingsCheckbox",
              checked: pr,
              disabled: kr,
              onChange: () => {}
            })
          }), (0, qr.jsxs)("div", {
            className: "CheckboxText",
            children: [Lr, sr && (0, qr.jsx)("span", {
              onClick: rr => rr.stopPropagation(),
              children: (0, qr.jsx)(Cr.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sr
              })
            })]
          })]
        }), Rr && (0, qr.jsx)("div", {
          className: "SettingNote",
          children: Rr
        })]
      })
    }

    function ar(rr) {
      let {
        name: Lr,
        onChange: tr,
        min: sr,
        max: Kr,
        step: br,
        initValue: kr,
        circleInfoText: Rr,
        format: Nr,
        className: yr,
        padStep: Br,
        disabled: ar = !1,
        selectableMax: er,
        cappedNote: Zr,
        note: wr,
        onChangeComplete: xr,
        labelAction: jr
      } = rr;
      const [gr, cr] = (0, pr.useState)(kr), lr = (0, pr.useRef)(kr);
      (0, pr.useEffect)((() => {
        lr.current = kr, cr(kr)
      }), [kr]);
      const fr = void 0 !== er && er < Kr,
        ur = fr ? {
          "--slider-selectable": (er - sr) / (Kr - sr)
        } : void 0,
        Hr = fr && Zr ? Zr : wr,
        Er = (0, qr.jsxs)("div", {
          className: "SliderText",
          children: [`${Lr}: ${Nr?Nr(gr):gr}`, Rr && (0, qr.jsx)(Cr.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Rr
          })]
        });
      return (0, qr.jsxs)("div", {
        className: Sr()("SettingBox SettingsSliderDiv", {
          [yr]: yr,
          SettingBoxDisabled: ar,
          SliderCapped: fr
        }),
        style: ur,
        children: [void 0 === jr && Er, void 0 !== jr && (0, qr.jsxs)("div", {
          className: "SliderHeader",
          children: [Er, jr]
        }), (0, qr.jsx)("div", {
          className: "SliderDiv",
          children: (0, qr.jsx)(vr, {
            value: gr,
            min: sr,
            max: Kr,
            step: br,
            onChange: rr => {
              if (fr && rr >= er && gr === er) return;
              const Lr = fr ? Math.min(rr, er) : rr;
              lr.current = Lr, cr(Lr), tr(Lr)
            },
            onChangeComplete: xr && (() => {
              xr(lr.current)
            }),
            format: Nr,
            padStep: Br,
            disabled: ar
          })
        }), Hr && (0, qr.jsx)("div", {
          className: "SettingNote",
          children: Hr
        })]
      })
    }
    const er = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Zr(rr) {
      var Lr;
      return (null !== (Lr = String(rr).split(".")[1]) && void 0 !== Lr ? Lr : "").length
    }

    function vr(rr) {
      let {
        value: Lr,
        min: tr,
        max: Kr,
        step: Cr,
        onChange: br,
        orientation: kr,
        reverse: Sr,
        setIsChanging: Rr,
        tooltip: Nr,
        labels: Br,
        handleLabel: ar,
        format: vr,
        onChangeStart: wr,
        onChangeComplete: xr,
        padStep: jr,
        disabled: gr = !1
      } = rr;
      const cr = (0, pr.useRef)(null),
        lr = (0, pr.useRef)(null);
      (0, pr.useLayoutEffect)((() => {
        var rr, Lr, tr;
        const pr = null !== (rr = null === (Lr = cr.current) || void 0 === Lr ? void 0 : Lr.querySelector(".rangeslider")) && void 0 !== rr ? rr : null;
        null === pr || void 0 === pr || pr.setAttribute("data-pad-slider", ""), null === pr || void 0 === pr || pr.setAttribute("data-pad-focusable", ""), null === pr || void 0 === pr || null === (tr = pr.querySelector(".rangeslider__handle")) || void 0 === tr || tr.setAttribute("data-pad-slider-handle", ""), lr.current = pr
      }), []), (0, pr.useLayoutEffect)((() => {
        var rr, Lr;
        gr ? null === (rr = lr.current) || void 0 === rr || rr.setAttribute("aria-disabled", "true") : null === (Lr = lr.current) || void 0 === Lr || Lr.removeAttribute("aria-disabled")
      }), [gr]);
      const fr = Math.max(Zr(Cr), Zr(tr)),
        ur = rr => {
          if (rr >= Kr) return Kr;
          if (rr <= tr) return tr;
          const Lr = Number((Math.round((rr - tr) / Cr) * Cr + tr).toFixed(fr));
          return Math.min(Kr, Math.max(tr, Lr))
        },
        Hr = (0, pr.useRef)(xr);
      Hr.current = xr, (0, pr.useEffect)((() => {
        const rr = cr.current;
        if (!rr) return;
        const Lr = rr => {
          var Lr;
          er.has(rr.key) && (null === (Lr = Hr.current) || void 0 === Lr || Lr.call(Hr))
        };
        return rr.addEventListener("keyup", Lr), () => {
          rr.removeEventListener("keyup", Lr)
        }
      }), []);
      const Er = (0, pr.useRef)(null),
        Yr = (0, pr.useRef)((() => {}));
      Yr.current = () => {
        null === Rr || void 0 === Rr || Rr(!1), null === xr || void 0 === xr || xr()
      }, (0, pr.useLayoutEffect)((() => {
        const rr = Er.current,
          Lr = cr.current;
        let tr = !1;
        const pr = () => {
            rr.state.active && rr.handleEnd()
          },
          sr = rr => {
            tr = Array.from(rr.touches).some((rr => rr.target instanceof Node && Lr.contains(rr.target))), "touchcancel" !== rr.type || tr || pr()
          },
          Kr = () => {
            tr || document.hasFocus() || pr()
          },
          Cr = rr => {
            tr || rr.buttons !== 1 << [0, 2, 1][rr.button] || pr()
          };
        return Lr.addEventListener("touchstart", sr, !0), Lr.addEventListener("touchend", sr, !0), Lr.addEventListener("touchcancel", sr, !0), window.addEventListener("blur", Kr), document.addEventListener("mousedown", Cr, !0), () => {
          Lr.removeEventListener("touchstart", sr, !0), Lr.removeEventListener("touchend", sr, !0), Lr.removeEventListener("touchcancel", sr, !0), window.removeEventListener("blur", Kr), document.removeEventListener("mousedown", Cr, !0), document.removeEventListener("mousemove", rr.handleDrag), document.removeEventListener("mouseup", rr.handleEnd), rr.state.active && Yr.current()
        }
      }), []);
      const Fr = (0, pr.useRef)(!1);
      return (0, yr.f)(lr, {
        adjust: rr => {
          if (gr) return;
          const pr = null !== jr && void 0 !== jr ? jr : Math.max(Cr, Math.round((Kr - tr) / 20 / Cr) * Cr),
            sr = ur(Lr + rr * pr * (Sr ? -1 : 1));
          sr !== Lr && (null === wr || void 0 === wr || wr(), br(sr), null === xr || void 0 === xr || xr())
        },
        setFraction: rr => {
          if (gr) return;
          const pr = ur(tr + (Sr ? 1 - rr : rr) * (Kr - tr));
          pr !== Lr && (Fr.current || (Fr.current = !0, null === wr || void 0 === wr || wr()), br(pr))
        },
        endDrag: () => {
          Fr.current && (Fr.current = !1, null === xr || void 0 === xr || xr())
        }
      }), (0, qr.jsx)("div", {
        ref: cr,
        style: {
          display: "contents"
        },
        children: (0, qr.jsx)(sr.b, {
          ref: Er,
          value: Lr,
          min: tr,
          max: Kr,
          step: Cr,
          onChange: (rr, Lr) => {
            if ("keydown" !== Lr.type) {
              if ("mousemove" === Lr.type && 0 === Lr.buttons) return void Er.current.handleEnd();
              if (Er.current.state.limit <= 0) return
            }
            br(ur(rr))
          },
          orientation: kr,
          reverse: Sr,
          tooltip: Nr,
          labels: Br,
          handleLabel: ar,
          format: vr,
          onChangeStart: () => {
            null === wr || void 0 === wr || wr(), null === Rr || void 0 === Rr || Rr(!0)
          },
          onChangeComplete: () => {
            Yr.current()
          }
        })
      })
    }
    async function wr() {
      const rr = Rr.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await rr.getResult() && (0, Nr.reloadBloxd)()
    }

    function xr(rr) {
      let {
        label: Lr,
        options: tr,
        value: pr,
        onChange: sr,
        circleInfoText: Kr
      } = rr;
      return (0, qr.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, qr.jsxs)("div", {
          className: "SliderText",
          children: [Lr, Kr && (0, qr.jsx)(Cr.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Kr
          })]
        }), (0, qr.jsx)(br.b, {
          ariaLabel: Lr,
          options: tr,
          value: pr,
          onChange: sr
        })]
      })
    }
  },
  7945: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => Vr
    });
    var pr = tr(72),
      sr = tr(1746),
      Kr = tr(7848),
      Cr = tr(1362),
      br = tr(388),
      kr = tr(1764),
      Sr = tr(1548),
      Rr = tr(1735),
      Nr = tr(1678),
      yr = tr(1595),
      qr = tr(1835),
      Br = tr(3947),
      ar = tr(4065),
      er = tr(5700),
      Zr = tr(1239),
      vr = tr(1716),
      wr = tr(107),
      xr = tr(1317);
    const jr = tr.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var gr = tr(1218),
      cr = tr.n(gr),
      lr = tr(1554),
      fr = tr(1583),
      ur = tr(7840),
      Hr = tr(1423);
    const Er = (0, pr.lazy)((() => Promise.all([tr.e(126), tr.e(95), tr.e(158), tr.e(155), tr.e(133)]).then((() => tr(7878))).then((rr => ({
      default: rr.ShaderPackPublishForm
    })))));

    function Yr(rr) {
      let {
        details: Lr,
        owner: tr,
        onChanged: sr
      } = rr;
      const {
        t: Cr
      } = (0, xr.z)(), br = (0, Rr.useNavigatePreserveSearch)(), {
        userContext: kr
      } = (0, Zr.b)(), [yr, qr] = (0, pr.useState)(!1), [Br, ar] = (0, pr.useState)(null), [er, wr] = (0, pr.useState)(!1), {
        packId: jr,
        name: gr,
        description: Yr,
        live: Fr
      } = Lr;
      async function ir(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr;
        qr(!0), ar(null);
        try {
          await rr(), Lr()
        } catch (tr) {
          console.error("Failed to change a shader pack", tr), ar((0, ur.v)(tr, Cr, "shaderPackListing:ownerActionFailed"))
        } finally {
          qr(!1)
        }
      }
      const nr = (0, ur.p)(kr);
      return (0, Hr.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Hr.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Cr("general:manage")
        }), (0, ur.V)(tr, !(null === Fr || void 0 === Fr || !Fr.renderId), Date.now(), Cr).map((rr => (0, Hr.jsxs)("div", {
          className: cr()("ShaderPackOwnerNotice", {
            Warning: "warning" === rr.tone
          }),
          children: [(0, Hr.jsx)(lr.d, {
            name: "warning" === rr.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Hr.jsxs)("div", {
            children: [rr.text, rr.detail && (0, Hr.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: rr.detail
            })]
          })]
        }, rr.text))), Lr.ban && (0, Hr.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Hr.jsx)(lr.d, {
            name: "ban"
          }), (0, Hr.jsxs)("div", {
            children: ["Banned by ", Lr.ban.byName, " on ", new Date(Lr.ban.at).toLocaleString()]
          })]
        }), Br && (0, Hr.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Br
        }), (0, Hr.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Hr.jsxs)(Nr.I, {
            disabled: yr,
            onClick: () => {
              !async function() {
                const rr = await fr.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: gr,
                  maxLength: Kr.z,
                  submitText: "general:save",
                  validate: rr => rr.trim().length < Kr.C ? Cr("shaderPackListing:nameTooShort", {
                    min: String(Kr.C)
                  }) : null
                }).getResult();
                "notificationTornDown" !== rr && "submit" === (null === rr || void 0 === rr ? void 0 : rr.type) && rr.value.trim() !== gr && await ir((() => vr.c.updateShaderPack(kr, {
                  packId: jr,
                  name: rr.value.trim()
                })))
              }()
            },
            children: [(0, Hr.jsx)(lr.d, {
              name: "pen"
            }), " ", Cr("shaderPackListing:rename")]
          }), (0, Hr.jsxs)(Nr.I, {
            disabled: yr,
            onClick: () => {
              !async function() {
                const rr = await fr.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Yr,
                  maxLength: Kr.q,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== rr && "submit" === (null === rr || void 0 === rr ? void 0 : rr.type) && rr.value.trim() !== Yr && await ir((() => vr.c.updateShaderPack(kr, {
                  packId: jr,
                  description: rr.value.trim()
                })))
              }()
            },
            children: [(0, Hr.jsx)(lr.d, {
              name: "file-lines"
            }), " ", Cr("shaderPackListing:editDescription")]
          }), (0, Hr.jsxs)(Nr.I, {
            disabled: yr || tr.isBanned && !tr.listed,
            onClick: () => {
              ir((() => vr.c.updateShaderPack(kr, {
                packId: jr,
                listed: !tr.listed
              })))
            },
            children: [(0, Hr.jsx)(lr.d, {
              name: tr.listed ? "eye-slash" : "eye"
            }), " ", Cr(tr.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !tr.isBanned && (0, Hr.jsxs)(Nr.d, {
            disabled: yr,
            onClick: () => {
              wr(!er)
            },
            children: [(0, Hr.jsx)(lr.d, {
              name: "upload"
            }), " ", Cr("shaderPackListing:uploadVersion")]
          }), (0, Hr.jsxs)(Nr.G, {
            disabled: yr || tr.isBanned,
            onClick: () => {
              !async function() {
                !0 === await fr.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await ir((() => vr.c.deleteShaderPack(kr, jr)), (() => {
                  br(`${ur.S}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Hr.jsx)(lr.d, {
              name: "trash-can"
            }), " ", Cr("general:delete")]
          }), nr && (0, Hr.jsxs)(Nr.G, {
            disabled: yr,
            onClick: () => {
              ir((() => vr.c.setShaderPackBanned(kr, jr, !tr.isBanned)))
            },
            children: [(0, Hr.jsx)(lr.d, {
              name: tr.isBanned ? "circle-check" : "ban"
            }), " ", tr.isBanned ? "Unban" : "Ban"]
          })]
        }), er && (0, Hr.jsx)(pr.Suspense, {
          fallback: (0, Hr.jsx)(Sr.e, {}),
          children: (0, Hr.jsx)(Er, {
            existing: {
              packId: jr,
              name: gr,
              description: Yr
            },
            onPublished: () => {
              wr(!1), sr()
            }
          })
        })]
      })
    }
    var Fr = tr(88),
      ir = tr(2203),
      nr = tr(1415),
      Dr = tr(6289),
      Tr = tr(1330),
      Jr = tr(7855),
      Wr = tr(7850),
      Pr = tr(7866);

    function or(rr) {
      let {
        item: Lr
      } = rr;
      const {
        t: tr
      } = (0, xr.z)(), [sr] = (0, Jr.i)(), [Cr, br] = (0, pr.useState)(sr), [kr, Sr] = (0, pr.useState)(!1), [Rr, Nr] = (0, pr.useState)(!1), {
        s3Url: yr
      } = Tr.clientSideServerUrls, {
        width: qr,
        height: Br
      } = Kr.u.large, ar = (0, Kr.v)(yr, Lr, Cr, "large"), {
        renderVersion: er
      } = Lr;
      return (0, Hr.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Hr.jsx)(Pr.b, {
          selected: Cr,
          onSelect: rr => {
            br(rr), Sr(!1)
          },
          imageUrl: rr => (0, Kr.v)(yr, Lr, rr, "thumb")
        }), (0, Hr.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!kr && (0, Hr.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === er ? void 0 : tr("shaderPackListing:fullSize"),
            disabled: null === er,
            onClick: () => {
              Nr(!0)
            },
            children: [(0, Hr.jsx)("img", {
              src: ar,
              width: qr,
              height: Br,
              alt: tr(ur.db[Cr]),
              draggable: !1
            }), (0, Hr.jsx)(Wr.e, {
              item: Lr
            })]
          }), !kr && null !== er && (0, Hr.jsxs)(Ir, {
            side: "Right",
            onClick: () => {
              Sr(!0)
            },
            children: [(0, Hr.jsx)(lr.d, {
              name: "arrows-left-right"
            }), " ", tr("shaderPackListing:compare")]
          }), kr && null !== er && (0, Hr.jsx)(dr, {
            item: Lr,
            packUrl: ar,
            baselineUrl: (0, Kr.o)(yr, er, Cr, "large")
          }), kr && (0, Hr.jsx)(Ir, {
            side: "Left",
            onClick: () => {
              Sr(!1)
            },
            children: tr("shaderPackListing:withPack")
          }), kr && (0, Hr.jsx)(Ir, {
            side: "Right",
            onClick: () => {
              Sr(!1)
            },
            children: tr("shaderPackListing:withoutPack")
          })]
        }), Rr && (0, Hr.jsx)(Or, {
          fullUrl: (0, Kr.v)(yr, Lr, Cr, "full"),
          largeUrl: ar,
          alt: tr(ur.db[Cr]),
          onClose: () => {
            Nr(!1)
          }
        })]
      })
    }

    function Or(rr) {
      let {
        fullUrl: Lr,
        largeUrl: tr,
        alt: sr,
        onClose: Kr
      } = rr;
      const Cr = (0, pr.useRef)(null);
      return (0, nr.u)("popup", Cr, Kr), (0, pr.useEffect)((() => {
        function rr(rr) {
          "Escape" === rr.key && (rr.stopPropagation(), Kr())
        }
        return window.addEventListener("keydown", rr, !0), () => {
          window.removeEventListener("keydown", rr, !0)
        }
      }), [Kr]), (0, Fr.createPortal)((0, Hr.jsxs)("div", {
        ref: Cr,
        className: "ShaderPackFullSize",
        onClick: Kr,
        children: [(0, Hr.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Lr,
          alt: sr,
          draggable: !1,
          style: {
            backgroundImage: `url(${tr})`
          }
        }), (0, Hr.jsx)(Nr.i, {
          className: "ShaderPackFullSizeClose",
          onClick: Kr
        })]
      }), document.body)
    }
    const Ar = 5;

    function dr(rr) {
      let {
        item: Lr,
        packUrl: tr,
        baselineUrl: sr
      } = rr;
      const {
        t: Cr
      } = (0, xr.z)(), [br, kr] = (0, pr.useState)(50), Sr = (0, pr.useRef)(!1), Rr = (0, pr.useRef)(null), {
        width: Nr,
        height: yr
      } = Kr.u.large;

      function qr(rr) {
        kr((Lr => (0, ir.g)(Lr + rr, 0, 100)))
      }

      function Br(rr) {
        const Lr = rr.currentTarget.getBoundingClientRect();
        kr((0, ir.g)((rr.clientX - Lr.left) / Lr.width * 100, 0, 100))
      }
      return (0, Dr.f)(Rr, {
        adjust: rr => {
          qr(rr * Ar)
        },
        setFraction: rr => {
          kr(100 * rr)
        },
        endDrag: () => {}
      }), (0, Hr.jsxs)("div", {
        ref: Rr,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Cr("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(br),
        style: {
          "--split": `${br}%`
        },
        onKeyDown: function(rr) {
          const Lr = "ArrowLeft" === rr.key ? -Ar : "ArrowRight" === rr.key ? Ar : 0;
          0 !== Lr && (rr.preventDefault(), qr(Lr))
        },
        onPointerDown: rr => {
          Sr.current = !0, rr.currentTarget.setPointerCapture(rr.pointerId), Br(rr)
        },
        onPointerMove: rr => {
          Sr.current && Br(rr)
        },
        onPointerUp: () => {
          Sr.current = !1
        },
        onPointerCancel: () => {
          Sr.current = !1
        },
        children: [(0, Hr.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: sr,
          width: Nr,
          height: yr,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${tr})`
          }
        }), (0, Hr.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Hr.jsx)("img", {
          className: "ShaderPackComparePack",
          src: tr,
          width: Nr,
          height: yr,
          alt: "",
          draggable: !1
        }), (0, Hr.jsx)(Wr.e, {
          item: Lr,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Ir(rr) {
      let {
        side: Lr,
        onClick: tr,
        children: pr
      } = rr;
      return (0, Hr.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Lr}`,
        onClick: tr,
        children: (0, Hr.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: pr
        })
      })
    }
    var Xr = tr(6259),
      Mr = tr(359),
      hr = tr(4178);
    const mr = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Gr(rr) {
      const {
        userContext: Lr
      } = (0, Zr.b)(), [sr, Kr] = (0, pr.useState)(null), [Cr, br] = (0, pr.useState)(!1), [kr, Sr] = (0, pr.useState)(!1), [Rr, Nr] = (0, pr.useState)(null), yr = null === rr || void 0 === rr ? void 0 : rr.packId, qr = null === rr || void 0 === rr ? void 0 : rr.sourceHash;
      return (0, pr.useEffect)((() => {
        if (br(!1), Nr(null), void 0 === yr) return;
        let rr = !1;
        return Promise.all([(0, wr.hasUsableWebGpuAdapter)(), (0, hr.h)()]).then((Lr => {
          let [tr, pr] = Lr;
          var sr;
          rr || (Kr(tr), br((null === pr || void 0 === pr || null === (sr = pr.listing) || void 0 === sr ? void 0 : sr.packId) === yr && pr.listing.sourceHash === qr))
        })).catch((Lr => {
          console.error("Failed to check whether this shader pack can be used", Lr), rr || Kr(!1)
        })), () => {
          rr = !0
        }
      }), [yr, qr]), {
        webGpuUsable: sr,
        inUse: Cr,
        busy: kr,
        errorKey: Rr,
        use: () => {
          null !== rr && async function(rr) {
            Sr(!0), Nr(null);
            try {
              const {
                installListedShaderPack: pr
              } = await Promise.all([tr.e(95), tr.e(158), tr.e(162)]).then((() => tr(43275))), sr = await pr({
                packId: rr.packId,
                sourceHash: rr.sourceHash,
                name: rr.name,
                ownerName: rr.ownerName,
                description: rr.description
              });
              if ("failed" === sr.kind) return void Nr(mr[sr.reason]);
              br(!0), vr.c.recordShaderPackDownload(Lr, rr.packId).catch((rr => {
                console.error("Failed to count a shader pack's download", rr)
              })), (0, Xr.i)()
            } catch (pr) {
              console.error("Failed to use the shader pack", pr), Nr("shaderPack:unexpectedError")
            } finally {
              Sr(!1)
            }
          }(rr)
        }
      }
    }

    function Qr(rr) {
      let {
        packUse: Lr
      } = rr;
      const {
        t: tr
      } = (0, xr.z)(), {
        webGpuUsable: pr,
        inUse: sr,
        busy: Kr,
        errorKey: Cr,
        use: br
      } = Lr;
      return (0, Hr.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Hr.jsxs)(Nr.j, {
          disabled: !0 !== pr || sr,
          loading: Kr,
          onClick: br,
          children: [(0, Hr.jsx)(lr.d, {
            name: sr ? "check" : "download"
          }), " ", tr(sr ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), !1 === pr && (0, Hr.jsx)("div", {
          className: "ShaderPackUseNote",
          children: tr((0, Mr.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Cr && (0, Hr.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: tr(Cr)
        })]
      })
    }

    function Vr() {
      var rr;
      const {
        t: Lr
      } = (0, xr.z)(), tr = (0, Rr.useNavigatePreserveSearch)(), {
        packId: Kr
      } = (0, sr.x)(), {
        userContext: Cr,
        isUserContextUpdating: br
      } = (0, Zr.b)(), [yr, Br] = (0, pr.useState)(null), [ar, wr] = (0, pr.useState)(null), [jr, gr] = (0, pr.useState)(0), cr = (0, pr.useRef)(0);

      function lr() {
        var rr;
        null !== (rr = (0, Rr.getPreviousLocation)()) && void 0 !== rr && rr.startsWith(ur.S) ? tr(-1) : tr(ur.S)
      }(0, er.b)(lr), (0, Jr.b)(), (0, pr.useEffect)((() => {
        if (br || void 0 === Kr) return;
        const rr = ++cr.current;
        wr(null), vr.c.getShaderPack(Cr, Kr).then((Lr => {
          cr.current === rr && Br(Lr)
        })).catch((Lr => {
          cr.current === rr && (console.error("Failed to get the shader pack", Lr), Br(null), wr({
            error: Lr
          }))
        }))
      }), [Kr, Cr, br, jr]);
      const fr = () => {
          gr((rr => rr + 1))
        },
        Er = (null === yr || void 0 === yr ? void 0 : yr.packId) === Kr ? yr : null,
        Fr = (0, Jr.m)(),
        ir = Gr(null !== (rr = null === Er || void 0 === Er ? void 0 : Er.live) && void 0 !== rr ? rr : null),
        nr = null !== Er && void 0 !== Er && Er.live ? (0, Hr.jsx)(zr, {
          item: Er.live,
          favourites: Fr,
          packUse: ir
        }) : null;
      return (0, Hr.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Er && (0, Hr.jsx)(qr.c, {
          meta: (0, kr.Z)(Er.name)
        }), (0, Hr.jsx)(Nr.b, {
          onClick: lr,
          children: Lr("shaderPackListing:backToPacks")
        }), null === Er && null === ar && (0, Hr.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Hr.jsx)(Sr.e, {})
        }), null !== ar && (0, Hr.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, ur.v)(ar.error, Lr, "shaderPackListing:loadPackFailed"), (0, Hr.jsx)(Nr.d, {
            onClick: fr,
            children: Lr("general:tryAgain")
          })]
        }), null !== Er && null === ar && (0, Hr.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Hr.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Hr.jsx)("h1", {
              className: "FullyFancyText",
              children: Er.name
            }), nr]
          }), Er.live && (0, Hr.jsx)(or, {
            item: Er.live
          }), Er.live && (0, Hr.jsx)(Ur, {
            item: Er.live,
            ownerPreview: Er.ownerPreview,
            bloxdhubSlug: Er.bloxdhubSlug,
            actions: nr
          }), Er.owner && (0, Hr.jsx)(Yr, {
            details: Er,
            owner: Er.owner,
            onChanged: fr
          })]
        })]
      })
    }

    function zr(rr) {
      let {
        item: Lr,
        favourites: tr,
        packUse: pr
      } = rr;
      const sr = tr.isFavourite(Lr.packId);
      return (0, Hr.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [wr.featureFlags.settings.canUseShaderPacks && (0, Hr.jsx)(Qr, {
          packUse: pr
        }), (0, Hr.jsx)(Nr.t, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            tr.toggle(Lr.packId)
          },
          isLiked: !0 === sr,
          isLoading: null === sr
        })]
      })
    }

    function Ur(rr) {
      let {
        item: Lr,
        ownerPreview: tr,
        bloxdhubSlug: pr,
        actions: sr
      } = rr;
      const {
        t: br
      } = (0, xr.z)(), kr = (0, ar.q)(), Sr = null === pr ? null : (0, Kr.e)(pr);
      return (0, Hr.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Lr.description && (0, Hr.jsx)("p", {
          className: "ShaderPackDescription",
          children: Lr.description
        }), (0, Hr.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== tr || null !== Sr) && (0, Hr.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== tr ? (0, Hr.jsxs)(Hr.Fragment, {
              children: [(0, Hr.jsx)(Br.i, {
                playerSocialPreview: tr,
                showLocation: !1,
                linkToProfile: !0
              }), null !== Sr && (0, Hr.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: Sr,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Hr.jsx)("img", {
                  src: jr,
                  alt: Kr.c
                })
              })]
            }) : (0, Hr.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: Sr,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Kr.c, (0, Hr.jsx)("img", {
                src: jr,
                alt: ""
              })]
            })
          }), ur.w.filter((rr => Lr.features.includes(rr))).map((rr => (0, Hr.jsx)(Rr.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, ur.G)(rr),
            children: br(ur.I[rr])
          }, rr)))]
        }), sr, (0, Hr.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Hr.jsxs)("div", {
            children: [(0, Hr.jsx)("dt", {
              children: br("shaderPackListing:downloads")
            }), (0, Hr.jsx)("dd", {
              children: (0, Cr.M)(Lr.downloads)
            })]
          }), (0, Hr.jsx)(rL, {
            label: br("shaderPackListing:updated"),
            time: Lr.listedUpdatedAt,
            now: kr
          }), (0, Hr.jsx)(rL, {
            label: br("shaderPackListing:created"),
            time: Lr.publishedAt,
            now: kr
          }), null !== Lr.gpuCost && (0, Hr.jsxs)("div", {
            children: [(0, Hr.jsx)("dt", {
              children: br("shaderPackListing:lag")
            }), (0, Hr.jsx)("dd", {
              children: br("shaderPackListing:lagPercent", {
                percent: String((0, ur.O)(Lr.gpuCost))
              })
            })]
          }), (0, Hr.jsxs)("div", {
            children: [(0, Hr.jsx)("dt", {
              children: br("shaderPackListing:size")
            }), (0, Hr.jsx)("dd", {
              children: br("shaderPackListing:sizeValue", {
                kilobytes: String((0, ur.M)(Lr.sourceBytes))
              })
            })]
          }), (0, Hr.jsxs)("div", {
            children: [(0, Hr.jsx)("dt", {
              children: br("shaderPackListing:files")
            }), (0, Hr.jsx)("dd", {
              children: Lr.fileCount
            })]
          })]
        })]
      })
    }

    function rL(rr) {
      let {
        label: Lr,
        time: tr,
        now: pr
      } = rr;
      const {
        t: sr,
        selectedLanguage: Kr
      } = (0, xr.z)(), Cr = new Date(tr);
      let kr = Cr.toLocaleDateString();
      if (pr - tr <= 30 * br.l) {
        const rr = (0, xr.m)(Kr.code, "shaderPackListing:timeAgo");
        kr = sr("shaderPackListing:timeAgo", {
          time: (0, br.mb)(rr, tr, pr)
        })
      }
      return (0, Hr.jsx)(yr.i, {
        tooltipInner: Cr.toLocaleString(),
        children: (0, Hr.jsxs)("div", {
          children: [(0, Hr.jsx)("dt", {
            children: Lr
          }), (0, Hr.jsx)("dd", {
            children: kr
          })]
        })
      })
    }
  },
  6289: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      f: () => Cr
    });
    var pr = tr(72);
    const sr = new WeakMap,
      Kr = rr => {
        var Lr;
        const tr = rr.closest("[data-pad-slider]");
        return tr && null !== (Lr = sr.get(tr)) && void 0 !== Lr ? Lr : null
      },
      Cr = (rr, Lr) => {
        const tr = (0, pr.useRef)(Lr);
        tr.current = Lr, (0, pr.useEffect)((() => {
          if (rr.current) return ((rr, Lr) => (sr.set(rr, Lr), () => {
            sr.get(rr) === Lr && sr.delete(rr)
          }))(rr.current, {
            adjust: rr => {
              tr.current.adjust(rr)
            },
            setFraction: rr => {
              tr.current.setFraction(rr)
            },
            endDrag: () => {
              tr.current.endDrag()
            }
          })
        }), [rr])
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);