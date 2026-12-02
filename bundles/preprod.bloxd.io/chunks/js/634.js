export const id = 634;
export const ids = [634];
export const modules = {
  55195: (VV, XV, PV) => {
    function tV() {
      return tV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV)({}).hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, tV.apply(null, arguments)
    }
    PV.d(XV, {
      b: () => bV,
      d: () => SV
    });
    var pV = !1;
    try {
      pV = "undefined" !== typeof localStorage
    } catch (LV) {}
    var fV = "undefined" !== typeof process,
      IV = pV && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || fV && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(VV) {
        return ""
      };

    function SV(VV, XV, PV, pV, fV) {
      void 0 === pV && (pV = {});
      var IV = tV({}, ZV(PV), pV),
        SV = function(VV, XV, PV, pV, fV) {
          var IV = [].concat(XV),
            SV = kV(VV, PV, pV),
            gV = SV.compilerHost,
            jV = SV.updateFile,
            ZV = SV.deleteFile,
            cV = new Map,
            bV = 0,
            LV = tV({}, gV, {
              getProjectVersion: function() {
                return bV.toString()
              },
              getCompilationSettings: function() {
                return PV
              },
              getCustomTransformers: function() {
                return fV
              },
              getScriptFileNames: function() {
                return IV.slice()
              },
              getScriptSnapshot: function(XV) {
                var PV = VV.readFile(XV);
                if (PV && "string" === typeof PV) return pV.ScriptSnapshot.fromString(PV)
              },
              getScriptVersion: function(VV) {
                return cV.get(VV) || "0"
              },
              writeFile: VV.writeFile
            }),
            TV = {
              languageServiceHost: LV,
              updateFile: function(VV) {
                bV++, cV.set(VV.fileName, bV.toString()), IV.includes(VV.fileName) || IV.push(VV.fileName), jV(VV)
              },
              deleteFile: function(VV) {
                bV++, cV.set(VV.fileName, bV.toString());
                var XV = IV.indexOf(VV.fileName); - 1 !== XV && IV.splice(XV, 1), ZV(VV)
              }
            };
          return TV
        }(VV, XV, IV, PV, fV),
        gV = SV.languageServiceHost,
        jV = SV.updateFile,
        cV = SV.deleteFile,
        bV = PV.createLanguageService(gV),
        LV = bV.getCompilerOptionsDiagnostics();
      if (LV.length) {
        var TV = kV(VV, pV, PV);
        throw new Error(PV.formatDiagnostics(LV, TV.compilerHost))
      }
      return {
        name: "vfs",
        sys: VV,
        languageService: bV,
        getSourceFile: function(VV) {
          var XV;
          return null == (XV = bV.getProgram()) ? void 0 : XV.getSourceFile(VV)
        },
        createFile: function(VV, XV) {
          jV(PV.createSourceFile(VV, XV, IV.target, !1))
        },
        updateFile: function(VV, XV, tV) {
          var pV = bV.getProgram().getSourceFile(VV);
          if (!pV) throw new Error("Did not find a source file for " + VV);
          var fV = pV.text,
            IV = null != tV ? tV : PV.createTextSpan(0, fV.length),
            SV = fV.slice(0, IV.start) + XV + fV.slice(IV.start + IV.length),
            gV = PV.updateSourceFile(pV, SV, {
              span: IV,
              newLength: XV.length
            });
          jV(gV)
        },
        deleteFile: function(VV) {
          var XV = bV.getProgram().getSourceFile(VV);
          XV && cV(XV)
        }
      }
    }

    function gV(VV) {
      throw new Error("Method '" + VV + "' is not implemented.")
    }

    function jV(VV, XV) {
      return function() {
        for (var PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
        var fV = XV.apply(void 0, tV),
          SV = "string" === typeof fV ? fV.slice(0, 80) + "..." : fV;
        return IV.apply(void 0, ["> " + VV].concat(tV)), IV("< " + SV), fV
      }
    }
    var ZV = function(VV) {
        return tV({}, VV.getDefaultCompilerOptions(), {
          jsx: VV.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: VV.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, VV.versionMajorMinor && Number(VV.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: VV.ModuleResolutionKind.NodeJs
        })
      },
      cV = function(VV) {
        return VV.replace("/", "/lib.").toLowerCase()
      };

    function bV(VV) {
      return {
        args: [],
        createDirectory: function() {
          return gV("createDirectory")
        },
        directoryExists: jV("directoryExists", (function(XV) {
          return Array.from(VV.keys()).some((function(VV) {
            return VV.startsWith(XV)
          }))
        })),
        exit: function() {
          return gV("exit")
        },
        fileExists: jV("fileExists", (function(XV) {
          return VV.has(XV) || VV.has(cV(XV))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return gV("getExecutingFilePath")
        },
        readDirectory: jV("readDirectory", (function(XV) {
          return "/" === XV ? Array.from(VV.keys()) : []
        })),
        readFile: jV("readFile", (function(XV) {
          var PV;
          return null != (PV = VV.get(XV)) ? PV : VV.get(cV(XV))
        })),
        resolvePath: function(VV) {
          return VV
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return gV("write")
        },
        writeFile: function(XV, PV) {
          VV.set(XV, PV)
        },
        deleteFile: function(XV) {
          VV.delete(XV)
        }
      }
    }

    function kV(VV, XV, PV) {
      var pV = new Map;
      return {
        compilerHost: tV({}, VV, {
          getCanonicalFileName: function(VV) {
            return VV
          },
          getDefaultLibFileName: function() {
            return "/" + PV.getDefaultLibFileName(XV)
          },
          getNewLine: function() {
            return VV.newLine
          },
          getSourceFile: function(tV, fV) {
            var IV, SV;
            return pV.get(tV) || (SV = PV.createSourceFile(tV, VV.readFile(tV), null != (IV = null != fV ? fV : XV.target) ? IV : ZV(PV).target, !1), pV.set(SV.fileName, SV), SV)
          },
          useCaseSensitiveFileNames: function() {
            return VV.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(XV) {
          var PV = pV.has(XV.fileName);
          return VV.writeFile(XV.fileName, XV.text), pV.set(XV.fileName, XV), PV
        },
        deleteFile: function(XV) {
          var PV = pV.has(XV.fileName);
          return pV.delete(XV.fileName), VV.deleteFile(XV.fileName), PV
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);