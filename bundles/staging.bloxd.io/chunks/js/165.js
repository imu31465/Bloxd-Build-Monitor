export const id = 165;
export const ids = [165];
export const modules = {
  8117: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe,
      e: () => se
    });
    var Me = Ne(64),
      qe = Ne(1974),
      ye = Ne(1535),
      Ye = Ne(99),
      te = Ne(6143),
      le = Ne(1411);

    function se() {
      return !(0, Ye.isMobile)()
    }

    function Qe(ee) {
      let {
        disabled: Pe,
        openFolderPicker: Ne,
        onFiles: Ye
      } = ee;
      const {
        t: Qe
      } = (0, ye.D)(), xe = (0, Me.useRef)(null);
      return (0, le.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, le.jsx)("input", {
          ref: xe,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ee) {
            const Pe = Array.from(ee.target.files);
            ee.target.value = "", Ye(Pe)
          }
        }), se() && (0, le.jsx)(qe.e, {
          disabled: Pe,
          onClick: Ne,
          children: Qe("general:chooseFolder")
        }), (0, le.jsx)(qe.e, {
          disabled: Pe,
          onClick: () => {
            (0, te.g)(xe.current)
          },
          children: Qe("general:chooseZip")
        })]
      })
    }
  },
  10203: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      h: () => le
    });
    var Me = Ne(1874),
      qe = Ne(8114),
      ye = Ne(1411);
    const Ye = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function te(ee) {
      let {
        diagnostics: Pe,
        more: Ne = 0,
        t: Me
      } = ee;
      return (0, ye.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Pe.map(((ee, Pe) => {
          const Ne = (0, qe.f)(ee),
            te = function(ee, Pe) {
              const Ne = (0, qe.b)(null !== ee && void 0 !== ee ? ee : []);
              if (0 === Ne.length) return null;
              return Ne.map((ee => ee.map((ee => Pe(Ye[ee]))).join(", "))).join("; ")
            }(ee.variants, Me);
          return (0, ye.jsxs)("li", {
            children: [Ne && (0, ye.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Ne
            }), ee.message, te && (0, ye.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Me("shaderPack:onlyIn", {
                variants: te
              })
            })]
          }, Pe)
        })), Ne > 0 && (0, ye.jsx)("li", {
          children: Me("shaderPack:moreErrors", {
            count: String(Ne)
          })
        })]
      })
    }

    function le(ee) {
      let {
        className: Pe,
        label: Ne,
        diagnostics: qe,
        t: Ye
      } = ee;
      return 0 === qe.length ? null : (0, ye.jsxs)(ye.Fragment, {
        children: [(0, ye.jsxs)("div", {
          className: Pe,
          children: [(0, ye.jsx)(Me.b, {
            name: "triangle-exclamation"
          }), " ", Ye(Ne)]
        }), (0, ye.jsx)(te, {
          diagnostics: qe,
          t: Ye
        })]
      })
    }
  },
  10210: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => he,
      g: () => ue
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(8062),
      te = Ne(1982),
      le = Ne(1874),
      se = Ne(1535),
      Qe = Ne(10212),
      xe = Ne(6202),
      Re = Ne(8114),
      Le = Ne(8117),
      me = Ne(1411);

    function he(ee) {
      let {
        busy: Pe,
        disabled: Ne,
        onFiles: Me,
        footer: qe
      } = ee;
      const {
        t: Qe
      } = (0, se.D)(), {
        getRootProps: xe,
        getInputProps: Re,
        isDragActive: he,
        open: ue
      } = (0, Ye.e)({
        onDrop: Me,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ne
      });
      return (0, me.jsxs)("div", {
        ...xe({
          className: ye()("ShaderPackDropZone", {
            ActiveDrag: he,
            Disabled: Ne
          })
        }),
        children: [(0, me.jsx)("input", {
          ...Re({
            webkitdirectory: "true"
          })
        }), (0, me.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [Pe && (0, me.jsx)(te.b, {}), !Pe && (0, me.jsxs)(me.Fragment, {
            children: [(0, me.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, me.jsx)(le.b, {
                name: "up-from-bracket"
              })
            }), (0, me.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Qe((0, Le.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, me.jsx)(Le.c, {
              disabled: Ne,
              openFolderPicker: ue,
              onFiles: Me
            })]
          })]
        }), qe && (0, me.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: ee => {
            ee.preventDefault()
          },
          children: qe
        })]
      })
    }

    function ue(ee) {
      const {
        t: Pe
      } = (0, se.D)(), [Ne, qe] = (0, Me.useState)(!1), [ye, Ye] = (0, Me.useState)(null), te = (0, Me.useRef)(!1);
      return {
        loading: Ne,
        error: ye,
        setError: Ye,
        onFiles: async function(Ne) {
          if (!te.current) {
            te.current = !0, qe(!0), Ye(null);
            try {
              await ee(await (0, Qe.e)(Ne))
            } catch (Me) {
              Me instanceof xe.d ? Ye((0, Re.i)(Pe, Me.translationKey, Me.params)) : (console.error("Failed to load the shader pack", Me), Ye(Pe("shaderPack:unexpectedError")))
            } finally {
              te.current = !1, qe(!1)
            }
          }
        }
      }
    }
  },
  8114: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      f: () => Ye,
      i: () => ye
    });
    var Me = Ne(5808);
    const qe = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];

    function ye(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Me = {};
      for (const qe in Ne) Me[qe] = `\0${qe}\0`;
      return ee(Pe, Me).replace(/\0(\w+)\0/g, ((ee, Pe) => Ne[Pe]))
    }

    function Ye(ee) {
      return null === ee.file ? null : ee.line > 0 ? `${ee.file}:${ee.line}` : ee.file
    }

    function te(ee) {
      const Pe = new Map(ee.map((ee => [le(ee).join("."), ee])));
      if (0 === Pe.size) return [];
      const Ne = Qe([...Pe.values()]);
      return 0 === Ne[0].length ? [] : Ne
    }

    function le(ee) {
      return qe.map((Pe => Pe(ee)))
    }
    const se = qe.map((ee => new Set(Me.g.map(ee)).size));

    function Qe(ee) {
      const Pe = qe.map((Pe => new Set(ee.map(Pe)))),
        Ne = Pe.reduce(((ee, Pe) => ee * Pe.size), 1),
        Me = Pe.every(((ee, Pe) => 1 === ee.size || ee.size === se[Pe]));
      if (Ne === ee.length && Me) return [qe.filter(((ee, Ne) => 1 === Pe[Ne].size)).map((Pe => Pe(ee[0])))];
      let ye = null;
      for (let Ye = 0; Ye < qe.length; Ye++) {
        if (1 === Pe[Ye].size) continue;
        const Ne = xe(ee, qe[Ye]).flatMap(Qe);
        (null === ye || Ne.length < ye.length) && (ye = Ne)
      }
      return ye
    }

    function xe(ee, Pe) {
      const Ne = new Map;
      for (const qe of ee) {
        var Me;
        const ee = Pe(qe);
        Ne.set(ee, [...null !== (Me = Ne.get(ee)) && void 0 !== Me ? Me : [], qe])
      }
      return [...Ne.values()]
    }
  },
  10263: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re
    });
    var Me = Ne(64),
      qe = Ne(7942),
      ye = Ne(1535),
      Ye = Ne(7938),
      te = Ne(1411);
    const le = "\ue000",
      se = "\ue001",
      Qe = new RegExp(`([${le}${se}])`);

    function xe(ee) {
      let {
        href: Pe,
        text: Ne
      } = ee;
      return (0, te.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: Pe,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Ne
      })
    }

    function Re(ee) {
      let {
        className: Pe
      } = ee;
      const {
        t: Ne
      } = (0, ye.D)(), Re = Ne("shaderPackListing:bloxdhubHelp", {
        site: le,
        docs: se
      }).split(Qe);
      return (0, te.jsx)("p", {
        className: Pe,
        children: Re.map(((ee, Pe) => ee === le ? (0, te.jsx)(xe, {
          href: qe.j,
          text: qe.e
        }, Pe) : ee === se ? (0, te.jsx)(xe, {
          href: Ye.b,
          text: Ne("shaderPackListing:docsLinkText")
        }, Pe) : (0, te.jsx)(Me.Fragment, {
          children: ee
        }, Pe)))
      })
    }
  },
  10195: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      ShaderPackPublishForm: () => Ve
    });
    var Me = Ne(64),
      qe = Ne(7942),
      ye = Ne(420),
      Ye = Ne(5816),
      te = Ne(1874),
      le = Ne(1974),
      se = Ne(2327),
      Qe = Ne(1458),
      xe = Ne(10203),
      Re = Ne(10210),
      Le = Ne(2006),
      me = Ne(1535),
      he = Ne(10217),
      ue = Ne(10244),
      He = Ne(7938),
      Xe = Ne(10263),
      de = Ne(1411);

    function Ve(ee) {
      var Pe, Ne, xe;
      let {
        existing: Ve,
        onPublished: Se
      } = ee;
      const {
        t: Ze
      } = (0, me.D)(), {
        userContext: je,
        isUserContextUpdating: Ke
      } = (0, Qe.d)(), [ze, We] = (0, Me.useState)(null), [ke, De] = (0, Me.useState)(0), [Je, ve] = (0, Me.useState)(null !== (Pe = null === Ve || void 0 === Ve ? void 0 : Ve.name) && void 0 !== Pe ? Pe : ""), pe = (0, Me.useRef)(Je), Ae = (0, Me.useRef)(""), ne = ee => {
        pe.current = ee, ve(ee)
      }, [Ue, we] = (0, Me.useState)(null !== (Ne = null === Ve || void 0 === Ve ? void 0 : Ve.description) && void 0 !== Ne ? Ne : ""), Ee = (0, Me.useRef)(Ue), Te = (0, Me.useRef)(""), oe = ee => {
        Ee.current = ee, we(ee)
      }, [ge, Ge] = (0, Me.useState)(!1), {
        loading: re,
        error: Be,
        setError: Ce,
        onFiles: fe
      } = (0, Re.g)((async ee => {
        const Pe = await (0, he.loadPageShaderPackCompiler)();
        if (!Pe) return void Ce(Ze("shaderPack:compilerUnavailable"));
        const Ne = await (0, ue.l)(Pe, ee.files);
        if (We({
            pack: ee,
            validation: Ne,
            sourceBytes: (0, Ye.y)(ee.files)
          }), !Ve) {
          var Me;
          if ("" !== pe.current.trim() && pe.current !== Ae.current || (Ae.current = (0, qe.S)(ee.manifest.name.trim(), qe.E), ne(Ae.current)), "" === Ee.current.trim() || Ee.current === Te.current) Te.current = (0, qe.S)((null !== (Me = ee.manifest.description) && void 0 !== Me ? Me : "").trim(), qe.u), oe(Te.current);
          De((ee => ee + 1))
        }
      })), Ie = !Ke && !je.isLoggedIn() && !ye.c.offlineMode, ie = Je.trim(), Oe = ie.length < qe.F, ce = null !== ze && !1 !== (null === (xe = ze.validation) || void 0 === xe ? void 0 : xe.ok) && !re && !Oe && !Ie && !Ke;
      return (0, de.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, de.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Ve ? Ze("shaderPackListing:uploadIntro", {
            minutes: String(qe.L / 6e4)
          }) : Ze("shaderPackListing:publishIntro")
        }), (0, de.jsx)(Xe.c, {
          className: "ShaderPackPublishIntro"
        }), Ie && (0, de.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Ze("shaderPackListing:publishNeedsLogin")
        }), (0, de.jsx)(Re.c, {
          busy: re,
          disabled: re || ge,
          onFiles: ee => {
            We(null), fe(ee)
          }
        }), ze && (0, de.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, de.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: ze.pack.manifest.name
          }), (0, de.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Ze("shaderPackListing:sizeValue", {
              kilobytes: String((0, He.S)(ze.sourceBytes))
            }), " \xb7", " ", Ze("shaderPackListing:filesValue", {
              files: String(ze.pack.files.length)
            })]
          }), (0, de.jsx)(Fe, {
            picked: ze
          })]
        }), !Ve && (0, de.jsxs)(de.Fragment, {
          children: [(0, de.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, de.jsx)("span", {
              children: Ze("general:name")
            }), (0, de.jsx)(se.b, {
              className: "ShaderPackPublishInput",
              defaultValue: Je,
              maxLength: qe.E,
              onValueChange: ne
            }, ke), ze && Oe && (0, de.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Ze("shaderPackListing:nameTooShort", {
                min: String(qe.F)
              })
            })]
          }), (0, de.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, de.jsx)("span", {
              children: Ze("general:description")
            }), (0, de.jsx)(se.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Ue,
              maxLength: qe.u,
              onValueChange: oe,
              useTextarea: !0
            }, ke)]
          })]
        }), Be && (0, de.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Be
        }), (0, de.jsxs)(le.m, {
          className: "ShaderPackPublishButton",
          disabled: !ce,
          loading: ge,
          onClick: () => {
            !async function() {
              var ee;
              if (!ze) return;
              const {
                name: Pe,
                description: Ne
              } = null !== Ve && void 0 !== Ve ? Ve : {
                name: ie,
                description: Ue.trim()
              }, Me = {
                packId: null !== (ee = null === Ve || void 0 === Ve ? void 0 : Ve.packId) && void 0 !== ee ? ee : null,
                name: Pe,
                description: Ne,
                apiVersion: ze.pack.manifest.apiVersion,
                files: (0, Ye.v)(ze.pack.files),
                keepCircleShadows: !0 === ze.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Me)).byteLength > 1024 * qe.R) Ce(Ze("shaderPackListing:publishTooBig", {
                kilobytes: String(qe.R)
              }));
              else {
                Ge(!0), Ce(null);
                try {
                  Se(await Le.c.publishShaderPack(je, Me))
                } catch (ye) {
                  console.error("Failed to publish the shader pack", ye), Ce((0, He.C)(ye, Ze, "shaderPackListing:publishFailed"))
                } finally {
                  Ge(!1)
                }
              }
            }()
          },
          children: [(0, de.jsx)(te.b, {
            name: "upload"
          }), " ", Ze(Ve ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Fe(ee) {
      var Pe;
      let {
        picked: Ne
      } = ee;
      const {
        t: Me
      } = (0, me.D)(), {
        validation: qe
      } = Ne;
      if (null === qe) return (0, de.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Me("shaderPackListing:publishUnchecked")
      });
      if (!qe.ok) {
        const {
          forWarnings: ee,
          errors: Pe,
          warnings: Ne
        } = (0, ue.e)(qe);
        return (0, de.jsxs)(de.Fragment, {
          children: [(0, de.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, de.jsx)(te.b, {
              name: "triangle-exclamation"
            }), " ", Me(ee ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, de.jsx)(xe.d, {
            diagnostics: Pe,
            more: qe.moreErrors,
            t: Me
          }), (0, de.jsx)(xe.h, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Ne,
            t: Me
          })]
        })
      }
      return (0, de.jsxs)(de.Fragment, {
        children: [(0, de.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, de.jsx)(te.b, {
            name: "circle-check"
          }), " ", Me("shaderPackListing:publishReady")]
        }), (0, de.jsx)(xe.h, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: qe.offInStrict,
          t: Me
        }), (0, de.jsx)(xe.h, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (Pe = qe.warnings) && void 0 !== Pe ? Pe : [],
          t: Me
        })]
      })
    }
  },
  10244: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      h: () => Le,
      l: () => xe
    });
    var Me = Ne(5773),
      qe = Ne(10251),
      ye = Ne(10258),
      Ye = Ne(5842),
      te = Ne(806);
    const le = 100,
      se = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Qe(ee) {
      var Pe;
      const Ne = null !== (Pe = ee.warnings) && void 0 !== Pe ? Pe : [],
        Me = ee.errors.length > 0 && 0 === ee.moreErrors && ee.errors.every((ee => null !== ee.file && se.some((Pe => ee.message.includes(Pe))) && Ne.some((Pe => Pe.file === ee.file && Pe.line === ee.line))));
      return Me ? {
        forWarnings: Me,
        errors: Ne,
        warnings: []
      } : {
        forWarnings: Me,
        errors: ee.errors,
        warnings: Ne
      }
    }

    function xe(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, te.y)();
      return Re(ee, ee.fn(Pe, (0, Ye.shaderPackTextures)()), Ne, Me)
    }
    async function Re(ee, Pe, Ne, qe) {
      if (Pe.errors.length > 0) return me(ee, Pe.errors, Pe);
      const ye = await
      function(ee) {
        return (0, te.c)(ee, "validate the shader pack")
      }(qe);
      if (!ye) return null;
      if (void 0 !== Ne && (0, Me.v)(Ne)) return me(ee, [], Pe);
      const Ye = await async function(ee) {
        try {
          return await ee.requestDevice()
        } catch (Pe) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Pe), null
        }
      }(ye);
      if (!Ye) return null;
      let le = !1;
      Ye.lost.then((() => {
        le = !0
      }));
      try {
        const Ne = await Promise.all(Pe.validationModules.map((Pe => async function(ee, Pe, Ne) {
          Pe.pushErrorScope("validation");
          const Me = Pe.createShaderModule({
              code: Ne.code
            }),
            qe = Pe.popErrorScope(),
            {
              messages: ye
            } = await Me.getCompilationInfo(),
            Ye = ye.filter((ee => "error" === ee.type)).map((Pe => ee.mapValidationMessage(Ne, Pe))),
            te = await qe;
          te && 0 === Ye.length && Ye.push({
            file: null,
            line: 0,
            message: te.message,
            variants: [Ne.key]
          });
          return Ye
        }(ee, Ye, Pe))));
        return le ? null : me(ee, ee.PU(Ne.flat()), Pe)
      } catch (se) {
        return console.error("Couldn't validate the shader pack on WebGPU.", se), null
      } finally {
        Ye.destroy()
      }
    }
    async function Le(ee, Pe) {
      var Ne, Me;
      let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Pe.fn((0, ye.storedShaderPackFiles)(ee), (0, Ye.shaderPackTextures)());
      if (!(0, ye.shaderPackNeedsCheck)(ee, Pe) || (0, ye.isOtherApiVersion)(ee) || null !== (Ne = ee.validation) && void 0 !== Ne && Ne.failedInGame) return ee;
      const se = await Re(Pe, le(), (0, qe.shippedPresetOf)(ee), (0, te.y)());
      if (!se) return ee;
      const Qe = !1 === (null === (Me = ee.validation) || void 0 === Me ? void 0 : Me.ok) && !ee.validation.fromRecheck,
        xe = {
          ...ee,
          validation: Qe ? se : {
            ...se,
            fromRecheck: !0
          }
        };
      return await (0, ye.replaceShaderPack)(ee, xe, Pe) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xe
    }

    function me(ee, Pe, Ne) {
      return {
        headerVersion: (0, ye.pageShaderPackValidationVersion)(ee),
        ok: 0 === Pe.length,
        errors: Pe.slice(0, le),
        moreErrors: Math.max(0, Pe.length - le),
        offInStrict: Ne.offInStrict,
        warnings: Ne.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);