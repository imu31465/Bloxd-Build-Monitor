export const id = 195;
export const ids = [195];
export const modules = {
  10170: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => bk,
      f: () => qk,
      g: () => Bk,
      k: () => Sk
    });
    var rk = jk(76),
      Yk = jk(10174),
      Qk = jk(6816),
      wk = jk(1842),
      Tk = jk(5055),
      ck = jk(1383),
      yk = jk.n(ck),
      Uk = jk(21),
      Ak = jk(2194),
      Ck = jk(1828),
      Ek = jk(2375),
      Gk = jk(10164),
      Lk = jk(10195),
      Dk = jk(1413);

    function bk(kk) {
      let {
        label: Rk,
        onClick: jk,
        checked: rk,
        circleInfoText: Yk,
        className: Tk,
        disabled: ck,
        note: Uk
      } = kk;
      return (0, Dk.jsxs)("div", {
        "aria-disabled": ck || void 0,
        "data-pad-focusable": !0,
        className: yk()("SettingBox CheckboxContainer", {
          [Tk]: Tk,
          SettingBoxDisabled: ck
        }),
        onClick: () => {
          ck || jk(!rk)
        },
        children: [(0, Dk.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Dk.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Dk.jsx)(Qk.c, {
              className: "SettingsCheckbox",
              checked: rk,
              disabled: ck,
              onChange: () => {}
            })
          }), (0, Dk.jsxs)("div", {
            className: "CheckboxText",
            children: [Rk, Yk && (0, Dk.jsx)("span", {
              onClick: kk => kk.stopPropagation(),
              children: (0, Dk.jsx)(wk.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Yk
              })
            })]
          })]
        }), Uk && (0, Dk.jsx)("div", {
          className: "SettingNote",
          children: Uk
        })]
      })
    }

    function Bk(kk) {
      let {
        name: Rk,
        onChange: jk,
        min: Yk,
        max: Qk,
        step: Tk,
        initValue: ck,
        circleInfoText: Uk,
        format: Ak,
        formatLabel: Ck = Ak,
        className: Ek,
        padStep: Gk,
        disabled: Lk = !1,
        selectableMax: bk,
        cappedNote: Bk,
        cappedNoteOnPush: Ik = !1,
        note: dk,
        onChangeComplete: Sk,
        labelAction: qk
      } = kk;
      const [nk, Kk] = (0, rk.useState)(ck), ak = (0, rk.useRef)(ck), [pk, zk] = (0, rk.useState)(!1);
      (0, rk.useEffect)((() => {
        ck !== ak.current && zk(!1), ak.current = ck, Kk(ck)
      }), [ck]), (0, rk.useEffect)((() => {
        zk(!1)
      }), [bk]);
      const Fk = void 0 !== bk && bk < Qk,
        Hk = Fk ? {
          "--slider-selectable": (bk - Yk) / (Qk - Yk)
        } : void 0,
        Zk = Fk && Bk && (!Ik || pk) ? Bk : dk,
        tk = (0, Dk.jsxs)("div", {
          className: "SliderText",
          children: [`${Rk}: ${Ck?Ck(nk):nk}`, Uk && (0, Dk.jsx)(wk.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Uk
          })]
        });
      return (0, Dk.jsxs)("div", {
        className: yk()("SettingBox SettingsSliderDiv", {
          [Ek]: Ek,
          SettingBoxDisabled: Lk,
          SliderCapped: Fk
        }),
        style: Hk,
        children: [void 0 === qk && tk, void 0 !== qk && (0, Dk.jsxs)("div", {
          className: "SliderHeader",
          children: [tk, qk]
        }), (0, Dk.jsx)("div", {
          className: "SliderDiv",
          children: (0, Dk.jsx)(lk, {
            value: nk,
            min: Yk,
            max: Qk,
            step: Tk,
            onChange: kk => {
              if (Fk && kk > bk && zk(!0), Fk && kk >= bk && nk === bk) return;
              const Rk = Fk ? Math.min(kk, bk) : kk;
              Fk && Rk < bk && zk(!1), ak.current = Rk, Kk(Rk), jk(Rk)
            },
            onChangeComplete: Sk && (() => {
              Sk(ak.current)
            }),
            format: Ak,
            padStep: Gk,
            disabled: Lk
          })
        }), Zk && (0, Dk.jsx)("div", {
          className: "SettingNote",
          children: Zk
        })]
      })
    }
    const Ik = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function dk(kk) {
      var Rk;
      return (null !== (Rk = String(kk).split(".")[1]) && void 0 !== Rk ? Rk : "").length
    }

    function lk(kk) {
      let {
        value: Rk,
        min: jk,
        max: Qk,
        step: wk,
        onChange: Tk,
        orientation: ck,
        reverse: yk,
        setIsChanging: Uk,
        tooltip: Ak,
        labels: Ck,
        handleLabel: Ek,
        format: bk,
        onChangeStart: Bk,
        onChangeComplete: lk,
        padStep: Sk,
        disabled: qk = !1
      } = kk;
      const nk = (0, rk.useRef)(null),
        Kk = (0, rk.useRef)(null);
      (0, rk.useLayoutEffect)((() => {
        var kk, Rk, jk;
        const rk = null !== (kk = null === (Rk = nk.current) || void 0 === Rk ? void 0 : Rk.querySelector(".rangeslider")) && void 0 !== kk ? kk : null;
        null === rk || void 0 === rk || rk.setAttribute("data-pad-slider", ""), null === rk || void 0 === rk || rk.setAttribute("data-pad-focusable", ""), null === rk || void 0 === rk || null === (jk = rk.querySelector(".rangeslider__handle")) || void 0 === jk || jk.setAttribute("data-pad-slider-handle", ""), Kk.current = rk
      }), []), (0, rk.useLayoutEffect)((() => {
        var kk, Rk;
        qk ? null === (kk = Kk.current) || void 0 === kk || kk.setAttribute("aria-disabled", "true") : null === (Rk = Kk.current) || void 0 === Rk || Rk.removeAttribute("aria-disabled")
      }), [qk]);
      const ak = Math.max(dk(wk), dk(jk)),
        pk = kk => {
          if (kk >= Qk) return Qk;
          if (kk <= jk) return jk;
          const Rk = Number((Math.round((kk - jk) / wk) * wk + jk).toFixed(ak));
          return Math.min(Qk, Math.max(jk, Rk))
        },
        zk = (0, rk.useRef)(lk);
      zk.current = lk, (0, rk.useEffect)((() => {
        const kk = nk.current;
        if (!kk) return;
        const Rk = kk => {
          var Rk;
          Ik.has(kk.key) && (null === (Rk = zk.current) || void 0 === Rk || Rk.call(zk))
        };
        return kk.addEventListener("keyup", Rk), () => {
          kk.removeEventListener("keyup", Rk)
        }
      }), []);
      const Fk = (0, rk.useRef)(null),
        Hk = (0, rk.useRef)((() => {}));
      Hk.current = () => {
        null === Uk || void 0 === Uk || Uk(!1), null === lk || void 0 === lk || lk()
      }, (0, rk.useLayoutEffect)((() => {
        const kk = Fk.current,
          Rk = nk.current;
        let jk = !1;
        const rk = () => {
            kk.state.active && kk.handleEnd()
          },
          Yk = kk => {
            jk = Array.from(kk.touches).some((kk => kk.target instanceof Node && Rk.contains(kk.target))), "touchcancel" !== kk.type || jk || rk()
          },
          Qk = () => {
            jk || document.hasFocus() || rk()
          },
          wk = kk => {
            jk || kk.buttons !== 1 << [0, 2, 1][kk.button] || rk()
          };
        return Rk.addEventListener("touchstart", Yk, !0), Rk.addEventListener("touchend", Yk, !0), Rk.addEventListener("touchcancel", Yk, !0), window.addEventListener("blur", Qk), document.addEventListener("mousedown", wk, !0), () => {
          Rk.removeEventListener("touchstart", Yk, !0), Rk.removeEventListener("touchend", Yk, !0), Rk.removeEventListener("touchcancel", Yk, !0), window.removeEventListener("blur", Qk), document.removeEventListener("mousedown", wk, !0), document.removeEventListener("mousemove", kk.handleDrag), document.removeEventListener("mouseup", kk.handleEnd), kk.state.active && Hk.current()
        }
      }), []);
      const Zk = (0, rk.useRef)(!1);
      return (0, Gk.c)(Kk, {
        adjust: kk => {
          if (qk) return;
          const rk = null !== Sk && void 0 !== Sk ? Sk : Math.max(wk, Math.round((Qk - jk) / 20 / wk) * wk),
            Yk = pk(Rk + kk * rk * (yk ? -1 : 1));
          Yk !== Rk && (null === Bk || void 0 === Bk || Bk(), Tk(Yk), null === lk || void 0 === lk || lk())
        },
        setFraction: kk => {
          if (qk) return;
          const rk = pk(jk + (yk ? 1 - kk : kk) * (Qk - jk));
          rk !== Rk && (Zk.current || (Zk.current = !0, null === Bk || void 0 === Bk || Bk()), Tk(rk))
        },
        endDrag: () => {
          Zk.current && (Zk.current = !1, null === lk || void 0 === lk || lk())
        }
      }), (0, Dk.jsx)("div", {
        ref: nk,
        style: {
          display: "contents"
        },
        ...Lk.d,
        children: (0, Dk.jsx)(Yk.b, {
          ref: Fk,
          value: Rk,
          min: jk,
          max: Qk,
          step: wk,
          onChange: (kk, Rk) => {
            if ("keydown" !== Rk.type) {
              if ("mousemove" === Rk.type && 0 === Rk.buttons) return void Fk.current.handleEnd();
              if (Fk.current.state.limit <= 0) return
            }
            Tk(pk(kk))
          },
          orientation: ck,
          reverse: yk,
          tooltip: Ak,
          labels: Ck,
          handleLabel: Ek,
          format: bk,
          onChangeStart: () => {
            null === Bk || void 0 === Bk || Bk(), null === Uk || void 0 === Uk || Uk(!0)
          },
          onChangeComplete: () => {
            Hk.current()
          }
        })
      })
    }
    async function Sk() {
      const kk = Ck.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Uk.c.get("gameState") || (0, Ak.w)() ? "confirm" : "cancel"
      });
      !0 === await kk.getResult() && (0, Ek.reloadBloxd)()
    }

    function qk(kk) {
      let {
        label: Rk,
        options: jk,
        value: rk,
        onChange: Yk,
        circleInfoText: Qk
      } = kk;
      return (0, Dk.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Dk.jsxs)("div", {
          className: "SliderText",
          children: [Rk, Qk && (0, Dk.jsx)(wk.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Qk
          })]
        }), (0, Dk.jsx)(Tk.c, {
          ariaLabel: Rk,
          options: jk,
          value: rk,
          onChange: Yk
        })]
      })
    }
  },
  10154: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => RR
    });
    var rk = jk(76),
      Yk = jk(2044),
      Qk = jk(7891),
      wk = jk(446),
      Tk = jk(472),
      ck = jk(2069),
      yk = jk(1982),
      Uk = jk(2034),
      Ak = jk(1970),
      Ck = jk(6591),
      Ek = jk(1842),
      Gk = jk(2152),
      Lk = jk(4940),
      Dk = jk(5524),
      bk = jk(7022),
      Bk = jk(1454),
      Ik = jk(2015),
      dk = jk(117),
      lk = jk(1528);
    const Sk = jk.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var qk = jk(1383),
      nk = jk.n(qk),
      Kk = jk(1867),
      ak = jk(1828),
      pk = jk(7887),
      zk = jk(1413);
    const Fk = (0, rk.lazy)((() => Promise.all([jk.e(158), jk.e(110), jk.e(196), jk.e(197), jk.e(165), jk.e(730)]).then((() => jk(10088))).then((kk => ({
      default: kk.ShaderPackPublishForm
    })))));

    function Hk(kk) {
      let {
        details: Rk,
        owner: jk,
        onChanged: Yk
      } = kk;
      const {
        t: wk
      } = (0, lk.D)(), Tk = (0, Uk.useNavigatePreserveSearch)(), {
        userContext: ck
      } = (0, Bk.d)(), [Ck, Ek] = (0, rk.useState)(!1), [Gk, Lk] = (0, rk.useState)(null), [Dk, bk] = (0, rk.useState)(!1), {
        packId: dk,
        name: Sk,
        description: qk,
        live: Hk
      } = Rk;
      async function Zk(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk;
        Ek(!0), Lk(null);
        try {
          await kk(), Rk()
        } catch (jk) {
          console.error("Failed to change a shader pack", jk), Lk((0, pk.D)(jk, wk, "shaderPackListing:ownerActionFailed"))
        } finally {
          Ek(!1)
        }
      }
      const tk = (0, pk.A)(ck);
      return (0, zk.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, zk.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: wk("general:manage")
        }), (0, pk._)(jk, !(null === Hk || void 0 === Hk || !Hk.renderId), Date.now(), wk).map((kk => (0, zk.jsxs)("div", {
          className: nk()("ShaderPackOwnerNotice", {
            Warning: "warning" === kk.tone
          }),
          children: [(0, zk.jsx)(Kk.e, {
            name: "warning" === kk.tone ? "triangle-exclamation" : "circle-info"
          }), (0, zk.jsxs)("div", {
            children: [kk.text, kk.detail && (0, zk.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: kk.detail
            })]
          })]
        }, kk.text))), Rk.ban && (0, zk.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, zk.jsx)(Kk.e, {
            name: "ban"
          }), (0, zk.jsxs)("div", {
            children: ["Banned by ", Rk.ban.byName, " on ", new Date(Rk.ban.at).toLocaleString()]
          })]
        }), Gk && (0, zk.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Gk
        }), (0, zk.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, zk.jsxs)(Ak._, {
            disabled: Ck,
            onClick: () => {
              !async function() {
                const kk = await ak.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Sk,
                  maxLength: Qk.F,
                  submitText: "general:save",
                  validate: kk => kk.trim().length < Qk.I ? wk("shaderPackListing:nameTooShort", {
                    min: String(Qk.I)
                  }) : null
                }).getResult();
                "notificationTornDown" !== kk && "submit" === (null === kk || void 0 === kk ? void 0 : kk.type) && kk.value.trim() !== Sk && await Zk((() => Ik.d.updateShaderPack(ck, {
                  packId: dk,
                  name: kk.value.trim()
                })))
              }()
            },
            children: [(0, zk.jsx)(Kk.e, {
              name: "pen"
            }), " ", wk("shaderPackListing:rename")]
          }), (0, zk.jsxs)(Ak._, {
            disabled: Ck,
            onClick: () => {
              !async function() {
                const kk = await ak.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: qk,
                  maxLength: Qk.x,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== kk && "submit" === (null === kk || void 0 === kk ? void 0 : kk.type) && kk.value.trim() !== qk && await Zk((() => Ik.d.updateShaderPack(ck, {
                  packId: dk,
                  description: kk.value.trim()
                })))
              }()
            },
            children: [(0, zk.jsx)(Kk.e, {
              name: "file-lines"
            }), " ", wk("shaderPackListing:editDescription")]
          }), (0, zk.jsxs)(Ak._, {
            disabled: Ck || jk.isBanned && !jk.listed,
            onClick: () => {
              Zk((() => Ik.d.updateShaderPack(ck, {
                packId: dk,
                listed: !jk.listed
              })))
            },
            children: [(0, zk.jsx)(Kk.e, {
              name: jk.listed ? "eye-slash" : "eye"
            }), " ", wk(jk.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !jk.isBanned && (0, zk.jsxs)(Ak.d, {
            disabled: Ck,
            onClick: () => {
              bk(!Dk)
            },
            children: [(0, zk.jsx)(Kk.e, {
              name: "upload"
            }), " ", wk("shaderPackListing:uploadVersion")]
          }), (0, zk.jsxs)(Ak.V, {
            disabled: Ck || jk.isBanned,
            onClick: () => {
              !async function() {
                !0 === await ak.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await Zk((() => Ik.d.deleteShaderPack(ck, dk)), (() => {
                  Tk(`${pk.X}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, zk.jsx)(Kk.e, {
              name: "trash-can"
            }), " ", wk("general:delete")]
          }), tk && (0, zk.jsxs)(Ak.V, {
            disabled: Ck,
            onClick: () => {
              Zk((() => Ik.d.setShaderPackBanned(ck, dk, !jk.isBanned)))
            },
            children: [(0, zk.jsx)(Kk.e, {
              name: jk.isBanned ? "circle-check" : "ban"
            }), " ", jk.isBanned ? "Unban" : "Ban"]
          })]
        }), Dk && (0, zk.jsx)(rk.Suspense, {
          fallback: (0, zk.jsx)(yk.c, {}),
          children: (0, zk.jsx)(Fk, {
            existing: {
              packId: dk,
              name: Sk,
              description: qk
            },
            onPublished: () => {
              bk(!1), Yk()
            }
          })
        })]
      })
    }
    var Zk = jk(94),
      tk = jk(2567),
      Xk = jk(1618),
      xk = jk(10164),
      Jk = jk(1543),
      Nk = jk(10068),
      vk = jk(10064),
      fk = jk(10078),
      ik = jk(1606);

    function Vk(kk) {
      let {
        item: Rk
      } = kk;
      const {
        t: jk
      } = (0, lk.D)(), [Yk] = (0, Nk.k)(), [wk, Tk] = (0, rk.useState)(Yk), [ck, yk] = (0, rk.useState)(!1), [Uk, Ak] = (0, rk.useState)(!1), {
        s3Url: Ck
      } = Jk.clientSideServerUrls, {
        width: Ek,
        height: Gk
      } = Qk.y.large, Lk = (0, Qk.C)(Ck, Rk, wk, "large"), {
        renderVersion: Dk
      } = Rk;
      return (0, zk.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, zk.jsx)(fk.c, {
          selected: wk,
          onSelect: kk => {
            Tk(kk), yk(!1)
          },
          imageUrl: kk => (0, Qk.C)(Ck, Rk, kk, "thumb")
        }), (0, zk.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!ck && (0, zk.jsxs)(ik.b, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Dk ? void 0 : jk("shaderPackListing:fullSize"),
            disabled: null === Dk,
            onClick: () => {
              Ak(!0)
            },
            children: [(0, zk.jsx)("img", {
              src: Lk,
              width: Ek,
              height: Gk,
              alt: jk(pk.eb[wk]),
              draggable: !1
            }), (0, zk.jsx)(vk.d, {
              item: Rk
            })]
          }), !ck && null !== Dk && (0, zk.jsxs)(mk, {
            side: "Right",
            onClick: () => {
              yk(!0)
            },
            children: [(0, zk.jsx)(Kk.e, {
              name: "arrows-left-right"
            }), " ", jk("shaderPackListing:compare")]
          }), ck && null !== Dk && (0, zk.jsx)(Pk, {
            item: Rk,
            packUrl: Lk,
            baselineUrl: (0, Qk.t)(Ck, Dk, wk, "large")
          }), ck && (0, zk.jsx)(mk, {
            side: "Left",
            onClick: () => {
              yk(!1)
            },
            children: jk("shaderPackListing:withPack")
          }), ck && (0, zk.jsx)(mk, {
            side: "Right",
            onClick: () => {
              yk(!1)
            },
            children: jk("shaderPackListing:withoutPack")
          })]
        }), Uk && (0, zk.jsx)(sk, {
          fullUrl: (0, Qk.C)(Ck, Rk, wk, "full"),
          largeUrl: Lk,
          alt: jk(pk.eb[wk]),
          onClose: () => {
            Ak(!1)
          }
        })]
      })
    }

    function sk(kk) {
      let {
        fullUrl: Rk,
        largeUrl: jk,
        alt: Yk,
        onClose: Qk
      } = kk;
      const wk = (0, rk.useRef)(null);
      return (0, Xk.y)("popup", wk, Qk), (0, rk.useEffect)((() => {
        function kk(kk) {
          "Escape" === kk.key && (kk.stopPropagation(), Qk())
        }
        return window.addEventListener("keydown", kk, !0), () => {
          window.removeEventListener("keydown", kk, !0)
        }
      }), [Qk]), (0, Zk.createPortal)((0, zk.jsxs)("div", {
        ref: wk,
        className: "ShaderPackFullSize",
        onClick: Qk,
        children: [(0, zk.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Rk,
          alt: Yk,
          draggable: !1,
          style: {
            backgroundImage: `url(${jk})`
          }
        }), (0, zk.jsx)(Ak.f, {
          className: "ShaderPackFullSizeClose",
          onClick: Qk
        })]
      }), document.body)
    }
    const uk = 5;

    function Pk(kk) {
      let {
        item: Rk,
        packUrl: jk,
        baselineUrl: Yk
      } = kk;
      const {
        t: wk
      } = (0, lk.D)(), [Tk, ck] = (0, rk.useState)(50), yk = (0, rk.useRef)(!1), Uk = (0, rk.useRef)(null), {
        width: Ak,
        height: Ck
      } = Qk.y.large;

      function Ek(kk) {
        ck((Rk => (0, tk.e)(Rk + kk, 0, 100)))
      }

      function Gk(kk) {
        const Rk = kk.currentTarget.getBoundingClientRect();
        ck((0, tk.e)((kk.clientX - Rk.left) / Rk.width * 100, 0, 100))
      }
      return (0, xk.c)(Uk, {
        adjust: kk => {
          Ek(kk * uk)
        },
        setFraction: kk => {
          ck(100 * kk)
        },
        endDrag: () => {}
      }), (0, zk.jsxs)(ik.b, {
        level: 3,
        surface: "raised",
        ref: Uk,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": wk("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Tk),
        style: {
          "--split": `${Tk}%`
        },
        onKeyDown: function(kk) {
          const Rk = "ArrowLeft" === kk.key ? -uk : "ArrowRight" === kk.key ? uk : 0;
          0 !== Rk && (kk.preventDefault(), Ek(Rk))
        },
        onPointerDown: kk => {
          yk.current = !0, kk.currentTarget.setPointerCapture(kk.pointerId), Gk(kk)
        },
        onPointerMove: kk => {
          yk.current && Gk(kk)
        },
        onPointerUp: () => {
          yk.current = !1
        },
        onPointerCancel: () => {
          yk.current = !1
        },
        children: [(0, zk.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: Yk,
          width: Ak,
          height: Ck,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${jk})`
          }
        }), (0, zk.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, zk.jsx)("img", {
          className: "ShaderPackComparePack",
          src: jk,
          width: Ak,
          height: Ck,
          alt: "",
          draggable: !1
        }), (0, zk.jsx)(vk.d, {
          item: Rk,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function mk(kk) {
      let {
        side: Rk,
        onClick: jk,
        children: rk
      } = kk;
      return (0, zk.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Rk}`,
        onClick: jk,
        children: (0, zk.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: rk
        })
      })
    }
    var hk = jk(10170),
      gk = jk(1032),
      ek = jk(1096),
      Wk = jk(5775);
    const Ok = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Mk(kk) {
      const {
        userContext: Rk
      } = (0, Bk.d)(), [Yk, Qk] = (0, rk.useState)(null), [wk, Tk] = (0, rk.useState)(!1), [ck, yk] = (0, rk.useState)(!1), [Uk, Ak] = (0, rk.useState)(null), Ck = null === kk || void 0 === kk ? void 0 : kk.packId, Ek = null === kk || void 0 === kk ? void 0 : kk.sourceHash;
      return (0, rk.useEffect)((() => {
        if (Tk(!1), Ak(null), void 0 === Ck) return;
        let kk = !1;
        return Promise.all([(0, dk.hasUsableWebGpuAdapter)(), (0, Wk.h)()]).then((Rk => {
          let [jk, rk] = Rk;
          var Yk;
          kk || (Qk(jk), Tk((null === rk || void 0 === rk || null === (Yk = rk.listing) || void 0 === Yk ? void 0 : Yk.packId) === Ck && rk.listing.sourceHash === Ek))
        })).catch((Rk => {
          console.error("Failed to check whether this shader pack can be used", Rk), kk || Qk(!1)
        })), () => {
          kk = !0
        }
      }), [Ck, Ek]), {
        webGpuUsable: Yk,
        inUse: wk,
        busy: ck,
        errorKey: Uk,
        use: () => {
          null !== kk && async function(kk) {
            yk(!0), Ak(null);
            try {
              const {
                installListedShaderPack: rk
              } = await Promise.all([jk.e(110), jk.e(196), jk.e(197), jk.e(203)]).then((() => jk(43802))), Yk = await rk({
                packId: kk.packId,
                sourceHash: kk.sourceHash,
                name: kk.name,
                ownerName: kk.ownerName,
                description: kk.description
              });
              if ("failed" === Yk.kind) return void Ak(Ok[Yk.reason]);
              Tk(!0), Ik.d.recordShaderPackDownload(Rk, kk.packId).catch((kk => {
                console.error("Failed to count a shader pack's download", kk)
              })), (0, hk.k)()
            } catch (rk) {
              console.error("Failed to use the shader pack", rk), Ak("shaderPack:unexpectedError")
            } finally {
              yk(!1)
            }
          }(kk)
        }
      }
    }

    function kR(kk) {
      let {
        packUse: Rk
      } = kk;
      const {
        t: jk
      } = (0, lk.D)(), {
        webGpuUsable: rk,
        inUse: Yk,
        busy: Qk,
        errorKey: wk,
        use: Tk
      } = Rk, ck = (0, ek.b)(), yk = Yk && !ck;
      return (0, zk.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, zk.jsxs)(Ak.j, {
          disabled: !0 !== rk || Yk || ck,
          loading: Qk,
          onClick: Tk,
          children: [(0, zk.jsx)(Kk.e, {
            name: yk ? "check" : "download"
          }), " ", jk(yk ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), ck && (0, zk.jsx)("div", {
          className: "ShaderPackUseNote",
          children: jk("shaderPack:pausedOnIos")
        }), !ck && !1 === rk && (0, zk.jsx)("div", {
          className: "ShaderPackUseNote",
          children: jk((0, gk.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), wk && (0, zk.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: jk(wk)
        })]
      })
    }

    function RR() {
      var kk;
      const {
        t: Rk
      } = (0, lk.D)(), jk = (0, Uk.useNavigatePreserveSearch)(), {
        packId: Qk
      } = (0, Yk.E)(), {
        userContext: wk,
        isUserContextUpdating: Tk
      } = (0, Bk.d)(), [Ek, Lk] = (0, rk.useState)(null), [Dk, dk] = (0, rk.useState)(null), [Sk, qk] = (0, rk.useState)(0), nk = (0, rk.useRef)(0);

      function Kk() {
        var kk;
        null !== (kk = (0, Uk.getPreviousLocation)()) && void 0 !== kk && kk.startsWith(pk.X) ? jk(-1) : jk(pk.X)
      }(0, bk.e)(Kk), (0, Nk.e)(), (0, rk.useEffect)((() => {
        if (Tk || void 0 === Qk) return;
        const kk = ++nk.current;
        dk(null), Ik.d.getShaderPack(wk, Qk).then((Rk => {
          nk.current === kk && Lk(Rk)
        })).catch((Rk => {
          nk.current === kk && (console.error("Failed to get the shader pack", Rk), Lk(null), dk({
            error: Rk
          }))
        }))
      }), [Qk, wk, Tk, Sk]);
      const ak = () => {
          qk((kk => kk + 1))
        },
        Fk = (null === Ek || void 0 === Ek ? void 0 : Ek.packId) === Qk ? Ek : null,
        Zk = (0, Nk.n)(),
        tk = Mk(null !== (kk = null === Fk || void 0 === Fk ? void 0 : Fk.live) && void 0 !== kk ? kk : null),
        Xk = null !== Fk && void 0 !== Fk && Fk.live ? (0, zk.jsx)(jR, {
          item: Fk.live,
          favourites: Zk,
          packUse: tk
        }) : null;
      return (0, zk.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Fk && (0, zk.jsx)(Gk.c, {
          meta: (0, ck.Z)(Fk.name)
        }), (0, zk.jsx)(Ck.b, {
          onClick: Kk,
          children: Rk("shaderPackListing:backToPacks")
        }), null === Fk && null === Dk && (0, zk.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, zk.jsx)(yk.c, {})
        }), null !== Dk && (0, zk.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, pk.D)(Dk.error, Rk, "shaderPackListing:loadPackFailed"), (0, zk.jsx)(Ak.d, {
            onClick: ak,
            children: Rk("general:tryAgain")
          })]
        }), null !== Fk && null === Dk && (0, zk.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, zk.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, zk.jsx)("h1", {
              className: "FullyFancyText",
              children: Fk.name
            }), Xk]
          }), Fk.live && (0, zk.jsx)(Vk, {
            item: Fk.live
          }), Fk.live && (0, zk.jsx)(rR, {
            item: Fk.live,
            ownerPreview: Fk.ownerPreview,
            bloxdhubSlug: Fk.bloxdhubSlug,
            actions: Xk
          }), Fk.owner && (0, zk.jsx)(Hk, {
            details: Fk,
            owner: Fk.owner,
            onChanged: ak
          })]
        })]
      })
    }

    function jR(kk) {
      let {
        item: Rk,
        favourites: jk,
        packUse: rk
      } = kk;
      const Yk = jk.isFavourite(Rk.packId);
      return (0, zk.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [dk.featureFlags.settings.canUseShaderPacks && (0, zk.jsx)(kR, {
          packUse: rk
        }), (0, zk.jsx)(Ak.x, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            jk.toggle(Rk.packId)
          },
          isLiked: !0 === Yk,
          isLoading: null === Yk
        })]
      })
    }

    function rR(kk) {
      let {
        item: Rk,
        ownerPreview: jk,
        bloxdhubSlug: rk,
        actions: Yk
      } = kk;
      const {
        t: Tk
      } = (0, lk.D)(), ck = (0, Dk.n)(), yk = null === rk ? null : (0, Qk.g)(rk);
      return (0, zk.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Rk.description && (0, zk.jsx)("p", {
          className: "ShaderPackDescription",
          children: Rk.description
        }), (0, zk.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== jk || null !== yk) && (0, zk.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== jk ? (0, zk.jsxs)(zk.Fragment, {
              children: [(0, zk.jsx)(Lk.e, {
                playerSocialPreview: jk,
                showLocation: !1,
                linkToProfile: !0
              }), null !== yk && (0, zk.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: yk,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, zk.jsx)("img", {
                  src: Sk,
                  alt: Qk.c
                })
              })]
            }) : (0, zk.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: yk,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Qk.c, (0, zk.jsx)("img", {
                src: Sk,
                alt: ""
              })]
            })
          }), pk.E.filter((kk => Rk.features.includes(kk))).map((kk => (0, zk.jsx)(Uk.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, pk.N)(kk),
            children: Tk(pk.R[kk])
          }, kk)))]
        }), Yk, (0, zk.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, zk.jsxs)("div", {
            children: [(0, zk.jsx)("dt", {
              children: Tk("shaderPackListing:downloads")
            }), (0, zk.jsx)("dd", {
              children: (0, wk.N)(Rk.downloads)
            })]
          }), (0, zk.jsx)(YR, {
            label: Tk("shaderPackListing:updated"),
            time: Rk.listedUpdatedAt,
            now: ck
          }), (0, zk.jsx)(YR, {
            label: Tk("shaderPackListing:created"),
            time: Rk.publishedAt,
            now: ck
          }), null !== Rk.gpuCost && (0, zk.jsxs)("div", {
            children: [(0, zk.jsx)("dt", {
              children: Tk("shaderPackListing:lag")
            }), (0, zk.jsx)("dd", {
              children: Tk("shaderPackListing:lagPercent", {
                percent: String((0, pk.W)(Rk.gpuCost))
              })
            })]
          }), (0, zk.jsxs)("div", {
            children: [(0, zk.jsx)("dt", {
              children: Tk("shaderPackListing:size")
            }), (0, zk.jsx)("dd", {
              children: Tk("shaderPackListing:sizeValue", {
                kilobytes: String((0, pk.U)(Rk.sourceBytes))
              })
            })]
          }), (0, zk.jsxs)("div", {
            children: [(0, zk.jsx)("dt", {
              children: Tk("shaderPackListing:files")
            }), (0, zk.jsx)("dd", {
              children: Rk.fileCount
            })]
          })]
        })]
      })
    }

    function YR(kk) {
      let {
        label: Rk,
        time: jk,
        now: rk
      } = kk;
      const {
        t: Yk,
        selectedLanguage: Qk
      } = (0, lk.D)(), wk = new Date(jk);
      let ck = wk.toLocaleDateString();
      if (rk - jk <= 30 * Tk.m) {
        const kk = (0, lk.n)(Qk.code, "shaderPackListing:timeAgo");
        ck = Yk("shaderPackListing:timeAgo", {
          time: (0, Tk.ab)(kk, jk, rk)
        })
      }
      return (0, zk.jsx)(Ek.c, {
        tooltipInner: wk.toLocaleString(),
        children: (0, zk.jsxs)("div", {
          children: [(0, zk.jsx)("dt", {
            children: Rk
          }), (0, zk.jsx)("dd", {
            children: ck
          })]
        })
      })
    }
  },
  10064: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1528),
      wk = jk(1413);

    function Tk(kk) {
      let {
        item: Rk,
        className: jk
      } = kk;
      const {
        t: rk
      } = (0, Qk.D)();
      return null === Rk.renderId || Rk.previewsOutdated ? (0, wk.jsx)("div", {
        className: Yk()("ShaderPackPreviewsNotice", jk),
        children: (0, wk.jsx)("span", {
          children: rk(null === Rk.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10078: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(7891),
      wk = jk(1528),
      Tk = jk(7887),
      ck = jk(1413);

    function yk(kk) {
      let {
        selected: Rk,
        onSelect: jk,
        imageUrl: rk
      } = kk;
      const {
        t: yk
      } = (0, wk.D)();
      return (0, ck.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Qk.L.map((kk => {
          const Qk = rk(kk);
          return (0, ck.jsxs)("button", {
            type: "button",
            "aria-pressed": kk === Rk,
            className: Yk()("ShaderPackViewOption", {
              Selected: kk === Rk
            }),
            onClick: () => {
              jk(kk)
            },
            children: [null !== Qk && (0, ck.jsx)("img", {
              src: Qk,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, ck.jsx)("span", {
              className: "SmallTextBold",
              children: yk(Tk.eb[kk])
            })]
          }, kk)
        }))
      })
    }
  },
  10195: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      f: () => Ak
    });
    var rk = jk(76);
    const Yk = "data-tab-swipe-ignore",
      Qk = {
        [Yk]: ""
      },
      wk = 60,
      Tk = 2.5,
      ck = 700,
      yk = 24,
      Uk = `input, textarea, select, [contenteditable], [${Yk}]`;

    function Ak(kk, Rk, jk) {
      const Yk = (0, rk.useRef)(jk);
      Yk.current = jk, (0, rk.useEffect)((() => {
        const jk = kk.current;
        if (!Rk || null === jk) return;
        let rk = null;
        const Qk = kk => {
            rk = null;
            const Rk = kk.touches[0];
            1 !== kk.touches.length || !(kk.target instanceof Element) || Rk.clientX < yk || Rk.clientX > window.innerWidth - yk || null !== kk.target.closest(Uk) || (rk = {
              x: Rk.clientX,
              y: Rk.clientY,
              time: kk.timeStamp,
              target: kk.target
            })
          },
          Ak = kk => {
            const Rk = rk;
            if (rk = null, null === Rk || kk.touches.length > 0 || kk.timeStamp - Rk.time > ck) return;
            const Qk = kk.changedTouches[0],
              yk = Qk.clientX - Rk.x,
              Uk = Qk.clientY - Rk.y;
            Math.abs(yk) >= wk && Math.abs(yk) >= Tk * Math.abs(Uk) && ! function(kk, Rk) {
              for (let jk = kk; null !== jk && jk !== Rk; jk = jk.parentElement)
                if (jk.scrollWidth > jk.clientWidth + 1) {
                  const kk = getComputedStyle(jk).overflowX;
                  if ("auto" === kk || "scroll" === kk) return !0
                } return !1
            }(Rk.target, jk) && Yk.current(yk < 0 ? 1 : -1)
          },
          Ck = () => {
            rk = null
          };
        return jk.addEventListener("touchstart", Qk, {
          passive: !0
        }), jk.addEventListener("touchend", Ak, {
          passive: !0
        }), jk.addEventListener("touchcancel", Ck, {
          passive: !0
        }), () => {
          jk.removeEventListener("touchstart", Qk), jk.removeEventListener("touchend", Ak), jk.removeEventListener("touchcancel", Ck)
        }
      }), [kk, Rk])
    }
  },
  10164: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      c: () => wk
    });
    var rk = jk(76);
    const Yk = new WeakMap,
      Qk = kk => {
        var Rk;
        const jk = kk.closest("[data-pad-slider]");
        return jk && null !== (Rk = Yk.get(jk)) && void 0 !== Rk ? Rk : null
      },
      wk = (kk, Rk) => {
        const jk = (0, rk.useRef)(Rk);
        jk.current = Rk, (0, rk.useEffect)((() => {
          if (kk.current) return ((kk, Rk) => (Yk.set(kk, Rk), () => {
            Yk.get(kk) === Rk && Yk.delete(kk)
          }))(kk.current, {
            adjust: kk => {
              jk.current.adjust(kk)
            },
            setFraction: kk => {
              jk.current.setFraction(kk)
            },
            endDrag: () => {
              jk.current.endDrag()
            }
          })
        }), [kk])
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);