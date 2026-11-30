export const id = 621;
export const ids = [621];
export const modules = {
  54262: (CC, DC, lC) => {
    function oC() {
      return oC = Object.assign ? Object.assign.bind() : function(CC) {
        for (var DC = 1; DC < arguments.length; DC++) {
          var lC = arguments[DC];
          for (var oC in lC)({}).hasOwnProperty.call(lC, oC) && (CC[oC] = lC[oC])
        }
        return CC
      }, oC.apply(null, arguments)
    }
    lC.d(DC, {
      e: () => hC,
      f: () => KC
    });
    var aC = !1;
    try {
      aC = "undefined" !== typeof localStorage
    } catch (QC) {}
    var PC = "undefined" !== typeof process,
      AC = aC && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || PC && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(CC) {
        return ""
      };

    function KC(CC, DC, lC, aC, PC) {
      void 0 === aC && (aC = {});
      var AC = oC({}, bC(lC), aC),
        KC = function(CC, DC, lC, aC, PC) {
          var AC = [].concat(DC),
            KC = kC(CC, lC, aC),
            LC = KC.compilerHost,
            vC = KC.updateFile,
            bC = KC.deleteFile,
            cC = new Map,
            hC = 0,
            QC = oC({}, LC, {
              getProjectVersion: function() {
                return hC.toString()
              },
              getCompilationSettings: function() {
                return lC
              },
              getCustomTransformers: function() {
                return PC
              },
              getScriptFileNames: function() {
                return AC.slice()
              },
              getScriptSnapshot: function(DC) {
                var lC = CC.readFile(DC);
                if (lC && "string" === typeof lC) return aC.ScriptSnapshot.fromString(lC)
              },
              getScriptVersion: function(CC) {
                return cC.get(CC) || "0"
              },
              writeFile: CC.writeFile
            }),
            rC = {
              languageServiceHost: QC,
              updateFile: function(CC) {
                hC++, cC.set(CC.fileName, hC.toString()), AC.includes(CC.fileName) || AC.push(CC.fileName), vC(CC)
              },
              deleteFile: function(CC) {
                hC++, cC.set(CC.fileName, hC.toString());
                var DC = AC.indexOf(CC.fileName); - 1 !== DC && AC.splice(DC, 1), bC(CC)
              }
            };
          return rC
        }(CC, DC, AC, lC, PC),
        LC = KC.languageServiceHost,
        vC = KC.updateFile,
        cC = KC.deleteFile,
        hC = lC.createLanguageService(LC),
        QC = hC.getCompilerOptionsDiagnostics();
      if (QC.length) {
        var rC = kC(CC, aC, lC);
        throw new Error(lC.formatDiagnostics(QC, rC.compilerHost))
      }
      return {
        name: "vfs",
        sys: CC,
        languageService: hC,
        getSourceFile: function(CC) {
          var DC;
          return null == (DC = hC.getProgram()) ? void 0 : DC.getSourceFile(CC)
        },
        createFile: function(CC, DC) {
          vC(lC.createSourceFile(CC, DC, AC.target, !1))
        },
        updateFile: function(CC, DC, oC) {
          var aC = hC.getProgram().getSourceFile(CC);
          if (!aC) throw new Error("Did not find a source file for " + CC);
          var PC = aC.text,
            AC = null != oC ? oC : lC.createTextSpan(0, PC.length),
            KC = PC.slice(0, AC.start) + DC + PC.slice(AC.start + AC.length),
            LC = lC.updateSourceFile(aC, KC, {
              span: AC,
              newLength: DC.length
            });
          vC(LC)
        },
        deleteFile: function(CC) {
          var DC = hC.getProgram().getSourceFile(CC);
          DC && cC(DC)
        }
      }
    }

    function LC(CC) {
      throw new Error("Method '" + CC + "' is not implemented.")
    }

    function vC(CC, DC) {
      return function() {
        for (var lC = arguments.length, oC = new Array(lC), aC = 0; aC < lC; aC++) oC[aC] = arguments[aC];
        var PC = DC.apply(void 0, oC),
          KC = "string" === typeof PC ? PC.slice(0, 80) + "..." : PC;
        return AC.apply(void 0, ["> " + CC].concat(oC)), AC("< " + KC), PC
      }
    }
    var bC = function(CC) {
        return oC({}, CC.getDefaultCompilerOptions(), {
          jsx: CC.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: CC.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, CC.versionMajorMinor && Number(CC.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: CC.ModuleResolutionKind.NodeJs
        })
      },
      cC = function(CC) {
        return CC.replace("/", "/lib.").toLowerCase()
      };

    function hC(CC) {
      return {
        args: [],
        createDirectory: function() {
          return LC("createDirectory")
        },
        directoryExists: vC("directoryExists", (function(DC) {
          return Array.from(CC.keys()).some((function(CC) {
            return CC.startsWith(DC)
          }))
        })),
        exit: function() {
          return LC("exit")
        },
        fileExists: vC("fileExists", (function(DC) {
          return CC.has(DC) || CC.has(cC(DC))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return LC("getExecutingFilePath")
        },
        readDirectory: vC("readDirectory", (function(DC) {
          return "/" === DC ? Array.from(CC.keys()) : []
        })),
        readFile: vC("readFile", (function(DC) {
          var lC;
          return null != (lC = CC.get(DC)) ? lC : CC.get(cC(DC))
        })),
        resolvePath: function(CC) {
          return CC
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return LC("write")
        },
        writeFile: function(DC, lC) {
          CC.set(DC, lC)
        },
        deleteFile: function(DC) {
          CC.delete(DC)
        }
      }
    }

    function kC(CC, DC, lC) {
      var aC = new Map;
      return {
        compilerHost: oC({}, CC, {
          getCanonicalFileName: function(CC) {
            return CC
          },
          getDefaultLibFileName: function() {
            return "/" + lC.getDefaultLibFileName(DC)
          },
          getNewLine: function() {
            return CC.newLine
          },
          getSourceFile: function(oC, PC) {
            var AC, KC;
            return aC.get(oC) || (KC = lC.createSourceFile(oC, CC.readFile(oC), null != (AC = null != PC ? PC : DC.target) ? AC : bC(lC).target, !1), aC.set(KC.fileName, KC), KC)
          },
          useCaseSensitiveFileNames: function() {
            return CC.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(DC) {
          var lC = aC.has(DC.fileName);
          return CC.writeFile(DC.fileName, DC.text), aC.set(DC.fileName, DC), lC
        },
        deleteFile: function(DC) {
          var lC = aC.has(DC.fileName);
          return aC.delete(DC.fileName), CC.deleteFile(DC.fileName), lC
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);