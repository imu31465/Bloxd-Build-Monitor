export const id = 631;
export const ids = [631];
export const modules = {
  54800: (FF, jF, pF) => {
    function HF() {
      return HF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF)({}).hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, HF.apply(null, arguments)
    }
    pF.d(jF, {
      b: () => gF,
      e: () => tF
    });
    var oF = !1;
    try {
      oF = "undefined" !== typeof localStorage
    } catch (lF) {}
    var vF = "undefined" !== typeof process,
      WF = oF && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || vF && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(FF) {
        return ""
      };

    function tF(FF, jF, pF, oF, vF) {
      void 0 === oF && (oF = {});
      var WF = HF({}, CF(pF), oF),
        tF = function(FF, jF, pF, oF, vF) {
          var WF = [].concat(jF),
            tF = iF(FF, pF, oF),
            KF = tF.compilerHost,
            zF = tF.updateFile,
            CF = tF.deleteFile,
            qF = new Map,
            gF = 0,
            lF = HF({}, KF, {
              getProjectVersion: function() {
                return gF.toString()
              },
              getCompilationSettings: function() {
                return pF
              },
              getCustomTransformers: function() {
                return vF
              },
              getScriptFileNames: function() {
                return WF.slice()
              },
              getScriptSnapshot: function(jF) {
                var pF = FF.readFile(jF);
                if (pF && "string" === typeof pF) return oF.ScriptSnapshot.fromString(pF)
              },
              getScriptVersion: function(FF) {
                return qF.get(FF) || "0"
              },
              writeFile: FF.writeFile
            }),
            sF = {
              languageServiceHost: lF,
              updateFile: function(FF) {
                gF++, qF.set(FF.fileName, gF.toString()), WF.includes(FF.fileName) || WF.push(FF.fileName), zF(FF)
              },
              deleteFile: function(FF) {
                gF++, qF.set(FF.fileName, gF.toString());
                var jF = WF.indexOf(FF.fileName); - 1 !== jF && WF.splice(jF, 1), CF(FF)
              }
            };
          return sF
        }(FF, jF, WF, pF, vF),
        KF = tF.languageServiceHost,
        zF = tF.updateFile,
        qF = tF.deleteFile,
        gF = pF.createLanguageService(KF),
        lF = gF.getCompilerOptionsDiagnostics();
      if (lF.length) {
        var sF = iF(FF, oF, pF);
        throw new Error(pF.formatDiagnostics(lF, sF.compilerHost))
      }
      return {
        name: "vfs",
        sys: FF,
        languageService: gF,
        getSourceFile: function(FF) {
          var jF;
          return null == (jF = gF.getProgram()) ? void 0 : jF.getSourceFile(FF)
        },
        createFile: function(FF, jF) {
          zF(pF.createSourceFile(FF, jF, WF.target, !1))
        },
        updateFile: function(FF, jF, HF) {
          var oF = gF.getProgram().getSourceFile(FF);
          if (!oF) throw new Error("Did not find a source file for " + FF);
          var vF = oF.text,
            WF = null != HF ? HF : pF.createTextSpan(0, vF.length),
            tF = vF.slice(0, WF.start) + jF + vF.slice(WF.start + WF.length),
            KF = pF.updateSourceFile(oF, tF, {
              span: WF,
              newLength: jF.length
            });
          zF(KF)
        },
        deleteFile: function(FF) {
          var jF = gF.getProgram().getSourceFile(FF);
          jF && qF(jF)
        }
      }
    }

    function KF(FF) {
      throw new Error("Method '" + FF + "' is not implemented.")
    }

    function zF(FF, jF) {
      return function() {
        for (var pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
        var vF = jF.apply(void 0, HF),
          tF = "string" === typeof vF ? vF.slice(0, 80) + "..." : vF;
        return WF.apply(void 0, ["> " + FF].concat(HF)), WF("< " + tF), vF
      }
    }
    var CF = function(FF) {
        return HF({}, FF.getDefaultCompilerOptions(), {
          jsx: FF.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: FF.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, FF.versionMajorMinor && Number(FF.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: FF.ModuleResolutionKind.NodeJs
        })
      },
      qF = function(FF) {
        return FF.replace("/", "/lib.").toLowerCase()
      };

    function gF(FF) {
      return {
        args: [],
        createDirectory: function() {
          return KF("createDirectory")
        },
        directoryExists: zF("directoryExists", (function(jF) {
          return Array.from(FF.keys()).some((function(FF) {
            return FF.startsWith(jF)
          }))
        })),
        exit: function() {
          return KF("exit")
        },
        fileExists: zF("fileExists", (function(jF) {
          return FF.has(jF) || FF.has(qF(jF))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return KF("getExecutingFilePath")
        },
        readDirectory: zF("readDirectory", (function(jF) {
          return "/" === jF ? Array.from(FF.keys()) : []
        })),
        readFile: zF("readFile", (function(jF) {
          var pF;
          return null != (pF = FF.get(jF)) ? pF : FF.get(qF(jF))
        })),
        resolvePath: function(FF) {
          return FF
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return KF("write")
        },
        writeFile: function(jF, pF) {
          FF.set(jF, pF)
        },
        deleteFile: function(jF) {
          FF.delete(jF)
        }
      }
    }

    function iF(FF, jF, pF) {
      var oF = new Map;
      return {
        compilerHost: HF({}, FF, {
          getCanonicalFileName: function(FF) {
            return FF
          },
          getDefaultLibFileName: function() {
            return "/" + pF.getDefaultLibFileName(jF)
          },
          getNewLine: function() {
            return FF.newLine
          },
          getSourceFile: function(HF, vF) {
            var WF, tF;
            return oF.get(HF) || (tF = pF.createSourceFile(HF, FF.readFile(HF), null != (WF = null != vF ? vF : jF.target) ? WF : CF(pF).target, !1), oF.set(tF.fileName, tF), tF)
          },
          useCaseSensitiveFileNames: function() {
            return FF.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(jF) {
          var pF = oF.has(jF.fileName);
          return FF.writeFile(jF.fileName, jF.text), oF.set(jF.fileName, jF), pF
        },
        deleteFile: function(jF) {
          var pF = oF.has(jF.fileName);
          return oF.delete(jF.fileName), FF.deleteFile(jF.fileName), pF
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);