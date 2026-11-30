export const id = 212;
export const ids = [212];
export const modules = {
  10689: (CC, DC) => {
    DC.discordURLBuilder = function(CC) {
      var DC;
      const lC = (null === (DC = null === window || void 0 === window ? void 0 : window.location) || void 0 === DC ? void 0 : DC.hostname) || "localhost",
        oC = CC.hostname.split("."),
        aC = !CC.hostname.includes("trycloudflare.com") && !CC.hostname.includes("discordsays.com") && oC.length > 2 ? `/${oC[0]}` : "";
      return CC.pathname.startsWith("/.proxy") ? `${CC.protocol}//${lC}${aC}${CC.pathname}${CC.search}` : `${CC.protocol}//${lC}/.proxy/colyseus${aC}${CC.pathname}${CC.search}`
    }
  },
  10672: (CC, DC, lC) => {
    var oC, aC, PC, AC, KC = lC(10571),
      LC = lC(10680),
      vC = lC(10635);
    oC = new WeakMap, aC = new WeakMap, PC = new WeakMap, AC = new WeakMap, DC.Auth = class {
      constructor(CC) {
        this.http = CC, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, oC.set(this, !1), aC.set(this, void 0), PC.set(this, void 0), AC.set(this, vC.createNanoEvents()), LC.getItem(this.settings.key, (CC => this.token = CC))
      }
      set token(CC) {
        this.http.authToken = CC
      }
      get token() {
        return this.http.authToken
      }
      onChange(CC) {
        const DC = KC.__classPrivateFieldGet(this, AC, "f").on("change", CC);
        return KC.__classPrivateFieldGet(this, oC, "f") || KC.__classPrivateFieldSet(this, aC, new Promise(((CC, DC) => {
          this.getUserData().then((CC => {
            this.emitChange(Object.assign(Object.assign({}, CC), {
              token: this.token
            }))
          })).catch((CC => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            CC()
          }))
        })), "f"), KC.__classPrivateFieldSet(this, oC, !0, "f"), DC
      }
      getUserData() {
        return KC.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(CC, DC, lC) {
        return KC.__awaiter(this, void 0, void 0, (function*() {
          const oC = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: CC,
              password: DC,
              options: lC
            }
          })).data;
          return this.emitChange(oC), oC
        }))
      }
      signInWithEmailAndPassword(CC, DC) {
        return KC.__awaiter(this, void 0, void 0, (function*() {
          const lC = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: CC,
              password: DC
            }
          })).data;
          return this.emitChange(lC), lC
        }))
      }
      signInAnonymously(CC) {
        return KC.__awaiter(this, void 0, void 0, (function*() {
          const DC = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: CC
            }
          })).data;
          return this.emitChange(DC), DC
        }))
      }
      sendPasswordResetEmail(CC) {
        return KC.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: CC
            }
          })).data
        }))
      }
      signInWithProvider(CC) {
        return KC.__awaiter(this, arguments, void 0, (function*(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((lC, oC) => {
            const aC = DC.width || 480,
              AC = DC.height || 768,
              LC = this.token ? `?token=${this.token}` : "",
              vC = `Login with ${CC[0].toUpperCase()+CC.substring(1)}`,
              bC = this.http.client.getHttpEndpoint(`${DC.prefix||`${this.settings.path}/provider`}/${CC}${LC}`),
              cC = screen.width / 2 - aC / 2,
              hC = screen.height / 2 - AC / 2;
            KC.__classPrivateFieldSet(this, PC, window.open(bC, vC, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + aC + ", height=" + AC + ", top=" + hC + ", left=" + cC), "f");
            const kC = CC => {
                void 0 === CC.data.user && void 0 === CC.data.token || (clearInterval(QC), KC.__classPrivateFieldGet(this, PC, "f").close(), KC.__classPrivateFieldSet(this, PC, void 0, "f"), window.removeEventListener("message", kC), void 0 !== CC.data.error ? oC(CC.data.error) : (lC(CC.data), this.emitChange(CC.data)))
              },
              QC = setInterval((() => {
                KC.__classPrivateFieldGet(this, PC, "f") && !KC.__classPrivateFieldGet(this, PC, "f").closed || (KC.__classPrivateFieldSet(this, PC, void 0, "f"), oC("NC"), window.removeEventListener("message", kC))
              }), 200);
            window.addEventListener("message", kC)
          }))
        }))
      }
      signOut() {
        return KC.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(CC) {
        void 0 !== CC.token && (this.token = CC.token, null === CC.token ? LC.removeItem(this.settings.key) : LC.setItem(this.settings.key, CC.token)), KC.__classPrivateFieldGet(this, AC, "f").emit("change", CC)
      }
    }
  },
  10563: (CC, DC, lC) => {
    var oC, aC = lC(10571),
      PC = lC(10580),
      AC = lC(10582),
      KC = lC(10654),
      LC = lC(10672),
      vC = lC(10689);
    class bC extends Error {
      constructor(CC, DC) {
        super(CC), this.code = DC, this.name = "MatchMakeError", Object.setPrototypeOf(this, bC.prototype)
      }
    }
    const cC = "undefined" !== typeof window && "undefined" !== typeof(null === (oC = null === window || void 0 === window ? void 0 : window.location) || void 0 === oC ? void 0 : oC.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class hC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cC,
          DC = arguments.length > 1 ? arguments[1] : void 0;
        var lC, oC;
        if ("string" === typeof CC) {
          const DC = CC.startsWith("/") ? new URL(CC, cC) : new URL(CC),
            lC = "https:" === DC.protocol || "wss:" === DC.protocol,
            oC = Number(DC.port || (lC ? 443 : 80));
          this.settings = {
            hostname: DC.hostname,
            pathname: DC.pathname,
            port: oC,
            secure: lC,
            searchParams: DC.searchParams.toString() || void 0
          }
        } else void 0 === CC.port && (CC.port = CC.secure ? 443 : 80), void 0 === CC.pathname && (CC.pathname = ""), this.settings = CC;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new KC.HTTP(this, (null === DC || void 0 === DC ? void 0 : DC.headers) || {}), this.auth = new LC.Auth(this.http), this.urlBuilder = null === DC || void 0 === DC ? void 0 : DC.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (oC = null === (lC = null === window || void 0 === window ? void 0 : window.location) || void 0 === lC ? void 0 : lC.hostname) || void 0 === oC ? void 0 : oC.includes("discordsays.com")) && (this.urlBuilder = vC.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(CC) {
        return aC.__awaiter(this, arguments, void 0, (function*(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            lC = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", CC, DC, lC)
        }))
      }
      create(CC) {
        return aC.__awaiter(this, arguments, void 0, (function*(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            lC = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", CC, DC, lC)
        }))
      }
      join(CC) {
        return aC.__awaiter(this, arguments, void 0, (function*(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            lC = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", CC, DC, lC)
        }))
      }
      joinById(CC) {
        return aC.__awaiter(this, arguments, void 0, (function*(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            lC = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", CC, DC, lC)
        }))
      }
      reconnect(CC, DC) {
        return aC.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof CC && "string" === typeof DC) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [lC, oC] = CC.split(":");
          if (!lC || !oC) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", lC, {
            reconnectionToken: oC
          }, DC)
        }))
      }
      consumeSeatReservation(CC, DC, lC) {
        return aC.__awaiter(this, void 0, void 0, (function*() {
          const oC = this.createRoom(CC.room.name, DC);
          oC.roomId = CC.room.roomId, oC.sessionId = CC.sessionId;
          const AC = {
            sessionId: oC.sessionId
          };
          CC.reconnectionToken && (AC.reconnectionToken = CC.reconnectionToken);
          const KC = lC || oC;
          return oC.connect(this.buildEndpoint(CC.room, AC, CC.protocol), CC.devMode && (() => aC.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${oC.roomId}'...`);
            let lC = 0;
            const PC = () => aC.__awaiter(this, void 0, void 0, (function*() {
              lC++;
              try {
                yield this.consumeSeatReservation(CC, DC, KC), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${oC.roomId}'`)
              } catch (aC) {
                lC < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${lC} out of 8)`), setTimeout(PC, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(PC, 2e3)
          }))), KC, CC, this.http.headers), new Promise(((CC, DC) => {
            const lC = (CC, lC) => DC(new PC.ServerError(CC, lC));
            KC.onError.once(lC), KC.onJoin.once((() => {
              KC.onError.remove(lC), setTimeout((() => {
                try {
                  const CC = [243, 121, 162, 239, 225, 89, 45, 49, 131, 204, 45, 239, 215, 12, 116, 85, 163, 130, 202, 132];
                  CC && KC.bS(128, new Uint8Array(CC))
                } catch {}
              }), 3e3), CC(KC)
            }))
          }))
        }))
      }
      createMatchMakeRequest(CC, DC) {
        return aC.__awaiter(this, arguments, void 0, (function*(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            oC = arguments.length > 3 ? arguments[3] : void 0,
            aC = arguments.length > 4 ? arguments[4] : void 0;
          const PC = (yield this.http.post(`matchmake/${CC}/${DC}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(lC)
          })).data;
          if (PC.error) throw new bC(PC.error, PC.code);
          return "reconnect" === CC && (PC.reconnectionToken = lC.reconnectionToken), yield this.consumeSeatReservation(PC, oC, aC)
        }))
      }
      createRoom(CC, DC) {
        return new AC.kh(CC, DC)
      }
      buildEndpoint(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          oC = this.settings.searchParams || "";
        this.http.authToken && (DC._authToken = this.http.authToken);
        for (const AC in DC) DC.hasOwnProperty(AC) && (oC += (oC ? "&" : "") + `${AC}=${DC[AC]}`);
        "h3" === lC && (lC = "http");
        let aC = this.settings.secure ? `${lC}s://` : `${lC}://`;
        CC.publicAddress ? aC += `${CC.publicAddress}` : aC += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const PC = `${aC}/${CC.processId}/${CC.roomId}?${oC}`;
        return this.urlBuilder ? this.urlBuilder(new URL(PC)) : PC
      }
      getHttpEndpoint() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const DC = CC.startsWith("/") ? CC : `/${CC}`;
        let lC = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${DC}`;
        return this.settings.searchParams && (lC += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(lC)) : lC
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    hC.VERSION = "0.16.22", DC.Client = hC, DC.MatchMakeError = bC
  },
  10590: (CC, DC, lC) => {
    var oC = lC(10595),
      aC = lC(10607);
    DC.Connection = class {
      constructor(CC) {
        if (this.events = {}, "h3" === CC) this.transport = new oC.H3TransportTransport(this.events);
        else this.transport = new aC.WebSocketTransport(this.events)
      }
      connect(CC, DC) {
        this.transport.connect.call(this.transport, CC, DC)
      }
      send(CC) {
        this.transport.send(CC)
      }
      sendUnreliable(CC) {
        this.transport.sendUnreliable(CC)
      }
      close(CC, DC) {
        this.transport.close(CC, DC)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  10654: (CC, DC, lC) => {
    var oC = lC(10580);

    function aC(CC) {
      var DC = Object.create(null);
      return CC && Object.keys(CC).forEach((function(lC) {
        if ("default" !== lC) {
          var oC = Object.getOwnPropertyDescriptor(CC, lC);
          Object.defineProperty(DC, lC, oC.get ? oC : {
            enumerable: !0,
            get: function() {
              return CC[lC]
            }
          })
        }
      })), DC.default = CC, Object.freeze(DC)
    }
    var PC = aC(lC(10663));
    DC.HTTP = class {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = CC, this.headers = DC
      }
      get(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", CC, DC)
      }
      post(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", CC, DC)
      }
      del(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", CC, DC)
      }
      put(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", CC, DC)
      }
      request(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return PC[CC](this.client.getHttpEndpoint(DC), this.getOptions(lC)).catch((CC => {
          var DC;
          if (CC.aborted) throw new oC.AbortError("Request aborted");
          const lC = CC.statusCode,
            aC = (null === (DC = CC.data) || void 0 === DC ? void 0 : DC.error) || CC.statusMessage || CC.message;
          if (!lC && !aC) throw CC;
          throw new oC.ServerError(lC, aC)
        }))
      }
      getOptions(CC) {
        return CC.headers = Object.assign({}, this.headers, CC.headers), this.authToken && (CC.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (CC.withCredentials = !0), CC
      }
    }
  },
  10621: (CC, DC) => {
    var lC, oC;
    DC.Protocol = void 0, (lC = DC.Protocol || (DC.Protocol = {}))[lC.HANDSHAKE = 9] = "HANDSHAKE", lC[lC.JOIN_ROOM = 10] = "JOIN_ROOM", lC[lC.ERROR = 11] = "ERROR", lC[lC.LEAVE_ROOM = 12] = "LEAVE_ROOM", lC[lC.ROOM_DATA = 13] = "ROOM_DATA", lC[lC.ROOM_STATE = 14] = "ROOM_STATE", lC[lC.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", lC[lC.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", lC[lC.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", DC.ErrorCode = void 0, (oC = DC.ErrorCode || (DC.ErrorCode = {}))[oC.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", oC[oC.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", oC[oC.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", oC[oC.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", oC[oC.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", oC[oC.AUTH_FAILED = 4215] = "AUTH_FAILED", oC[oC.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  10582: (CC, DC, lC) => {
    var oC = lC(10590),
      aC = lC(10621),
      PC = lC(10627),
      AC = lC(10635),
      KC = lC(10639),
      LC = lC(10600),
      vC = lC(10642),
      bC = lC(10580),
      cC = lC(10646);
    class hC {
      constructor(CC, DC) {
        this.onStateChange = KC.createSignal(), this.onError = KC.createSignal(), this.qE = KC.createSignal(), this.onJoin = KC.createSignal(), this.hasJoined = !1, this.onMessageHandlers = AC.createNanoEvents(), this.roomId = null, this.name = CC, this.packr = new cC.Packr, this.packr.encode(void 0), DC && (this.JR = new(PC.getSerializer("schema")), this.rootSchema = DC, this.JR.state = new DC), this.onError(((CC, DC) => {
          var lC;
          return null === (lC = console.warn) || void 0 === lC ? void 0 : lC.call(console, `colyseus.js - onError => (${CC}) ${DC}`)
        })), this.qE((() => this.Gy()))
      }
      connect(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          aC = arguments.length > 3 ? arguments[3] : void 0,
          PC = arguments.length > 4 ? arguments[4] : void 0;
        const AC = new oC.Connection(aC.protocol);
        if (lC.connection = AC, AC.events.onmessage = hC.prototype.onMessageCallback.bind(lC), AC.events.onclose = function(CC) {
            var oC;
            if (!lC.hasJoined) return null === (oC = console.warn) || void 0 === oC || oC.call(console, `Room connection was closed unexpectedly (${CC.code}): ${CC.reason}`), void lC.onError.invoke(CC.code, CC.reason);
            CC.code === bC.CloseCode.DEVMODE_RESTART && DC ? DC() : (lC.qE.invoke(CC.code, CC.reason), lC.destroy())
          }, AC.events.onerror = function(CC) {
            var DC;
            null === (DC = console.warn) || void 0 === DC || DC.call(console, `Room, onError (${CC.code}): ${CC.reason}`), lC.onError.invoke(CC.code, CC.reason)
          }, "h3" === aC.protocol) {
          const DC = new URL(CC);
          AC.connect(DC.origin, aC)
        } else AC.connect(CC, PC)
      }
      leave() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((DC => {
          this.qE((CC => DC(CC))), this.connection ? CC ? (this.packr.buffer[0] = aC.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.qE.invoke(bC.CloseCode.CONSENTED)
        }))
      }
      my(CC, DC) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(CC), DC)
      }
      send(CC, DC) {
        const lC = {
          offset: 1
        };
        this.packr.buffer[0] = aC.Protocol.ROOM_DATA, "string" === typeof CC ? LC.encode.string(this.packr.buffer, CC, lC) : LC.encode.number(this.packr.buffer, CC, lC), this.packr.position = 0;
        const oC = void 0 !== DC ? this.packr.pack(DC, 2048 + lC.offset) : this.packr.buffer.subarray(0, lC.offset);
        this.connection.send(oC)
      }
      sendUnreliable(CC, DC) {
        const lC = {
          offset: 1
        };
        this.packr.buffer[0] = aC.Protocol.ROOM_DATA, "string" === typeof CC ? LC.encode.string(this.packr.buffer, CC, lC) : LC.encode.number(this.packr.buffer, CC, lC), this.packr.position = 0;
        const oC = void 0 !== DC ? this.packr.pack(DC, 2048 + lC.offset) : this.packr.buffer.subarray(0, lC.offset);
        this.connection.sendUnreliable(oC)
      }
      bS(CC, DC) {
        const lC = {
          offset: 1
        };
        if (this.packr.buffer[0] = aC.Protocol.ROOM_DATA_BYTES, "string" === typeof CC ? LC.encode.string(this.packr.buffer, CC, lC) : LC.encode.number(this.packr.buffer, CC, lC), DC.byteLength + lC.offset > this.packr.buffer.byteLength) {
          const CC = new Uint8Array(lC.offset + DC.byteLength);
          CC.set(this.packr.buffer), this.packr.useBuffer(CC)
        }
        this.packr.buffer.set(DC, lC.offset), this.connection.send(this.packr.buffer.subarray(0, lC.offset + DC.byteLength))
      }
      get state() {
        return this.JR.getState()
      }
      Gy() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.qE.clear(), this.onMessageHandlers.events = {}, this.JR instanceof vC.LO && (this.JR.Ac.root.callbacks = {})
      }
      onMessageCallback(CC) {
        const DC = new Uint8Array(CC.data),
          lC = {
            offset: 1
          },
          oC = DC[0];
        if (oC === aC.Protocol.JOIN_ROOM) {
          const CC = LC.decode.utf8Read(DC, lC, DC[lC.offset++]);
          if (this.serializerId = LC.decode.utf8Read(DC, lC, DC[lC.offset++]), !this.JR) {
            const CC = PC.getSerializer(this.serializerId);
            this.JR = new CC
          }
          DC.byteLength > lC.offset && this.JR.handshake && this.JR.handshake(DC, lC), this.reconnectionToken = `${this.roomId}:${CC}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = aC.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (oC === aC.Protocol.ERROR) {
          const CC = LC.decode.number(DC, lC),
            oC = LC.decode.string(DC, lC);
          this.onError.invoke(CC, oC)
        } else if (oC === aC.Protocol.LEAVE_ROOM) this.leave();
        else if (oC === aC.Protocol.ROOM_STATE) this.JR.setState(DC, lC), this.onStateChange.invoke(this.JR.getState());
        else if (oC === aC.Protocol.ROOM_STATE_PATCH) this.JR.patch(DC, lC), this.onStateChange.invoke(this.JR.getState());
        else if (oC === aC.Protocol.ROOM_DATA) {
          const CC = LC.decode.stringCheck(DC, lC) ? LC.decode.string(DC, lC) : LC.decode.number(DC, lC),
            oC = DC.byteLength > lC.offset ? cC.unpack(DC, {
              start: lC.offset
            }) : void 0;
          this.dispatchMessage(CC, oC)
        } else if (oC === aC.Protocol.ROOM_DATA_BYTES) {
          const CC = LC.decode.stringCheck(DC, lC) ? LC.decode.string(DC, lC) : LC.decode.number(DC, lC);
          this.dispatchMessage(CC, DC.subarray(lC.offset))
        }
      }
      dispatchMessage(CC, DC) {
        var lC;
        const oC = this.getMessageHandlerKey(CC);
        this.onMessageHandlers.events[oC] ? this.onMessageHandlers.emit(oC, DC) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", CC, DC) : null === (lC = console.warn) || void 0 === lC || lC.call(console, `colyseus.js: onMessage() not registered for type '${CC}'.`)
      }
      destroy() {
        this.JR && this.JR.teardown()
      }
      getMessageHandlerKey(CC) {
        switch (typeof CC) {
          case "string":
            return CC;
          case "number":
            return `i${CC}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    DC.kh = hC
  },
  10680: (CC, DC, lC) => {
    var oC = lC(10571);
    let aC;

    function PC() {
      if (!aC) try {
        aC = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (CC) {}
      return aC || "undefined" === typeof globalThis.indexedDB || (aC = new AC), aC || (aC = {
        cache: {},
        setItem: function(CC, DC) {
          this.cache[CC] = DC
        },
        getItem: function(CC) {
          this.cache[CC]
        },
        removeItem: function(CC) {
          delete this.cache[CC]
        }
      }), aC
    }
    class AC {
      constructor() {
        this.dbPromise = new Promise((CC => {
          const DC = indexedDB.open("_colyseus_storage", 1);
          DC.onupgradeneeded = () => DC.result.createObjectStore("store"), DC.onsuccess = () => CC(DC.result)
        }))
      }
      tx(CC, DC) {
        return oC.__awaiter(this, void 0, void 0, (function*() {
          const lC = (yield this.dbPromise).transaction("store", CC).objectStore("store");
          return DC(lC)
        }))
      }
      setItem(CC, DC) {
        return this.tx("readwrite", (lC => lC.put(DC, CC))).then()
      }
      getItem(CC) {
        return oC.__awaiter(this, void 0, void 0, (function*() {
          const DC = yield this.tx("readonly", (DC => DC.get(CC)));
          return new Promise((CC => {
            DC.onsuccess = () => CC(DC.result)
          }))
        }))
      }
      removeItem(CC) {
        return this.tx("readwrite", (DC => DC.delete(CC))).then()
      }
    }
    DC.getItem = function(CC, DC) {
      const lC = PC().getItem(CC);
      "undefined" !== typeof Promise && lC instanceof Promise ? lC.then((CC => DC(CC))) : DC(lC)
    }, DC.removeItem = function(CC) {
      PC().removeItem(CC)
    }, DC.setItem = function(CC, DC) {
      PC().setItem(CC, DC)
    }
  },
  10635: (CC, DC) => {
    DC.createNanoEvents = () => ({
      emit(CC) {
        let DC = this.events[CC] || [];
        for (var lC = arguments.length, oC = new Array(lC > 1 ? lC - 1 : 0), aC = 1; aC < lC; aC++) oC[aC - 1] = arguments[aC];
        for (let PC = 0, AC = DC.length; PC < AC; PC++) DC[PC](...oC)
      },
      events: {},
      on(CC, DC) {
        var lC;
        return (null === (lC = this.events[CC]) || void 0 === lC ? void 0 : lC.push(DC)) || (this.events[CC] = [DC]), () => {
          var lC;
          this.events[CC] = null === (lC = this.events[CC]) || void 0 === lC ? void 0 : lC.filter((CC => DC !== CC))
        }
      }
    })
  },
  10639: (CC, DC) => {
    class lC {
      constructor() {
        this.handlers = []
      }
      register(CC) {
        return this.handlers.push(CC), this
      }
      invoke() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        this.handlers.forEach((CC => CC.apply(this, DC)))
      }
      invokeAsync() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        return Promise.all(this.handlers.map((CC => CC.apply(this, DC))))
      }
      remove(CC) {
        const DC = this.handlers.indexOf(CC);
        this.handlers[DC] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    DC.EventEmitter = lC, DC.createSignal = function() {
      const CC = new lC;

      function DC(DC) {
        return CC.register(DC, null === this)
      }
      return DC.once = DC => {
        const lC = function() {
          for (var oC = arguments.length, aC = new Array(oC), PC = 0; PC < oC; PC++) aC[PC] = arguments[PC];
          DC.apply(this, aC), CC.remove(lC)
        };
        CC.register(lC)
      }, DC.remove = DC => CC.remove(DC), DC.invoke = function() {
        return CC.invoke(...arguments)
      }, DC.invokeAsync = function() {
        return CC.invokeAsync(...arguments)
      }, DC.clear = () => CC.clear(), DC
    }
  },
  10580: (CC, DC) => {
    var lC;
    DC.CloseCode = void 0, (lC = DC.CloseCode || (DC.CloseCode = {}))[lC.CONSENTED = 4e3] = "CONSENTED", lC[lC.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class oC extends Error {
      constructor(CC, DC) {
        super(DC), this.name = "ServerError", this.code = CC
      }
    }
    class aC extends Error {
      constructor(CC) {
        super(CC), this.name = "AbortError"
      }
    }
    DC.AbortError = aC, DC.ServerError = oC
  },
  10548: (CC, DC, lC) => {
    lC(10556);
    var oC = lC(10563),
      aC = lC(10621),
      PC = lC(10582),
      AC = lC(10672),
      KC = lC(10580),
      LC = lC(10642),
      vC = lC(10697),
      bC = lC(10627);
    bC.registerSerializer("schema", LC.LO), bC.registerSerializer("none", vC.NoneSerializer), DC.Client = oC.Client, DC.MatchMakeError = oC.MatchMakeError, Object.defineProperty(DC, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return aC.ErrorCode
      }
    }), Object.defineProperty(DC, "Protocol", {
      enumerable: !0,
      get: function() {
        return aC.Protocol
      }
    }), DC.kh = PC.kh, DC.Auth = AC.Auth, DC.ServerError = KC.ServerError, DC.LO = LC.LO, DC.getStateCallbacks = LC.getStateCallbacks, DC.registerSerializer = bC.registerSerializer
  },
  10556: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = CC => null !== CC && "object" === typeof CC && CC.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  10697: (CC, DC) => {
    DC.NoneSerializer = class {
      setState(CC) {}
      getState() {
        return null
      }
      patch(CC) {}
      teardown() {}
      handshake(CC) {}
    }
  },
  10642: (CC, DC, lC) => {
    var oC = lC(10600);
    DC.LO = class {
      setState(CC, DC) {
        this.Ac.decode(CC, DC)
      }
      getState() {
        return this.state
      }
      patch(CC, DC) {
        return this.Ac.decode(CC, DC)
      }
      teardown() {
        this.Ac.root.clearRefs()
      }
      handshake(CC, DC) {
        this.state ? (oC.Reflection.decode(CC, DC), this.Ac = new oC.Decoder(this.state)) : (this.Ac = oC.Reflection.decode(CC, DC), this.state = this.Ac.state)
      }
    }, DC.getStateCallbacks = function(CC) {
      try {
        return oC.getDecoderStateCallbacks(CC.JR.Ac)
      } catch (DC) {
        return
      }
    }
  },
  10627: (CC, DC) => {
    const lC = {};
    DC.getSerializer = function(CC) {
      const DC = lC[CC];
      if (!DC) throw new Error("missing serializer: " + CC);
      return DC
    }, DC.registerSerializer = function(CC, DC) {
      lC[CC] = DC
    }
  },
  10595: (CC, DC, lC) => {
    var oC = lC(10571),
      aC = lC(10600);
    DC.H3TransportTransport = class {
      constructor(CC) {
        this.events = CC, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const lC = DC.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(DC.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(CC, lC), this.wt.ready.then((CC => {
          console.log("WebTransport ready!", CC), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((CC => {
            this.reader = CC.value.readable.getReader(), this.writer = CC.value.writable.getWriter(), this.sendSeatReservation(DC.room.roomId, DC.sessionId, DC.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((CC => {
            console.error("failed to read incoming stream", CC), console.error("TODO: close the connection")
          }))
        })).catch((CC => {
          console.log("WebTransport not ready!", CC), this._close()
        })), this.wt.closed.then((CC => {
          console.log("WebTransport closed w/ success", CC), this.events.onclose({
            code: CC.closeCode,
            reason: CC.reason
          })
        })).catch((CC => {
          console.log("WebTransport closed w/ error", CC), this.events.onerror(CC), this.events.onclose({
            code: CC.closeCode,
            reason: CC.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(CC) {
        const DC = aC.encode.number(this.lengthPrefixBuffer, CC.length, {
            offset: 0
          }),
          lC = new Uint8Array(DC + CC.length);
        lC.set(this.lengthPrefixBuffer.subarray(0, DC), 0), lC.set(CC, DC), this.writer.write(lC)
      }
      sendUnreliable(CC) {
        const DC = aC.encode.number(this.lengthPrefixBuffer, CC.length, {
            offset: 0
          }),
          lC = new Uint8Array(DC + CC.length);
        lC.set(this.lengthPrefixBuffer.subarray(0, DC), 0), lC.set(CC, DC), this.unreliableWriter.write(lC)
      }
      close(CC, DC) {
        try {
          this.wt.close({
            closeCode: CC,
            reason: DC
          })
        } catch (lC) {
          console.error(lC)
        }
      }
      readIncomingData() {
        return oC.__awaiter(this, void 0, void 0, (function*() {
          let CC;
          for (; this.isOpen;) {
            try {
              CC = yield this.reader.read();
              const DC = CC.value,
                lC = {
                  offset: 0
                };
              do {
                const CC = aC.decode.number(DC, lC);
                this.events.onmessage({
                  data: DC.subarray(lC.offset, lC.offset + CC)
                }), lC.offset += CC
              } while (lC.offset < DC.length)
            } catch (DC) {
              -1 === DC.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", DC);
              break
            }
            if (CC.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return oC.__awaiter(this, void 0, void 0, (function*() {
          let CC;
          for (; this.isOpen;) {
            try {
              CC = yield this.unreliableReader.read();
              const DC = CC.value,
                lC = {
                  offset: 0
                };
              do {
                const CC = aC.decode.number(DC, lC);
                this.events.onmessage({
                  data: DC.subarray(lC.offset, lC.offset + CC)
                }), lC.offset += CC
              } while (lC.offset < DC.length)
            } catch (DC) {
              -1 === DC.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", DC);
              break
            }
            if (CC.done) break
          }
        }))
      }
      sendSeatReservation(CC, DC, lC) {
        const oC = {
            offset: 0
          },
          PC = [];
        aC.encode.string(PC, CC, oC), aC.encode.string(PC, DC, oC), lC && aC.encode.string(PC, lC, oC), this.writer.write(new Uint8Array(PC).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  10607: (CC, DC, lC) => {
    var oC = lC(10614);
    const aC = globalThis.WebSocket || oC;
    DC.WebSocketTransport = class {
      constructor(CC) {
        this.events = CC
      }
      send(CC) {
        this.ws.send(CC)
      }
      sendUnreliable(CC) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(CC, DC) {
        try {
          this.ws = new aC(CC, {
            headers: DC,
            protocols: this.protocols
          })
        } catch (lC) {
          this.ws = new aC(CC, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(CC, DC) {
        this.ws.close(CC, DC)
      }
      get isOpen() {
        return this.ws.readyState === aC.OPEN
      }
    }
  },
  10614: CC => {
    CC.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  10663: (CC, DC, lC) => {
    function oC(CC, DC) {
      DC.headers = CC.headers || {}, DC.statusMessage = CC.statusText, DC.statusCode = CC.status, DC.data = CC.response
    }

    function aC(CC, DC, lC) {
      return new Promise((function(aC, PC) {
        lC = lC || {};
        var AC, KC, LC, vC = new XMLHttpRequest,
          bC = lC.body,
          cC = lC.headers || {};
        for (AC in lC.timeout && (vC.timeout = lC.timeout), vC.ontimeout = vC.onerror = function(CC) {
            CC.timeout = "timeout" == CC.type, PC(CC)
          }, vC.onabort = function(CC) {
            CC.aborted = !0, PC(CC)
          }, vC.open(CC, DC.href || DC), vC.onload = function() {
            for (LC = vC.getAllResponseHeaders().trim().split(/[\r\n]+/), oC(vC, vC); KC = LC.shift();) KC = KC.split(": "), vC.headers[KC.shift().toLowerCase()] = KC.join(": ");
            if ((KC = vC.headers["content-type"]) && ~KC.indexOf("application/json")) try {
              vC.data = JSON.parse(vC.data, lC.reviver)
            } catch (CC) {
              return oC(vC, CC), PC(CC)
            }(vC.status >= 400 ? PC : aC)(vC)
          }, typeof FormData < "u" && bC instanceof FormData || bC && "object" == typeof bC && (cC["content-type"] = "application/json", bC = JSON.stringify(bC)), vC.withCredentials = !!lC.withCredentials, cC) vC.setRequestHeader(AC, cC[AC]);
        vC.send(bC), lC.signal && lC.signal.addEventListener("abort", (function() {
          vC.abort()
        }))
      }))
    }
    lC.r(DC), lC.d(DC, {
      del: () => LC,
      get: () => PC,
      patch: () => KC,
      post: () => AC,
      put: () => vC,
      send: () => aC
    });
    var PC = aC.bind(aC, "GET"),
      AC = aC.bind(aC, "POST"),
      KC = aC.bind(aC, "PATCH"),
      LC = aC.bind(aC, "DELETE"),
      vC = aC.bind(aC, "PUT")
  },
  10646: (CC, DC, lC) => {
    var oC, aC, PC;
    lC.r(DC), lC.d(DC, {
      ALWAYS: () => fD,
      C1: () => xC,
      DECIMAL_FIT: () => gD,
      DECIMAL_ROUND: () => GD,
      Decoder: () => LD,
      Encoder: () => WD,
      FLOAT32_OPTIONS: () => kD,
      NEVER: () => mD,
      Packr: () => MD,
      RESERVE_START_SPACE: () => ND,
      RESET_BUFFER_MODE: () => YD,
      REUSE_BUFFER_MODE: () => zD,
      Unpackr: () => BC,
      addExtension: () => FD,
      clearSource: () => AD,
      decode: () => hD,
      decodeIter: () => pD,
      encode: () => HD,
      encodeIter: () => Cl,
      isNativeAccelerationEnabled: () => JC,
      mapsAsObjects: () => ll,
      pack: () => VD,
      roundFloat32: () => RD,
      unpack: () => bD,
      unpackMultiple: () => cD,
      useRecords: () => Dl
    });
    try {
      oC = new TextDecoder
    } catch (ol) {}
    var AC = 0;
    const KC = [];
    var LC, vC, bC, cC, hC, kC = KC,
      QC = 0,
      rC = {},
      yC = 0,
      iC = 0,
      XC = [],
      RC = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class EC {}
    const xC = new EC;
    xC.name = "MessagePack 0xC1";
    var nC, wC, uC, jC = !1,
      SC = 2;
    try {
      new Function("")
    } catch (ol) {
      SC = 1 / 0
    }
    class BC {
      constructor(CC) {
        CC && (!1 === CC.useRecords && void 0 === CC.mapsAsObjects && (CC.mapsAsObjects = !0), CC.sequential && !1 !== CC.trusted && (CC.trusted = !0, CC.structures || 0 == CC.useRecords || (CC.structures = [], CC.maxSharedStructures || (CC.maxSharedStructures = 0))), CC.structures ? CC.structures.sharedLength = CC.structures.length : CC.getStructures && ((CC.structures = []).uninitialized = !0, CC.structures.sharedLength = 0), CC.int64AsNumber && (CC.int64AsType = "number")), Object.assign(this, CC)
      }
      unpack(CC, DC) {
        if (aC) return PD((() => (AD(), this ? this.unpack(CC, DC) : BC.prototype.unpack.call(RC, CC, DC))));
        CC.buffer || CC.constructor !== ArrayBuffer || (CC = "undefined" !== typeof Buffer ? Buffer.from(CC) : new Uint8Array(CC)), "object" === typeof DC ? (PC = DC.end || CC.length, AC = DC.start || 0) : (AC = 0, PC = DC > -1 ? DC : CC.length), QC = 0, iC = 0, vC = null, kC = KC, bC = null, aC = CC;
        try {
          hC = CC.dataView || (CC.dataView = new DataView(CC.buffer, CC.byteOffset, CC.byteLength))
        } catch (ol) {
          if (aC = null, CC instanceof Uint8Array) throw ol;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (CC && "object" == typeof CC ? CC.constructor.name : typeof CC))
        }
        if (this instanceof BC) {
          if (rC = this, this.structures) return LC = this.structures, sC(DC);
          (!LC || LC.length > 0) && (LC = [])
        } else rC = RC, (!LC || LC.length > 0) && (LC = []);
        return sC(DC)
      }
      unpackMultiple(CC, DC) {
        let lC, oC = 0;
        try {
          jC = !0;
          let aC = CC.length,
            PC = this ? this.unpack(CC, aC) : vD.unpack(CC, aC);
          if (!DC) {
            for (lC = [PC]; AC < aC;) oC = AC, lC.push(sC());
            return lC
          }
          if (!1 === DC(PC, oC, AC)) return;
          for (; AC < aC;)
            if (oC = AC, !1 === DC(sC(), oC, AC)) return
        } catch (ol) {
          throw ol.lastPosition = oC, ol.values = lC, ol
        } finally {
          jC = !1, AD()
        }
      }
      _mergeStructures(CC, DC) {
        wC && (CC = wC.call(this, CC)), CC = CC || [], Object.isFrozen(CC) && (CC = CC.map((CC => CC.slice(0))));
        for (let lC = 0, oC = CC.length; lC < oC; lC++) {
          let DC = CC[lC];
          DC && (DC.isShared = !0, lC >= 32 && (DC.highByte = lC - 32 >> 5))
        }
        CC.sharedLength = CC.length;
        for (let lC in DC || [])
          if (lC >= 0) {
            let oC = CC[lC],
              aC = DC[lC];
            aC && (oC && ((CC.restoreStructures || (CC.restoreStructures = []))[lC] = oC), CC[lC] = aC)
          } return this.structures = CC
      }
      decode(CC, DC) {
        return this.unpack(CC, DC)
      }
    }

    function sC(CC) {
      try {
        if (!rC.trusted && !jC) {
          let CC = LC.sharedLength || 0;
          CC < LC.length && (LC.length = CC)
        }
        let DC;
        if (rC.randomAccessStructure && aC[AC] < 64 && aC[AC] >= 32 && nC ? (DC = nC(aC, AC, PC, rC), aC = null, CC && CC.lazy || !DC || (DC = DC.toJSON()), AC = PC) : DC = UC(), bC && (AC = bC.postBundlePosition, bC = null), jC && (LC.restoreStructures = null), AC == PC) LC && LC.restoreStructures && ZC(), LC = null, aC = null, cC && (cC = null);
        else {
          if (AC > PC) throw new Error("Unexpected end of MessagePack data");
          if (!jC) {
            let CC;
            try {
              CC = JSON.stringify(DC, ((CC, DC) => "bigint" === typeof DC ? `${DC}n` : DC)).slice(0, 100)
            } catch (ol) {
              CC = "(JSON view not available " + ol + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + CC)
          }
        }
        return DC
      } catch (ol) {
        throw LC && LC.restoreStructures && ZC(), AD(), (ol instanceof RangeError || ol.message.startsWith("Unexpected end of buffer") || AC > PC) && (ol.incomplete = !0), ol
      }
    }

    function ZC() {
      for (let CC in LC.restoreStructures) LC[CC] = LC.restoreStructures[CC];
      LC.restoreStructures = null
    }

    function UC() {
      let CC = aC[AC++];
      if (CC < 160) {
        if (CC < 128) {
          if (CC < 64) return CC;
          {
            let DC = LC[63 & CC] || rC.getStructures && IC()[63 & CC];
            return DC ? (DC.read || (DC.read = dC(DC, 63 & CC)), DC.read()) : CC
          }
        }
        if (CC < 144) {
          if (CC -= 128, rC.mapsAsObjects) {
            let DC = {};
            for (let lC = 0; lC < CC; lC++) {
              let CC = NC();
              "__proto__" === CC && (CC = "__proto_"), DC[CC] = UC()
            }
            return DC
          } {
            let DC = new Map;
            for (let lC = 0; lC < CC; lC++) DC.set(UC(), UC());
            return DC
          }
        } {
          CC -= 144;
          let DC = new Array(CC);
          for (let lC = 0; lC < CC; lC++) DC[lC] = UC();
          return rC.freezeData ? Object.freeze(DC) : DC
        }
      }
      if (CC < 192) {
        let DC = CC - 160;
        if (iC >= AC) return vC.slice(AC - yC, (AC += DC) - yC);
        if (0 == iC && PC < 140) {
          let CC = DC < 16 ? fC(DC) : mC(DC);
          if (null != CC) return CC
        }
        return eC(DC)
      } {
        let DC;
        switch (CC) {
          case 192:
            return null;
          case 193:
            return bC ? (DC = UC(), DC > 0 ? bC[1].slice(bC.position1, bC.position1 += DC) : bC[0].slice(bC.position0, bC.position0 -= DC)) : xC;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (DC = aC[AC++], void 0 === DC) throw new Error("Unexpected end of buffer");
            return gC(DC);
          case 197:
            return DC = hC.getUint16(AC), AC += 2, gC(DC);
          case 198:
            return DC = hC.getUint32(AC), AC += 4, gC(DC);
          case 199:
            return zC(aC[AC++]);
          case 200:
            return DC = hC.getUint16(AC), AC += 2, zC(DC);
          case 201:
            return DC = hC.getUint32(AC), AC += 4, zC(DC);
          case 202:
            if (DC = hC.getFloat32(AC), rC.useFloat32 > 2) {
              let CC = KD[(127 & aC[AC]) << 1 | aC[AC + 1] >> 7];
              return AC += 4, (CC * DC + (DC > 0 ? .5 : -.5) | 0) / CC
            }
            return AC += 4, DC;
          case 203:
            return DC = hC.getFloat64(AC), AC += 8, DC;
          case 204:
            return aC[AC++];
          case 205:
            return DC = hC.getUint16(AC), AC += 2, DC;
          case 206:
            return DC = hC.getUint32(AC), AC += 4, DC;
          case 207:
            return "number" === rC.int64AsType ? (DC = 4294967296 * hC.getUint32(AC), DC += hC.getUint32(AC + 4)) : "string" === rC.int64AsType ? DC = hC.getBigUint64(AC).toString() : "auto" === rC.int64AsType ? (DC = hC.getBigUint64(AC), DC <= BigInt(2) << BigInt(52) && (DC = Number(DC))) : DC = hC.getBigUint64(AC), AC += 8, DC;
          case 208:
            return hC.getInt8(AC++);
          case 209:
            return DC = hC.getInt16(AC), AC += 2, DC;
          case 210:
            return DC = hC.getInt32(AC), AC += 4, DC;
          case 211:
            return "number" === rC.int64AsType ? (DC = 4294967296 * hC.getInt32(AC), DC += hC.getUint32(AC + 4)) : "string" === rC.int64AsType ? DC = hC.getBigInt64(AC).toString() : "auto" === rC.int64AsType ? (DC = hC.getBigInt64(AC), DC >= BigInt(-2) << BigInt(52) && DC <= BigInt(2) << BigInt(52) && (DC = Number(DC))) : DC = hC.getBigInt64(AC), AC += 8, DC;
          case 212:
            if (DC = aC[AC++], 114 == DC) return CD(63 & aC[AC++]);
            {
              let CC = XC[DC];
              if (CC) return CC.read ? (AC++, CC.read(UC())) : CC.noBuffer ? (AC++, CC()) : CC(aC.subarray(AC, ++AC));
              throw new Error("Unknown extension " + DC)
            }
          case 213:
            return DC = aC[AC], 114 == DC ? (AC++, CD(63 & aC[AC++], aC[AC++])) : zC(2);
          case 214:
            return zC(4);
          case 215:
            return zC(8);
          case 216:
            return zC(16);
          case 217:
            return DC = aC[AC++], iC >= AC ? vC.slice(AC - yC, (AC += DC) - yC) : qC(DC);
          case 218:
            return DC = hC.getUint16(AC), iC >= (AC += 2) ? vC.slice(AC - yC, (AC += DC) - yC) : tC(DC);
          case 219:
            return DC = hC.getUint32(AC), iC >= (AC += 4) ? vC.slice(AC - yC, (AC += DC) - yC) : FC(DC);
          case 220:
            return DC = hC.getUint16(AC), AC += 2, VC(DC);
          case 221:
            return DC = hC.getUint32(AC), AC += 4, VC(DC);
          case 222:
            return DC = hC.getUint16(AC), AC += 2, HC(DC);
          case 223:
            return DC = hC.getUint32(AC), AC += 4, HC(DC);
          default:
            if (CC >= 224) return CC - 256;
            if (void 0 === CC) {
              let CC = new Error("Unexpected end of MessagePack data");
              throw CC.incomplete = !0, CC
            }
            throw new Error("Unknown MessagePack token " + CC)
        }
      }
    }
    const TC = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function dC(CC, DC) {
      function lC() {
        if (lC.count++ > SC) {
          let lC = CC.read = new Function("r", "return function(){return " + (rC.freezeData ? "Object.freeze" : "") + "({" + CC.map((CC => "__proto__" === CC ? "__proto_:r()" : TC.test(CC) ? CC + ":r()" : "[" + JSON.stringify(CC) + "]:r()")).join(",") + "})}")(UC);
          return 0 === CC.highByte && (CC.read = MC(DC, CC.read)), lC()
        }
        let oC = {};
        for (let DC = 0, lC = CC.length; DC < lC; DC++) {
          let lC = CC[DC];
          "__proto__" === lC && (lC = "__proto_"), oC[lC] = UC()
        }
        return rC.freezeData ? Object.freeze(oC) : oC
      }
      return lC.count = 0, 0 === CC.highByte ? MC(DC, lC) : lC
    }
    const MC = (CC, DC) => function() {
      let lC = aC[AC++];
      if (0 === lC) return DC();
      let oC = CC < 32 ? -(CC + (lC << 5)) : CC + (lC << 5),
        PC = LC[oC] || IC()[oC];
      if (!PC) throw new Error("Record id is not defined for " + oC);
      return PC.read || (PC.read = dC(PC, CC)), PC.read()
    };

    function IC() {
      let CC = PD((() => (aC = null, rC.getStructures())));
      return LC = rC._mergeStructures(CC, LC)
    }
    var eC = OC,
      qC = OC,
      tC = OC,
      FC = OC;
    let JC = !1;

    function OC(CC) {
      let DC;
      if (CC < 16 && (DC = fC(CC))) return DC;
      if (CC > 64 && oC) return oC.decode(aC.subarray(AC, AC += CC));
      const lC = AC + CC,
        PC = [];
      for (DC = ""; AC < lC;) {
        const CC = aC[AC++];
        if (0 === (128 & CC)) PC.push(CC);
        else if (192 === (224 & CC)) {
          const DC = 63 & aC[AC++];
          PC.push((31 & CC) << 6 | DC)
        } else if (224 === (240 & CC)) {
          const DC = 63 & aC[AC++],
            lC = 63 & aC[AC++];
          PC.push((31 & CC) << 12 | DC << 6 | lC)
        } else if (240 === (248 & CC)) {
          let DC = (7 & CC) << 18 | (63 & aC[AC++]) << 12 | (63 & aC[AC++]) << 6 | 63 & aC[AC++];
          DC > 65535 && (DC -= 65536, PC.push(DC >>> 10 & 1023 | 55296), DC = 56320 | 1023 & DC), PC.push(DC)
        } else PC.push(CC);
        PC.length >= 4096 && (DC += WC.apply(String, PC), PC.length = 0)
      }
      return PC.length > 0 && (DC += WC.apply(String, PC)), DC
    }

    function VC(CC) {
      let DC = new Array(CC);
      for (let lC = 0; lC < CC; lC++) DC[lC] = UC();
      return rC.freezeData ? Object.freeze(DC) : DC
    }

    function HC(CC) {
      if (rC.mapsAsObjects) {
        let DC = {};
        for (let lC = 0; lC < CC; lC++) {
          let CC = NC();
          "__proto__" === CC && (CC = "__proto_"), DC[CC] = UC()
        }
        return DC
      } {
        let DC = new Map;
        for (let lC = 0; lC < CC; lC++) DC.set(UC(), UC());
        return DC
      }
    }
    var WC = String.fromCharCode;

    function mC(CC) {
      let DC = AC,
        lC = new Array(CC);
      for (let oC = 0; oC < CC; oC++) {
        const CC = aC[AC++];
        if ((128 & CC) > 0) return void(AC = DC);
        lC[oC] = CC
      }
      return WC.apply(String, lC)
    }

    function fC(CC) {
      if (CC < 4) {
        if (CC < 2) {
          if (0 === CC) return "";
          {
            let CC = aC[AC++];
            return (128 & CC) > 1 ? void(AC -= 1) : WC(CC)
          }
        } {
          let DC = aC[AC++],
            lC = aC[AC++];
          if ((128 & DC) > 0 || (128 & lC) > 0) return void(AC -= 2);
          if (CC < 3) return WC(DC, lC);
          let oC = aC[AC++];
          return (128 & oC) > 0 ? void(AC -= 3) : WC(DC, lC, oC)
        }
      } {
        let DC = aC[AC++],
          lC = aC[AC++],
          oC = aC[AC++],
          PC = aC[AC++];
        if ((128 & DC) > 0 || (128 & lC) > 0 || (128 & oC) > 0 || (128 & PC) > 0) return void(AC -= 4);
        if (CC < 6) {
          if (4 === CC) return WC(DC, lC, oC, PC);
          {
            let CC = aC[AC++];
            return (128 & CC) > 0 ? void(AC -= 5) : WC(DC, lC, oC, PC, CC)
          }
        }
        if (CC < 8) {
          let KC = aC[AC++],
            LC = aC[AC++];
          if ((128 & KC) > 0 || (128 & LC) > 0) return void(AC -= 6);
          if (CC < 7) return WC(DC, lC, oC, PC, KC, LC);
          let vC = aC[AC++];
          return (128 & vC) > 0 ? void(AC -= 7) : WC(DC, lC, oC, PC, KC, LC, vC)
        } {
          let KC = aC[AC++],
            LC = aC[AC++],
            vC = aC[AC++],
            bC = aC[AC++];
          if ((128 & KC) > 0 || (128 & LC) > 0 || (128 & vC) > 0 || (128 & bC) > 0) return void(AC -= 8);
          if (CC < 10) {
            if (8 === CC) return WC(DC, lC, oC, PC, KC, LC, vC, bC);
            {
              let CC = aC[AC++];
              return (128 & CC) > 0 ? void(AC -= 9) : WC(DC, lC, oC, PC, KC, LC, vC, bC, CC)
            }
          }
          if (CC < 12) {
            let cC = aC[AC++],
              hC = aC[AC++];
            if ((128 & cC) > 0 || (128 & hC) > 0) return void(AC -= 10);
            if (CC < 11) return WC(DC, lC, oC, PC, KC, LC, vC, bC, cC, hC);
            let kC = aC[AC++];
            return (128 & kC) > 0 ? void(AC -= 11) : WC(DC, lC, oC, PC, KC, LC, vC, bC, cC, hC, kC)
          } {
            let cC = aC[AC++],
              hC = aC[AC++],
              kC = aC[AC++],
              QC = aC[AC++];
            if ((128 & cC) > 0 || (128 & hC) > 0 || (128 & kC) > 0 || (128 & QC) > 0) return void(AC -= 12);
            if (CC < 14) {
              if (12 === CC) return WC(DC, lC, oC, PC, KC, LC, vC, bC, cC, hC, kC, QC);
              {
                let CC = aC[AC++];
                return (128 & CC) > 0 ? void(AC -= 13) : WC(DC, lC, oC, PC, KC, LC, vC, bC, cC, hC, kC, QC, CC)
              }
            } {
              let rC = aC[AC++],
                yC = aC[AC++];
              if ((128 & rC) > 0 || (128 & yC) > 0) return void(AC -= 14);
              if (CC < 15) return WC(DC, lC, oC, PC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC);
              let iC = aC[AC++];
              return (128 & iC) > 0 ? void(AC -= 15) : WC(DC, lC, oC, PC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC)
            }
          }
        }
      }
    }

    function GC() {
      let CC, DC = aC[AC++];
      if (DC < 192) CC = DC - 160;
      else switch (DC) {
        case 217:
          CC = aC[AC++];
          break;
        case 218:
          CC = hC.getUint16(AC), AC += 2;
          break;
        case 219:
          CC = hC.getUint32(AC), AC += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return OC(CC)
    }

    function gC(CC) {
      return rC.copyBuffers ? Uint8Array.prototype.slice.call(aC, AC, AC += CC) : aC.subarray(AC, AC += CC)
    }

    function zC(CC) {
      let DC = aC[AC++];
      if (XC[DC]) {
        let lC;
        return XC[DC](aC.subarray(AC, lC = AC += CC), (CC => {
          AC = CC;
          try {
            return UC()
          } finally {
            AC = lC
          }
        }))
      }
      throw new Error("Unknown extension type " + DC)
    }
    var YC = new Array(4096);

    function NC() {
      let CC = aC[AC++];
      if (!(CC >= 160 && CC < 192)) return AC--, pC(UC());
      if (CC -= 160, iC >= AC) return vC.slice(AC - yC, (AC += CC) - yC);
      if (!(0 == iC && PC < 180)) return eC(CC);
      let DC, lC = 4095 & (CC << 5 ^ (CC > 1 ? hC.getUint16(AC) : CC > 0 ? aC[AC] : 0)),
        oC = YC[lC],
        KC = AC,
        LC = AC + CC - 3,
        bC = 0;
      if (oC && oC.bytes == CC) {
        for (; KC < LC;) {
          if (DC = hC.getUint32(KC), DC != oC[bC++]) {
            KC = 1879048192;
            break
          }
          KC += 4
        }
        for (LC += 3; KC < LC;)
          if (DC = aC[KC++], DC != oC[bC++]) {
            KC = 1879048192;
            break
          } if (KC === LC) return AC = KC, oC.string;
        LC -= 3, KC = AC
      }
      for (oC = [], YC[lC] = oC, oC.bytes = CC; KC < LC;) DC = hC.getUint32(KC), oC.push(DC), KC += 4;
      for (LC += 3; KC < LC;) DC = aC[KC++], oC.push(DC);
      let cC = CC < 16 ? fC(CC) : mC(CC);
      return oC.string = null != cC ? cC : eC(CC)
    }

    function pC(CC) {
      if ("string" === typeof CC) return CC;
      if ("number" === typeof CC || "boolean" === typeof CC || "bigint" === typeof CC) return CC.toString();
      if (null == CC) return CC + "";
      if (rC.allowArraysInMapKeys && Array.isArray(CC) && CC.flat().every((CC => ["string", "number", "boolean", "bigint"].includes(typeof CC)))) return CC.flat().toString();
      throw new Error("Invalid property type for record: " + typeof CC)
    }
    const CD = (CC, DC) => {
      let lC = UC().map(pC),
        oC = CC;
      void 0 !== DC && (CC = CC < 32 ? -((DC << 5) + CC) : (DC << 5) + CC, lC.highByte = DC);
      let aC = LC[CC];
      return aC && (aC.isShared || jC) && ((LC.restoreStructures || (LC.restoreStructures = []))[CC] = aC), LC[CC] = lC, lC.read = dC(lC, oC), lC.read()
    };
    XC[0] = () => {}, XC[0].noBuffer = !0, XC[66] = CC => {
      let DC = CC.length,
        lC = BigInt(128 & CC[0] ? CC[0] - 256 : CC[0]);
      for (let oC = 1; oC < DC; oC++) lC <<= BigInt(8), lC += BigInt(CC[oC]);
      return lC
    };
    let DD = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    XC[101] = () => {
      let CC = UC();
      return (DD[CC[0]] || Error)(CC[1], {
        cause: CC[2]
      })
    }, XC[105] = CC => {
      if (!1 === rC.structuredClone) throw new Error("Structured clone extension is disabled");
      let DC = hC.getUint32(AC - 4);
      cC || (cC = new Map);
      let lC, oC = aC[AC];
      lC = oC >= 144 && oC < 160 || 220 == oC || 221 == oC ? [] : {};
      let PC = {
        target: lC
      };
      cC.set(DC, PC);
      let KC = UC();
      return PC.used ? Object.assign(lC, KC) : (PC.target = KC, KC)
    }, XC[112] = CC => {
      if (!1 === rC.structuredClone) throw new Error("Structured clone extension is disabled");
      let DC = hC.getUint32(AC - 4),
        lC = cC.get(DC);
      return lC.used = !0, lC.target
    }, XC[115] = () => new Set(UC());
    const lD = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((CC => CC + "Array"));
    let oD = "object" === typeof globalThis ? globalThis : window;
    XC[116] = CC => {
      let DC = CC[0],
        lC = lD[DC];
      if (!lC) {
        if (16 === DC) {
          let DC = new ArrayBuffer(CC.length - 1);
          return new Uint8Array(DC).set(CC.subarray(1)), DC
        }
        throw new Error("Could not find typed array for code " + DC)
      }
      return new oD[lC](Uint8Array.prototype.slice.call(CC, 1).buffer)
    }, XC[120] = () => {
      let CC = UC();
      return new RegExp(CC[0], CC[1])
    };
    const aD = [];

    function PD(CC) {
      uC && uC();
      let DC = PC,
        lC = AC,
        oC = QC,
        KC = yC,
        XC = iC,
        RC = vC,
        EC = kC,
        xC = cC,
        nC = bC,
        wC = new Uint8Array(aC.slice(0, PC)),
        SC = LC,
        BC = LC.slice(0, LC.length),
        sC = rC,
        ZC = jC,
        UC = CC();
      return PC = DC, AC = lC, QC = oC, yC = KC, iC = XC, vC = RC, kC = EC, cC = xC, bC = nC, aC = wC, jC = ZC, (LC = SC).splice(0, LC.length, ...BC), rC = sC, hC = new DataView(aC.buffer, aC.byteOffset, aC.byteLength), UC
    }

    function AD() {
      aC = null, cC = null, LC = null
    }
    XC[98] = CC => {
      let DC = (CC[0] << 24) + (CC[1] << 16) + (CC[2] << 8) + CC[3],
        lC = AC;
      return AC += DC - CC.length, bC = aD, (bC = [GC(), GC()]).position0 = 0, bC.position1 = 0, bC.postBundlePosition = AC, AC = lC, UC()
    }, XC[255] = CC => 4 == CC.length ? new Date(1e3 * (16777216 * CC[0] + (CC[1] << 16) + (CC[2] << 8) + CC[3])) : 8 == CC.length ? new Date(((CC[0] << 22) + (CC[1] << 14) + (CC[2] << 6) + (CC[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & CC[3]) + 16777216 * CC[4] + (CC[5] << 16) + (CC[6] << 8) + CC[7])) : 12 == CC.length ? new Date(((CC[0] << 24) + (CC[1] << 16) + (CC[2] << 8) + CC[3]) / 1e6 + 1e3 * ((128 & CC[4] ? -281474976710656 : 0) + 1099511627776 * CC[6] + 4294967296 * CC[7] + 16777216 * CC[8] + (CC[9] << 16) + (CC[10] << 8) + CC[11])) : new Date("invalid");
    const KD = new Array(147);
    for (let al = 0; al < 256; al++) KD[al] = +("1e" + Math.floor(45.15 - .30103 * al));
    const LD = BC;
    var vD = new BC({
      useRecords: !1
    });
    const bD = vD.unpack,
      cD = vD.unpackMultiple,
      hD = vD.unpack,
      kD = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let QD, rD, yD, iD = new Float32Array(1),
      XD = new Uint8Array(iD.buffer, 0, 4);

    function RD(CC) {
      iD[0] = CC;
      let DC = KD[(127 & XD[3]) << 1 | XD[2] >> 7];
      return (DC * CC + (CC > 0 ? .5 : -.5) | 0) / DC
    }
    try {
      QD = new TextEncoder
    } catch (ol) {}
    const ED = "undefined" !== typeof Buffer,
      xD = ED ? function(CC) {
        return Buffer.allocUnsafeSlow(CC)
      } : Uint8Array,
      nD = ED ? Buffer : Uint8Array,
      wD = ED ? 4294967296 : 2144337920;
    let uD, jD, SD, BD, sD, ZD = 0,
      UD = null;
    const TD = /[\u0080-\uFFFF]/,
      dD = Symbol("record-id");
    class MD extends BC {
      constructor(CC) {
        let DC, lC, oC, aC;
        super(CC), this.offset = 0;
        let PC = nD.prototype.utf8Write ? function(CC, DC) {
            return uD.utf8Write(CC, DC, uD.byteLength - DC)
          } : !(!QD || !QD.encodeInto) && function(CC, DC) {
            return QD.encodeInto(CC, uD.subarray(DC)).written
          },
          AC = this;
        CC || (CC = {});
        let KC = CC && CC.sequential,
          LC = CC.structures || CC.saveStructures,
          vC = CC.maxSharedStructures;
        if (null == vC && (vC = LC ? 32 : 0), vC > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        CC.structuredClone && void 0 == CC.moreTypes && (this.moreTypes = !0);
        let bC = CC.maxOwnStructures;
        null == bC && (bC = LC ? 32 : 64), this.structures || 0 == CC.useRecords || (this.structures = []);
        let cC = vC > 32 || bC + vC > 64,
          hC = vC + 64,
          kC = vC + bC + 64;
        if (kC > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let QC = [],
          rC = 0,
          yC = 0;
        this.pack = this.encode = function(CC, PC) {
          if (uD || (uD = new xD(8192), SD = uD.dataView || (uD.dataView = new DataView(uD.buffer, 0, 8192)), ZD = 0), BD = uD.length - 10, BD - ZD < 2048 ? (uD = new xD(uD.length), SD = uD.dataView || (uD.dataView = new DataView(uD.buffer, 0, uD.length)), BD = uD.length - 10, ZD = 0) : ZD = ZD + 7 & 2147483640, DC = ZD, PC & ND && (ZD += 255 & PC), aC = AC.structuredClone ? new Map : null, AC.bundleStrings && "string" !== typeof CC ? (UD = [], UD.size = 1 / 0) : UD = null, oC = AC.structures, oC) {
            oC.uninitialized && (oC = AC._mergeStructures(AC.getStructures()));
            let CC = oC.sharedLength || 0;
            if (CC > vC) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + oC.sharedLength);
            if (!oC.transitions) {
              oC.transitions = Object.create(null);
              for (let DC = 0; DC < CC; DC++) {
                let CC = oC[DC];
                if (!CC) continue;
                let lC, aC = oC.transitions;
                for (let DC = 0, oC = CC.length; DC < oC; DC++) {
                  let oC = CC[DC];
                  lC = aC[oC], lC || (lC = aC[oC] = Object.create(null)), aC = lC
                }
                aC[dD] = DC + 64
              }
              this.lastNamedStructuresLength = CC
            }
            KC || (oC.nextId = CC + 64)
          }
          let LC;
          lC && (lC = !1);
          try {
            AC.randomAccessStructure && CC && CC.constructor && CC.constructor === Object ? BC(CC) : RC(CC);
            let lC = UD;
            if (UD && tD(DC, RC, 0), aC && aC.idsToInsert) {
              let CC = aC.idsToInsert.sort(((CC, DC) => CC.offset > DC.offset ? 1 : -1)),
                oC = CC.length,
                PC = -1;
              for (; lC && oC > 0;) {
                let aC = CC[--oC].offset + DC;
                aC < lC.stringsPosition + DC && -1 === PC && (PC = 0), aC > lC.position + DC ? PC >= 0 && (PC += 6) : (PC >= 0 && (SD.setUint32(lC.position + DC, SD.getUint32(lC.position + DC) + PC), PC = -1), lC = lC.previous, oC++)
              }
              PC >= 0 && lC && SD.setUint32(lC.position + DC, SD.getUint32(lC.position + DC) + PC), ZD += 6 * CC.length, ZD > BD && uC(ZD), AC.offset = ZD;
              let KC = function(CC, DC) {
                let lC, oC = 6 * DC.length,
                  aC = CC.length - oC;
                for (; lC = DC.pop();) {
                  let DC = lC.offset,
                    PC = lC.id;
                  CC.copyWithin(DC + oC, DC, aC), oC -= 6;
                  let AC = DC + oC;
                  CC[AC++] = 214, CC[AC++] = 105, CC[AC++] = PC >> 24, CC[AC++] = PC >> 16 & 255, CC[AC++] = PC >> 8 & 255, CC[AC++] = 255 & PC, aC = DC
                }
                return CC
              }(uD.subarray(DC, ZD), CC);
              return aC = null, KC
            }
            return AC.offset = ZD, PC & zD ? (uD.start = DC, uD.end = ZD, uD) : uD.subarray(DC, ZD)
          } catch (ol) {
            throw LC = ol, ol
          } finally {
            if (oC && (iC(), lC && AC.saveStructures)) {
              let lC = oC.sharedLength || 0,
                aC = uD.subarray(DC, ZD),
                KC = JD(oC, AC);
              if (!LC) return !1 === AC.saveStructures(KC, KC.isCompatible) ? AC.pack(CC, PC) : (AC.lastNamedStructuresLength = lC, uD.length > 1073741824 && (uD = null), aC)
            }
            uD.length > 1073741824 && (uD = null), PC & YD && (ZD = DC)
          }
        };
        const iC = () => {
            yC < 10 && yC++;
            let CC = oC.sharedLength || 0;
            if (oC.length > CC && !KC && (oC.length = CC), rC > 1e4) oC.transitions = null, yC = 0, rC = 0, QC.length > 0 && (QC = []);
            else if (QC.length > 0 && !KC) {
              for (let CC = 0, DC = QC.length; CC < DC; CC++) QC[CC][dD] = 0;
              QC = []
            }
          },
          XC = CC => {
            var DC = CC.length;
            DC < 16 ? uD[ZD++] = 144 | DC : DC < 65536 ? (uD[ZD++] = 220, uD[ZD++] = DC >> 8, uD[ZD++] = 255 & DC) : (uD[ZD++] = 221, SD.setUint32(ZD, DC), ZD += 4);
            for (let lC = 0; lC < DC; lC++) RC(CC[lC])
          },
          RC = CC => {
            ZD > BD && (uD = uC(ZD));
            var lC, oC = typeof CC;
            if ("string" === oC) {
              let oC, aC = CC.length;
              if (UD && aC >= 4 && aC < 4096) {
                if ((UD.size += aC) > 21760) {
                  let CC, lC, oC = (UD[0] ? 3 * UD[0].length + UD[1].length : 0) + 10;
                  ZD + oC > BD && (uD = uC(ZD + oC)), UD.position ? (lC = UD, uD[ZD] = 200, ZD += 3, uD[ZD++] = 98, CC = ZD - DC, ZD += 4, tD(DC, RC, 0), SD.setUint16(CC + DC - 3, ZD - DC - CC)) : (uD[ZD++] = 214, uD[ZD++] = 98, CC = ZD - DC, ZD += 4), UD = ["", ""], UD.previous = lC, UD.size = 0, UD.position = CC
                }
                let lC = TD.test(CC);
                return UD[lC ? 0 : 1] += CC, uD[ZD++] = 193, void RC(lC ? -aC : aC)
              }
              oC = aC < 32 ? 1 : aC < 256 ? 2 : aC < 65536 ? 3 : 5;
              let AC = 3 * aC;
              if (ZD + AC > BD && (uD = uC(ZD + AC)), aC < 64 || !PC) {
                let DC, PC, AC, KC = ZD + oC;
                for (DC = 0; DC < aC; DC++) PC = CC.charCodeAt(DC), PC < 128 ? uD[KC++] = PC : PC < 2048 ? (uD[KC++] = PC >> 6 | 192, uD[KC++] = 63 & PC | 128) : 55296 === (64512 & PC) && 56320 === (64512 & (AC = CC.charCodeAt(DC + 1))) ? (PC = 65536 + ((1023 & PC) << 10) + (1023 & AC), DC++, uD[KC++] = PC >> 18 | 240, uD[KC++] = PC >> 12 & 63 | 128, uD[KC++] = PC >> 6 & 63 | 128, uD[KC++] = 63 & PC | 128) : (uD[KC++] = PC >> 12 | 224, uD[KC++] = PC >> 6 & 63 | 128, uD[KC++] = 63 & PC | 128);
                lC = KC - ZD - oC
              } else lC = PC(CC, ZD + oC);
              lC < 32 ? uD[ZD++] = 160 | lC : lC < 256 ? (oC < 2 && uD.copyWithin(ZD + 2, ZD + 1, ZD + 1 + lC), uD[ZD++] = 217, uD[ZD++] = lC) : lC < 65536 ? (oC < 3 && uD.copyWithin(ZD + 3, ZD + 2, ZD + 2 + lC), uD[ZD++] = 218, uD[ZD++] = lC >> 8, uD[ZD++] = 255 & lC) : (oC < 5 && uD.copyWithin(ZD + 5, ZD + 3, ZD + 3 + lC), uD[ZD++] = 219, SD.setUint32(ZD, lC), ZD += 4), ZD += lC
            } else if ("number" === oC)
              if (CC >>> 0 === CC) CC < 32 || CC < 128 && !1 === this.useRecords || CC < 64 && !this.randomAccessStructure ? uD[ZD++] = CC : CC < 256 ? (uD[ZD++] = 204, uD[ZD++] = CC) : CC < 65536 ? (uD[ZD++] = 205, uD[ZD++] = CC >> 8, uD[ZD++] = 255 & CC) : (uD[ZD++] = 206, SD.setUint32(ZD, CC), ZD += 4);
              else if ((CC | 0) === CC) CC >= -32 ? uD[ZD++] = 256 + CC : CC >= -128 ? (uD[ZD++] = 208, uD[ZD++] = CC + 256) : CC >= -32768 ? (uD[ZD++] = 209, SD.setInt16(ZD, CC), ZD += 2) : (uD[ZD++] = 210, SD.setInt32(ZD, CC), ZD += 4);
            else {
              let DC;
              if ((DC = this.useFloat32) > 0 && CC < 4294967296 && CC >= -2147483648) {
                let lC;
                if (uD[ZD++] = 202, SD.setFloat32(ZD, CC), DC < 4 || ((lC = CC * KD[(127 & uD[ZD]) << 1 | uD[ZD + 1] >> 7]) | 0) === lC) return void(ZD += 4);
                ZD--
              }
              uD[ZD++] = 203, SD.setFloat64(ZD, CC), ZD += 8
            } else if ("object" === oC || "function" === oC)
              if (CC) {
                if (aC) {
                  let lC = aC.get(CC);
                  if (lC) {
                    if (!lC.id) {
                      let CC = aC.idsToInsert || (aC.idsToInsert = []);
                      lC.id = CC.push(lC)
                    }
                    return uD[ZD++] = 214, uD[ZD++] = 112, SD.setUint32(ZD, lC.id), void(ZD += 4)
                  }
                  aC.set(CC, {
                    offset: ZD - DC
                  })
                }
                let PC = CC.constructor;
                if (PC === Object) wC(CC);
                else if (PC === Array) XC(CC);
                else if (PC === Map)
                  if (this.mapAsEmptyObject) uD[ZD++] = 128;
                  else {
                    (lC = CC.size) < 16 ? uD[ZD++] = 128 | lC : lC < 65536 ? (uD[ZD++] = 222, uD[ZD++] = lC >> 8, uD[ZD++] = 255 & lC) : (uD[ZD++] = 223, SD.setUint32(ZD, lC), ZD += 4);
                    for (let [DC, lC] of CC) RC(DC), RC(lC)
                  }
                else {
                  for (let DC = 0, lC = rD.length; DC < lC; DC++) {
                    if (CC instanceof yD[DC]) {
                      let lC = rD[DC];
                      if (lC.write) {
                        lC.type && (uD[ZD++] = 212, uD[ZD++] = lC.type, uD[ZD++] = 0);
                        let DC = lC.write.call(this, CC);
                        return void(DC === CC ? Array.isArray(CC) ? XC(CC) : wC(CC) : RC(DC))
                      }
                      let oC, aC = uD,
                        PC = SD,
                        AC = ZD;
                      uD = null;
                      try {
                        oC = lC.pack.call(this, CC, (CC => (uD = aC, aC = null, ZD += CC, ZD > BD && uC(ZD), {
                          target: uD,
                          targetView: SD,
                          position: ZD - CC
                        })), RC)
                      } finally {
                        aC && (uD = aC, SD = PC, ZD = AC, BD = uD.length - 10)
                      }
                      return void(oC && (oC.length + ZD > BD && uC(oC.length + ZD), ZD = qD(oC, uD, ZD, lC.type)))
                    }
                  }
                  if (Array.isArray(CC)) XC(CC);
                  else {
                    if (CC.toJSON) {
                      const DC = CC.toJSON();
                      if (DC !== CC) return RC(DC)
                    }
                    if ("function" === oC) return RC(this.writeFunction && this.writeFunction(CC));
                    wC(CC)
                  }
                }
              } else uD[ZD++] = 192;
            else if ("boolean" === oC) uD[ZD++] = CC ? 195 : 194;
            else if ("bigint" === oC) {
              if (CC < BigInt(1) << BigInt(63) && CC >= -(BigInt(1) << BigInt(63))) uD[ZD++] = 211, SD.setBigInt64(ZD, CC);
              else if (CC < BigInt(1) << BigInt(64) && CC > 0) uD[ZD++] = 207, SD.setBigUint64(ZD, CC);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return RC(CC.toString());
                  if (this.useBigIntExtension && CC < BigInt(2) ** BigInt(1023) && CC > -(BigInt(2) ** BigInt(1023))) {
                    uD[ZD++] = 199, ZD++, uD[ZD++] = 66;
                    let DC, lC = [];
                    do {
                      let oC = CC & BigInt(255);
                      DC = (oC & BigInt(128)) === (CC < BigInt(0) ? BigInt(128) : BigInt(0)), lC.push(oC), CC >>= BigInt(8)
                    } while (CC !== BigInt(0) && CC !== BigInt(-1) || !DC);
                    uD[ZD - 2] = lC.length;
                    for (let CC = lC.length; CC > 0;) uD[ZD++] = Number(lC[--CC]);
                    return
                  }
                  throw new RangeError(CC + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                uD[ZD++] = 203, SD.setFloat64(ZD, Number(CC))
              }
              ZD += 8
            } else {
              if ("undefined" !== oC) throw new Error("Unknown type: " + oC);
              this.encodeUndefinedAsNil ? uD[ZD++] = 192 : (uD[ZD++] = 212, uD[ZD++] = 0, uD[ZD++] = 0)
            }
          },
          EC = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? CC => {
            let DC;
            if (this.skipValues) {
              DC = [];
              for (let lC in CC) "function" === typeof CC.hasOwnProperty && !CC.hasOwnProperty(lC) || this.skipValues.includes(CC[lC]) || DC.push(lC)
            } else DC = Object.keys(CC);
            let lC, oC = DC.length;
            if (oC < 16 ? uD[ZD++] = 128 | oC : oC < 65536 ? (uD[ZD++] = 222, uD[ZD++] = oC >> 8, uD[ZD++] = 255 & oC) : (uD[ZD++] = 223, SD.setUint32(ZD, oC), ZD += 4), this.coercibleKeyAsNumber)
              for (let aC = 0; aC < oC; aC++) {
                lC = DC[aC];
                let oC = Number(lC);
                RC(isNaN(oC) ? lC : oC), RC(CC[lC])
              } else
                for (let aC = 0; aC < oC; aC++) RC(lC = DC[aC]), RC(CC[lC])
          } : CC => {
            uD[ZD++] = 222;
            let lC = ZD - DC;
            ZD += 2;
            let oC = 0;
            for (let DC in CC)("function" !== typeof CC.hasOwnProperty || CC.hasOwnProperty(DC)) && (RC(DC), RC(CC[DC]), oC++);
            if (oC > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            uD[lC++ + DC] = oC >> 8, uD[lC + DC] = 255 & oC
          },
          xC = !1 === this.useRecords ? EC : CC.progressiveRecords && !cC ? CC => {
            let lC, aC, PC = oC.transitions || (oC.transitions = Object.create(null)),
              AC = ZD++ - DC;
            for (let KC in CC)
              if ("function" !== typeof CC.hasOwnProperty || CC.hasOwnProperty(KC)) {
                if (lC = PC[KC], lC) PC = lC;
                else {
                  let LC = Object.keys(CC),
                    vC = PC;
                  PC = oC.transitions;
                  let bC = 0;
                  for (let CC = 0, DC = LC.length; CC < DC; CC++) {
                    let DC = LC[CC];
                    lC = PC[DC], lC || (lC = PC[DC] = Object.create(null), bC++), PC = lC
                  }
                  AC + DC + 1 == ZD ? (ZD--, jC(PC, LC, bC)) : SC(PC, LC, AC, bC), aC = !0, PC = vC[KC]
                }
                RC(CC[KC])
              } if (!aC) {
              let lC = PC[dD];
              lC ? uD[AC + DC] = lC : SC(PC, Object.keys(CC), AC, 0)
            }
          } : CC => {
            let DC, lC = oC.transitions || (oC.transitions = Object.create(null)),
              aC = 0;
            for (let oC in CC)("function" !== typeof CC.hasOwnProperty || CC.hasOwnProperty(oC)) && (DC = lC[oC], DC || (DC = lC[oC] = Object.create(null), aC++), lC = DC);
            let PC = lC[dD];
            PC ? PC >= 96 && cC ? (uD[ZD++] = 96 + (31 & (PC -= 96)), uD[ZD++] = PC >> 5) : uD[ZD++] = PC : jC(lC, lC.__keys__ || Object.keys(CC), aC);
            for (let oC in CC)("function" !== typeof CC.hasOwnProperty || CC.hasOwnProperty(oC)) && RC(CC[oC])
          },
          nC = "function" == typeof this.useRecords && this.useRecords,
          wC = nC ? CC => {
            nC(CC) ? xC(CC) : EC(CC)
          } : xC,
          uC = CC => {
            let lC;
            if (CC > 16777216) {
              if (CC - DC > wD) throw new Error("Packed buffer would be larger than maximum buffer size");
              lC = Math.min(wD, 4096 * Math.round(Math.max((CC - DC) * (CC > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else lC = 1 + (Math.max(CC - DC << 2, uD.length - 1) >> 12) << 12;
            let oC = new xD(lC);
            return SD = oC.dataView || (oC.dataView = new DataView(oC.buffer, 0, lC)), CC = Math.min(CC, uD.length), uD.copy ? uD.copy(oC, 0, DC, CC) : oC.set(uD.slice(DC, CC)), ZD -= DC, DC = 0, BD = oC.length - 10, uD = oC
          },
          jC = (CC, DC, aC) => {
            let PC = oC.nextId;
            PC || (PC = 64), PC < hC && this.shouldShareStructure && !this.shouldShareStructure(DC) ? (PC = oC.nextOwnId, PC < kC || (PC = hC), oC.nextOwnId = PC + 1) : (PC >= kC && (PC = hC), oC.nextId = PC + 1);
            let AC = DC.highByte = PC >= 96 && cC ? PC - 96 >> 5 : -1;
            CC[dD] = PC, CC.__keys__ = DC, oC[PC - 64] = DC, PC < hC ? (DC.isShared = !0, oC.sharedLength = PC - 63, lC = !0, AC >= 0 ? (uD[ZD++] = 96 + (31 & PC), uD[ZD++] = AC) : uD[ZD++] = PC) : (AC >= 0 ? (uD[ZD++] = 213, uD[ZD++] = 114, uD[ZD++] = 96 + (31 & PC), uD[ZD++] = AC) : (uD[ZD++] = 212, uD[ZD++] = 114, uD[ZD++] = PC), aC && (rC += yC * aC), QC.length >= bC && (QC.shift()[dD] = 0), QC.push(CC), RC(DC))
          },
          SC = (CC, lC, oC, aC) => {
            let PC = uD,
              AC = ZD,
              KC = BD,
              LC = DC;
            uD = jD, ZD = 0, DC = 0, uD || (jD = uD = new xD(8192)), BD = uD.length - 10, jC(CC, lC, aC), jD = uD;
            let vC = ZD;
            if (uD = PC, ZD = AC, BD = KC, DC = LC, vC > 1) {
              let CC = ZD + vC - 1;
              CC > BD && uC(CC);
              let lC = oC + DC;
              uD.copyWithin(lC + vC, lC + 1, ZD), uD.set(jD.slice(0, vC), lC), ZD = CC
            } else uD[oC + DC] = jD[0]
          },
          BC = CC => {
            let aC = sD(CC, uD, DC, ZD, oC, uC, ((CC, DC, oC) => {
              if (oC) return lC = !0;
              ZD = DC;
              let aC = uD;
              return RC(CC), iC(), aC !== uD ? {
                position: ZD,
                targetView: SD,
                target: uD
              } : ZD
            }), this);
            if (0 === aC) return wC(CC);
            ZD = aC
          }
      }
      useBuffer(CC) {
        uD = CC, SD = uD.dataView || (uD.dataView = new DataView(uD.buffer, uD.byteOffset, uD.byteLength)), ZD = 0
      }
      set position(CC) {
        ZD = CC
      }
      get position() {
        return ZD
      }
      set buffer(CC) {
        uD = CC
      }
      get buffer() {
        return uD
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function ID(CC, DC, lC, oC) {
      let aC = CC.byteLength;
      if (aC + 1 < 256) {
        var {
          target: PC,
          position: AC
        } = lC(4 + aC);
        PC[AC++] = 199, PC[AC++] = aC + 1
      } else if (aC + 1 < 65536) {
        var {
          target: PC,
          position: AC
        } = lC(5 + aC);
        PC[AC++] = 200, PC[AC++] = aC + 1 >> 8, PC[AC++] = aC + 1 & 255
      } else {
        var {
          target: PC,
          position: AC,
          targetView: KC
        } = lC(7 + aC);
        PC[AC++] = 201, KC.setUint32(AC, aC + 1), AC += 4
      }
      PC[AC++] = 116, PC[AC++] = DC, CC.buffer || (CC = new Uint8Array(CC)), PC.set(new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength), AC)
    }

    function eD(CC, DC) {
      let lC = CC.byteLength;
      var oC, aC;
      if (lC < 256) {
        var {
          target: oC,
          position: aC
        } = DC(lC + 2);
        oC[aC++] = 196, oC[aC++] = lC
      } else if (lC < 65536) {
        var {
          target: oC,
          position: aC
        } = DC(lC + 3);
        oC[aC++] = 197, oC[aC++] = lC >> 8, oC[aC++] = 255 & lC
      } else {
        var {
          target: oC,
          position: aC,
          targetView: PC
        } = DC(lC + 5);
        oC[aC++] = 198, PC.setUint32(aC, lC), aC += 4
      }
      oC.set(CC, aC)
    }

    function qD(CC, DC, lC, oC) {
      let aC = CC.length;
      switch (aC) {
        case 1:
          DC[lC++] = 212;
          break;
        case 2:
          DC[lC++] = 213;
          break;
        case 4:
          DC[lC++] = 214;
          break;
        case 8:
          DC[lC++] = 215;
          break;
        case 16:
          DC[lC++] = 216;
          break;
        default:
          aC < 256 ? (DC[lC++] = 199, DC[lC++] = aC) : aC < 65536 ? (DC[lC++] = 200, DC[lC++] = aC >> 8, DC[lC++] = 255 & aC) : (DC[lC++] = 201, DC[lC++] = aC >> 24, DC[lC++] = aC >> 16 & 255, DC[lC++] = aC >> 8 & 255, DC[lC++] = 255 & aC)
      }
      return DC[lC++] = oC, DC.set(CC, lC), lC += aC
    }

    function tD(CC, DC, lC) {
      if (UD.length > 0) {
        SD.setUint32(UD.position + CC, ZD + lC - UD.position - CC), UD.stringsPosition = ZD - CC;
        let oC = UD;
        UD = null, DC(oC[0]), DC(oC[1])
      }
    }

    function FD(CC) {
      if (CC.Class) {
        if (!CC.pack && !CC.write) throw new Error("Extension has no pack or write function");
        if (CC.pack && !CC.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        yD.unshift(CC.Class), rD.unshift(CC)
      }! function(CC) {
        CC.unpack ? XC[CC.type] = CC.unpack : XC[CC.type] = CC
      }(CC)
    }

    function JD(CC, DC) {
      return CC.isCompatible = CC => {
        let lC = !CC || (DC.lastNamedStructuresLength || 0) === CC.length;
        return lC || DC._mergeStructures(CC), lC
      }, CC
    }
    yD = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, EC], rD = [{
      pack(CC, DC, lC) {
        let oC = CC.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === CC.getMilliseconds()) && oC >= 0 && oC < 4294967296) {
          let {
            target: CC,
            targetView: lC,
            position: aC
          } = DC(6);
          CC[aC++] = 214, CC[aC++] = 255, lC.setUint32(aC, oC)
        } else if (oC > 0 && oC < 4294967296) {
          let {
            target: lC,
            targetView: aC,
            position: PC
          } = DC(10);
          lC[PC++] = 215, lC[PC++] = 255, aC.setUint32(PC, 4e6 * CC.getMilliseconds() + (oC / 1e3 / 4294967296 | 0)), aC.setUint32(PC + 4, oC)
        } else if (isNaN(oC)) {
          if (this.onInvalidDate) return DC(0), lC(this.onInvalidDate());
          let {
            target: CC,
            targetView: oC,
            position: aC
          } = DC(3);
          CC[aC++] = 212, CC[aC++] = 255, CC[aC++] = 255
        } else {
          let {
            target: lC,
            targetView: aC,
            position: PC
          } = DC(15);
          lC[PC++] = 199, lC[PC++] = 12, lC[PC++] = 255, aC.setUint32(PC, 1e6 * CC.getMilliseconds()), aC.setBigInt64(PC + 4, BigInt(Math.floor(oC)))
        }
      }
    }, {
      pack(CC, DC, lC) {
        if (this.setAsEmptyObject) return DC(0), lC({});
        let oC = Array.from(CC),
          {
            target: aC,
            position: PC
          } = DC(this.moreTypes ? 3 : 0);
        this.moreTypes && (aC[PC++] = 212, aC[PC++] = 115, aC[PC++] = 0), lC(oC)
      }
    }, {
      pack(CC, DC, lC) {
        let {
          target: oC,
          position: aC
        } = DC(this.moreTypes ? 3 : 0);
        this.moreTypes && (oC[aC++] = 212, oC[aC++] = 101, oC[aC++] = 0), lC([CC.name, CC.message, CC.cause])
      }
    }, {
      pack(CC, DC, lC) {
        let {
          target: oC,
          position: aC
        } = DC(this.moreTypes ? 3 : 0);
        this.moreTypes && (oC[aC++] = 212, oC[aC++] = 120, oC[aC++] = 0), lC([CC.source, CC.flags])
      }
    }, {
      pack(CC, DC) {
        this.moreTypes ? ID(CC, 16, DC) : eD(ED ? Buffer.from(CC) : new Uint8Array(CC), DC)
      }
    }, {
      pack(CC, DC) {
        let lC = CC.constructor;
        lC !== nD && this.moreTypes ? ID(CC, lD.indexOf(lC.name), DC) : eD(CC, DC)
      }
    }, {
      pack(CC, DC) {
        let {
          target: lC,
          position: oC
        } = DC(1);
        lC[oC] = 193
      }
    }];
    let OD = new MD({
      useRecords: !1
    });
    const VD = OD.pack,
      HD = OD.pack,
      WD = MD,
      {
        NEVER: mD,
        ALWAYS: fD,
        DECIMAL_ROUND: GD,
        DECIMAL_FIT: gD
      } = kD,
      zD = 512,
      YD = 1024,
      ND = 2048;
    const pD = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!CC || "object" !== typeof CC) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const lC = new BC(DC);
        let oC;
        const aC = CC => {
          let DC;
          oC && (CC = Buffer.concat([oC, CC]), oC = void 0);
          try {
            DC = lC.unpackMultiple(CC)
          } catch (aC) {
            if (!aC.incomplete) throw aC;
            oC = CC.slice(aC.lastPosition), DC = aC.values
          }
          return DC
        };
        return "function" === typeof CC[Symbol.iterator] ? function*() {
          for (const DC of CC) yield* aC(DC)
        }() : "function" === typeof CC[Symbol.asyncIterator] ? async function*() {
          for await (const DC of CC) yield* aC(DC)
        }(): void 0
      },
      Cl = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (CC && "object" === typeof CC) {
          if ("function" === typeof CC[Symbol.iterator]) return function*(CC, DC) {
            const lC = new MD(DC);
            for (const oC of CC) yield lC.pack(oC)
          }(CC, DC);
          if ("function" === typeof CC.then || "function" === typeof CC[Symbol.asyncIterator]) return async function*(CC, DC) {
            const lC = new MD(DC);
            for await (const oC of CC) yield lC.pack(oC)
          }(CC, DC);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Dl = !1,
      ll = !0
  },
  10600: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      $changes: () => rC,
      $childType: () => yC,
      $decoder: () => bC,
      $deleteByIndex: () => kC,
      $encoder: () => vC,
      $filter: () => cC,
      $getByIndex: () => hC,
      $numFields: () => SC,
      $refId: () => KC,
      $track: () => LC,
      $values: () => xC,
      ArraySchema: () => oo,
      Callbacks: () => aa,
      ChangeTree: () => Zl,
      CollectionSchema: () => Ao,
      Decoder: () => zo,
      Encoder: () => mo,
      FieldBuilder: () => vo,
      MapSchema: () => Po,
      Metadata: () => GD,
      OPERATION: () => aC,
      Reflection: () => Ca,
      ReflectionField: () => No,
      ReflectionType: () => po,
      Root: () => To,
      Schema: () => Zo,
      SetSchema: () => Ko,
      StateCallbackStrategy: () => oa,
      StateView: () => to,
      StreamSchema: () => Lo,
      TypeContext: () => JD,
      createPool: () => Aa,
      decode: () => RD,
      decodeKeyValueOperation: () => zl,
      decodeSchemaOperation: () => gl,
      defineCustomTypes: () => wD,
      defineTypes: () => So,
      deprecated: () => uo,
      dumpChanges: () => so,
      encode: () => DD,
      encodeArray: () => tl,
      encodeIndexedEntry: () => el,
      encodeKeyValueOperation: () => ql,
      encodeMapEntry: () => Il,
      encodeSchemaOperation: () => Ml,
      XQ: () => yo,
      fullStateOnly: () => Eo,
      getDecoderStateCallbacks: () => Da,
      getEncodeDescriptor: () => Cl,
      getRawChangesCallback: () => la,
      isBuilder: () => bo,
      patchOnly: () => Ro,
      registerType: () => nD,
      schema: () => Bo,
      t: () => Qo,
      type: () => xo,
      unreliable: () => Xo,
      view: () => io
    });
    const oC = 255;
    var aC;

    function PC(CC) {
      Object.defineProperty(CC, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(CC) {
      CC[CC.ADD = 128] = "ADD", CC[CC.REPLACE = 0] = "REPLACE", CC[CC.DELETE = 64] = "DELETE", CC[CC.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", CC[CC.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", CC[CC.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", CC[CC.CLEAR = 10] = "CLEAR", CC[CC.REVERSE = 15] = "REVERSE", CC[CC.MOVE = 32] = "MOVE", CC[CC.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", CC[CC.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(aC || (aC = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const AC = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const CC = "colyseus.symbolRegistry",
        DC = AC[CC] || (AC[CC] = Object.create(null));
      Symbol.for = function(CC) {
        return DC[CC] || (DC[CC] = Symbol(CC))
      }, Symbol.keyFor = function(CC) {
        for (const lC in DC)
          if (DC[lC] === CC) return lC
      }
    }
    const KC = Symbol.for("$refId"),
      LC = "~track",
      vC = "~encoder",
      bC = "~decoder",
      cC = "~filter",
      hC = "~getByIndex",
      kC = "~deleteByIndex",
      QC = "~resyncPrune",
      rC = Symbol.for("$changes"),
      yC = Symbol.for("$childType"),
      iC = Symbol.for("$proxyTarget"),
      XC = "~onEncodeEnd",
      RC = "~reset",
      EC = "~onDecodeEnd",
      xC = Symbol.for("$values"),
      nC = "~builder",
      wC = "~descriptors",
      uC = "~__encodeDescriptor",
      jC = "~encoders",
      SC = "~__numFields",
      BC = "~__refTypeFieldIndexes",
      sC = "~__viewFieldIndexes",
      ZC = "$__fieldIndexesByViewTag",
      UC = "~__unreliableFieldIndexes",
      TC = "~__patchOnlyFieldIndexes",
      dC = "~__fullSyncSkipIndexes",
      MC = "~__fullStateOnlyFieldIndexes",
      IC = "~__streamFieldIndexes",
      eC = "~__streamPriorities";
    let qC;
    try {
      qC = new TextEncoder
    } catch (Ka) {}
    const tC = new ArrayBuffer(8),
      FC = new Int32Array(tC),
      JC = new Float32Array(tC),
      OC = new Float64Array(tC),
      VC = new BigInt64Array(tC),
      HC = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(CC, DC) {
        for (var lC = 0, oC = 0, aC = 0, PC = CC.length; aC < PC; aC++)(lC = CC.charCodeAt(aC)) < 128 ? oC += 1 : lC < 2048 ? oC += 2 : lC < 55296 || lC >= 57344 ? oC += 3 : (aC++, oC += 4);
        return oC
      };

    function WC(CC, DC, lC) {
      for (var oC = 0, aC = 0, PC = DC.length; aC < PC; aC++)(oC = DC.charCodeAt(aC)) < 128 ? CC[lC.offset++] = oC : oC < 2048 ? (CC[lC.offset] = 192 | oC >> 6, CC[lC.offset + 1] = 128 | 63 & oC, lC.offset += 2) : oC < 55296 || oC >= 57344 ? (CC[lC.offset] = 224 | oC >> 12, CC[lC.offset + 1] = 128 | oC >> 6 & 63, CC[lC.offset + 2] = 128 | 63 & oC, lC.offset += 3) : (aC++, oC = 65536 + ((1023 & oC) << 10 | 1023 & DC.charCodeAt(aC)), CC[lC.offset] = 240 | oC >> 18, CC[lC.offset + 1] = 128 | oC >> 12 & 63, CC[lC.offset + 2] = 128 | oC >> 6 & 63, CC[lC.offset + 3] = 128 | 63 & oC, lC.offset += 4)
    }

    function mC(CC, DC, lC) {
      CC[lC.offset++] = 255 & DC
    }

    function fC(CC, DC, lC) {
      CC[lC.offset++] = 255 & DC, CC[lC.offset++] = DC >> 8 & 255
    }

    function GC(CC, DC, lC) {
      CC[lC.offset++] = 255 & DC, CC[lC.offset++] = DC >> 8 & 255
    }

    function gC(CC, DC, lC) {
      CC[lC.offset++] = 255 & DC, CC[lC.offset++] = DC >> 8 & 255, CC[lC.offset++] = DC >> 16 & 255, CC[lC.offset++] = DC >> 24 & 255
    }

    function zC(CC, DC, lC) {
      const oC = DC >> 24,
        aC = DC >> 16,
        PC = DC >> 8,
        AC = DC;
      CC[lC.offset++] = 255 & AC, CC[lC.offset++] = 255 & PC, CC[lC.offset++] = 255 & aC, CC[lC.offset++] = 255 & oC
    }

    function YC(CC, DC, lC) {
      const oC = Math.floor(DC / Math.pow(2, 32));
      zC(CC, DC >>> 0, lC), zC(CC, oC, lC)
    }

    function NC(CC, DC, lC) {
      const oC = DC / Math.pow(2, 32) | 0;
      zC(CC, DC >>> 0, lC), zC(CC, oC, lC)
    }

    function pC(CC, DC, lC) {
      JC[0] = DC, gC(CC, FC[0], lC)
    }

    function CD(CC, DC, lC) {
      OC[0] = DC, gC(CC, FC[0], lC), gC(CC, FC[1], lC)
    }
    const DD = {
        int8: mC,
        uint8: function(CC, DC, lC) {
          CC[lC.offset++] = 255 & DC
        },
        int16: fC,
        uint16: GC,
        int32: gC,
        uint32: zC,
        int64: YC,
        uint64: NC,
        bigint64: function(CC, DC, lC) {
          VC[0] = BigInt.asIntN(64, DC), gC(CC, FC[0], lC), gC(CC, FC[1], lC)
        },
        biguint64: function(CC, DC, lC) {
          VC[0] = BigInt.asIntN(64, DC), gC(CC, FC[0], lC), gC(CC, FC[1], lC)
        },
        float32: pC,
        float64: CD,
        boolean: function(CC, DC, lC) {
          CC[lC.offset++] = DC ? 1 : 0
        },
        string: function(CC, DC, lC) {
          DC || (DC = "");
          let oC = HC(DC, "utf8"),
            aC = 0;
          if (oC < 32) CC[lC.offset++] = 160 | oC, aC = 1;
          else if (oC < 256) CC[lC.offset++] = 217, CC[lC.offset++] = oC, aC = 2;
          else if (oC < 65536) CC[lC.offset++] = 218, GC(CC, oC, lC), aC = 3;
          else {
            if (!(oC < 4294967296)) throw new Error("String too long");
            CC[lC.offset++] = 219, zC(CC, oC, lC), aC = 5
          }
          return WC(CC, DC, lC), aC + oC
        },
        number: function CC(DC, lC, oC) {
          return isNaN(lC) ? CC(DC, 0, oC) : isFinite(lC) ? lC !== (0 | lC) ? Math.abs(lC) <= 34028235e31 && (JC[0] = lC, Math.abs(Math.abs(JC[0]) - Math.abs(lC)) < 1e-4) ? (DC[oC.offset++] = 202, pC(DC, lC, oC), 5) : (DC[oC.offset++] = 203, CD(DC, lC, oC), 9) : lC >= 0 ? lC < 128 ? (DC[oC.offset++] = 255 & lC, 1) : lC < 256 ? (DC[oC.offset++] = 204, DC[oC.offset++] = 255 & lC, 2) : lC < 65536 ? (DC[oC.offset++] = 205, GC(DC, lC, oC), 3) : lC < 4294967296 ? (DC[oC.offset++] = 206, zC(DC, lC, oC), 5) : (DC[oC.offset++] = 207, NC(DC, lC, oC), 9) : lC >= -32 ? (DC[oC.offset++] = 224 | lC + 32, 1) : lC >= -128 ? (DC[oC.offset++] = 208, mC(DC, lC, oC), 2) : lC >= -32768 ? (DC[oC.offset++] = 209, fC(DC, lC, oC), 3) : lC >= -2147483648 ? (DC[oC.offset++] = 210, gC(DC, lC, oC), 5) : (DC[oC.offset++] = 211, YC(DC, lC, oC), 9) : CC(DC, lC > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, oC)
        },
        utf8Write: WC,
        utf8Length: HC
      },
      lD = new ArrayBuffer(8),
      oD = new Int32Array(lD),
      aD = new Float32Array(lD),
      PD = new Float64Array(lD),
      AD = new BigUint64Array(lD),
      KD = new BigInt64Array(lD);

    function LD(CC, DC, lC) {
      lC > CC.length - DC.offset && (lC = CC.length - DC.offset);
      for (var oC = "", aC = 0, PC = DC.offset, AC = DC.offset + lC; PC < AC; PC++) {
        var KC = CC[PC];
        if (0 !== (128 & KC))
          if (192 !== (224 & KC))
            if (224 !== (240 & KC)) {
              if (240 !== (248 & KC)) {
                console.error("decode.utf8Read(): Invalid byte " + KC + " at offset " + PC + ". Skip to end of string: " + (DC.offset + lC));
                break
              }(aC = (7 & KC) << 18 | (63 & CC[++PC]) << 12 | (63 & CC[++PC]) << 6 | 63 & CC[++PC]) >= 65536 ? (aC -= 65536, oC += String.fromCharCode(55296 + (aC >>> 10), 56320 + (1023 & aC))) : oC += String.fromCharCode(aC)
            } else oC += String.fromCharCode((15 & KC) << 12 | (63 & CC[++PC]) << 6 | 63 & CC[++PC]);
        else oC += String.fromCharCode((31 & KC) << 6 | 63 & CC[++PC]);
        else oC += String.fromCharCode(KC)
      }
      return DC.offset += lC, oC
    }

    function vD(CC, DC) {
      return bD(CC, DC) << 24 >> 24
    }

    function bD(CC, DC) {
      return CC[DC.offset++]
    }

    function cD(CC, DC) {
      return hD(CC, DC) << 16 >> 16
    }

    function hD(CC, DC) {
      return CC[DC.offset++] | CC[DC.offset++] << 8
    }

    function kD(CC, DC) {
      return CC[DC.offset++] | CC[DC.offset++] << 8 | CC[DC.offset++] << 16 | CC[DC.offset++] << 24
    }

    function QD(CC, DC) {
      return kD(CC, DC) >>> 0
    }

    function rD(CC, DC) {
      return oD[0] = kD(CC, DC), aD[0]
    }

    function yD(CC, DC) {
      return oD[0] = kD(CC, DC), oD[1] = kD(CC, DC), PD[0]
    }

    function iD(CC, DC) {
      const lC = QD(CC, DC);
      return kD(CC, DC) * Math.pow(2, 32) + lC
    }

    function XD(CC, DC) {
      const lC = QD(CC, DC);
      return QD(CC, DC) * Math.pow(2, 32) + lC
    }
    const RD = {
        utf8Read: LD,
        int8: vD,
        uint8: bD,
        int16: cD,
        uint16: hD,
        int32: kD,
        uint32: QD,
        float32: rD,
        float64: yD,
        int64: iD,
        uint64: XD,
        bigint64: function(CC, DC) {
          return oD[0] = kD(CC, DC), oD[1] = kD(CC, DC), KD[0]
        },
        biguint64: function(CC, DC) {
          return oD[0] = kD(CC, DC), oD[1] = kD(CC, DC), AD[0]
        },
        boolean: function(CC, DC) {
          return bD(CC, DC) > 0
        },
        string: function(CC, DC) {
          const lC = CC[DC.offset++];
          let oC;
          return lC < 192 ? oC = 31 & lC : 217 === lC ? oC = bD(CC, DC) : 218 === lC ? oC = hD(CC, DC) : 219 === lC && (oC = QD(CC, DC)), LD(CC, DC, oC)
        },
        number: function(CC, DC) {
          const lC = CC[DC.offset++];
          return lC < 128 ? lC : 202 === lC ? rD(CC, DC) : 203 === lC ? yD(CC, DC) : 204 === lC ? bD(CC, DC) : 205 === lC ? hD(CC, DC) : 206 === lC ? QD(CC, DC) : 207 === lC ? XD(CC, DC) : 208 === lC ? vD(CC, DC) : 209 === lC ? cD(CC, DC) : 210 === lC ? kD(CC, DC) : 211 === lC ? iD(CC, DC) : lC > 223 ? -1 * (255 - lC + 1) : void 0
        },
        stringCheck: function(CC, DC) {
          const lC = CC[DC.offset];
          return lC < 192 && lC > 160 || 217 === lC || 218 === lC || 219 === lC
        }
      },
      ED = {},
      xD = new Map;

    function nD(CC, DC) {
      DC.constructor && (Object.prototype.hasOwnProperty.call(DC, "constructor") && null == DC.constructor[Symbol.metadata] && PC(DC.constructor), xD.set(DC.constructor, CC), ED[CC] = DC), DC.encode && (DD[CC] = DC.encode), DC.decode && (RD[CC] = DC.decode)
    }

    function wD(CC) {
      for (const DC in CC) nD(DC, CC[DC]);
      return CC => xo(CC)
    }
    const uD = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function jD() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function SD(CC) {
      return CC._stream ??= jD()
    }

    function BD(CC, DC, lC) {
      0 === DC.activeViews.size && SD(CC).broadcastPending.add(lC)
    }

    function sD(CC, DC, lC, oC) {
      const PC = CC._stream;
      if (void 0 === PC) return !0;
      let AC = !1;
      return PC.broadcastPending.delete(oC) ? AC = !0 : PC.sentBroadcast.delete(oC) && PC.broadcastDeletes.add(oC), DC.forEachActiveView((CC => {
        const DC = PC.pendingByView.get(CC.id);
        if (DC?.has(oC)) return DC.delete(oC), void(AC = !0);
        const KC = PC.sentByView.get(CC.id);
        if (KC?.has(oC)) {
          KC.delete(oC);
          let DC = CC.changes.get(lC);
          void 0 === DC && (DC = new Map, CC.changes.set(lC, DC)), DC.set(oC, aC.DELETE)
        }
      })), AC
    }

    function ZD(CC, DC) {
      const lC = CC._stream?.pendingByView;
      if (void 0 === lC) return !1;
      for (const [oC, aC] of lC)
        if (aC.size > 0 && void 0 !== DC.activeViews.get(oC)?.deref()) return !0;
      return !1
    }

    function UD(CC) {
      const DC = CC._stream;
      return void 0 !== DC && (DC.broadcastPending.size > 0 || DC.broadcastDeletes.size > 0)
    }

    function TD(CC, DC, lC) {
      const oC = SD(CC);
      let aC = oC.pendingByView.get(DC);
      void 0 === aC && (aC = new Set, oC.pendingByView.set(DC, aC)), aC.add(lC)
    }

    function dD(CC, DC) {
      const lC = CC._stream;
      void 0 !== lC && (lC.pendingByView.delete(DC), lC.sentByView.delete(DC), lC.priorityByView?.delete(DC))
    }
    const MD = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function ID(CC) {
      if (null == CC || "object" !== typeof CC) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: DC,
        max: lC
      } = CC;
      if ("number" !== typeof DC || "number" !== typeof lC || !(lC > DC) || !Number.isFinite(DC) || !Number.isFinite(lC)) throw new Error(`t.quantized(): require finite min < max (got min=${DC}, max=${lC}).`);
      const oC = CC.bits ?? 16;
      if (8 !== oC && 16 !== oC && 32 !== oC) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${oC}).`);
      const aC = CC.mode ?? "clamp";
      if ("clamp" !== aC && "wrap" !== aC) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(aC)}).`);
      const PC = "wrap" === aC,
        AC = Math.pow(2, oC);
      return {
        min: DC,
        max: lC,
        bits: oC,
        wrap: PC,
        wire: MD[oC],
        range: lC - DC,
        span: PC ? AC : DC === -lC ? AC - 2 : AC - 1
      }
    }

    function eD(CC) {
      return null !== CC && "object" === typeof CC && void 0 !== CC.quantized
    }

    function qD(CC, DC) {
      if (CC.wrap) {
        if (!Number.isFinite(DC)) return 0;
        const lC = CC.range;
        let oC = (DC - CC.min) % lC;
        oC < 0 && (oC += lC);
        const aC = CC.span;
        return Math.floor(oC / lC * aC + .5) % aC
      }
      if (DC !== DC) return 0;
      const lC = DC < CC.min ? CC.min : DC > CC.max ? CC.max : DC;
      return Math.floor((lC - CC.min) / CC.range * CC.span + .5)
    }

    function tD(CC, DC) {
      return CC.min + DC / CC.span * CC.range
    }

    function FD(CC) {
      const DC = DD[CC.wire];
      return (lC, oC, aC) => DC(lC, qD(CC, oC), aC)
    }
    class JD {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(CC) {
        const DC = Object.getPrototypeOf(CC);
        if (DC !== Zo) {
          let lC = JD.inheritedTypes.get(DC);
          lC || (lC = new Set, JD.inheritedTypes.set(DC, lC)), lC.add(CC)
        }
      }
      static cache(CC) {
        let DC = JD.cachedContexts.get(CC);
        return DC || (DC = new JD(CC), JD.cachedContexts.set(CC, DC)), DC
      }
      constructor(CC) {
        CC && this.discoverTypes(CC)
      }
      has(CC) {
        return this.schemas.has(CC)
      }
      get(CC) {
        return this.types[CC]
      }
      add(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(CC) && (this.types[DC] = CC, null == CC[Symbol.metadata] && GD.initialize(CC), this.schemas.set(CC, DC), !0)
      }
      getTypeId(CC) {
        return this.schemas.get(CC)
      }
      discoverTypes(CC) {
        if (!this.add(CC)) return;
        JD.inheritedTypes.get(CC)?.forEach((CC => {
          this.discoverTypes(CC)
        }));
        let DC = CC;
        for (;
          (DC = Object.getPrototypeOf(DC)) && DC !== Zo && DC !== Function.prototype;) this.discoverTypes(DC);
        const lC = CC[Symbol.metadata];
        (lC[sC] || lC[IC]) && (this.hasFilters = !0);
        for (const oC in lC) {
          const CC = lC[oC].type;
          if ("string" !== typeof CC && !eD(CC))
            if ("function" === typeof CC) this.discoverTypes(CC);
            else {
              const DC = Object.values(CC)[0];
              if ("string" === typeof DC) continue;
              this.discoverTypes(DC)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function OD(CC) {
      const DC = HD(CC);
      return DC ? {
        complexTypeKlass: ED[DC],
        childType: CC[DC]
      } : {
        complexTypeKlass: !1,
        childType: CC
      }
    }

    function VD(CC, DC) {
      const lC = WD(CC),
        oC = HD(lC),
        aC = oC && HD(lC[oC]);
      if (aC) throw new Error(`${DC?`${DC}: `:""}@colyseus/schema: nested collections are not supported ("${oC}" of "${aC}"). Collections can only hold primitive types or Schema classes, wrap the inner ${aC} in a Schema class.`);
      return lC
    }

    function HD(CC) {
      return "object" === typeof CC && null !== CC ? Object.keys(CC).find((CC => void 0 !== ED[CC])) : void 0
    }

    function WD(CC) {
      if ("object" !== typeof CC || null === CC) return CC;
      if (Array.isArray(CC)) return {
        array: WD(CC[0])
      };
      const DC = function(CC) {
        const DC = Object.keys(CC),
          lC = DC.filter((CC => /\d+/.test(CC)));
        if (lC.length > 0 && lC.length === DC.length / 2 && CC[CC[lC[0]]] == lC[0]) return "number";
        if (DC.length > 0 && DC.every((DC => CC[DC] === DC))) return "string"
      }(CC);
      if (DC) return DC;
      if (eD(CC)) return "string" === typeof CC.quantized.wire ? CC : {
        quantized: ID(CC.quantized)
      };
      if (void 0 !== CC.type) return WD(CC.type);
      const lC = HD(CC);
      return lC && (CC[lC] = WD(CC[lC])), CC
    }
    const mD = [BC, UC, TC, dC, MC, IC, jC];

    function fD(CC, DC, lC) {
      CC[DC] || Object.defineProperty(CC, DC, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), CC[DC].push(lC)
    }
    const GD = {
        addField(CC, DC, lC, oC, aC) {
          if (DC >= 63) throw new Error(`Can't define field '${lC}'.\nSchema instances may only have up to 63 fields.`);
          CC[DC] = Object.assign(CC[DC] || {}, {
            type: oC,
            index: DC,
            name: lC
          }), Object.defineProperty(CC, wC, {
            value: CC[wC] || {},
            enumerable: !1,
            configurable: !0
          }), CC[wC][lC] = aC || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(CC, SC, {
            value: DC,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(CC, lC, {
            value: DC,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof CC[DC].type || eD(CC[DC].type) || (void 0 === CC[BC] && Object.defineProperty(CC, BC, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), CC[BC].push(DC));
          const PC = CC[DC].type;
          if (PC && "object" === typeof PC && void 0 !== PC.stream) {
            if (void 0 !== PC.array) throw new Error(uD);
            CC[DC].stream = !0, CC[IC] || Object.defineProperty(CC, IC, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), CC[IC].includes(DC) || CC[IC].push(DC);
            const aC = oC?.priority;
            "function" === typeof aC && GD.setStreamPriority(CC, lC, aC)
          }
        },
        setTag(CC, DC, lC) {
          const oC = CC[DC];
          if (CC[oC].tag = lC, CC[sC] || (Object.defineProperty(CC, sC, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(CC, ZC, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), CC[sC].push(oC), lC < 0) CC[ZC][lC] || (CC[ZC][lC] = []), CC[ZC][lC].push(oC);
          else
            for (let aC = lC; aC > 0; aC &= aC - 1) {
              const DC = aC & -aC;
              CC[ZC][DC] || (CC[ZC][DC] = []), CC[ZC][DC].push(oC)
            }
        },
        setUnreliable(CC, DC) {
          const lC = CC[DC];
          if ("string" !== typeof CC[lC].type) throw new Error(`@unreliable cannot be applied to ref-type field "${DC}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          CC[lC].unreliable = !0, CC[UC] || Object.defineProperty(CC, UC, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), CC[UC].push(lC)
        },
        setPatchOnly(CC, DC) {
          const lC = CC[DC];
          if (CC[lC].fullStateOnly) throw new Error(`field "${DC}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          CC[lC].patchOnly = !0, fD(CC, TC, lC), fD(CC, dC, lC)
        },
        setDeprecated(CC, DC) {
          const lC = CC[DC];
          CC[lC].deprecated = !0, fD(CC, dC, lC), Object.defineProperty(CC, lC, {
            value: CC[lC],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(CC, DC) {
          const lC = CC[DC];
          if (CC[lC].patchOnly) throw new Error(`field "${DC}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          CC[lC].fullStateOnly = !0, fD(CC, MC, lC)
        },
        setStream(CC, DC) {
          const lC = CC[DC];
          CC[lC].stream = !0, CC[IC] || Object.defineProperty(CC, IC, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), CC[IC].push(lC)
        },
        setStreamPriority(CC, DC, lC) {
          const oC = CC[DC];
          CC[eC] || Object.defineProperty(CC, eC, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), CC[eC][oC] = lC
        },
        getStreamPriority: (CC, DC) => CC?.[eC]?.[DC],
        defineField(CC, DC, lC, oC, aC) {
          const PC = VD(aC, `${CC.name}.${oC}`),
            {
              complexTypeKlass: AC,
              childType: KC
            } = OD(PC);
          GD.addField(DC, lC, oC, PC, wo(oC, lC, KC, AC)), DC[wC][oC] && Object.defineProperty(CC.prototype, oC, DC[wC][oC]), ("string" === typeof PC || eD(PC)) && (DC[jC] || Object.defineProperty(DC, jC, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), DC[jC][lC] = "string" === typeof PC ? DD[PC] : FD(PC.quantized))
        },
        setFields(CC, DC) {
          const lC = CC.prototype.constructor;
          JD.register(lC);
          const oC = Object.getPrototypeOf(lC),
            aC = oC && oC[Symbol.metadata],
            PC = GD.initialize(lC);
          lC[LC] || (lC[LC] = Zo[LC]), lC[vC] || (lC[vC] = Zo[vC]), lC[bC] || (lC[bC] = Zo[bC]), lC.prototype.toJSON || (lC.prototype.toJSON = Zo.prototype.toJSON);
          let AC = PC[SC] ?? (aC && aC[SC]) ?? -1;
          AC++, PC[jC] || Object.defineProperty(PC, jC, {
            value: aC?.[jC] ? [...aC[jC]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const KC in DC) {
            if (void 0 !== PC[KC]) throw new Error(`@colyseus/schema: Duplicate '${KC}' definition on '${lC.name||"(anonymous)"}'.`);
            GD.defineField(lC, PC, AC, KC, DC[KC]), AC++
          }
          return CC
        },
        isDeprecated: (CC, DC) => !0 === CC[DC].deprecated,
        initialize(CC) {
          const DC = Object.getPrototypeOf(CC),
            lC = DC[Symbol.metadata];
          let oC = CC[Symbol.metadata] ?? Object.create(null);
          if (DC !== Zo && oC === lC && (oC = Object.create(null), lC)) {
            Object.setPrototypeOf(oC, lC), Object.defineProperty(oC, SC, {
              value: lC[SC],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== lC[sC] && (Object.defineProperty(oC, sC, {
              value: [...lC[sC]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(oC, ZC, {
              value: {
                ...lC[ZC]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const CC of mD) {
              const DC = lC[CC];
              void 0 !== DC && Object.defineProperty(oC, CC, {
                value: [...DC],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(oC, wC, {
              value: {
                ...lC[wC]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(CC, Symbol.metadata, {
            value: oC,
            writable: !1,
            configurable: !0
          }), oC
        },
        isValidInstance: CC => CC.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(CC.constructor[Symbol.metadata], SC),
        getFields(CC) {
          const DC = CC[Symbol.metadata],
            lC = {};
          for (let oC = 0; oC <= DC[SC]; oC++) lC[DC[oC].name] = DC[oC].type;
          return lC
        },
        hasViewTagAtIndex: (CC, DC) => CC?.[sC]?.includes(DC),
        hasUnreliableAtIndex: (CC, DC) => CC?.[UC]?.includes(DC),
        hasPatchOnlyAtIndex: (CC, DC) => CC?.[TC]?.includes(DC),
        hasFullStateOnlyAtIndex: (CC, DC) => CC?.[MC]?.includes(DC),
        hasStreamAtIndex: (CC, DC) => CC?.[IC]?.includes(DC)
      },
      gD = (CC, DC, lC) => CC(DC, lC);
    class zD {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(CC) {
        this.ops = new Uint8Array(Math.max(CC + 1, 1))
      }
      record(CC, DC) {
        const lC = this.ops[CC];
        0 === lC ? this.ops[CC] = DC : (lC === aC.DELETE || lC === aC.ADD && DC === aC.DELETE_AND_ADD) && (this.ops[CC] = aC.DELETE_AND_ADD), CC < 32 ? this.dirtyLow |= 1 << CC : this.dirtyHigh |= 1 << CC - 32
      }
      recordDelete(CC, DC) {
        this.ops[CC] = DC, CC < 32 ? this.dirtyLow |= 1 << CC : this.dirtyHigh |= 1 << CC - 32
      }
      recordRaw(CC, DC) {
        this.record(CC, DC)
      }
      operationAt(CC) {
        const DC = this.ops[CC];
        return 0 === DC ? void 0 : DC
      }
      setOperationAt(CC, DC) {
        this.ops[CC] = DC
      }
      forEach(CC) {
        this.forEachWithCtx(CC, gD)
      }
      forEachWithCtx(CC, DC) {
        let lC = this.dirtyLow,
          oC = this.dirtyHigh;
        const aC = this.ops;
        for (; 0 !== lC;) {
          const oC = lC & -lC,
            PC = 31 - Math.clz32(oC);
          lC ^= oC, DC(CC, PC, aC[PC])
        }
        for (; 0 !== oC;) {
          const lC = oC & -oC,
            PC = 31 - Math.clz32(lC) + 32;
          oC ^= lC, DC(CC, PC, aC[PC])
        }
      }
      size() {
        return ND(this.dirtyLow) + ND(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class YD {
      HQ = new Map;
      pureOps = [];
      record(CC, DC) {
        const lC = this.HQ.get(CC);
        void 0 === lC ? this.HQ.set(CC, DC) : (lC === aC.DELETE || lC === aC.ADD && DC === aC.DELETE_AND_ADD) && this.HQ.set(CC, aC.DELETE_AND_ADD)
      }
      recordDelete(CC, DC) {
        this.HQ.set(CC, DC)
      }
      recordRaw(CC, DC) {
        this.HQ.set(CC, DC)
      }
      recordPure(CC) {
        this.pureOps.push([this.HQ.size, CC])
      }
      operationAt(CC) {
        return this.HQ.get(CC)
      }
      setOperationAt(CC, DC) {
        this.HQ.has(CC) && this.HQ.set(CC, DC)
      }
      forEach(CC) {
        this.forEachWithCtx(CC, gD)
      }
      forEachWithCtx(CC, DC) {
        const lC = this.pureOps;
        if (lC.length > 0) {
          let oC = 0,
            aC = 0;
          for (const [PC, AC] of this.HQ) {
            for (; oC < lC.length && lC[oC][0] <= aC;) {
              const aC = lC[oC++][1];
              DC(CC, -aC, aC)
            }
            DC(CC, PC, AC), aC++
          }
          for (; oC < lC.length;) {
            const aC = lC[oC++][1];
            DC(CC, -aC, aC)
          }
        } else
          for (const [oC, aC] of this.HQ) DC(CC, oC, aC)
      }
      size() {
        return this.HQ.size + this.pureOps.length
      }
      has() {
        return this.HQ.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.HQ.clear(), this.pureOps.length = 0
      }
      shift(CC) {
        const DC = new Map;
        for (const [lC, oC] of this.HQ) DC.set(lC + CC, oC);
        this.HQ = DC
      }
    }

    function ND(CC) {
      return 16843009 * ((CC = (858993459 & (CC -= CC >>> 1 & 1431655765)) + (CC >>> 2 & 858993459)) + (CC >>> 4) & 252645135) >>> 24
    }

    function pD(CC) {
      if (void 0 === CC) return 0;
      let DC = 0;
      for (let lC = 0, oC = CC.length; lC < oC; lC++) {
        const oC = CC[lC];
        oC < 32 && (DC |= 1 << oC)
      }
      return DC
    }

    function Cl(CC) {
      const DC = CC.constructor;
      if (Object.prototype.hasOwnProperty.call(DC, uC)) return DC[uC];
      const lC = DC[Symbol.metadata],
        oC = GD.isValidInstance(CC),
        aC = (lC?.[sC]?.length ?? 0) > 0,
        PC = function(CC) {
          const DC = [],
            lC = [],
            oC = [],
            aC = [],
            PC = CC?.[SC];
          if (void 0 === PC) return {
            names: DC,
            types: lC,
            tags: oC,
            encoders: aC
          };
          const AC = CC[jC];
          for (let KC = 0; KC <= PC; KC++) {
            const PC = CC[KC];
            void 0 !== PC ? (DC[KC] = PC.name, lC[KC] = PC.type, oC[KC] = PC.tag, aC[KC] = AC?.[KC]) : (DC[KC] = void 0, lC[KC] = void 0, oC[KC] = void 0, aC[KC] = void 0)
          }
          return {
            names: DC,
            types: lC,
            tags: oC,
            encoders: aC
          }
        }(lC),
        AC = oC && !aC ? void 0 : DC[cC],
        KC = {
          encoder: DC[vC],
          filter: AC,
          metadata: lC,
          isSchema: oC,
          filterBitmask: oC ? pD(lC?.[sC]) : 0,
          hasAnyFullStateOnly: (lC?.[MC]?.length ?? 0) > 0,
          hasAnyUnreliable: (lC?.[UC]?.length ?? 0) > 0,
          hasAnyStream: (lC?.[IC]?.length ?? 0) > 0,
          hasAnyView: aC,
          fullStateOnlyBitmask: pD(lC?.[MC]),
          unreliableBitmask: pD(lC?.[UC]),
          streamBitmask: pD(lC?.[IC]),
          names: PC.names,
          types: PC.types,
          tags: PC.tags,
          encoders: PC.encoders
        };
      return Object.defineProperty(DC, uC, {
        value: KC,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), KC
    }

    function Dl(CC, DC) {
      if (void 0 !== CC.parentRef && DC(CC.parentRef, CC._parentIndex)) return !0;
      for (let lC = CC.extraParents; void 0 !== lC; lC = lC.next)
        if (DC(lC.ref, lC.index)) return !0;
      return !1
    }
    const ll = (CC, DC) => {
        CC.isFieldUnreliable(DC) ? CC.ensureUnreliableRecorder().record(DC, aC.ADD) : CC.record(DC, aC.ADD)
      },
      ol = (CC, DC) => CC(DC);

    function al(CC, DC, lC) {
      const oC = CC.refTarget;
      if (void 0 !== oC[yC]) {
        if (CC.isPatchOnly) return;
        if (Array.isArray(oC.items)) {
          const CC = oC.items;
          for (let oC = 0, aC = CC.length; oC < aC; oC++) void 0 !== CC[oC] && lC(DC, oC)
        } else if (void 0 !== oC.journal)
          for (const [CC, aC] of oC.journal.keyByIndex) oC.$items.has(aC) && lC(DC, CC);
        else if (void 0 !== oC.$items)
          for (const CC of oC.$items.keys()) lC(DC, CC)
      } else {
        const aC = CC.metadata;
        if (!aC) return;
        const PC = aC[SC] ?? -1,
          AC = aC[dC],
          KC = CC.encDescriptor.names;
        for (let CC = 0; CC <= PC; CC++) {
          const aC = KC[CC];
          if (void 0 === aC) continue;
          if (AC && AC.includes(CC)) continue;
          const PC = oC[aC];
          void 0 !== PC && null !== PC && lC(DC, CC)
        }
      }
    }

    function Pl(CC, DC, lC, oC) {
      ! function(CC, DC, lC) {
        if (!DC) return;
        const oC = DC[rC],
          aC = !oC._isSchema;
        let PC;
        aC ? (DC = oC.parent, lC = oC.parentIndex, PC = DC?.[rC].metadata) : PC = oC.metadata;
        const AC = (PC?.[TC]?.includes(lC) ? ul : 0) | (PC?.[MC]?.includes(lC) ? jl : 0),
          KC = oC.flags & sl | AC,
          LC = CC.flags;
        CC.flags = LC | KC;
        KC & ~LC & jl && (CC.reset(), CC.unreliableRecorder?.reset());
        const vC = CC.root?.types;
        if (!vC?.hasFilters) return;
        const bC = PC?.[sC]?.includes(lC) ?? !1,
          cC = PC?.[IC]?.includes(lC) ?? !1,
          hC = oC.isFiltered || bC || cC;
        if (CC.isFiltered = hC, cC && !aC) {
          CC.isStreamCollection = !0;
          const DC = SD(CC.ref);
          if (void 0 === DC.priority) {
            const CC = GD.getStreamPriority(PC, lC);
            void 0 !== CC && (DC.priority = CC)
          }
          CC.root?.registerStream(CC.ref)
        }
        if (hC) {
          const DC = Kl(CC);
          CC.isVisibilitySharedWithParent = oC.isFiltered && DC && !cC && (!bC || aC && PC[lC].tag !== ro)
        }
      }(CC, DC, lC), CC.isFullStateOnly || (CC.has() && CC.root?.enqueueChangeTree(CC), CC.unreliableRecorder?.has() && CC.root?.enqueueUnreliable(CC), CC.has() || CC.unreliableRecorder?.has() || CC.root?.enqueueChangeTree(CC))
    }

    function Al(CC) {
      const DC = CC.pendingFilterRefresh;
      for (let lC = 0; lC < DC.length; lC++) {
        const CC = DC[lC];
        0 !== (CC.flags & Bl) && Ll(CC)
      }
      DC.length = 0
    }

    function Kl(CC) {
      return CC._isSchema || "string" !== typeof CC.refTarget[yC]
    }

    function Ll(CC) {
      CC.flags &= ~Bl;
      const DC = CC.root;
      if (void 0 === DC || void 0 === CC.parentRef) return;
      const lC = Kl(CC);
      let oC = kl(CC, CC.parentRef, CC._parentIndex, lC);
      for (let PC = CC.extraParents; void 0 !== PC && oC !== hl; PC = PC.next) oC |= kl(CC, PC.ref, PC.index, lC);
      if (0 === oC) return;
      CC.isVisibilitySharedWithParent = 0 !== (oC & cl);
      const aC = 0 === (oC & bl);
      aC !== CC.isFiltered && (CC.isFiltered = aC, aC || CC.isFullStateOnly || (CC.forEachLiveWithCtx(CC, ll), CC.has() && DC.enqueueChangeTree(CC), CC.unreliableRecorder?.has() && DC.enqueueUnreliable(CC)), CC.forEachChildWithCtx(CC, Ql))
    }
    const vl = 1,
      bl = 2,
      cl = 4,
      hl = vl | bl | cl;

    function kl(CC, DC, lC, oC) {
      const aC = DC[rC];
      if (aC.root !== CC.root || ! function(CC, DC, lC) {
          const oC = DC.refTarget;
          if (DC.isArray) {
            const DC = oC.items,
              aC = DC[lC];
            if (void 0 !== aC && aC[rC] === CC) return !0;
            for (let lC = 0, oC = DC.length; lC < oC; lC++) {
              const oC = DC[lC];
              if (void 0 !== oC && oC[rC] === CC) return !0
            }
            return !1
          }
          const aC = DC.getValue(lC);
          return void 0 !== aC && aC[rC] === CC
        }(CC, aC, lC)) return 0;
      aC.flags & Bl && Ll(aC);
      let PC = vl;
      if (aC._isSchema) {
        void 0 !== aC.encDescriptor.tags[lC] || aC.isFieldStream(lC) || (aC.isFiltered ? oC && (PC |= cl) : PC |= bl)
      } else if (aC.isFiltered) {
        if (oC && !aC.isStreamCollection) {
          const CC = aC.parent?.[rC];
          (CC?._isSchema ? CC.encDescriptor.tags[aC.parentIndex] : void 0) !== ro && (PC |= cl)
        }
      } else PC |= bl;
      return PC
    }
    const Ql = (CC, DC, lC) => {
      Ll(DC)
    };

    function rl(CC, DC, lC, oC) {
      if (CC.addParent(DC, oC), !lC) return;
      const aC = lC.add(CC);
      lC !== CC.root && (CC.root = lC, Pl(CC, DC, oC));
      const PC = DC?.[rC];
      if (void 0 !== PC && void 0 !== PC.subscribedViews && void 0 !== DC[yC] && function(CC, DC, lC, oC) {
          const aC = CC.subscribedViews;
          if (void 0 === aC) return;
          const PC = CC.isStreamCollection,
            AC = PC ? CC.ref : void 0,
            KC = PC ? void 0 : lC[rC];
          for (let LC = 0, vC = aC.length; LC < vC; LC++) {
            let CC = aC[LC];
            for (; 0 !== CC;) {
              const lC = CC & -CC;
              CC ^= lC;
              const vC = 32 * LC + (31 - Math.clz32(lC)),
                bC = oC.activeViews.get(vC),
                cC = bC?.deref();
              void 0 !== cC ? PC ? TD(AC, vC, DC) : void 0 !== KC && cC.markVisible(KC) : aC[LC] &= ~lC
            }
          }
        }(PC, oC, CC.ref, lC), aC) {
        let DC = Rl[El];
        void 0 === DC && (DC = {
          parentRef: void 0,
          root: void 0
        }, Rl[El] = DC), DC.parentRef = CC.ref, DC.root = lC, El++, il(CC, DC, xl), El--
      }
    }

    function yl(CC, DC, lC) {
      CC(DC, lC)
    }

    function il(CC, DC, lC) {
      const oC = CC.refTarget;
      if (oC[yC]) {
        if ("string" !== typeof oC[yC]) {
          const CC = oC.items;
          if (void 0 !== CC)
            for (let oC = 0, aC = CC.length; oC < aC; oC++) {
              const aC = CC[oC];
              aC && lC(DC, aC[rC], oC)
            } else {
              const CC = oC.$items,
                aC = oC._collectionIndexes;
              for (const oC of CC.keys()) {
                const PC = CC.get(oC);
                PC && lC(DC, PC[rC], aC?.[oC] ?? oC)
              }
            }
        }
      } else {
        const aC = CC.metadata,
          PC = aC?.[BC];
        if (!PC) return;
        const AC = CC.encDescriptor.names;
        for (let CC = 0, KC = PC.length; CC < KC; CC++) {
          const aC = PC[CC],
            KC = oC[AC[aC]];
          KC && lC(DC, KC[rC], aC)
        }
      }
    }

    function Xl(CC, DC, lC) {
      DC.root !== CC ? DC.setRoot(CC) : CC.add(DC)
    }
    const Rl = [];
    let El = 0;

    function xl(CC, DC, lC) {
      if (DC.root === CC.root) return CC.root.add(DC), void CC.root.moveNextToParent(DC);
      DC.setParent(CC.parentRef, CC.root, lC)
    }

    function nl(CC, DC, lC) {
      const oC = (3 & lC) << 3;
      return lC < 4 ? CC >>> oC & 255 : DC >>> oC & 255
    }
    const wl = (CC, DC, lC) => CC(DC, lC);
    const ul = 16,
      jl = 32,
      Sl = 128,
      Bl = 256,
      sl = ul | jl;
    class Zl {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(CC) {
        this.flags = CC ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(CC) {
        this.flags = CC ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(CC) {
        this.flags = CC ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(CC) {
        this.flags = CC ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & ul)
      }
      set isPatchOnly(CC) {
        this.flags = CC ? this.flags | ul : this.flags & ~ul
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & jl)
      }
      set isFullStateOnly(CC) {
        this.flags = CC ? this.flags | jl : this.flags & ~jl
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(CC) {
        this.flags = CC ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Sl)
      }
      set needsRestage(CC) {
        this.flags = CC ? this.flags | Sl : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new zD(this.metadata?.[SC] ?? 0) : new YD), this.unreliableRecorder
      }
      isFieldUnreliable(CC) {
        const DC = this.encDescriptor;
        return !!DC.hasAnyUnreliable && (CC < 32 ? 0 !== (DC.unreliableBitmask & 1 << CC) : GD.hasUnreliableAtIndex(this.metadata, CC))
      }
      isFieldFullStateOnly(CC) {
        if (this.isFullStateOnly) return !0;
        const DC = this.encDescriptor;
        return !!DC.hasAnyFullStateOnly && (CC < 32 ? 0 !== (DC.fullStateOnlyBitmask & 1 << CC) : GD.hasFullStateOnlyAtIndex(this.metadata, CC))
      }
      isFieldStream(CC) {
        const DC = this.encDescriptor;
        return !!DC.hasAnyStream && (CC < 32 ? 0 !== (DC.streamBitmask & 1 << CC) : GD.hasStreamAtIndex(this.metadata, CC))
      }
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        this.ref = CC, this.refTarget = DC;
        const lC = Cl(CC);
        this.encDescriptor = lC, this.metadata = lC.metadata;
        const oC = lC.isSchema;
        if (this._isSchema = oC, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, oC) {
          const CC = this.metadata?.[SC] ?? 0;
          CC > 7 && (this.ops = new Uint8Array(CC + 1))
        } else this.collDirty = new Map
      }
      _opAt(CC) {
        const DC = this.ops;
        if (void 0 !== DC) return DC[CC];
        const lC = (3 & CC) << 3;
        return CC < 4 ? this.opsLow >>> lC & 255 : this.opsHigh >>> lC & 255
      }
      _opPut(CC, DC) {
        const lC = this.ops;
        if (void 0 !== lC) return void(lC[CC] = DC);
        const oC = (3 & CC) << 3,
          aC = ~(255 << oC);
        CC < 4 ? this.opsLow = this.opsLow & aC | DC << oC : this.opsHigh = this.opsHigh & aC | DC << oC
      }
      _markDirty(CC) {
        CC < 32 ? this.dirtyLow |= 1 << CC : this.dirtyHigh |= 1 << CC - 32
      }
      record(CC, DC) {
        if (this._isSchema) {
          const lC = this._opAt(CC);
          0 === lC ? this._opPut(CC, DC) : (lC === aC.DELETE || lC === aC.ADD && DC === aC.DELETE_AND_ADD) && this._opPut(CC, aC.DELETE_AND_ADD), this._markDirty(CC)
        } else {
          const lC = this.collDirty,
            oC = lC.get(CC);
          let PC;
          PC = void 0 === oC ? DC : oC === aC.DELETE || oC === aC.ADD && DC === aC.DELETE_AND_ADD ? aC.DELETE_AND_ADD : oC, lC.set(CC, PC)
        }
      }
      recordDelete(CC, DC) {
        this._isSchema ? (this._opPut(CC, DC), this._markDirty(CC)) : this.collDirty.set(CC, DC)
      }
      recordRaw(CC, DC) {
        this._isSchema ? (this._opPut(CC, DC), this._markDirty(CC)) : this.collDirty.set(CC, DC)
      }
      recordPure(CC) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, CC])
      }
      operationAt(CC) {
        if (this._isSchema) {
          const DC = this._opAt(CC);
          return 0 === DC ? void 0 : DC
        }
        return this.collDirty.get(CC)
      }
      setOperationAt(CC, DC) {
        if (this._isSchema) this._opPut(CC, DC);
        else {
          const lC = this.collDirty;
          lC.has(CC) && lC.set(CC, DC)
        }
      }
      forEach(CC) {
        this.forEachWithCtx(CC, wl)
      }
      forEachWithCtx(CC, DC) {
        if (this._isSchema) {
          let lC = this.dirtyLow,
            oC = this.dirtyHigh;
          const aC = this.ops;
          if (void 0 !== aC) {
            for (; 0 !== lC;) {
              const oC = lC & -lC,
                PC = 31 - Math.clz32(oC);
              lC ^= oC, DC(CC, PC, aC[PC])
            }
            for (; 0 !== oC;) {
              const lC = oC & -oC,
                PC = 31 - Math.clz32(lC) + 32;
              oC ^= lC, DC(CC, PC, aC[PC])
            }
          } else {
            const oC = this.opsLow,
              aC = this.opsHigh;
            for (; 0 !== lC;) {
              const PC = lC & -lC,
                AC = 31 - Math.clz32(PC);
              lC ^= PC, DC(CC, AC, nl(oC, aC, AC))
            }
          }
          return
        }
        const lC = this.collDirty,
          oC = this.collPureOps;
        if (void 0 !== oC && oC.length > 0) {
          let aC = 0,
            PC = 0;
          for (const [AC, KC] of lC) {
            for (; aC < oC.length && oC[aC][0] <= PC;) {
              const lC = oC[aC++][1];
              DC(CC, -lC, lC)
            }
            DC(CC, AC, KC), PC++
          }
          for (; aC < oC.length;) {
            const lC = oC[aC++][1];
            DC(CC, -lC, lC)
          }
        } else
          for (const [aC, PC] of lC) DC(CC, aC, PC)
      }
      size() {
        return this._isSchema ? ND(this.dirtyLow) + ND(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(CC, DC) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const lC = this.collDirty,
          oC = new Map,
          PC = !this.paused && !this.isFullStateOnly;
        if (CC > 0)
          for (const [aC, AC] of lC) aC < CC && oC.set(aC, AC);
        if (PC)
          for (let AC = 0; AC < DC; AC++) oC.set(CC + AC, aC.ADD);
        for (const [aC, AC] of lC) aC >= CC && oC.set(aC + DC, AC);
        this.collDirty = oC, PC && this.root?.enqueueChangeTree(this)
      }
      removeAt(CC, DC) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const lC = this.collDirty,
          oC = CC + DC;
        let aC = !1;
        for (const AC of lC.keys())
          if (AC >= oC) {
            aC = !0;
            break
          } if (!aC) {
          for (let DC = CC; DC < oC; DC++) lC.delete(DC);
          return
        }
        const PC = new Map;
        for (const [AC, KC] of lC) AC < CC ? PC.set(AC, KC) : AC >= oC && PC.set(AC - DC, KC);
        this.collDirty = PC
      }
      unshift(CC) {
        this.insertAt(0, CC)
      }
      setRoot(CC) {
        ! function(CC, DC) {
          CC.root = DC;
          const lC = DC.add(CC);
          Pl(CC, CC.parent, CC.parentIndex), lC && il(CC, DC, Xl)
        }(this, CC)
      }
      setParent(CC, DC, lC) {
        rl(this, CC, DC, lC)
      }
      forEachChild(CC) {
        il(this, CC, yl)
      }
      forEachChildWithCtx(CC, DC) {
        il(this, CC, DC)
      }
      forEachLive(CC) {
        al(this, CC, ol)
      }
      forEachLiveWithCtx(CC, DC) {
        al(this, CC, DC)
      }
      operation(CC) {
        this.paused || this.isFullStateOnly || (this.recordPure(CC), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(CC, DC, lC) {
        if (!this.paused && !this.isFieldFullStateOnly(CC)) {
          if (this.isFieldUnreliable(CC) && !this.isNew) {
            const oC = this.ensureUnreliableRecorder();
            return lC ? oC.recordRaw(CC, DC) : oC.record(CC, DC), void this.root?.enqueueUnreliable(this)
          }
          lC ? this.recordRaw(CC, DC) : this.record(CC, DC), this.root?.enqueueChangeTree(this)
        }
      }
      change(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC.ADD;
        this._routeAndRecord(CC, DC, !1)
      }
      indexedOperation(CC, DC) {
        this._routeAndRecord(CC, DC, !0)
      }
      getChange(CC) {
        return this.operationAt(CC)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(CC) {
        const DC = this.paused;
        this.paused = !0;
        try {
          return CC()
        } finally {
          this.paused = DC
        }
      }
      markDirty(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC.ADD;
        const lC = this.paused;
        this.paused = !1;
        try {
          this.change(CC, DC)
        } finally {
          this.paused = lC
        }
      }
      getValue(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[hC](CC, DC)
      }
      delete(CC, DC) {
        if (void 0 === CC) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${CC}'`)
          } catch (Ka) {
            console.warn(Ka)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(CC)) return this.getValue(CC);
        const lC = this.isFieldUnreliable(CC) && !this.isNew;
        lC ? this.ensureUnreliableRecorder().recordDelete(CC, DC ?? aC.DELETE) : this.recordDelete(CC, DC ?? aC.DELETE);
        const oC = this.getValue(CC);
        return oC && oC[rC] && this.root?.remove(oC[rC]), lC ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), oC
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[XC]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[XC]?.()
      }
      discard() {
        this._isSchema || this.refTarget[XC]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const CC = CC => {
          if (CC < 0) return;
          const DC = this.getValue(CC);
          DC && DC[rC] && DC[rC].discardAll()
        };
        this.forEach(CC), this.unreliableRecorder?.forEach(CC), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(CC, DC) {
        ! function(CC, DC, lC) {
          if (CC.parentRef) {
            if (CC.parentRef[rC] === DC[rC]) return void(CC._parentIndex = lC);
            if (Dl(CC, ((CC, lC) => CC[rC] === DC[rC]))) return void(CC._parentIndex = lC)
          }
          void 0 === CC.parentRef ? (CC.parentRef = DC, CC._parentIndex = lC) : (CC.extraParents = {
            ref: CC.parentRef,
            index: CC._parentIndex,
            next: CC.extraParents
          }, CC.parentRef = DC, CC._parentIndex = lC)
        }(this, CC, DC)
      }
      setParentIndex(CC, DC) {
        ! function(CC, DC, lC) {
          if (void 0 !== CC.extraParents)
            if (CC.parentRef[rC] !== DC[rC]) {
              for (let oC = CC.extraParents; void 0 !== oC; oC = oC.next)
                if (oC.ref[rC] === DC[rC]) return void(oC.index = lC)
            } else CC._parentIndex = lC;
          else CC._parentIndex = lC
        }(this, CC, DC)
      }
      removeParent() {
        return function(CC, DC) {
          if (CC.parentRef && CC.parentRef[rC] === DC[rC]) return CC.extraParents ? (CC.parentRef = CC.extraParents.ref, CC._parentIndex = CC.extraParents.index, CC.extraParents = CC.extraParents.next) : (CC.parentRef = void 0, CC._parentIndex = void 0), !0;
          let lC = CC.extraParents,
            oC = null;
          for (; lC;) {
            if (lC.ref[rC] === DC[rC]) return oC ? oC.next = lC.next : CC.extraParents = lC.next, !0;
            oC = lC, lC = lC.next
          }
          return void 0 === CC.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(CC) {
        return function(CC, DC) {
          if (void 0 !== CC.parentRef && DC(CC.parentRef, CC._parentIndex)) return {
            ref: CC.parentRef,
            index: CC._parentIndex
          };
          for (let lC = CC.extraParents; void 0 !== lC; lC = lC.next)
            if (DC(lC.ref, lC.index)) return {
              ref: lC.ref,
              index: lC.index
            }
        }(this, CC)
      }
      hasParent(CC) {
        return Dl(this, CC)
      }
      indexInParent(CC) {
        return function(CC, DC) {
          if (CC.parentRef && CC.parentRef[rC] === DC[rC]) return CC._parentIndex;
          for (let lC = CC.extraParents; void 0 !== lC; lC = lC.next)
            if (lC.ref[rC] === DC[rC]) return lC.index
        }(this, CC)
      }
      getAllParents() {
        return function(CC) {
          const DC = [];
          CC.parentRef && DC.push({
            ref: CC.parentRef,
            index: CC._parentIndex
          });
          let lC = CC.extraParents;
          for (; lC;) DC.push({
            ref: lC.ref,
            index: lC.index
          }), lC = lC.next;
          return DC
        }(this)
      }
    }
    class Ul {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(CC) {
        this.ref = CC
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(CC) {
        return CC()
      }
      markDirty() {}
      forEachChild(CC) {
        const DC = this.ref;
        if (DC[yC]) {
          if ("string" !== typeof DC[yC])
            for (const [lC, oC] of DC.entries()) oC && CC(oC[rC], DC._collectionIndexes?.[lC] ?? lC);
          return
        }
        const lC = DC.constructor,
          oC = lC?.[Symbol.metadata];
        if (!oC) return;
        const aC = oC[BC] ?? [];
        for (let PC = 0; PC < aC.length; PC++) {
          const lC = aC[PC],
            AC = DC[oC[lC].name];
          AC && CC(AC[rC], lC)
        }
      }
      forEachChildWithCtx(CC, DC) {
        this.forEachChild(((lC, oC) => DC(CC, lC, oC)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function Tl(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
      var lC;
      Object.defineProperty(CC, rC, {
        value: (lC = DC, new Ul(lC)),
        enumerable: !1,
        writable: !0
      })
    }

    function dl(CC, DC, lC, oC, PC, AC, LC) {
      void 0 !== LC ? LC(DC, oC, AC) : "string" === typeof lC ? DD[lC]?.(DC, oC, AC) : null != lC[Symbol.metadata] ? (DD.number(DC, oC[KC], AC), (PC & aC.ADD) === aC.ADD && CC.tryEncodeTypeId(DC, lC, oC.constructor, AC)) : DD.number(DC, oC[KC], AC)
    }
    const Ml = function(CC, DC, lC, oC, PC, AC, KC, LC) {
        if (DC[AC.offset++] = 255 & (oC | PC), PC === aC.DELETE) return;
        const vC = lC.encDescriptor,
          bC = lC.ref,
          cC = bC[xC][oC] ?? bC[vC.names[oC]];
        dl(CC, DC, vC.types[oC], cC, PC, AC, vC.encoders[oC])
      },
      Il = function(CC, DC, lC, oC, PC, AC) {
        if (DC[AC.offset++] = 255 & PC, DD.number(DC, oC, AC), PC === aC.DELETE) return;
        const KC = lC.ref;
        if ((PC & aC.ADD) === aC.ADD) {
          const CC = KC.$indexes.get(oC);
          DD.string(DC, CC, AC)
        }
        dl(CC, DC, KC[yC], KC[hC](oC), PC, AC)
      },
      el = function(CC, DC, lC, oC, PC, AC) {
        if (DC[AC.offset++] = 255 & PC, DD.number(DC, oC, AC), PC === aC.DELETE) return;
        const KC = lC.ref;
        dl(CC, DC, KC[yC], KC[hC](oC), PC, AC)
      },
      ql = function(CC, DC, lC, oC, PC, AC) {
        const KC = lC.ref;
        (PC & aC.ADD) === aC.ADD && "function" === typeof KC.set ? Il(CC, DC, lC, oC, PC, AC) : el(CC, DC, lC, oC, PC, AC)
      },
      tl = function(CC, DC, lC, oC, PC, AC, LC, vC) {
        const bC = lC.refTarget,
          cC = bC[yC],
          kC = "string" !== typeof cC;
        let QC;
        if (vC && lC.isFiltered && kC) {
          const CC = bC.tmpItems[oC];
          if (!CC) return;
          if (QC = CC[KC], PC === aC.DELETE) PC = aC.DELETE_BY_REFID;
          else if ((PC & aC.ADD) === aC.ADD) PC = aC.ADD_BY_REFID;
          else if ((PC & aC.MOVE) === aC.MOVE) return
        } else if (PC === aC.DELETE && kC) {
          const CC = bC.tmpItems[oC];
          if (!CC) return;
          QC = CC[KC], PC = aC.DELETE_BY_REFID
        } else QC = oC;
        if (DC[AC.offset++] = 255 & PC, DD.number(DC, QC, AC), PC === aC.DELETE || PC === aC.DELETE_BY_REFID) return;
        dl(CC, DC, cC, bC[hC](oC, LC), PC, AC)
      };

    function Fl(CC, DC, lC, oC, PC, AC, LC) {
      const vC = CC.resyncVisited;
      let bC = vC.get(CC.currentRefId);
      if (void 0 === bC && vC.set(CC.currentRefId, bC = new Set), bC.add(oC), void 0 !== PC && lC === aC.ADD && PC !== AC) {
        const lC = PC[KC];
        void 0 !== lC && (CC.root.removeRef(lC), LC?.push({
          ref: DC,
          refId: CC.currentRefId,
          op: aC.DELETE,
          dynamicIndex: oC,
          value: void 0,
          previousValue: PC
        }))
      }
    }

    function Jl(CC, DC, lC, oC) {
      const aC = DC[KC];
      if (void 0 === aC || lC.has(aC)) return;
      lC.add(aC);
      const PC = DC.constructor[Symbol.metadata],
        AC = PC?.[BC];
      if (void 0 === AC) return;
      const LC = PC[TC];
      for (let KC = 0; KC < AC.length; KC++) {
        const aC = AC[KC];
        if (void 0 !== LC && LC.includes(aC)) continue;
        const vC = PC[aC],
          bC = DC[vC.name];
        bC && (Zo.is(vC.type) ? Jl(CC, bC, lC, oC) : Ol(CC, bC, lC, oC))
      }
    }

    function Ol(CC, DC, lC, oC) {
      const PC = DC[iC] ?? DC,
        AC = PC[KC];
      if (void 0 === AC || lC.has(AC)) return;
      lC.add(AC);
      const LC = CC.resyncVisited.get(AC);
      if (void 0 === LC) return;
      const vC = CC.root;
      PC[QC](LC, ((CC, lC) => {
        oC?.push({
          ref: DC,
          refId: AC,
          op: aC.DELETE,
          dynamicIndex: lC,
          value: void 0,
          previousValue: CC
        });
        const PC = CC?.[KC];
        void 0 !== PC && vC.removeRef(PC)
      }), (DC => {
        Zo.isSchema(DC) && Jl(CC, DC, lC, oC)
      }))
    }
    const Vl = 1,
      Hl = 2,
      Wl = 3,
      ml = 4,
      fl = 5;

    function Gl(CC, DC, lC, oC, PC, AC, LC, vC, bC) {
      const cC = CC.root;
      let hC;
      if ((DC & aC.DELETE) === aC.DELETE) {
        const CC = PC?.[KC];
        void 0 !== CC && cC.removeRef(CC), DC !== aC.DELETE_AND_ADD && lC[kC](oC), hC = void 0
      }
      if (DC === aC.DELETE);
      else if ("string" === typeof AC) hC = RD[AC](LC, vC);
      else if (eD(AC)) hC = function(CC, DC, lC) {
        return tD(CC, (0, RD[CC.wire])(DC, lC))
      }(AC.quantized, LC, vC);
      else if (Zo.is(AC)) {
        const lC = RD.number(LC, vC);
        if (hC = cC.refs.get(lC), (DC & aC.ADD) === aC.ADD) {
          const oC = CC.getInstanceType(LC, vC, AC);
          hC || (hC = CC.createInstanceOfType(oC)), cC.addRef(lC, hC, hC !== PC || DC === aC.DELETE_AND_ADD && hC === PC)
        }
      } else {
        const lC = (QC = Object.keys(AC)[0], ED[QC]),
          oC = RD.number(LC, vC);
        null !== CC.resyncVisited && function(CC, DC) {
          const lC = CC.resyncVisited;
          lC.has(DC) || lC.set(DC, new Set)
        }(CC, oC);
        const kC = cC.refs.has(oC) ? PC || cC.refs.get(oC) : lC.constructor.initializeForDecoder();
        if (hC = kC.clone(!0), hC[yC] = Object.values(AC)[0], PC) {
          let CC = PC[KC];
          if (void 0 !== CC && oC !== CC) {
            (DC & aC.DELETE) !== aC.DELETE && cC.removeRef(CC);
            const lC = PC.entries();
            let oC;
            for (;
              (oC = lC.next()) && !oC.done;) {
              const [DC, lC] = oC.value;
              "object" === typeof lC && (CC = lC[KC]), bC?.push({
                ref: PC,
                refId: CC,
                op: aC.DELETE,
                field: DC,
                value: void 0,
                previousValue: lC
              })
            }
          }
        }
        cC.addRef(oC, hC, kC !== PC || DC === aC.DELETE_AND_ADD && kC === PC)
      }
      var QC;
      return hC
    }
    const gl = function(CC, DC, lC, oC, aC) {
        const PC = DC[lC.offset++],
          AC = oC.constructor[Symbol.metadata],
          KC = PC >> 6 << 6,
          LC = PC % (KC || 255),
          vC = AC[LC];
        if (void 0 === vC) return console.warn("@colyseus/schema: field not defined at", {
          index: LC,
          ref: oC.constructor.name,
          metadata: AC
        }), -1;
        const bC = !0 === vC.deprecated,
          cC = bC ? void 0 : oC[hC](LC),
          kC = Gl(CC, KC, oC, LC, cC, vC.type, DC, lC, aC);
        bC || (null !== kC && void 0 !== kC && (oC[vC.name] = kC), cC !== kC && aC?.push({
          ref: oC,
          refId: CC.currentRefId,
          op: KC,
          field: vC.name,
          value: kC,
          previousValue: cC
        }))
      },
      zl = function(CC, DC, lC, oC, PC) {
        const AC = oC[iC] ?? oC,
          KC = DC[lC.offset++];
        if (KC === aC.CLEAR) return CC.removeChildRefs(AC, PC), void AC.clear();
        const LC = RD.number(DC, lC),
          vC = AC[yC],
          bC = AC.constructor.COLLECTION_KIND;
        let cC;
        (KC & aC.ADD) === aC.ADD ? bC === Vl ? (cC = RD.string(DC, lC), AC.setIndex(LC, cC)) : cC = LC : cC = AC.getIndex(LC);
        const kC = AC[hC](LC),
          QC = Gl(CC, KC, oC, LC, kC, vC, DC, lC, PC);
        if (null !== CC.resyncVisited && Fl(CC, oC, KC, cC, kC, QC, PC), null !== QC && void 0 !== QC) switch (bC) {
          case Vl:
            AC.$items.set(cC, QC);
            break;
          case Hl:
            AC.$setAt(LC, QC, null !== CC.resyncVisited && KC === aC.ADD ? aC.REPLACE : KC);
            break;
          case Wl:
          case ml:
          case fl:
            AC.$items.has(LC) || (AC.$items.set(LC, QC), "number" === typeof AC.$refId && LC >= AC.$refId && (AC.$refId = LC + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${AC.constructor?.name} \u2014 item at index ${LC} was not stored.`)
        }
        kC !== QC && PC?.push({
          ref: oC,
          refId: CC.currentRefId,
          op: KC,
          dynamicIndex: cC,
          value: QC,
          previousValue: kC
        })
      },
      Yl = function(CC, DC, lC, oC, PC) {
        const AC = oC[iC] ?? oC;
        let KC, LC = DC[lC.offset++];
        if (LC === aC.CLEAR) return CC.removeChildRefs(AC, PC), void AC.clear();
        if (LC === aC.REVERSE) return void AC.items.reverse();
        if (LC === aC.DELETE_BY_REFID) {
          const LC = RD.number(DC, lC),
            vC = CC.root.refs.get(LC);
          if (void 0 === vC) return;
          if (CC.root.removeRef(LC), KC = AC.findIndex((CC => CC === vC)), -1 === KC) return;
          return AC[kC](KC), void PC?.push({
            ref: oC,
            refId: CC.currentRefId,
            op: aC.DELETE,
            dynamicIndex: KC,
            value: void 0,
            previousValue: vC
          })
        }
        if (LC === aC.ADD_BY_REFID) {
          const oC = RD.number(DC, lC),
            aC = CC.root.refs.get(oC);
          aC && (KC = AC.findIndex((CC => CC === aC))), -1 !== KC && void 0 !== KC || (KC = AC.length)
        } else KC = RD.number(DC, lC);
        const vC = AC[yC];
        let bC = KC;
        const cC = AC.items[KC],
          hC = Gl(CC, LC, oC, KC, cC, vC, DC, lC, PC);
        null !== CC.resyncVisited && Fl(CC, oC, LC, KC, cC, hC, PC), null !== hC && void 0 !== hC && hC !== cC && AC.$setAt(KC, hC, null !== CC.resyncVisited && LC === aC.ADD ? aC.REPLACE : LC), cC !== hC && PC?.push({
          ref: oC,
          refId: CC.currentRefId,
          op: LC,
          dynamicIndex: bC,
          value: hC,
          previousValue: cC
        })
      };
    class Nl extends Error {}

    function pl(CC, DC, lC, oC) {
      if (!(CC instanceof DC)) throw new Nl(`a '${DC.name}' was expected, but '${CC&&CC.constructor.name}' was provided in ${lC.constructor.name}#${oC}`)
    }
    const Co = (CC, DC) => {
        const lC = CC.toString(),
          oC = DC.toString();
        return lC < oC ? -1 : lC > oC ? 1 : 0
      },
      Do = {
        get: (CC, DC) => "symbol" === typeof DC || isNaN(DC) ? Reflect.get(CC, DC) : CC.items[DC],
        set: (CC, DC, lC) => {
          if ("symbol" !== typeof DC && !isNaN(DC)) {
            if (void 0 === lC || null === lC) CC.$deleteAt(DC);
            else {
              let oC;
              if (lC[rC]) {
                pl(lC, CC[yC], CC, DC);
                const PC = CC.items[DC];
                CC.isMovingItems ? (oC = CC.$wireIndex(Number(DC)), void 0 !== PC ? lC[rC].isNew ? CC[rC].indexedOperation(oC, aC.MOVE_AND_ADD) : (CC[rC].getChange(oC) & aC.DELETE) === aC.DELETE ? CC[rC].indexedOperation(oC, aC.DELETE_AND_MOVE) : CC[rC].indexedOperation(oC, aC.MOVE) : lC[rC].isNew && CC[rC].indexedOperation(oC, aC.ADD), lC[rC].setParent(CC, CC[rC].root, oC)) : oC = CC.$changeAt(Number(DC), lC), void 0 !== PC && PC[rC].root?.remove(PC[rC])
              } else oC = CC.$changeAt(Number(DC), lC);
              CC.items[DC] = lC, void 0 !== oC && (CC.tmpItems[oC] = lC)
            }
            return !0
          }
          return Reflect.set(CC, DC, lC)
        },
        deleteProperty: (CC, DC) => ("number" === typeof DC ? CC.$deleteAt(DC) : delete CC[DC], !0),
        has: (CC, DC) => "symbol" === typeof DC || isNaN(Number(DC)) ? Reflect.has(CC, DC) : Reflect.has(CC.items, DC)
      };
    class oo {
      [rC];
      [KC];
      [iC];
      [yC];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[vC] = tl;
      static[bC] = Yl;
      static COLLECTION_KIND = Hl;
      static[cC](CC, DC, lC) {
        if (!lC) return !0;
        const oC = CC[iC] ?? CC;
        return "string" === typeof oC[yC] || lC.isChangeTreeVisible(oC.tmpItems[DC]?.[rC])
      }
      static is(CC) {
        return Array.isArray(CC) || void 0 !== CC.array
      }
      static from(CC) {
        return new oo(...Array.from(CC))
      }
      constructor() {
        this[yC] = void 0, this[iC] = this;
        const CC = new Proxy(this, Do);
        return Object.defineProperty(this, rC, {
          value: new Zl(CC, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), CC
      }
      static initializeForDecoder() {
        const CC = Object.create(oo.prototype);
        CC.items = [], CC.isMovingItems = !1, CC._needsCompaction = !1, CC[yC] = void 0, CC[iC] = CC;
        const DC = new Proxy(CC, Do);
        return Tl(CC, DC), DC
      }
      set length(CC) {
        0 === CC ? this.clear() : CC < this.items.length ? this.splice(CC, this.length - CC) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[rC].pause()
      }
      resumeTracking() {
        this[rC].resume()
      }
      untracked(CC) {
        return this[rC].untracked(CC)
      }
      get isTrackingPaused() {
        return this[rC].paused
      }
      push() {
        const CC = this[iC],
          DC = CC.items,
          lC = CC.tmpItems,
          oC = CC[rC],
          PC = CC[yC];
        let AC = lC.length;
        for (let KC = 0, LC = arguments.length; KC < LC; KC++, AC++) {
          const LC = KC < 0 || arguments.length <= KC ? void 0 : arguments[KC];
          if (void 0 === LC || null === LC) return;
          "object" === typeof LC && PC && pl(LC, PC, CC, KC), oC.indexedOperation(AC, aC.ADD), DC.push(LC), lC.push(LC), LC[rC]?.setParent(this, oC.root, AC)
        }
        return AC
      }
      pop() {
        const CC = this[iC],
          DC = CC.tmpItems,
          lC = CC.deletedIndexes;
        let oC = -1;
        for (let PC = DC.length - 1; PC >= 0; PC--)
          if (!0 !== lC[PC]) {
            oC = PC;
            break
          } if (oC < 0) return;
        const aC = CC.$isUnsentAdd(oC);
        return CC[rC].delete(oC), aC ? CC.$cancelAdd(oC) : lC[oC] = !0, CC.items.pop()
      }
      at(CC) {
        return CC < 0 && (CC += this.length), this.items[CC]
      }
      $wireIndex(CC) {
        const DC = this.deletedIndexes;
        if (0 === DC.length) return CC;
        const lC = this.tmpItems;
        let oC = 0;
        for (let aC = 0; aC < lC.length; aC++)
          if (!0 !== DC[aC]) {
            if (oC === CC) return aC;
            oC++
          } return lC.length + (CC - oC)
      }
      $isUnsentAdd(CC) {
        const DC = this[rC];
        return 0 === (576 & DC.flags) && !DC.paused && "string" !== typeof this[yC] && DC.operationAt(CC) === aC.ADD
      }
      $cancelAdd(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const lC = this[rC],
          oC = this.tmpItems[CC];
        this.tmpItems.splice(CC, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(CC, 1), lC.removeAt(CC, 1);
        const aC = oC?.[rC];
        void 0 !== aC && void 0 === aC.root && aC.removeParent(this), DC && this.$reindexChildren(CC)
      }
      $reindexChildren(CC, DC) {
        if (!this[rC].hasFilteredFields) return;
        if ("string" === typeof this[yC]) return;
        const lC = this.tmpItems,
          oC = lC.length;
        if (void 0 !== DC)
          for (; CC < oC && lC[CC] === DC[CC];) CC++;
        for (let aC = CC; aC < oC; aC++) lC[aC]?.[rC]?.setParentIndex(this, aC)
      }
      $changeAt(CC, DC) {
        if (void 0 === DC || null === DC) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[CC] === DC) return;
        const lC = void 0 !== this.items[CC] ? "object" === typeof DC ? aC.DELETE_AND_ADD : aC.REPLACE : aC.ADD,
          oC = this.$wireIndex(CC),
          PC = this[rC];
        return PC.change(oC, lC), DC[rC]?.setParent(this, PC.root, oC), oC
      }
      $deleteAt(CC, DC) {
        this[rC].delete(this.$wireIndex(CC), DC)
      }
      $setAt(CC, DC, lC) {
        lC === aC.ADD && void 0 !== this.items[CC] ? this.items.splice(CC, 0, DC) : lC === aC.DELETE_AND_MOVE ? (this.items.splice(CC, 1), this.items[CC] = DC) : (CC > this.items.length && (this._needsCompaction = !0), this.items[CC] = DC)
      }
      clear() {
        const CC = this[iC];
        if (0 === CC.items.length) return;
        const DC = CC[rC];
        DC.forEachChild(((CC, lC) => {
          DC.root?.remove(CC)
        })), DC.discard(), DC.operation(aC.CLEAR), CC.items.length = 0, CC.tmpItems.length = 0
      } [RC]() {
        const CC = this[iC] ?? this,
          DC = CC[rC];
        if (DC.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const lC = CC.items;
        for (let oC = 0; oC < lC.length; oC++) lC[oC]?.[RC]?.();
        CC.items.length = 0, CC.tmpItems.length = 0, CC.deletedIndexes.length = 0, DC.recycle(), CC[KC] = void 0
      }
      concat() {
        return new oo(...this.items.concat(...arguments))
      }
      join(CC) {
        return this.items.join(CC)
      }
      reverse() {
        const CC = this[iC],
          DC = CC[rC];
        if (DC.has() || CC.deletedIndexes.length > 0) {
          const DC = CC.items.slice().reverse();
          return this.clear(), this.push(...DC), this
        }
        return DC.operation(aC.REVERSE), CC.items.reverse(), CC.tmpItems.reverse(), CC.$reindexChildren(0), this
      }
      shift() {
        const CC = this[iC],
          DC = CC.items;
        if (0 === DC.length) return;
        const lC = CC[rC],
          oC = CC.deletedIndexes;
        let PC = 0;
        for (; !0 === oC[PC];) PC++;
        const AC = CC.$isUnsentAdd(PC);
        return lC.delete(PC, aC.DELETE), AC ? CC.$cancelAdd(PC) : oC[PC] = !0, DC.shift()
      }
      slice(CC, DC) {
        const lC = new oo;
        return lC.push(...this.items.slice(CC, DC)), lC
      }
      sort() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Co;
        const DC = this[iC];
        DC.isMovingItems = !0;
        const lC = DC[rC];
        return DC.items.sort(CC).forEach(((CC, DC) => lC.change(DC, aC.REPLACE))), DC.tmpItems.sort(CC), DC.$reindexChildren(0), DC.isMovingItems = !1, this
      }
      splice(CC, DC) {
        const lC = this[iC],
          oC = lC[rC],
          PC = lC.items,
          AC = lC.tmpItems,
          KC = lC.deletedIndexes,
          LC = PC.length,
          vC = AC.length;
        for (var bC = arguments.length, cC = new Array(bC > 2 ? bC - 2 : 0), hC = 2; hC < bC; hC++) cC[hC - 2] = arguments[hC];
        const kC = cC.length,
          QC = [];
        for (let aC = 0; aC < vC; aC++) !0 !== KC[aC] && QC.push(aC);
        let yC;
        if (LC > CC) {
          void 0 === DC && (DC = LC - CC);
          for (let PC = CC; PC < CC + DC; PC++) {
            const CC = QC[PC],
              DC = lC.$isUnsentAdd(CC);
            oC.delete(CC, aC.DELETE), DC ? (yC ??= []).push(CC) : KC[CC] = !0
          }
        } else DC = 0;
        if (kC > 0) {
          const PC = QC[CC] ?? LC,
            vC = Math.min(kC, DC);
          for (let CC = 0; CC < vC; CC++) {
            const DC = PC + CC;
            let lC;
            const LC = void 0 !== yC ? yC.indexOf(DC) : -1; - 1 !== LC ? (yC.splice(LC, 1), lC = aC.ADD) : lC = KC[DC] ? aC.DELETE_AND_ADD : aC.ADD, oC.indexedOperation(DC, lC), AC[DC] = cC[CC], KC[DC] = !1, cC[CC][rC]?.setParent(this, oC.root, DC)
          }
          const bC = kC - vC;
          if (bC > 0) {
            const CC = PC + vC;
            oC.insertAt(CC, bC);
            for (let DC = 0; DC < bC; DC++) cC[vC + DC][rC]?.setParent(this, oC.root, CC + DC);
            KC.length > 0 && KC.splice(CC, 0, ...new Array(bC).fill(!1)), AC.splice(CC, 0, ...cC.slice(vC)), lC.$reindexChildren(CC + bC)
          }
        }
        if (void 0 !== yC && yC.length > 0) {
          for (let CC = yC.length - 1; CC >= 0; CC--) lC.$cancelAdd(yC[CC], !1);
          lC.$reindexChildren(yC[0])
        }
        return oC.root?.enqueueChangeTree(oC), PC.splice(CC, DC, ...cC)
      }
      unshift() {
        const CC = this[iC],
          DC = CC[rC];
        DC.unshift(arguments.length);
        for (let oC = 0; oC < arguments.length; oC++)(oC < 0 || arguments.length <= oC ? void 0 : arguments[oC])?.[rC]?.setParent(this, DC.root, oC);
        const lC = CC.deletedIndexes;
        return lC.length > 0 && lC.unshift(...new Array(arguments.length).fill(!1)), CC.tmpItems.unshift(...arguments), CC.$reindexChildren(arguments.length), CC.items.unshift(...arguments)
      }
      indexOf(CC, DC) {
        return this.items.indexOf(CC, DC)
      }
      lastIndexOf(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(CC, DC)
      }
      every(CC, DC) {
        return this.items.every(CC, DC)
      }
      some(CC, DC) {
        return this.items.some(CC, DC)
      }
      forEach(CC, DC) {
        return this.items.forEach(CC, DC)
      }
      map(CC, DC) {
        return this.items.map(CC, DC)
      }
      filter(CC, DC) {
        return this.items.filter(CC, DC)
      }
      reduce(CC, DC) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(CC, DC) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(CC, DC) {
        return this.items.find(CC, DC)
      }
      findIndex(CC, DC) {
        return this.items.findIndex(CC, DC)
      }
      fill(CC, DC, lC) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(CC, DC, lC) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return oo
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(CC, DC) {
        return this.items.includes(CC, DC)
      }
      flatMap(CC, DC) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(CC) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(CC, DC) {
        const lC = this.items.slice();
        return CC < 0 && (CC += this.length), lC[CC] = DC, new oo(...lC)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(CC) {
        return this.items.slice().sort(CC)
      }
      toSpliced(CC, DC) {
        for (var lC = arguments.length, oC = new Array(lC > 2 ? lC - 2 : 0), aC = 2; aC < lC; aC++) oC[aC - 2] = arguments[aC];
        const PC = this.items.slice();
        return PC.splice.apply(PC, arguments), PC
      }
      shuffle() {
        return this.move((CC => {
          let DC = this.items.length;
          for (; 0 != DC;) {
            let CC = Math.floor(Math.random() * DC);
            DC--, [this[DC], this[CC]] = [this[CC], this[DC]]
          }
        }))
      }
      move(CC) {
        return this.isMovingItems = !0, CC(this), this.isMovingItems = !1, this
      } [hC](CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = this[iC] ?? this;
        return DC || lC.deletedIndexes[CC] ? lC.items[CC] : lC.tmpItems[CC] || lC.items[CC]
      } [kC](CC) {
        const DC = this[iC] ?? this;
        DC.items[CC] = void 0, DC._needsCompaction = !0
      } [XC]() {
        const CC = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, CC), this.deletedIndexes.length = 0)
      } [EC]() {
        const CC = this[iC] ?? this;
        CC._needsCompaction && (CC._needsCompaction = !1, CC.items = CC.items.filter((CC => void 0 !== CC)))
      } [QC](CC, DC, lC) {
        const oC = this[iC] ?? this,
          aC = oC.items;
        let PC = !1;
        for (let AC = 0; AC < aC.length; AC++) {
          const KC = aC[AC];
          CC.has(AC) ? lC(KC) : (PC = !0, DC(KC, AC), oC[kC](AC))
        }
        PC && oC[EC]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((CC => "function" === typeof CC.toJSON ? CC.toJSON() : CC))
      }
      clone(CC) {
        let DC;
        return CC ? (DC = new oo, DC.push(...this.items)) : DC = new oo(...this.map((CC => CC[rC] ? CC.clone() : CC))), DC
      }
    }
    nD("array", {
      constructor: oo
    });
    class ao {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(CC) {
        const DC = this.indexByKey[CC];
        return void 0 === DC ? void 0 : DC
      }
      assign(CC) {
        const DC = this.nextIndex++;
        return this.indexByKey[CC] = DC, this.keyByIndex.set(DC, CC), DC
      }
      snapshot(CC, DC) {
        (this.snapshots ??= new Map).set(CC, DC)
      }
      forgetSnapshot(CC) {
        this.snapshots?.delete(CC)
      }
      snapshotAt(CC) {
        return this.snapshots?.get(CC)
      }
      setIndex(CC, DC) {
        this.keyByIndex.set(CC, DC), this.indexByKey[DC] = CC
      }
      keyOf(CC) {
        return this.keyByIndex.get(CC)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [CC] of this.snapshots) {
            const DC = this.keyByIndex.get(CC);
            void 0 !== DC && (delete this.indexByKey[DC], this.keyByIndex.delete(CC))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Po {
      [rC];
      [KC];
      childType;
      [yC];
      $items = new Map;
      journal = new ao;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(CC) {
        (this._stream ??= jD()).maxPerTick = CC
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(CC) {
        (this._stream ??= jD()).priority = CC
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[vC] = Il;
      static[bC] = zl;
      static COLLECTION_KIND = Vl;
      static[cC](CC, DC, lC) {
        if (!lC || "string" === typeof CC[yC]) return !0;
        const oC = CC[hC](DC) ?? CC.journal.snapshotAt(DC);
        return lC.isChangeTreeVisible(oC[rC])
      }
      static is(CC) {
        return void 0 !== CC.map
      }
      constructor(CC) {
        if (Object.defineProperty(this, rC, {
            value: new Zl(this),
            enumerable: !1,
            writable: !0
          }), this[yC] = void 0, CC)
          if (CC instanceof Map || CC instanceof Po) CC.forEach(((CC, DC) => this.set(DC, CC)));
          else
            for (const DC in CC) this.set(DC, CC[DC])
      }
      static initializeForDecoder() {
        const CC = Object.create(Po.prototype);
        return CC.$items = new Map, CC.journal = new ao, CC[yC] = void 0, Tl(CC), CC
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Po
      }
      set(CC, DC) {
        if (void 0 === DC || null === DC) throw new Error(`MapSchema#set('${CC}', ${DC}): trying to set ${DC} value on '${CC}'.`);
        "object" === typeof DC && this[yC] && pl(DC, this[yC], this, CC), CC = CC.toString();
        const lC = this[rC],
          oC = void 0 !== DC[rC],
          PC = this.journal;
        let AC, KC = PC.indexOf(CC);
        if (void 0 !== KC) {
          AC = aC.REPLACE;
          const lC = this.$items.get(CC);
          if (lC === DC) return;
          oC && (AC = aC.DELETE_AND_ADD, void 0 !== lC && lC[rC].root?.remove(lC[rC])), void 0 !== PC.snapshotAt(KC) && PC.forgetSnapshot(KC)
        } else KC = PC.assign(CC), AC = aC.ADD;
        return this.$items.set(CC, DC), AC === aC.ADD && lC.isStreamCollection ? void 0 !== lC.root && BD(this, lC.root, KC) : lC.change(KC, AC), oC && DC[rC].setParent(this, lC.root, KC), this
      }
      get(CC) {
        return this.$items.get(CC)
      }
      getOrInsert(CC, DC) {
        return this.$items.has(CC) ? this.$items.get(CC) : (this.set(CC, DC), DC)
      }
      getOrInsertComputed(CC, DC) {
        if (this.$items.has(CC)) return this.$items.get(CC);
        const lC = DC(CC);
        return this.set(CC, lC), lC
      }
      delete(CC) {
        if (!this.$items.has(CC)) return !1;
        const DC = this.journal.indexOf(CC),
          lC = this.$items.get(CC),
          oC = this[rC];
        if (oC.isStreamCollection) {
          const aC = oC.root;
          let PC = !1;
          return void 0 !== aC && (PC = sD(this, aC, this[KC], DC)), void 0 !== lC?.[rC] && aC?.remove(lC[rC]), this.$items.delete(CC), PC || this.journal.snapshot(DC, lC), !0
        }
        return this.journal.snapshot(DC, lC), oC.delete(DC), this.$items.delete(CC)
      }
      clear() {
        const CC = this[rC];
        CC.discard(), CC.forEachChild(((DC, lC) => {
          CC.root?.remove(DC)
        })), this.journal.reset(), this.$items.clear(), CC.operation(aC.CLEAR)
      } [RC]() {
        const CC = this[rC];
        if (CC.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((CC => CC?.[RC]?.())), this.$items.clear(), this.journal.reset(), CC.recycle(), this[KC] = void 0
      }
      has(CC) {
        return this.$items.has(CC)
      }
      forEach(CC) {
        this.$items.forEach(CC)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[rC].pause()
      }
      resumeTracking() {
        this[rC].resume()
      }
      untracked(CC) {
        return this[rC].untracked(CC)
      }
      get isTrackingPaused() {
        return this[rC].paused
      }
      setIndex(CC, DC) {
        this.journal.setIndex(CC, DC)
      }
      getIndex(CC) {
        return this.journal.keyOf(CC)
      } [hC](CC) {
        const DC = this.journal.keyOf(CC);
        return void 0 !== DC ? this.$items.get(DC) : void 0
      } [kC](CC) {
        const DC = this.journal.keyOf(CC);
        void 0 !== DC && (this.$items.delete(DC), this.journal.keyByIndex.delete(CC))
      } [QC](CC, DC, lC) {
        let oC = null;
        if (this.$items.forEach(((aC, PC) => {
            CC.has(PC) ? lC(aC) : ((oC ??= new Set).add(PC), DC(aC, PC))
          })), null !== oC) {
          oC.forEach((CC => {
            this.$items.delete(CC), delete this.journal.indexByKey[CC]
          }));
          const CC = [];
          this.journal.keyByIndex.forEach(((DC, lC) => {
            oC.has(DC) && CC.push(lC)
          }));
          for (let DC = 0; DC < CC.length; DC++) this.journal.keyByIndex.delete(CC[DC])
        }
      } [XC]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(CC) {
        dD(this, CC)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (CC => {
          let [DC, lC] = CC;
          return [DC, "function" === typeof lC.toJSON ? lC.toJSON() : lC]
        })))
      }
      clone(CC) {
        let DC;
        return CC ? DC = Object.assign(new Po, this) : (DC = new Po, this.forEach(((CC, lC) => {
          CC[rC] ? DC.set(lC, CC.clone()) : DC.set(lC, CC)
        }))), DC
      }
    }
    nD("map", {
      constructor: Po
    });
    class Ao {
      [rC];
      [KC];
      [yC];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(CC) {
        (this._stream ??= jD()).maxPerTick = CC
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(CC) {
        (this._stream ??= jD()).priority = CC
      }
      static[vC] = el;
      static[bC] = zl;
      static COLLECTION_KIND = ml;
      static[cC](CC, DC, lC) {
        return !lC || "string" === typeof CC[yC] || lC.isChangeTreeVisible((CC[hC](DC) ?? CC.deletedItems[DC])[rC])
      }
      static is(CC) {
        return void 0 !== CC.collection
      }
      constructor(CC) {
        Object.defineProperty(this, rC, {
          value: new Zl(this),
          enumerable: !1,
          writable: !0
        }), this[yC] = void 0, CC && CC.forEach((CC => this.add(CC)))
      }
      static initializeForDecoder() {
        const CC = Object.create(Ao.prototype);
        return CC.$items = new Map, CC.deletedItems = {}, CC.$refId = 0, CC[yC] = void 0, Tl(CC), CC
      }
      add(CC) {
        const DC = this.$refId++,
          lC = this[rC];
        return this.$items.set(DC, CC), lC.isStreamCollection ? void 0 !== lC.root && BD(this, lC.root, DC) : lC.change(DC), void 0 !== CC[rC] && CC[rC].setParent(this, lC.root, DC), DC
      }
      at(CC) {
        const DC = Array.from(this.$items.keys())[CC];
        return this.$items.get(DC)
      }
      entries() {
        return this.$items.entries()
      }
      delete(CC) {
        const DC = this.$items.entries();
        let lC, oC;
        for (;
          (oC = DC.next()) && !oC.done;)
          if (CC === oC.value[1]) {
            lC = oC.value[0];
            break
          } if (void 0 === lC) return !1;
        const aC = this[rC];
        if (aC.isStreamCollection) {
          const CC = aC.root,
            DC = this.$items.get(lC);
          return void 0 !== CC && sD(this, CC, this[KC], lC), void 0 !== DC?.[rC] && CC?.remove(DC[rC]), this.deletedItems[lC] = DC, this.$items.delete(lC)
        }
        return this.deletedItems[lC] = aC.delete(lC), this.$items.delete(lC)
      }
      clear() {
        const CC = this[rC];
        CC.discard(), CC.forEachChild(((DC, lC) => {
          CC.root?.remove(DC)
        })), this.$items.clear(), CC.operation(aC.CLEAR)
      } [RC]() {
        const CC = this[rC];
        if (CC.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((CC => CC?.[RC]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, CC.recycle(), this[KC] = void 0
      }
      has(CC) {
        return Array.from(this.$items.values()).some((DC => DC === CC))
      }
      forEach(CC) {
        this.$items.forEach(((DC, lC, oC) => CC(DC, lC, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[rC].pause()
      }
      resumeTracking() {
        this[rC].resume()
      }
      untracked(CC) {
        return this[rC].untracked(CC)
      }
      get isTrackingPaused() {
        return this[rC].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(CC, DC) {}
      getIndex(CC) {
        return CC
      } [hC](CC) {
        return this.$items.get(CC)
      } [kC](CC) {
        this.$items.delete(CC)
      } [QC](CC, DC, lC) {
        let oC = null;
        if (this.$items.forEach(((aC, PC) => {
            CC.has(PC) ? lC(aC) : ((oC ??= []).push(PC), DC(aC, PC))
          })), null !== oC)
          for (let aC = 0; aC < oC.length; aC++) this[kC](oC[aC])
      } [XC]() {
        for (const CC in this.deletedItems) delete this.deletedItems[CC]
      }
      _dropView(CC) {
        dD(this, CC)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const CC = [];
        return this.forEach(((DC, lC) => {
          CC.push("function" === typeof DC.toJSON ? DC.toJSON() : DC)
        })), CC
      }
      clone(CC) {
        let DC;
        return CC ? DC = Object.assign(new Ao, this) : (DC = new Ao, this.forEach((CC => {
          CC[rC] ? DC.add(CC.clone()) : DC.add(CC)
        }))), DC
      }
    }
    nD("collection", {
      constructor: Ao
    });
    class Ko {
      [rC];
      [KC];
      [yC];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(CC) {
        (this._stream ??= jD()).maxPerTick = CC
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(CC) {
        (this._stream ??= jD()).priority = CC
      }
      static[vC] = el;
      static[bC] = zl;
      static COLLECTION_KIND = Wl;
      static[cC](CC, DC, lC) {
        return !lC || "string" === typeof CC[yC] || lC.isVisible((CC[hC](DC) ?? CC.deletedItems[DC])[rC])
      }
      static is(CC) {
        return void 0 !== CC.set
      }
      constructor(CC) {
        Object.defineProperty(this, rC, {
          value: new Zl(this),
          enumerable: !1,
          writable: !0
        }), this[yC] = void 0, CC && CC.forEach((CC => this.add(CC)))
      }
      static initializeForDecoder() {
        const CC = Object.create(Ko.prototype);
        return CC.$items = new Map, CC.deletedItems = {}, CC.$refId = 0, CC[yC] = void 0, Tl(CC), CC
      }
      add(CC) {
        if (this.has(CC)) return !1;
        const DC = this.$refId++,
          lC = this[rC];
        return this.$items.set(DC, CC), lC.isStreamCollection ? void 0 !== lC.root && BD(this, lC.root, DC) : lC.change(DC, aC.ADD), void 0 !== CC[rC] && CC[rC].setParent(this, lC.root, DC), DC
      }
      entries() {
        return this.$items.entries()
      }
      delete(CC) {
        const DC = this.$items.entries();
        let lC, oC;
        for (;
          (oC = DC.next()) && !oC.done;)
          if (CC === oC.value[1]) {
            lC = oC.value[0];
            break
          } if (void 0 === lC) return !1;
        const aC = this[rC];
        if (aC.isStreamCollection) {
          const CC = aC.root,
            DC = this.$items.get(lC);
          return void 0 !== CC && sD(this, CC, this[KC], lC), void 0 !== DC?.[rC] && CC?.remove(DC[rC]), this.deletedItems[lC] = DC, this.$items.delete(lC)
        }
        return this.deletedItems[lC] = aC.delete(lC), this.$items.delete(lC)
      }
      clear() {
        const CC = this[rC];
        CC.discard(), this.$items.clear(), CC.operation(aC.CLEAR)
      } [RC]() {
        const CC = this[rC];
        if (CC.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((CC => CC?.[RC]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, CC.recycle(), this[KC] = void 0
      }
      has(CC) {
        const DC = this.$items.values();
        let lC, oC = !1;
        for (;
          (lC = DC.next()) && !lC.done;)
          if (CC === lC.value) {
            oC = !0;
            break
          } return oC
      }
      forEach(CC) {
        this.$items.forEach(((DC, lC, oC) => CC(DC, lC, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[rC].pause()
      }
      resumeTracking() {
        this[rC].resume()
      }
      untracked(CC) {
        return this[rC].untracked(CC)
      }
      get isTrackingPaused() {
        return this[rC].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(CC, DC) {}
      getIndex(CC) {
        return CC
      } [hC](CC) {
        return this.$items.get(CC)
      } [kC](CC) {
        this.$items.delete(CC)
      } [QC](CC, DC, lC) {
        let oC = null;
        if (this.$items.forEach(((aC, PC) => {
            CC.has(PC) ? lC(aC) : ((oC ??= []).push(PC), DC(aC, PC))
          })), null !== oC)
          for (let aC = 0; aC < oC.length; aC++) this[kC](oC[aC])
      } [XC]() {
        for (const CC in this.deletedItems) delete this.deletedItems[CC]
      }
      _dropView(CC) {
        dD(this, CC)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const CC = [];
        return this.forEach(((DC, lC) => {
          CC.push("function" === typeof DC.toJSON ? DC.toJSON() : DC)
        })), CC
      }
      clone(CC) {
        let DC;
        return CC ? DC = Object.assign(new Ko, this) : (DC = new Ko, this.forEach((CC => {
          CC[rC] ? DC.add(CC.clone()) : DC.add(CC)
        }))), DC
      }
    }
    nD("set", {
      constructor: Ko
    });
    class Lo {
      [rC];
      [KC];
      [yC];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(CC) {
        (this._stream ??= jD()).maxPerTick = CC
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(CC) {
        (this._stream ??= jD()).priority = CC
      }
      static $isStream = !0;
      static[vC] = el;
      static[bC] = zl;
      static COLLECTION_KIND = fl;
      static[cC](CC, DC, lC) {
        if (!lC) return !0;
        const oC = CC[hC](DC);
        return void 0 !== oC && lC.isVisible(oC[rC])
      }
      static is(CC) {
        return CC && void 0 !== CC.stream
      }
      constructor() {
        Object.defineProperty(this, rC, {
          value: new Zl(this),
          enumerable: !1,
          writable: !0
        }), this[yC] = void 0
      }
      static initializeForDecoder() {
        const CC = Object.create(Lo.prototype);
        return CC.$items = new Map, CC.$nextPosition = 0, CC._itemIndex = new Map, CC[yC] = void 0, Tl(CC), CC
      }
      add(CC) {
        if (this._itemIndex.has(CC)) return -1;
        const DC = this.$nextPosition++;
        this.$items.set(DC, CC), this._itemIndex.set(CC, DC);
        const lC = this[rC].root;
        return void 0 !== CC[rC] && CC[rC].setParent(this, lC, DC), void 0 !== lC && BD(this, lC, DC), DC
      }
      remove(CC) {
        const DC = this._itemIndex.get(CC);
        if (void 0 === DC) return !1;
        this._itemIndex.delete(CC), this.$items.delete(DC);
        const lC = this[rC].root;
        return void 0 !== lC && (sD(this, lC, this[KC], DC), void 0 !== CC[rC] && lC.remove(CC[rC])), !0
      }
      has(CC) {
        return this._itemIndex.has(CC)
      }
      clear() {
        const CC = this[rC].root;
        if (void 0 !== CC) {
          ! function(CC, DC, lC) {
            const oC = CC._stream;
            if (void 0 !== oC) {
              oC.broadcastPending.clear();
              for (const CC of oC.sentBroadcast) oC.broadcastDeletes.add(CC);
              oC.sentBroadcast.clear(), DC.forEachActiveView((CC => {
                oC.pendingByView.get(CC.id)?.clear();
                const DC = oC.sentByView.get(CC.id);
                if (void 0 !== DC && DC.size > 0) {
                  let oC = CC.changes.get(lC);
                  void 0 === oC && (oC = new Map, CC.changes.set(lC, oC));
                  for (const CC of DC) oC.set(CC, aC.DELETE);
                  DC.clear()
                }
              }))
            }
          }(this, CC, this[KC]);
          for (const DC of this.$items.values()) void 0 !== DC[rC] && CC.remove(DC[rC])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(CC) {
        for (const [DC, lC] of this.$items) CC(lC, DC, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(CC, DC) {}
      getIndex(CC) {
        return CC
      } [hC](CC) {
        return this.$items.get(CC)
      } [kC](CC) {
        const DC = this.$items.get(CC);
        void 0 !== DC && (this._itemIndex.delete(DC), this.$items.delete(CC))
      } [QC]() {} [XC]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const CC = [];
        return this.forEach((DC => {
          CC.push("function" === typeof DC?.toJSON ? DC.toJSON() : DC)
        })), CC
      }
      clone(CC) {
        if (CC) {
          return Object.assign(new Lo, this)
        }
        const DC = new Lo;
        return DC.maxPerTick = this.maxPerTick, this.forEach((CC => {
          DC.add("function" === typeof CC?.clone ? CC.clone() : CC)
        })), DC
      }
      _dropView(CC) {
        dD(this, CC)
      }
      _unregister() {}
    }
    nD("stream", {
      constructor: Lo
    });
    class vo {
      [nC] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(CC) {
        this._type = CC
      }
      default (CC) {
        return this._default = CC, this._hasDefault = !0, this
      }
      view(CC) {
        return this._view = CC ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const CC = this._type;
        if (CC && "object" === typeof CC && void 0 !== CC.array) throw new Error(uD);
        return this._stream = !0, this
      }
      priority(CC) {
        return this._streamPriority = CC, this
      }
      deprecated() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = CC, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function bo(CC) {
      return null != CC && !0 === CC[nC]
    }

    function co(CC) {
      return () => new vo(CC)
    }

    function ho(CC) {
      if (bo(CC)) {
        const DC = CC._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof DC?`use the type name instead: t.array("${DC}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return CC
    }

    function ko(CC) {
      return new vo({
        quantized: ID(CC)
      })
    }
    const Qo = Object.freeze({
        string: co("string"),
        number: co("number"),
        boolean: co("boolean"),
        int8: co("int8"),
        uint8: co("uint8"),
        int16: co("int16"),
        uint16: co("uint16"),
        int32: co("int32"),
        uint32: co("uint32"),
        int64: co("int64"),
        uint64: co("uint64"),
        float32: co("float32"),
        float64: co("float64"),
        bigint64: co("bigint64"),
        biguint64: co("biguint64"),
        ref: CC => new vo(CC),
        array: CC => new vo({
          array: ho(CC)
        }),
        map: CC => new vo({
          map: ho(CC)
        }),
        set: CC => new vo({
          set: ho(CC)
        }),
        collection: CC => new vo({
          collection: ho(CC)
        }),
        stream: CC => {
          const DC = new vo({
            stream: ho(CC)
          });
          return DC._stream = !0, DC
        },
        quantized: ko,
        angle: CC => ko({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: CC?.bits ?? 16
        })
      }),
      ro = -1;

    function yo(CC) {
      return JD.register(CC), CC
    }

    function io() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ro;
      return function(DC, lC) {
        const oC = GD.initialize(DC.constructor);
        GD.setTag(oC, lC, CC)
      }
    }

    function Xo(CC, DC) {
      const lC = GD.initialize(CC.constructor);
      GD.setUnreliable(lC, DC)
    }

    function Ro(CC, DC) {
      const lC = GD.initialize(CC.constructor);
      GD.setPatchOnly(lC, DC)
    }

    function Eo(CC, DC) {
      const lC = GD.initialize(CC.constructor);
      GD.setFullStateOnly(lC, DC)
    }

    function xo(CC, DC) {
      return function(lC, oC) {
        const aC = lC.constructor;
        if (!CC) throw new Error(`${aC.name}: @type() reference provided for "${oC}" is undefined. Make sure you don't have any circular dependencies.`);
        CC = VD(CC, `${aC.name}.${oC}`), JD.register(aC);
        const PC = Object.getPrototypeOf(aC)[Symbol.metadata],
          AC = GD.initialize(aC);
        let KC = AC[oC];
        if (void 0 !== AC[KC]) {
          if (AC[KC].deprecated) return;
          if (void 0 !== AC[KC].type) {
            const CC = new Error(`@colyseus/schema: Duplicate '${oC}' definition on '${aC.name}'.\nCheck @type() annotation`);
            throw new Error(`${CC.message} ${CC.stack.split("\n")[4].trim()}`)
          }
        } else KC = AC[SC] ?? (PC && PC[SC]) ?? -1, KC++;
        if (DC && DC.manual) GD.addField(AC, KC, oC, CC, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: DC,
            childType: lC
          } = OD(CC);
          GD.addField(AC, KC, oC, CC, wo(oC, KC, lC, DC))
        }
        AC[wC][oC] && Object.defineProperty(lC, oC, AC[wC][oC]), ("string" === typeof CC || eD(CC)) && (AC[jC] || Object.defineProperty(AC, jC, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), AC[jC][KC] = "string" === typeof CC ? DD[CC] : FD(CC.quantized))
      }
    }
    const no = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function wo(CC, DC, lC, oC) {
      let PC;
      return PC = oC ? function(CC, DC, lC, oC) {
        const PC = oC.constructor === oo,
          AC = oC.constructor === Po;
        return function(CC) {
          const oC = this[xC],
            KC = oC[DC];
          if (CC !== KC) {
            if (void 0 !== CC && null !== CC) {
              if (!PC || CC instanceof oo)
                if (!AC || CC instanceof Po) CC[yC] = lC;
                else {
                  const DC = new Po;
                  if (DC[yC] = lC, CC instanceof Map) CC.forEach(((CC, lC) => DC.set(lC, CC)));
                  else
                    for (const lC in CC) DC.set(lC, CC[lC]);
                  CC = DC
                }
              else {
                const DC = new oo;
                DC[yC] = lC, DC.push(...CC), CC = DC
              }
              const oC = this[rC],
                vC = this.constructor;
              void 0 !== KC && null !== KC && KC[rC] ? (oC.root?.remove(KC[rC]), vC[LC](oC, DC, aC.DELETE_AND_ADD)) : vC[LC](oC, DC, aC.ADD), CC[rC]?.setParent(this, oC.root, DC)
            } else void 0 !== KC && null !== KC && this[rC].delete(DC);
            oC[DC] = CC
          }
        }
      }(0, DC, lC, oC) : "string" === typeof lC ? function(CC, DC, lC) {
        const oC = no[lC],
          PC = "string" === lC,
          AC = "boolean" === lC;
        return function(lC) {
          const KC = this[xC],
            vC = KC[DC];
          if (lC !== vC) {
            if (void 0 !== lC && null !== lC) {
              if (!AC && void 0 !== oC && typeof lC !== oC && (!PC || null !== lC)) {
                const DC = lC && lC.constructor ? ` (${lC.constructor.name})` : "";
                throw new Nl(`a '${oC}' was expected, but '${JSON.stringify(lC)}'${DC} was provided in ${this.constructor.name}#${CC}`)
              }
              this.constructor[LC](this[rC], DC, aC.ADD)
            } else void 0 !== vC && null !== vC && this[rC].delete(DC);
            KC[DC] = lC
          }
        }
      }(CC, DC, lC) : eD(lC) ? function(CC, DC, lC) {
        return function(oC) {
          const PC = this[xC],
            AC = PC[DC];
          if (void 0 !== oC && null !== oC) {
            if ("number" !== typeof oC) throw new Nl(`a 'number' was expected, but '${JSON.stringify(oC)}' was provided in ${this.constructor.name}#${CC}`);
            if ((oC = tD(lC, qD(lC, oC))) === AC) return;
            this.constructor[LC](this[rC], DC, aC.ADD)
          } else {
            if (oC === AC) return;
            void 0 !== AC && null !== AC && this[rC].delete(DC)
          }
          PC[DC] = oC
        }
      }(CC, DC, lC.quantized) : function(CC, DC, lC) {
        return function(oC) {
          const PC = this[xC],
            AC = PC[DC];
          if (oC !== AC) {
            if (void 0 !== oC && null !== oC) {
              pl(oC, lC, this, CC);
              const PC = this[rC],
                KC = this.constructor;
              void 0 !== AC && null !== AC && AC[rC] ? (PC.root?.remove(AC[rC]), KC[LC](PC, DC, aC.DELETE_AND_ADD)) : KC[LC](PC, DC, aC.ADD), oC[rC]?.setParent(this, PC.root, DC)
            } else void 0 !== AC && null !== AC && this[rC].delete(DC);
            PC[DC] = oC
          }
        }
      }(CC, DC, lC), {
        get: function() {
          return this[xC][DC]
        },
        set: PC,
        enumerable: !0,
        configurable: !0
      }
    }

    function uo() {
      let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(DC, lC) {
        const oC = GD.initialize(DC.constructor);
        GD.setDeprecated(oC, lC), CC && (oC[wC] ??= {}, oC[wC][lC] = {
          get: function() {
            throw new Error(`${lC} is deprecated.`)
          },
          set: function(CC) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(DC, lC, oC[wC][lC]))
      }
    }
    let jo = !1;

    function So(CC, DC, lC) {
      jo || (jo = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let oC in DC) xo(DC[oC], lC)(CC.prototype, oC);
      return CC
    }

    function Bo(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zo;
      if (null == CC || "object" !== typeof CC) throw new Error(`schema(): first argument must be a fields object (got ${typeof CC}).`);
      const oC = {},
        aC = {},
        PC = {},
        AC = {},
        KC = (CC, DC) => {
          if (DC.hasDefault)((CC, DC) => {
            "function" === typeof DC ? AC[CC] = DC : DC && "function" === typeof DC.clone ? AC[CC] = () => DC.clone() : PC[CC] = DC
          })(CC, DC.default);
          else if (!DC.optional) {
            const lC = function(CC) {
              if (CC && "object" === typeof CC) {
                if (void 0 !== CC.array) return () => new oo;
                if (void 0 !== CC.map) return () => new Po;
                if (void 0 !== CC.set) return () => new Ko;
                if (void 0 !== CC.collection) return () => new Ao;
                if (void 0 !== CC.stream) return () => new Lo
              } else if ("function" === typeof CC && Zo.is(CC) && (!CC.prototype.initialize || 0 === CC.prototype.initialize.length)) return () => new CC
            }(DC.type);
            lC && (AC[CC] = lC)
          }
        },
        LC = {},
        vC = [],
        bC = [],
        cC = {},
        hC = [],
        kC = [],
        QC = {},
        rC = [];
      for (const xC in CC) {
        const lC = CC[xC],
          PC = `schema(${DC?`'${DC}'`:""}): field '${xC}'`;
        if (bo(lC)) {
          const CC = lC.toDefinition();
          if (CC.noSync) {
            if (void 0 !== CC.view || CC.unreliable || CC.patchOnly || CC.fullStateOnly || CC.stream) throw new Error(`${PC} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            KC(xC, CC);
            continue
          }
          if (CC.patchOnly && CC.fullStateOnly) throw new Error(`${PC} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const DC = VD(CC.type, PC);
          if ("function" === typeof DC && !Zo.is(DC)) throw new Error(`${PC} is a synced ref to non-Schema class '${DC.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          oC[xC] = DC, void 0 !== CC.view && (LC[xC] = CC.view), CC.unreliable && vC.push(xC), CC.patchOnly && bC.push(xC), CC.deprecated && (cC[xC] = CC.deprecatedThrows), CC.fullStateOnly && hC.push(xC), CC.stream && kC.push(xC), void 0 !== CC.streamPriority && (QC[xC] = CC.streamPriority), CC.optional && rC.push(xC), KC(xC, CC)
        } else {
          if ("function" !== typeof lC) throw new Error(`${PC} must be a t.* builder, Schema subclass, or method (got ${typeof lC}).`);
          Zo.is(lC) ? (oC[xC] = lC, lC.prototype.initialize && 0 !== lC.prototype.initialize.length || (AC[xC] = () => new lC)) : aC[xC] = lC
        }
      }
      const yC = CC => {
          for (const DC in PC) CC[DC] = PC[DC];
          for (const DC in AC) CC[DC] = AC[DC]()
        },
        iC = () => {
          const CC = {};
          return yC(CC), CC
        },
        XC = "function" === typeof aC.initialize,
        RC = aC.initialize ?? lC._initialize,
        EC = class extends lC {
          constructor() {
            for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
            const aC = DC[0];
            void 0 === aC ? (super(), yC(this)) : super(Object.assign(iC(), XC ? (CC => {
              const DC = Object.keys(oC),
                lC = {};
              for (const oC in CC) DC.includes(oC) || (lC[oC] = CC[oC]);
              return lC
            })(aC) : aC)), RC && new.target === EC && RC.apply(this, DC)
          }
        };
      DC && Object.defineProperty(EC, "name", {
        value: DC
      }), GD.setFields(EC, oC), EC._getDefaultValues = iC, EC._initialize = RC, Object.assign(EC.prototype, aC);
      for (const xC in LC) io(LC[xC])(EC.prototype, xC);
      for (const xC of vC) Xo(EC.prototype, xC);
      for (const xC of bC) Ro(EC.prototype, xC);
      for (const xC in cC) uo(cC[xC])(EC.prototype, xC);
      if (hC.length > 0 || kC.length > 0) {
        const CC = EC[Symbol.metadata];
        for (const DC of hC) GD.setFullStateOnly(CC, DC);
        for (const DC of kC) GD.setStream(CC, DC);
        for (const DC in QC) GD.setStreamPriority(CC, DC, QC[DC])
      }
      if (rC.length > 0) {
        const CC = EC[Symbol.metadata];
        for (const DC of rC) CC[CC[DC]].optional = !0
      }
      return EC.extend = (CC, DC) => Bo(CC, DC, EC), EC
    }

    function so(CC) {
      const DC = CC[rC].root,
        lC = {
          ops: {},
          refs: []
        };
      let oC = DC.changes.next;
      for (; oC;) {
        const CC = oC.changeTree;
        void 0 !== CC ? (lC.refs.push(`refId#${CC.ref[KC]}`), CC.forEach(((CC, DC) => {
          if (CC < 0 || !DC) return;
          const oC = aC[DC];
          lC.ops[oC] || (lC.ops[oC] = 0), lC.ops[oC]++
        })), oC = oC.next) : oC = oC.next
      }
      return lC
    }
    class Zo {
      static[vC] = Ml;
      static[bC] = gl;
      [KC];
      [xC];
      static initialize(CC) {
        Object.defineProperty(CC, rC, {
          value: new Zl(CC),
          enumerable: !1,
          writable: !0
        }), CC[xC] = []
      }
      static initializeForDecoder() {
        const CC = Object.create(this.prototype);
        return Tl(CC), CC[xC] = [], CC
      }
      static reset(CC) {
        const DC = CC?.[rC];
        if (void 0 === DC || "function" !== typeof DC.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== DC.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${CC.constructor.name}) with multiple parents.`);
        CC[RC]()
      } [RC]() {
        const CC = this.constructor[Symbol.metadata],
          DC = CC?.[BC] ?? [],
          lC = this[xC];
        for (let oC = 0; oC < DC.length; oC++) {
          const CC = lC[DC[oC]];
          CC?.[RC]?.()
        }
        this[rC].recycle(), this[KC] = void 0
      }
      static is(CC) {
        const DC = CC[Symbol.metadata];
        return "object" === typeof DC && null !== DC
      }
      static isSchema(CC) {
        return "function" === typeof CC?.assign
      }
      static[LC](CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC.ADD;
        CC.change(DC, lC)
      }
      static[cC](CC, DC, lC) {
        const oC = CC.constructor[Symbol.metadata],
          aC = oC[DC]?.tag;
        return void 0 === lC ? void 0 === aC : void 0 === aC || (aC === ro ? lC.isChangeTreeVisible(CC[rC]) : lC.hasTagOnTree(CC[rC], aC))
      }
      constructor(CC) {
        Zo.initialize(this), CC && Zo.assignProps(this, CC)
      }
      assign(CC) {
        return Zo.assignProps(this, CC), this
      }
      static assignProps(CC, DC) {
        const lC = CC.constructor[Symbol.metadata];
        if (lC && void 0 !== lC[SC])
          for (let aC = 0; aC <= lC[SC]; aC++) {
            const oC = lC[aC];
            if (!oC) continue;
            const PC = DC[oC.name];
            void 0 !== PC && (CC[oC.name] = PC)
          }
        const oC = Object.keys(DC);
        for (let aC = 0; aC < oC.length; aC++) {
          const PC = oC[aC];
          lC && void 0 !== lC[PC] || (CC[PC] = DC[PC])
        }
      }
      restore(CC) {
        const DC = this.constructor[Symbol.metadata];
        for (const lC in DC) {
          const oC = DC[lC],
            aC = oC.name,
            PC = oC.type,
            AC = CC[aC];
          if (void 0 !== AC && null !== AC)
            if ("string" === typeof PC) this[aC] = AC;
            else if (Zo.is(PC)) {
            const CC = new PC;
            CC.restore(AC), this[aC] = CC
          } else if ("object" === typeof PC) {
            const CC = Object.keys(PC)[0],
              DC = PC[CC];
            if ("map" === CC) {
              const CC = this[aC];
              for (const lC in AC)
                if (Zo.is(DC)) {
                  const oC = new DC;
                  oC.restore(AC[lC]), CC.set(lC, oC)
                } else CC.set(lC, AC[lC])
            } else if ("array" === CC) {
              const CC = this[aC];
              for (let lC = 0; lC < AC.length; lC++)
                if (Zo.is(DC)) {
                  const oC = new DC;
                  oC.restore(AC[lC]), CC.push(oC)
                } else CC.push(AC[lC])
            }
          }
        }
        return this
      }
      setDirty(CC, DC) {
        const lC = this.constructor[Symbol.metadata];
        this[rC].change(lC[lC[CC]].index, DC)
      }
      pauseTracking() {
        this[rC].pause()
      }
      resumeTracking() {
        this[rC].resume()
      }
      untracked(CC) {
        return this[rC].untracked(CC)
      }
      get isTrackingPaused() {
        return this[rC].paused
      }
      clone() {
        const CC = Object.create(this.constructor.prototype);
        Zo.initialize(CC);
        const DC = this.constructor[Symbol.metadata];
        for (const lC in DC) {
          const oC = DC[lC].name;
          "object" === typeof this[oC] && "function" === typeof this[oC]?.clone ? CC[oC] = this[oC].clone() : CC[oC] = this[oC]
        }
        return CC
      }
      toJSON() {
        const CC = {},
          DC = this.constructor[Symbol.metadata];
        for (const lC in DC) {
          const oC = DC[lC],
            aC = oC.name;
          oC.deprecated || null === this[aC] || "undefined" === typeof this[aC] || (CC[aC] = "function" === typeof this[aC].toJSON ? this[aC].toJSON() : this[aC])
        }
        return CC
      }
      discardAllChanges() {
        this[rC].discardAll()
      } [hC](CC) {
        return this[this.constructor[Symbol.metadata][CC].name]
      } [kC](CC) {
        this[this.constructor[Symbol.metadata][CC].name] = void 0
      }
      static debugRefIds(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 ? arguments[3] : void 0,
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const PC = DC ? ` - ${JSON.stringify(CC.toJSON())}` : "",
          AC = CC[rC],
          LC = CC[KC],
          vC = oC ? oC.root.refCount[LC] : AC.refCount,
          bC = vC > 1 ? ` [\xd7${vC}]` : "";
        let cC = `${function(CC){return new Array(CC).fill(0).map(((DC,lC)=>lC===CC-1?"\u2514\u2500 ":"   ")).join("")}(lC)}${aC}${CC.constructor.name} (refId: ${LC})${bC}${PC}\n`;
        return AC.forEachChild(((aC, PC) => {
          let AC = PC;
          "number" === typeof PC && CC.$indexes && (AC = CC.$indexes.get(PC) ?? PC);
          const KC = void 0 !== CC.forEach && void 0 !== AC ? `["${AC}"]: ` : "";
          cC += this.debugRefIds(aC.ref, DC, lC + 1, oC, KC)
        })), cC
      }
      static debugRefIdEncodingOrder(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const lC = [],
          oC = CC[rC];
        if ("changes" === DC) {
          let CC = oC.root.changes?.next;
          for (; CC;) CC.changeTree && lC.push(CC.changeTree.ref[KC]), CC = CC.next;
          return lC
        }
        const aC = "allFilteredChanges" === DC,
          PC = new Set,
          AC = CC => {
            PC.has(CC) || (PC.add(CC), CC.isFiltered === aC && lC.push(CC.ref[KC]), CC.forEachChild(((CC, DC) => AC(CC))))
          };
        return AC(oC), lC
      }
      static debugRefIdsFromDecoder(CC) {
        return this.debugRefIds(CC.state, !1, 0, CC)
      }
      static debugChanges(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = CC[rC],
          oC = DC ? "allChanges" : "changes";
        let PC = `${CC.constructor.name} (${CC[KC]}) -> .${oC}:\n`;
        return DC ? lC.forEachLive((CC => {
          PC += `- [${CC}]: ADD (${JSON.stringify(lC.getValue(Number(CC),!0))})\n`
        })) : lC.forEach(((CC, DC) => {
          CC < 0 || !DC || (PC += `- [${CC}]: ${aC[DC]} (${JSON.stringify(lC.getValue(Number(CC),!1))})\n`)
        })), PC
      }
    }
    PC(Zo);
    const Uo = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class To {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const CC = {};
        for (const DC in this.changeTrees) CC[DC] = this.changeTrees[DC].refCount;
        return CC
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(CC) {
        this.types.hasFilters && (CC.flags & Bl || (CC.flags |= Bl, this.pendingFilterRefresh.push(CC)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(CC) {
        this._freeViewIds.push(CC)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(CC) {
        this.activeViews.set(CC.id, new WeakRef(CC))
      }
      unregisterView(CC) {
        this.activeViews.delete(CC.id);
        const DC = CC.id;
        for (const lC of this.streamTrees) lC._dropView(DC)
      }
      forEachActiveView(CC) {
        for (const [DC, lC] of this.activeViews) {
          const oC = lC.deref();
          if (void 0 !== oC) CC(oC);
          else {
            this.activeViews.delete(DC);
            for (const CC of this.streamTrees) CC._dropView(DC)
          }
        }
      }
      registerStream(CC) {
        this.streamTrees.add(CC)
      }
      unregisterStream(CC) {
        this.streamTrees.delete(CC)
      }
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = CC, this.nextUniqueId = DC
      }
      add(CC) {
        const DC = CC.ref;
        void 0 === DC[KC] && (Uo.value = this.nextUniqueId++, Object.defineProperty(DC, KC, Uo));
        const lC = DC[KC],
          oC = void 0 === this.changeTrees[lC];
        oC && (this.changeTrees[lC] = CC), CC.needsRestage && (CC.needsRestage = !1, CC.forEachLiveWithCtx(CC, ll));
        const aC = oC ? 0 : CC.refCount;
        return CC.refCount = aC + 1, aC > 0 && this.enqueueFilterRefresh(CC), oC
      }
      remove(CC) {
        const DC = CC.refCount - 1;
        if (DC <= 0) {
          if (CC.root = void 0, delete this.changeTrees[CC.ref[KC]], CC.isStreamCollection) {
            const DC = CC.ref;
            DC._unregister?.(), this.unregisterStream(DC)
          }
          this.removeFromQueue(CC), this.removeFromUnreliableQueue(CC), CC.refCount = 0, CC.needsRestage = !0, CC.forEachChild(((DC, lC) => {
            DC.removeParent(CC.ref) && (void 0 === DC.parentRef || DC.refCount > 0 ? this.remove(DC) : this.moveNextToParent(DC))
          }))
        } else CC.refCount = DC, this.enqueueFilterRefresh(CC), this.recursivelyMoveNextToParent(CC);
        return DC
      }
      recursivelyMoveNextToParent(CC) {
        this.moveNextToParent(CC), CC.forEachChild(((CC, DC) => this.recursivelyMoveNextToParent(CC)))
      }
      moveNextToParent(CC) {
        CC.changesNode && this._moveNextToParentInList(this.changes, CC, CC.changesNode, "changesNode"), CC.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, CC, CC.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(CC, DC, lC, oC) {
        const aC = DC.parent;
        if (!aC || !aC[rC]) return;
        const PC = aC[rC][oC];
        PC && PC !== lC && (lC.position > PC.position || (lC.prev ? lC.prev.next = lC.next : CC.next = lC.next, lC.next ? lC.next.prev = lC.prev : CC.tail = lC.prev, lC.prev = CC.tail, lC.next = void 0, CC.tail.next = lC, CC.tail = lC, lC.position = CC.nextPosition++))
      }
      enqueueChangeTree(CC) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.changesNode) || (CC.changesNode = this._appendToList(this.changes, CC))
      }
      enqueueUnreliable(CC) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.unreliableChangesNode) || (CC.unreliableChangesNode = this._appendToList(this.unreliableChanges, CC))
      }
      _appendToList(CC, DC) {
        const lC = this._nodePool;
        let oC;
        return lC.length > 0 ? (oC = lC.pop(), oC.changeTree = DC, oC.next = void 0, oC.prev = void 0) : oC = {
          changeTree: DC,
          next: void 0,
          prev: void 0,
          position: 0
        }, CC.next ? (oC.prev = CC.tail, CC.tail.next = oC, CC.tail = oC) : (CC.nextPosition = 0, CC.next = oC, CC.tail = oC), oC.position = CC.nextPosition++, oC
      }
      releaseNode(CC) {
        CC.changeTree = void 0, CC.prev = void 0, CC.next = void 0, this._nodePool.push(CC)
      }
      removeFromQueue(CC) {
        return this._removeNode(this.changes, CC, CC.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(CC) {
        return this._removeNode(this.unreliableChanges, CC, CC.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(CC, DC, lC, oC) {
        return !(!lC || lC.changeTree !== DC) && (lC.prev ? lC.prev.next = lC.next : CC.next = lC.next, lC.next ? lC.next.prev = lC.prev : CC.tail = lC.prev, DC[oC] = void 0, this.releaseNode(lC), !0)
      }
    }

    function Mo(CC, DC) {
      if (-1 === DC || DC >= CC.length) return !1;
      const lC = CC.length - 1;
      for (let oC = DC; oC < lC; oC++) CC[oC] = CC[oC + 1];
      return CC.length = lC, !0
    }

    function Io(CC, DC, lC) {
      const oC = ~lC,
        aC = CC.changeTrees;
      for (const PC in aC) {
        const CC = aC[PC],
          lC = CC.visibleViews;
        void 0 !== lC && DC < lC.length && (lC[DC] &= oC);
        const AC = CC.subscribedViews;
        void 0 !== AC && DC < AC.length && (AC[DC] &= oC);
        const KC = CC.tagViews;
        void 0 !== KC && KC.forEach((CC => {
          DC < CC.length && (CC[DC] &= oC)
        }))
      }
    }
    const eo = new FinalizationRegistry((CC => {
      let {
        root: DC,
        id: lC,
        slot: oC,
        bit: aC
      } = CC;
      Io(DC, oC, aC), DC.activeViews.delete(lC);
      for (const PC of DC.streamTrees) PC._dropView(lC);
      DC.releaseViewId(lC)
    }));

    function qo(CC) {
      if (void 0 === CC) return "undefined";
      if (null === CC) return "null";
      const DC = typeof CC;
      return "string" === DC ? JSON.stringify(CC.length > 30 ? `${CC.slice(0,30)}\u2026` : CC) : "object" !== DC && "function" !== DC ? `${DC} ${String(CC)}` : Array.isArray(CC) ? `Array(${CC.length})` : CC.constructor?.name ?? "Object"
    }
    class to {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = CC, CC && (this.items = [])
      }
      _bindRoot(CC) {
        void 0 === this._root && (this._root = CC, this.id = CC.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), CC.registerView(this), eo.register(this, {
          root: CC,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), Io(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), eo.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(CC) {
        const DC = CC.visibleViews,
          lC = this._slot;
        return void 0 !== DC && lC < DC.length && 0 !== (DC[lC] & this._bit)
      }
      markVisible(CC) {
        const DC = this._slot;
        let lC = CC.visibleViews;
        for (void 0 === lC && (lC = CC.visibleViews = []); lC.length <= DC;) lC.push(0);
        lC[DC] |= this._bit
      }
      unmarkVisible(CC) {
        const DC = CC.visibleViews;
        if (void 0 === DC) return;
        const lC = this._slot;
        lC < DC.length && (DC[lC] &= ~this._bit)
      }
      isSubscribed(CC) {
        const DC = CC.subscribedViews,
          lC = this._slot;
        return void 0 !== DC && lC < DC.length && 0 !== (DC[lC] & this._bit)
      }
      _setSubscribed(CC) {
        const DC = this._slot;
        let lC = CC.subscribedViews;
        for (void 0 === lC && (lC = CC.subscribedViews = []); lC.length <= DC;) lC.push(0);
        lC[DC] |= this._bit
      }
      _clearSubscribed(CC) {
        const DC = CC.subscribedViews;
        if (void 0 === DC) return;
        const lC = this._slot;
        lC < DC.length && (DC[lC] &= ~this._bit)
      }
      hasTagOnTree(CC, DC) {
        const lC = CC.tagViews;
        if (void 0 === lC) return !1;
        const oC = this._slot,
          aC = this._bit;
        for (let PC = DC; 0 !== PC; PC &= PC - 1) {
          const CC = lC.get(PC & -PC);
          if (void 0 !== CC && oC < CC.length && 0 !== (CC[oC] & aC)) return !0
        }
        return !1
      }
      addTag(CC, DC) {
        if (DC === ro) return;
        let lC = CC.tagViews;
        void 0 === lC && (lC = CC.tagViews = new Map);
        const oC = this._slot,
          aC = this._bit;
        for (let PC = DC; PC > 0; PC &= PC - 1) {
          const CC = PC & -PC;
          let DC = lC.get(CC);
          for (void 0 === DC && (DC = [], lC.set(CC, DC)); DC.length <= oC;) DC.push(0);
          DC[oC] |= aC
        }
      }
      removeTag(CC, DC) {
        if (DC === ro) return;
        const lC = CC.tagViews;
        if (void 0 === lC) return;
        const oC = this._slot,
          aC = ~this._bit;
        for (let PC = DC; PC > 0; PC &= PC - 1) {
          const CC = lC.get(PC & -PC);
          void 0 !== CC && oC < CC.length && (CC[oC] &= aC)
        }
      }
      removeAllTagsOnTree(CC) {
        const DC = CC.tagViews;
        if (void 0 === DC) return;
        const lC = this._slot,
          oC = ~this._bit;
        DC.forEach((CC => {
          lC < CC.length && (CC[lC] &= oC)
        }))
      }
      add(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ro,
          lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(CC, DC, lC, !1)
      }
      _addImmediate(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ro;
        this._add(CC, DC, !0, !0)
      }
      _add(CC, DC, lC, oC) {
        const PC = CC?.[rC];
        if (!PC) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${qo(CC)}`), !1;
        const AC = PC.parent;
        if (!AC && 0 !== CC[KC]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${PC.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== PC.root && this._bindRoot(PC.root);
        const LC = AC?.[rC];
        if (!oC && LC?.isStreamCollection) return TD(AC, this.id, PC.parentIndex), !0;
        const vC = CC.constructor[Symbol.metadata],
          bC = this.isVisible(PC);
        if (!this.iterable || !lC || bC && -1 !== this.items.indexOf(CC) || this.items.push(CC), this.markVisible(PC), lC && AC && this.addParentOf(PC, DC), !oC && PC.isStreamCollection) return !0;
        if (DC === ro && PC.isNew) return this._markSubtreeVisible(PC, DC), !1;
        let cC = this.changes.get(CC[KC]);
        void 0 === cC && (cC = new Map, this.changes.set(CC[KC], cC));
        let hC = !1;
        const kC = PC.encDescriptor.tags;
        if (PC.forEachChild(((CC, lC) => {
            const oC = kC[lC];
            if (void 0 !== oC) {
              if (!(oC === ro || DC !== ro && 0 !== (oC & DC))) return
            }
            this.add(CC.ref, DC, !1) && (hC = !0)
          })), DC !== ro) {
          this.addTag(PC, DC);
          const CC = vC?.[ZC];
          if (void 0 !== CC)
            for (let lC = DC; lC > 0; lC &= lC - 1) CC[lC & -lC]?.forEach((CC => {
              PC.getChange(CC) !== aC.DELETE && cC.set(CC, aC.ADD)
            }))
        }
        if ((DC === ro || !bC) && (!PC.isNew || hC))
          if (PC.isArray && "string" !== typeof PC.refTarget[yC]) PC.refTarget.items.length > 0 && (cC.set(-1, aC.ADD), hC = !0);
          else {
            const CC = PC.encDescriptor.tags;
            PC.forEachLive((lC => {
              const oC = CC[lC];
              (void 0 === oC || oC === ro || DC !== ro && 0 !== (oC & DC)) && (cC.set(lC, aC.ADD), hC = !0)
            }))
          } return hC
      }
      _markSubtreeVisible(CC, DC) {
        const lC = CC.encDescriptor.tags;
        CC.forEachChild(((CC, oC) => {
          const aC = lC[oC];
          if (void 0 !== aC) {
            if (!(aC === ro || DC !== ro && 0 !== (aC & DC))) return
          }
          CC.isNew ? (this.markVisible(CC), this._markSubtreeVisible(CC, DC)) : this._add(CC.ref, DC, !1, !1)
        }))
      }
      addParentOf(CC, DC) {
        const lC = CC.parent[rC],
          oC = CC.parentIndex;
        this.isVisible(lC) || this.markVisible(lC);
        const PC = lC.parent?.[rC];
        if (PC && this.addParentOf(lC, DC), lC.hasFilteredFields && lC.getChange(oC) !== aC.DELETE) {
          let PC = this.changes.get(lC.ref[KC]);
          void 0 === PC && (PC = new Map, this.changes.set(lC.ref[KC], PC));
          const AC = lC.encDescriptor.tags[oC];
          void 0 !== AC && AC !== ro && 0 !== (AC & DC) && this.addTag(lC, DC), PC.set(lC.isArray ? CC : oC, aC.ADD)
        }
      }
      _touchAncestorsOf(CC) {
        let DC = CC.parent?.[rC];
        if (void 0 === DC) return;
        const lC = [];
        for (; void 0 !== DC;) {
          if (DC.hasFilteredFields) {
            const CC = DC.ref[KC];
            if (this.changes.has(CC)) break;
            lC.push(DC)
          }
          DC = DC.parent?.[rC]
        }
        for (let oC = lC.length - 1; oC >= 0; oC--) this.changes.set(lC[oC].ref[KC], new Map)
      }
      remove(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ro,
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = CC?.[rC];
        if (!oC) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${qo(CC)}`), this;
        const PC = oC.parent?.[rC];
        if (PC?.isStreamCollection) return this.unmarkVisible(oC), this.iterable && !lC && Mo(this.items, this.items.indexOf(CC)),
          function(CC, DC, lC, oC, PC) {
            const AC = CC._stream;
            if (void 0 === AC) return !1;
            const KC = AC.pendingByView.get(DC);
            if (KC?.has(oC)) return KC.delete(oC), !1;
            const LC = AC.sentByView.get(DC);
            if (LC?.has(oC)) {
              LC.delete(oC);
              let CC = PC.get(lC);
              return void 0 === CC && (CC = new Map, PC.set(lC, CC)), CC.set(oC, aC.DELETE), !0
            }
          }(oC.parent, this.id, oC.parent[KC], oC.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(oC), this;
        if (oC.isStreamCollection) {
          this.unmarkVisible(oC), this.iterable && !lC && Mo(this.items, this.items.indexOf(CC));
          const DC = oC.ref,
            PC = DC._stream;
          if (void 0 !== PC) {
            PC.pendingByView.get(this.id)?.clear();
            const CC = PC.sentByView.get(this.id);
            if (void 0 !== CC && CC.size > 0) {
              const lC = DC[KC];
              let oC = this.changes.get(lC);
              void 0 === oC && (oC = new Map, this.changes.set(lC, oC));
              for (const DC of CC) oC.set(DC, aC.DELETE);
              CC.clear()
            }
          }
          return this
        }
        this.unmarkVisible(oC), this.iterable && !lC && Mo(this.items, this.items.indexOf(CC));
        const AC = oC.ref,
          LC = AC.constructor[Symbol.metadata],
          vC = AC[KC];
        this._touchAncestorsOf(oC);
        let bC = this.changes.get(vC);
        if (void 0 === bC && (bC = new Map, this.changes.set(vC, bC)), DC === ro) {
          const CC = oC.parent;
          if (CC && !GD.isValidInstance(CC) && oC.isFiltered) {
            const DC = PC.isArray ? oC : oC.parentIndex,
              lC = CC[KC];
            let AC = this.changes.get(lC);
            void 0 === AC ? (AC = new Map, this.changes.set(lC, AC)) : AC.get(DC) === aC.ADD && this._dropPendingEntries(oC), AC.set(DC, aC.DELETE), this._recursiveDeleteVisibleChangeTree(oC)
          } else LC?.[sC]?.forEach((CC => this._removeViewField(oC, bC, CC)))
        } else {
          const CC = LC?.[ZC];
          if (void 0 !== CC)
            for (let lC = DC; lC > 0; lC &= lC - 1) CC[lC & -lC]?.forEach((CC => this._removeViewField(oC, bC, CC)))
        }
        return void 0 === DC ? this.removeAllTagsOnTree(oC) : this.removeTag(oC, DC), this
      }
      has(CC) {
        return this.isVisible(CC[rC])
      }
      hasTag(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ro;
        return this.hasTagOnTree(CC[rC], DC)
      }
      subscribe(CC, DC) {
        const lC = CC?.[rC];
        if (!lC) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${qo(CC)}`), this;
        if (void 0 === this._root && void 0 !== lC.root && this._bindRoot(lC.root), void 0 !== DC)
          if (lC.isStreamCollection) {
            const lC = SD(CC);
            null === DC ? lC.priorityByView?.delete(this.id) : (lC.priorityByView ??= new Map).set(this.id, DC)
          } else {
            const DC = CC?.constructor?.name ?? "collection",
              oC = lC.parent;
            if (void 0 === oC) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${DC} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const CC = oC?.constructor?.[Symbol.metadata]?.[lC.parentIndex]?.name,
                aC = CC ? `${oC.constructor.name}#${CC}` : DC;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${aC} is a ${DC}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(lC)) return this;
        const oC = void 0 !== lC.parent && !this.isVisible(lC);
        if (oC ? (this.addParentOf(lC, ro), this._add(CC, ro, !1, !1)) : this.markVisible(lC), this._setSubscribed(lC), lC.isStreamCollection) {
          const DC = CC;
          lC.forEachChild(((CC, lC) => {
            TD(DC, this.id, lC)
          }))
        } else oC || lC.forEachChild((CC => {
          this.markVisible(CC)
        }));
        return this
      }
      unsubscribe(CC) {
        const DC = CC?.[rC];
        if (!DC) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${qo(CC)}`), this;
        if (!this.isSubscribed(DC)) return this;
        this._clearSubscribed(DC);
        const lC = DC.ref[KC];
        if (DC.isStreamCollection) {
          const DC = CC._stream;
          if (void 0 !== DC) {
            DC.pendingByView.get(this.id)?.clear();
            const CC = DC.sentByView.get(this.id);
            if (void 0 !== CC && CC.size > 0) {
              let DC = this.changes.get(lC);
              void 0 === DC && (DC = new Map, this.changes.set(lC, DC));
              for (const lC of CC) DC.set(lC, aC.DELETE);
              CC.clear()
            }
          }
        } else {
          const CC = DC.isArray;
          let oC = this.changes.get(lC);
          DC.forEachChild(((DC, PC) => {
            void 0 === oC && (oC = new Map, this.changes.set(lC, oC)), oC.set(CC ? DC : PC, aC.DELETE), this.unmarkVisible(DC)
          }))
        }
        return this.unmarkVisible(DC), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let CC = 0, DC = this.items.length; CC < DC; CC++) this.remove(this.items[CC], ro, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(CC) {
        let DC = this.isVisible(CC);
        if (!DC && CC.isVisibilitySharedWithParent)
          if (this.isVisible(CC.parent[rC])) this.markVisible(CC), DC = !0;
          else
            for (let lC = CC.extraParents; void 0 !== lC; lC = lC.next) {
              const oC = lC.ref[rC];
              if (oC.isFiltered && this.isVisible(oC)) {
                this.markVisible(CC), DC = !0;
                break
              }
            }
        return DC
      }
      _recursiveDeleteVisibleChangeTree(CC) {
        CC.forEachChild((CC => {
          this.unmarkVisible(CC), this._recursiveDeleteVisibleChangeTree(CC)
        }))
      }
      _dropPendingEntries(CC) {
        this.changes.delete(CC.ref[KC]), CC.forEachChild((CC => this._dropPendingEntries(CC)))
      }
      _removeViewField(CC, DC, lC) {
        const oC = DC.get(lC) === aC.ADD;
        DC.set(lC, aC.DELETE);
        const PC = CC.ref[CC.encDescriptor.names[lC]],
          AC = PC?.[rC];
        AC && (this.unmarkVisible(AC), this._recursiveDeleteVisibleChangeTree(AC), oC && this._dropPendingEntries(AC))
      }
    }

    function Fo(CC) {
      CC.structSwitchEmitted || (CC.shouldEmitSwitch && (CC.buffer[CC.it.offset++] = 255, DD.number(CC.buffer, CC.ref[KC], CC.it)), CC.structSwitchEmitted = !0)
    }

    function Jo(CC, DC) {
      Ho(CC, DC, aC.ADD)
    }

    function Oo(CC, DC) {
      if (DC._fullSyncGen === CC.gen) return;
      DC._fullSyncGen = CC.gen;
      if (!CC.hasView || CC.view.isChangeTreeVisible(DC)) {
        const lC = DC.encDescriptor;
        CC.changeTree = DC, CC.ref = DC.ref, CC.encoder = lC.encoder, CC.filter = lC.filter, CC.metadata = lC.metadata, CC.treeIsFiltered = DC.isFiltered, CC.isSchema = lC.isSchema, CC.filterBitmask = lC.filterBitmask, CC.tags = lC.tags, CC.structSwitchEmitted = !1, CC.shouldEmitSwitch = CC.hasView || CC.it.offset > CC.initialOffset || DC !== CC.rootChangeTree, DC.isArray && DC.collDirty.size > 0 && (DC.flags |= 512), al(DC, CC, Jo)
      }
      il(DC, CC, Vo)
    }

    function Vo(CC, DC, lC) {
      Oo(CC, DC)
    }

    function Ho(CC, DC, lC) {
      if (DC < 0) {
        if (CC.treeIsFiltered !== CC.emitFiltered) return;
        return Fo(CC), void(CC.buffer[CC.it.offset++] = 255 & Math.abs(DC))
      }
      if ((CC.isSchema ? CC.treeIsFiltered || (DC < 32 ? 0 !== (CC.filterBitmask & 1 << DC) : void 0 !== CC.tags[DC]) : CC.treeIsFiltered) !== CC.emitFiltered) return;
      const oC = CC.isEncodeAll ? aC.ADD : lC;
      void 0 !== oC && (void 0 === CC.filter || CC.filter(CC.ref, DC, CC.view)) && (Fo(CC), CC.encoder(CC.self, CC.buffer, CC.changeTree, DC, oC, CC.it, CC.isEncodeAll, CC.hasView, CC.metadata))
    }

    function Wo(CC, DC) {
      const lC = new Uint8Array(CC.length + DC.length);
      return lC.set(CC, 0), lC.set(DC, CC.length), lC
    }
    class mo {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(mo.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(CC, DC) {
        this.context = JD.cache(CC.constructor), this.root = DC ?? new To(this.context), this.setState(CC)
      }
      setState(CC) {
        this.state = CC, this.state[rC].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.offset;
        return this._encodeChannel(CC, DC, lC, oC, !1)
      }
      encodeUnreliable() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.offset;
        return this._encodeChannel(CC, DC, lC, oC, !0)
      }
      _encodeChannel(CC, DC, lC, oC, aC) {
        this.root.pendingFilterRefresh.length > 0 && Al(this.root);
        const PC = void 0 !== DC,
          AC = this.state[rC],
          KC = this._encodeCtx;
        KC.self = this, KC.buffer = lC, KC.it = CC, KC.view = DC, KC.isEncodeAll = !1, KC.hasView = PC, KC.emitFiltered = PC;
        let LC = aC ? this.root.unreliableChanges : this.root.changes;
        for (; LC = LC.next;) {
          const lC = LC.changeTree;
          if (PC && !DC.isChangeTreeVisible(lC)) continue;
          const vC = aC ? lC.unreliableRecorder : lC;
          if (!vC || !vC.has()) continue;
          const bC = lC.encDescriptor;
          KC.changeTree = lC, KC.ref = lC.ref, KC.encoder = bC.encoder, KC.filter = bC.filter, KC.metadata = bC.metadata, KC.treeIsFiltered = lC.isFiltered, KC.isSchema = bC.isSchema, KC.filterBitmask = bC.filterBitmask, KC.tags = bC.tags, KC.structSwitchEmitted = !1, KC.isRootTree = lC === AC, KC.shouldEmitSwitch = PC || CC.offset > oC || !KC.isRootTree, vC.forEachWithCtx(KC, Ho)
        }
        return aC || PC || !this._isStreamBroadcastMode || this._emitStreamBroadcast(lC, CC), CC.offset > lC.byteLength ? (lC = this._resizeBuffer(lC, CC.offset), CC.offset = oC, this._encodeChannel(CC, DC, lC, oC, aC)) : lC.subarray(0, CC.offset)
      }
      encodeFullSync(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CC.offset;
        this.root.pendingFilterRefresh.length > 0 && Al(this.root);
        const PC = void 0 !== oC,
          AC = this.state[rC],
          KC = this._encodeCtx;
        return KC.self = this, KC.buffer = DC, KC.it = CC, KC.view = oC, KC.isEncodeAll = !0, KC.hasView = PC, KC.emitFiltered = lC, KC.gen = ++this._fullSyncGen, KC.initialOffset = aC, KC.rootChangeTree = AC, Oo(KC, AC), CC.offset > DC.byteLength ? (DC = this._resizeBuffer(DC, CC.offset), CC.offset = aC, this.encodeFullSync(CC, DC, lC, oC, aC)) : DC.subarray(0, CC.offset)
      }
      _resizeBuffer(CC, DC) {
        const lC = Math.ceil(DC / mo.BUFFER_SIZE) * mo.BUFFER_SIZE,
          oC = new Uint8Array(lC);
        return oC.set(CC), CC === this.sharedBuffer && (this.sharedBuffer = oC), oC
      }
      encodeAll() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(CC, DC, !1)
      }
      encodeAllView(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const aC = lC.offset;
        return oC = this.encodeFullSync(lC, oC, !0, CC, aC), Wo(oC.subarray(0, DC), oC.subarray(aC, lC.offset))
      }
      ensureCapacity(CC, DC) {
        if (DC + mo.BUFFER_SIZE <= CC.byteLength) return CC;
        const lC = Math.ceil((DC + mo.BUFFER_SIZE) / mo.BUFFER_SIZE) * mo.BUFFER_SIZE,
          oC = new Uint8Array(lC);
        return oC.set(CC.subarray(0, DC)), CC === this.sharedBuffer && (this.sharedBuffer = oC), oC
      }
      encodeView(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          PC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const AC = lC.offset;
        this._emitStreamPriority(CC);
        for (const LC of CC.changes.keys()) {
          const DC = CC.changes.get(LC),
            PC = this.root.changeTrees[LC];
          if (void 0 === PC) {
            CC.changes.delete(LC);
            continue
          }
          if (0 === DC.size) continue;
          const AC = PC.encDescriptor,
            vC = AC.encoder,
            bC = AC.metadata,
            cC = PC.ref,
            kC = PC.refTarget;
          oC = this.ensureCapacity(oC, lC.offset), oC[lC.offset++] = 255, DD.number(oC, cC[KC], lC);
          for (const [LC, QC] of DC) {
            let DC;
            if (-1 === LC) {
              const CC = kC.tmpItems,
                DC = kC.deletedIndexes;
              for (let AC = 0; AC < CC.length; AC++) void 0 !== CC[AC] && !0 !== DC[AC] && vC(this, oC, PC, AC, aC.ADD, lC, !1, !0, bC);
              continue
            }
            if ("number" === typeof LC) DC = LC;
            else {
              const lC = LC.indexInParent(cC);
              if (void 0 === lC) continue;
              if (DC = lC, QC === aC.ADD && PC.getChange(DC) === aC.DELETE) {
                CC.changes.delete(LC.ref[KC]);
                continue
              }
            }
            vC(this, oC, PC, DC, void 0 !== kC[hC](DC) && QC || aC.DELETE, lC, !1, !0, bC)
          }
        }
        return CC.changes.clear(), oC = this.encode(lC, CC, oC), PC ? Wo(oC.subarray(0, DC), oC.subarray(AC, lC.offset)) : oC.subarray(AC, lC.offset)
      }
      encodeUnreliableView(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const aC = lC.offset;
        return oC = this.encodeUnreliable(lC, CC, oC, aC), Wo(oC.subarray(0, DC), oC.subarray(aC, lC.offset))
      }
      _emitStreamBroadcast(CC, DC) {
        const lC = this.root.streamTrees;
        for (const oC of lC) {
          const lC = oC,
            PC = lC[rC],
            AC = lC[KC];
          if (void 0 === AC) continue;
          const LC = lC._stream,
            vC = LC.broadcastDeletes,
            bC = LC.broadcastPending,
            cC = LC.sentBroadcast,
            kC = vC.size > 0,
            QC = bC.size > 0,
            yC = PC.encDescriptor,
            iC = yC.encoder,
            XC = yC.metadata;
          if (kC || QC) {
            if (CC[DC.offset++] = 255, DD.number(CC, AC, DC), kC) {
              for (const lC of vC) iC(this, CC, PC, lC, aC.DELETE, DC, !1, !1, XC);
              vC.clear()
            }
            const oC = LC.maxPerTick,
              QC = [];
            let yC = 0;
            const RC = [];
            for (const AC of bC) {
              if (yC >= oC) break;
              const KC = lC[hC](AC);
              void 0 !== KC ? (iC(this, CC, PC, AC, aC.ADD, DC, !1, !1, XC), cC.add(AC), QC.push(KC), RC.push(AC), yC++) : RC.push(AC)
            }
            for (const CC of RC) bC.delete(CC);
            for (const lC of QC) {
              const oC = lC[rC];
              if (void 0 === oC) continue;
              const PC = lC[KC];
              if (void 0 === PC) continue;
              CC[DC.offset++] = 255, DD.number(CC, PC, DC);
              const AC = oC.encDescriptor,
                LC = AC.encoder,
                vC = AC.metadata;
              oC.forEachLive((lC => {
                GD.hasUnreliableAtIndex(vC, lC) || LC(this, CC, oC, lC, aC.ADD, DC, !1, !1, vC)
              }))
            }
          }
          for (const oC of cC) {
            const aC = lC[hC](oC);
            if (void 0 === aC) continue;
            const PC = aC[rC];
            if (void 0 === PC || !PC.has()) continue;
            const AC = aC[KC];
            if (void 0 === AC) continue;
            CC[DC.offset++] = 255, DD.number(CC, AC, DC);
            const LC = PC.encDescriptor,
              vC = LC.encoder,
              bC = LC.metadata;
            PC.forEach(((lC, oC) => {
              lC < 0 || GD.hasUnreliableAtIndex(bC, lC) || vC(this, CC, PC, lC, oC, DC, !1, !1, bC)
            }))
          }
        }
      }
      _emitStreamPriority(CC) {
        const DC = this.root.streamTrees;
        if (0 === DC.size) return;
        const lC = CC.id;
        for (const oC of DC) {
          const DC = oC,
            PC = DC._stream,
            AC = PC.pendingByView.get(lC);
          if (void 0 === AC || 0 === AC.size) continue;
          const LC = PC.priorityByView?.get(lC),
            vC = void 0 !== LC,
            bC = PC.priority,
            cC = PC.maxPerTick,
            kC = [],
            QC = [];
          if (vC || void 0 !== bC) {
            const lC = [],
              oC = [];
            let aC = 0;
            for (const PC of AC) {
              const AC = DC[hC](PC);
              if (void 0 === AC) {
                QC.push(PC);
                continue
              }
              const KC = vC ? LC(AC) : bC(CC, AC);
              if (aC < cC) {
                let CC = aC++;
                for (; CC > 0 && oC[CC - 1] < KC;) oC[CC] = oC[CC - 1], lC[CC] = lC[CC - 1], CC--;
                oC[CC] = KC, lC[CC] = PC
              } else if (KC > oC[cC - 1]) {
                let CC = cC - 1;
                for (; CC > 0 && oC[CC - 1] < KC;) oC[CC] = oC[CC - 1], lC[CC] = lC[CC - 1], CC--;
                oC[CC] = KC, lC[CC] = PC
              }
            }
            for (let CC = 0; CC < aC; CC++) kC.push(lC[CC])
          } else
            for (const CC of AC) {
              if (kC.length >= cC) break;
              kC.push(CC)
            }
          for (const CC of QC) AC.delete(CC);
          const yC = kC.length;
          let iC = PC.sentByView.get(lC);
          void 0 === iC && (iC = new Set, PC.sentByView.set(lC, iC));
          for (let lC = 0; lC < yC; lC++) {
            const oC = kC[lC],
              PC = DC[hC](oC);
            if (void 0 === PC) {
              AC.delete(oC);
              continue
            }
            CC._addImmediate(PC);
            const LC = PC[rC];
            if (void 0 !== LC) {
              const DC = PC[KC];
              let lC = CC.changes.get(DC);
              void 0 === lC && (lC = new Map, CC.changes.set(DC, lC));
              const oC = LC.metadata;
              LC.forEachLive((CC => {
                GD.hasUnreliableAtIndex(oC, CC) || lC.set(CC, aC.ADD)
              }))
            }
            AC.delete(oC), iC.add(oC)
          }
        }
      }
      discardChanges() {
        const CC = this.root.changes;
        let DC = CC.next;
        const lC = this.root;
        for (; DC;) {
          const CC = DC.next;
          DC.changeTree.endEncode(), lC.releaseNode(DC), DC = CC
        }
        CC.next = void 0, CC.tail = void 0
      }
      discardUnreliableChanges() {
        const CC = this.root.unreliableChanges;
        let DC = CC.next;
        const lC = this.root;
        for (; DC;) {
          const CC = DC.next;
          DC.changeTree.endEncodeUnreliable(), lC.releaseNode(DC), DC = CC
        }
        CC.next = void 0, CC.tail = void 0
      }
      tryEncodeTypeId(CC, DC, lC, oC) {
        const aC = this.context.getTypeId(DC),
          PC = this.context.getTypeId(lC);
        void 0 !== PC ? aC !== PC && (CC[oC.offset++] = 213, DD.number(CC, PC, oC)) : console.warn(`@colyseus/schema WARNING: Class "${lC.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const CC = this.root;
        if (0 === CC.streamTrees.size) return !1;
        const DC = 0 === CC.activeViews.size;
        for (const lC of CC.streamTrees)
          if (DC ? UD(lC) : ZD(lC, CC)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class fo extends Error {
      constructor(CC) {
        super(CC), this.name = "DecodingWarning"
      }
    }
    const Go = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class go {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(CC, DC), void 0 === DC[KC] ? (Go.value = CC, Object.defineProperty(DC, KC, Go)) : DC[KC] !== CC && (DC[KC] = CC), lC && (this.refCount[CC] = (this.refCount[CC] || 0) + 1), this.deletedRefs.has(CC) && this.deletedRefs.delete(CC)
      }
      removeRef(CC) {
        const DC = this.refCount[CC];
        if (void 0 !== DC)
          if (0 !== DC)(this.refCount[CC] = DC - 1) <= 0 && this.deletedRefs.add(CC);
          else try {
            const DC = this.refs.get(CC);
            throw new fo(`trying to remove refId '${CC}' with 0 refCount (${DC.constructor.name}: ${JSON.stringify(DC)})`)
          } catch (Ka) {
            console.warn(Ka)
          } else try {
            throw new fo("trying to remove refId that doesn't exist: " + CC)
          } catch (Ka) {
            console.warn(Ka)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((CC => {
          if (this.refCount[CC] > 0) return;
          const DC = this.refs.get(CC),
            lC = DC.constructor[Symbol.metadata];
          if (null != lC)
            for (const oC in lC) {
              const CC = DC[lC[oC].name];
              if ("object" === typeof CC && CC) {
                const DC = CC[KC];
                void 0 === DC || this.deletedRefs.has(DC) || this.removeRef(DC)
              }
            } else "function" === typeof DC[yC] && Array.from(DC.values()).forEach((CC => {
              const DC = CC[KC];
              void 0 === DC || this.deletedRefs.has(DC) || this.removeRef(DC)
            }));
          this.refs.delete(CC), delete this.refCount[CC], delete this.callbacks[CC]
        })), this.deletedRefs.clear()
      }
      addCallback(CC, DC, lC) {
        if (void 0 === CC) {
          const CC = "number" === typeof DC ? aC[DC] : DC;
          throw new Error(`Can't addCallback on '${CC}' (refId is undefined)`)
        }
        return this.callbacks[CC] || (this.callbacks[CC] = {}), this.callbacks[CC][DC] || (this.callbacks[CC][DC] = []), this.callbacks[CC][DC].push(lC), () => this.removeCallback(CC, DC, lC)
      }
      removeCallback(CC, DC, lC) {
        const oC = this.callbacks?.[CC]?.[DC]?.indexOf(lC);
        void 0 !== oC && -1 !== oC && Mo(this.callbacks[CC][DC], oC)
      }
    }
    class zo {
      context;
      state;
      root;
      currentRefId = 0;
      HO;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(CC, DC) {
        this.setState(CC), this.context = DC || new JD(CC.constructor)
      }
      setState(CC) {
        this.state = CC, this.root = new go, this.root.addRef(0, CC)
      }
      decode(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const aC = void 0 !== this.HO ? [] : null,
          PC = this.root,
          AC = CC.byteLength;
        let KC = lC.constructor[bC];
        for (this.currentRefId = 0; DC.offset < AC;) {
          if (CC[DC.offset] == oC) {
            DC.offset++, lC[EC]?.();
            const oC = RD.number(CC, DC),
              aC = PC.refs.get(oC);
            aC ? (lC = aC, KC = lC.constructor[bC], this.currentRefId = oC) : (console.error(`"refId" not found: ${oC}`, {
              previousRef: lC,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(CC, DC, AC));
            continue
          } - 1 !== KC(this, CC, DC, lC, aC) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(CC, DC, AC))
        }
        return lC[EC]?.(), null !== this.resyncVisited && function(CC, DC) {
          CC.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Jl(CC, CC.state, new Set, DC)
        }(this, aC), null !== aC && this.HO?.(aC), PC.garbageCollectDeletedRefs(), aC
      }
      decodeResync(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(CC, DC)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(CC, DC, lC) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const aC = {
          offset: DC.offset
        };
        for (; DC.offset < lC && (CC[DC.offset] !== oC || (aC.offset = DC.offset + 1, !this.root.refs.has(RD.number(CC, aC))));) DC.offset++
      }
      getInstanceType(CC, DC, lC) {
        let oC;
        if (213 === CC[DC.offset]) {
          DC.offset++;
          const lC = RD.number(CC, DC);
          oC = this.context.get(lC)
        }
        return oC || lC
      }
      createInstanceOfType(CC) {
        return CC.initializeForDecoder()
      }
      removeChildRefs(CC, DC) {
        const lC = "string" !== typeof CC[yC],
          oC = CC[KC];
        CC.forEach(((PC, AC) => {
          DC?.push({
            ref: CC,
            refId: oC,
            op: aC.DELETE,
            field: AC,
            value: void 0,
            previousValue: PC
          }), lC && this.root.removeRef(PC[KC])
        }))
      }
    }
    const Yo = Bo({
        min: Qo.float64(),
        max: Qo.float64(),
        bits: Qo.uint8(),
        mode: Qo.uint8()
      }, "QuantizedDescriptor"),
      No = Bo({
        name: Qo.string(),
        type: Qo.string(),
        referencedType: Qo.number(),
        childPrimitive: Qo.string(),
        quantized: Qo.ref(Yo).optional()
      }, "ReflectionField"),
      po = Bo({
        id: Qo.number(),
        extendsId: Qo.number(),
        fields: Qo.array(No)
      }, "ReflectionType"),
      Ca = Bo({
        types: Qo.array(po),
        rootType: Qo.number()
      }, "Reflection");

    function Da(CC) {
      const DC = CC.root,
        lC = DC.callbacks,
        oC = new WeakMap;
      let PC;

      function AC(CC, lC) {
        let vC = lC.instance?.constructor[Symbol.metadata] || CC,
          bC = lC.instance && "function" === typeof lC.instance.forEach || CC && !Zo.is(CC);
        if (vC && !bC) {
          const CC = function(CC, aC, AC, LC) {
            return LC && void 0 !== lC.instance[aC] && !oC.has(PC) && AC(lC.instance[aC], void 0), DC.addCallback(CC[KC], aC, AC)
          };
          return new Proxy({
            listen: function(DC, aC) {
              let AC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (lC.instance) return CC(lC.instance, DC, aC, AC);
              {
                let KC = () => {};
                return lC.onInstanceAvailable(((lC, LC) => {
                  KC = CC(lC, DC, aC, AC && LC && !oC.has(PC))
                })), () => KC()
              }
            },
            onChange: function(CC) {
              return DC.addCallback(lC.instance[KC], aC.REPLACE, CC)
            },
            bindTo: function(CC, oC) {
              return oC || (oC = Object.keys(vC).map((CC => vC[CC].name))), DC.addCallback(lC.instance[KC], aC.REPLACE, (() => {
                oC.forEach((DC => CC[DC] = lC.instance[DC]))
              }))
            }
          }, {
            get(CC, DC) {
              const oC = vC[vC[DC]];
              if (oC) {
                const CC = lC.instance?.[DC],
                  aC = oC => {
                    const aC = LC(lC.instance).listen(DC, ((CC, DC) => {
                      oC(CC, !1), aC?.()
                    }), !1);
                    void 0 !== CC?.[KC] && oC(CC, !0)
                  };
                return AC(oC.type, {
                  instance: void 0 !== CC?.[KC] && CC,
                  parentInstance: lC.instance,
                  onInstanceAvailable: aC
                })
              }
              return CC[DC]
            },
            has: (CC, DC) => void 0 !== vC[DC],
            set(CC, DC, lC) {
              throw new Error("not allowed")
            },
            deleteProperty(CC, DC) {
              throw new Error("not allowed")
            }
          })
        } {
          const CC = function(CC, lC, AC) {
              return AC && CC.forEach(((CC, DC) => lC(CC, DC))), DC.addCallback(CC[KC], aC.ADD, ((CC, DC) => {
                oC.set(lC, !0), PC = lC, lC(CC, DC), oC.delete(lC), PC = void 0
              }))
            },
            AC = function(CC, lC) {
              return DC.addCallback(CC[KC], aC.DELETE, lC)
            },
            LC = function(CC, lC) {
              return DC.addCallback(CC[KC], aC.REPLACE, lC)
            };
          return new Proxy({
            bZ: function(DC) {
              let aC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (lC.instance) return CC(lC.instance, DC, aC && !oC.has(PC));
              if (lC.onInstanceAvailable) {
                let AC = () => {};
                return lC.onInstanceAvailable(((lC, KC) => {
                  AC = CC(lC, DC, aC && KC && !oC.has(PC))
                })), () => AC()
              }
            },
            VJ: function(CC) {
              if (lC.instance) return AC(lC.instance, CC);
              if (lC.onInstanceAvailable) {
                let DC = () => {};
                return lC.onInstanceAvailable((lC => {
                  DC = AC(lC, CC)
                })), () => DC()
              }
            },
            onChange: function(CC) {
              if (lC.instance) return LC(lC.instance, CC);
              if (lC.onInstanceAvailable) {
                let DC = () => {};
                return lC.onInstanceAvailable((lC => {
                  DC = LC(lC, CC)
                })), () => DC()
              }
            }
          }, {
            get(CC, DC) {
              if (!CC[DC]) throw new Error(`Can't access '${DC}' through callback proxy. access the instance directly.`);
              return CC[DC]
            },
            has: (CC, DC) => void 0 !== CC[DC],
            set(CC, DC, lC) {
              throw new Error("not allowed")
            },
            deleteProperty(CC, DC) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function LC(CC) {
        return AC(void 0, {
          instance: CC
        })
      }
      return CC.HO = function(CC) {
        const DC = new Set;
        for (let oC = 0, PC = CC.length; oC < PC; oC++) {
          const PC = CC[oC],
            AC = PC.refId,
            LC = PC.ref,
            vC = lC[AC];
          if (vC) {
            if ((PC.op & aC.DELETE) === aC.DELETE && Zo.isSchema(PC.previousValue)) {
              const CC = lC[PC.previousValue[KC]]?.[aC.DELETE];
              for (let DC = CC?.length - 1; DC >= 0; DC--) CC[DC]()
            }
            if (Zo.isSchema(LC)) {
              if (!DC.has(AC)) {
                const CC = vC?.[aC.REPLACE];
                for (let DC = CC?.length - 1; DC >= 0; DC--) CC[DC]()
              }
              if (vC.hasOwnProperty(PC.field)) {
                const CC = vC[PC.field];
                for (let DC = CC?.length - 1; DC >= 0; DC--) CC[DC](PC.value, PC.previousValue)
              }
            } else {
              if ((PC.op & aC.DELETE) === aC.DELETE) {
                if (void 0 !== PC.previousValue) {
                  const CC = vC[aC.DELETE];
                  for (let DC = CC?.length - 1; DC >= 0; DC--) CC[DC](PC.previousValue, PC.dynamicIndex ?? PC.field)
                }
                if ((PC.op & aC.ADD) === aC.ADD) {
                  const CC = vC[aC.ADD];
                  for (let DC = CC?.length - 1; DC >= 0; DC--) CC[DC](PC.value, PC.dynamicIndex ?? PC.field)
                }
              } else if ((PC.op & aC.ADD) === aC.ADD && PC.previousValue !== PC.value) {
                const CC = vC[aC.ADD];
                for (let DC = CC?.length - 1; DC >= 0; DC--) CC[DC](PC.value, PC.dynamicIndex ?? PC.field)
              }
              if (PC.value !== PC.previousValue && (void 0 !== PC.value || void 0 !== PC.previousValue)) {
                const CC = vC[aC.REPLACE];
                for (let DC = CC?.length - 1; DC >= 0; DC--) CC[DC](PC.value, PC.dynamicIndex ?? PC.field)
              }
            }
            DC.add(AC)
          }
        }
      }, LC
    }

    function la(CC, DC) {
      CC.HO = DC
    }
    Ca.encode = function(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const lC = CC.context,
        oC = new Ca,
        aC = new mo(oC),
        PC = lC.schemas.get(CC.state.constructor);
      PC > 0 && (oC.rootType = PC);
      const AC = new Set,
        KC = {},
        LC = CC => {
          if (void 0 === CC.extendsId || AC.has(CC.extendsId)) {
            AC.add(CC.id), oC.types.push(CC);
            const DC = KC[CC.id];
            void 0 !== DC && (delete KC[CC.id], DC.forEach((CC => LC(CC))))
          } else void 0 === KC[CC.extendsId] && (KC[CC.extendsId] = []), KC[CC.extendsId].push(CC)
        };
      lC.schemas.forEach(((CC, DC) => {
        const oC = new po;
        oC.id = Number(CC);
        const aC = Object.getPrototypeOf(DC);
        aC !== Zo && (oC.extendsId = lC.schemas.get(aC));
        const PC = DC[Symbol.metadata];
        if (PC !== aC[Symbol.metadata]) {
          const CC = PC[SC] ?? -1;
          for (let DC = 0; DC <= CC; DC++) {
            const CC = PC[DC];
            if (void 0 === CC) continue;
            const aC = CC.name;
            if (!Object.prototype.hasOwnProperty.call(PC, aC)) continue;
            const AC = new No;
            let KC;
            if (AC.name = aC, "string" === typeof CC.type) KC = CC.type;
            else if (eD(CC.type)) {
              const DC = CC.type.quantized;
              KC = "quantized";
              const lC = new Yo;
              lC.min = DC.min, lC.max = DC.max, lC.bits = DC.bits, lC.mode = DC.wrap ? 1 : 0, AC.quantized = lC
            } else {
              let DC;
              Zo.is(CC.type) ? (KC = "ref", DC = CC.type) : (KC = Object.keys(CC.type)[0], "string" === typeof CC.type[KC] ? AC.childPrimitive = CC.type[KC] : DC = CC.type[KC]), AC.referencedType = DC ? lC.getTypeId(DC) : -1
            }
            AC.type = KC, oC.fields.push(AC)
          }
        }
        LC(oC)
      }));
      for (const vC in KC) KC[vC].forEach((CC => oC.types.push(CC)));
      return aC.encodeAll(DC).slice(0, DC.offset)
    }, Ca.decode = function(CC, DC) {
      const lC = new Ca;
      new zo(lC).decode(CC, DC);
      const oC = new JD;
      lC.types.forEach((CC => {
        const DC = oC.get(CC.extendsId) ?? Zo,
          lC = class extends DC {};
        JD.register(lC), oC.add(lC, CC.id)
      }), {});
      lC.types.forEach((CC => {
        const DC = oC.get(CC.id),
          aC = GD.initialize(DC),
          PC = [];
        let AC = CC;
        do {
          PC.push(AC), AC = lC.types.find((CC => CC.id === AC.extendsId))
        } while (AC);
        let KC = 0;
        PC.reverse().forEach((CC => {
          ((CC, DC, lC) => {
            DC.fields.forEach(((DC, aC) => {
              const PC = lC + aC;
              if (void 0 !== DC.quantized) {
                const lC = DC.quantized;
                GD.addField(CC, PC, DC.name, {
                  quantized: ID({
                    min: lC.min,
                    max: lC.max,
                    bits: lC.bits,
                    mode: 1 === lC.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== DC.referencedType) {
                const lC = DC.type,
                  aC = oC.get(DC.referencedType) ?? DC.childPrimitive;
                "ref" === lC ? GD.addField(CC, PC, DC.name, aC) : GD.addField(CC, PC, DC.name, {
                  [lC]: aC
                })
              } else GD.addField(CC, PC, DC.name, DC.type)
            }))
          })(aC, CC, KC), KC += CC.fields.length
        }))
      }));
      const aC = new(oC.get(lC.rootType || 0));
      return new zo(aC, oC)
    }, Ca.makeEncodable = function(CC) {
      const DC = CC[Symbol.metadata];
      if (!DC) return CC;
      const lC = DC[SC];
      if (void 0 === lC) return CC;
      for (let oC = 0; oC <= lC; oC++) {
        const lC = DC[oC];
        lC && GD.defineField(CC, DC, oC, lC.name, lC.type)
      }
      return Object.prototype.hasOwnProperty.call(CC, uC) && delete CC[uC], CC
    };
    class oa {
      Ac;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(CC) {
        this.Ac = CC, this.Ac.HO = this.HO.bind(this)
      }
      get callbacks() {
        return this.Ac.root.callbacks
      }
      get state() {
        return this.Ac.state
      }
      addCallback(CC, DC, lC) {
        return this.Ac.root.addCallback(CC, DC, lC)
      }
      addCallbackOrWaitCollectionAvailable(CC, DC, lC, oC) {
        let PC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          AC = () => {};
        const LC = () => AC(),
          vC = CC[DC];
        if (vC && void 0 !== vC[KC]) return PC = PC && !1 === this.isTriggering, lC === aC.ADD && PC && vC.forEach(((CC, DC) => {
          oC(CC, DC)
        })), this.addCallback(vC[KC], lC, oC);
        {
          let aC;
          return aC = this.addCallback(CC[KC], DC, ((CC, DC) => {
            null !== CC && void 0 !== CC && (aC(), AC = this.addCallback(CC[KC], lC, oC))
          })), AC = aC, LC
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(CC, DC, lC) {
        let oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        oC = oC && !1 === this.isTriggering;
        const aC = CC[DC];
        return oC && null !== aC && void 0 !== aC && lC(aC, void 0), this.addCallback(CC[KC], DC, lC)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const CC = arguments.length <= 0 ? void 0 : arguments[0],
            DC = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(CC[KC], aC.REPLACE, DC)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aC.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aC.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bZ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aC.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aC.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      VJ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aC.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aC.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(CC, DC, lC) {
        let oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const PC = CC.constructor[Symbol.metadata];
        lC || (lC = Object.keys(PC).filter((CC => !isNaN(Number(CC)))).map((CC => PC[CC].name)));
        const AC = () => {
          for (const oC of lC) {
            const lC = CC[oC];
            void 0 !== lC && (DC[oC] = lC)
          }
        };
        return oC && AC(), this.addCallback(CC[KC], aC.REPLACE, AC)
      }
      HO(CC) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let DC = 0, lC = CC.length; DC < lC; DC++) {
          const lC = CC[DC],
            oC = lC.refId,
            PC = lC.ref,
            AC = this.callbacks[oC];
          if (AC) {
            if ((lC.op & aC.DELETE) === aC.DELETE && Zo.isSchema(lC.previousValue)) {
              const CC = lC.previousValue[KC],
                DC = this.callbacks[CC]?.[aC.DELETE];
              if (DC)
                for (let lC = DC.length - 1; lC >= 0; lC--) try {
                  DC[lC]()
                } catch (Ka) {
                  console.error(Ka)
                }
            }
            if (Zo.isSchema(PC)) {
              if (!this.uniqueRefIds.has(oC)) {
                const CC = AC[aC.REPLACE];
                if (CC)
                  for (let DC = CC.length - 1; DC >= 0; DC--) try {
                    CC[DC]()
                  } catch (Ka) {
                    console.error(Ka)
                  }
              }
              const CC = AC[lC.field];
              if (CC)
                for (let DC = CC.length - 1; DC >= 0; DC--) try {
                  CC[DC](lC.value, lC.previousValue)
                } catch (Ka) {
                  console.error(Ka)
                }
            } else {
              const CC = lC.dynamicIndex ?? lC.field;
              if ((lC.op & aC.DELETE) === aC.DELETE) {
                if (void 0 !== lC.previousValue) {
                  const DC = AC[aC.DELETE];
                  if (DC)
                    for (let oC = DC.length - 1; oC >= 0; oC--) try {
                      DC[oC](lC.previousValue, CC)
                    } catch (Ka) {
                      console.error(Ka)
                    }
                }
                if ((lC.op & aC.ADD) === aC.ADD) {
                  const DC = AC[aC.ADD];
                  if (DC)
                    for (let oC = DC.length - 1; oC >= 0; oC--) try {
                      DC[oC](lC.value, CC)
                    } catch (Ka) {
                      console.error(Ka)
                    }
                }
              } else if ((lC.op & aC.ADD) === aC.ADD && lC.previousValue !== lC.value) {
                const DC = AC[aC.ADD];
                if (DC)
                  for (let oC = DC.length - 1; oC >= 0; oC--) try {
                    DC[oC](lC.value, CC)
                  } catch (Ka) {
                    console.error(Ka)
                  }
              }
              if (lC.value !== lC.previousValue) {
                const DC = AC[aC.REPLACE];
                if (DC)
                  for (let oC = DC.length - 1; oC >= 0; oC--) try {
                    DC[oC](CC, lC.value)
                  } catch (Ka) {
                    console.error(Ka)
                  }
              }
            }
            this.uniqueRefIds.add(oC)
          }
        }
        this.isTriggering = !1
      }
    }
    const aa = {
      get(CC) {
        if (CC instanceof zo) return new oa(CC);
        if ("Ac" in CC.JR) return new oa(CC.JR.Ac);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(CC) {
        if (CC instanceof zo) return Da(CC);
        if ("Ac" in CC.JR) return Da(CC.JR.Ac);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (CC, DC) => la(CC, DC)
    };
    class Pa {
      _free = [];
      _factory;
      _maxSize;
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = CC, this._maxSize = DC.maxSize ?? 1 / 0;
        const lC = DC.preallocate ?? 0;
        for (let oC = 0; oC < lC; oC++) this._free.push(CC())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(CC) {
        Zo.reset(CC), this._free.length < this._maxSize && this._free.push(CC)
      }
      get size() {
        return this._free.length
      }
    }

    function Aa(CC) {
      return new Pa((() => new CC), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    nD("map", {
      constructor: Po
    }), nD("array", {
      constructor: oo
    }), nD("set", {
      constructor: Ko
    }), nD("collection", {
      constructor: Ao
    })
  },
  10571: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      __addDisposableResource: () => eC,
      __assign: () => PC,
      __asyncDelegator: () => jC,
      __asyncGenerator: () => uC,
      __asyncValues: () => SC,
      __await: () => wC,
      __awaiter: () => QC,
      __classPrivateFieldGet: () => dC,
      __classPrivateFieldIn: () => IC,
      __classPrivateFieldSet: () => MC,
      __createBinding: () => yC,
      __decorate: () => KC,
      __disposeResources: () => tC,
      __esDecorate: () => vC,
      __exportStar: () => iC,
      __extends: () => aC,
      __generator: () => rC,
      __importDefault: () => TC,
      __importStar: () => UC,
      __makeTemplateObject: () => BC,
      __metadata: () => kC,
      __param: () => LC,
      __propKey: () => cC,
      __read: () => RC,
      __rest: () => AC,
      __rewriteRelativeImportExtension: () => FC,
      __runInitializers: () => bC,
      __setFunctionName: () => hC,
      __spread: () => EC,
      __spreadArray: () => nC,
      __spreadArrays: () => xC,
      __values: () => XC,
      default: () => JC
    });
    var oC = function(CC, DC) {
      return oC = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(CC, DC) {
        CC.__proto__ = DC
      } || function(CC, DC) {
        for (var lC in DC) Object.prototype.hasOwnProperty.call(DC, lC) && (CC[lC] = DC[lC])
      }, oC(CC, DC)
    };

    function aC(CC, DC) {
      if ("function" !== typeof DC && null !== DC) throw new TypeError("Class extends value " + String(DC) + " is not a constructor or null");

      function lC() {
        this.constructor = CC
      }
      oC(CC, DC), CC.prototype = null === DC ? Object.create(DC) : (lC.prototype = DC.prototype, new lC)
    }
    var PC = function() {
      return PC = Object.assign || function(CC) {
        for (var DC, lC = 1, oC = arguments.length; lC < oC; lC++)
          for (var aC in DC = arguments[lC]) Object.prototype.hasOwnProperty.call(DC, aC) && (CC[aC] = DC[aC]);
        return CC
      }, PC.apply(this, arguments)
    };

    function AC(CC, DC) {
      var lC = {};
      for (var oC in CC) Object.prototype.hasOwnProperty.call(CC, oC) && DC.indexOf(oC) < 0 && (lC[oC] = CC[oC]);
      if (null != CC && "function" === typeof Object.getOwnPropertySymbols) {
        var aC = 0;
        for (oC = Object.getOwnPropertySymbols(CC); aC < oC.length; aC++) DC.indexOf(oC[aC]) < 0 && Object.prototype.propertyIsEnumerable.call(CC, oC[aC]) && (lC[oC[aC]] = CC[oC[aC]])
      }
      return lC
    }

    function KC(CC, DC, lC, oC) {
      var aC, PC = arguments.length,
        AC = PC < 3 ? DC : null === oC ? oC = Object.getOwnPropertyDescriptor(DC, lC) : oC;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) AC = Reflect.decorate(CC, DC, lC, oC);
      else
        for (var KC = CC.length - 1; KC >= 0; KC--)(aC = CC[KC]) && (AC = (PC < 3 ? aC(AC) : PC > 3 ? aC(DC, lC, AC) : aC(DC, lC)) || AC);
      return PC > 3 && AC && Object.defineProperty(DC, lC, AC), AC
    }

    function LC(CC, DC) {
      return function(lC, oC) {
        DC(lC, oC, CC)
      }
    }

    function vC(CC, DC, lC, oC, aC, PC) {
      function AC(CC) {
        if (void 0 !== CC && "function" !== typeof CC) throw new TypeError("Function expected");
        return CC
      }
      for (var KC, LC = oC.kind, vC = "getter" === LC ? "get" : "setter" === LC ? "set" : "value", bC = !DC && CC ? oC.static ? CC : CC.prototype : null, cC = DC || (bC ? Object.getOwnPropertyDescriptor(bC, oC.name) : {}), hC = !1, kC = lC.length - 1; kC >= 0; kC--) {
        var QC = {};
        for (var rC in oC) QC[rC] = "access" === rC ? {} : oC[rC];
        for (var rC in oC.access) QC.access[rC] = oC.access[rC];
        QC.addInitializer = function(CC) {
          if (hC) throw new TypeError("Cannot add initializers after decoration has completed");
          PC.push(AC(CC || null))
        };
        var yC = (0, lC[kC])("accessor" === LC ? {
          get: cC.get,
          set: cC.set
        } : cC[vC], QC);
        if ("accessor" === LC) {
          if (void 0 === yC) continue;
          if (null === yC || "object" !== typeof yC) throw new TypeError("Object expected");
          (KC = AC(yC.get)) && (cC.get = KC), (KC = AC(yC.set)) && (cC.set = KC), (KC = AC(yC.init)) && aC.unshift(KC)
        } else(KC = AC(yC)) && ("field" === LC ? aC.unshift(KC) : cC[vC] = KC)
      }
      bC && Object.defineProperty(bC, oC.name, cC), hC = !0
    }

    function bC(CC, DC, lC) {
      for (var oC = arguments.length > 2, aC = 0; aC < DC.length; aC++) lC = oC ? DC[aC].call(CC, lC) : DC[aC].call(CC);
      return oC ? lC : void 0
    }

    function cC(CC) {
      return "symbol" === typeof CC ? CC : "".concat(CC)
    }

    function hC(CC, DC, lC) {
      return "symbol" === typeof DC && (DC = DC.description ? "[".concat(DC.description, "]") : ""), Object.defineProperty(CC, "name", {
        configurable: !0,
        value: lC ? "".concat(lC, " ", DC) : DC
      })
    }

    function kC(CC, DC) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(CC, DC)
    }

    function QC(CC, DC, lC, oC) {
      return new(lC || (lC = Promise))((function(aC, PC) {
        function AC(CC) {
          try {
            LC(oC.next(CC))
          } catch (DC) {
            PC(DC)
          }
        }

        function KC(CC) {
          try {
            LC(oC.throw(CC))
          } catch (DC) {
            PC(DC)
          }
        }

        function LC(CC) {
          var DC;
          CC.done ? aC(CC.value) : (DC = CC.value, DC instanceof lC ? DC : new lC((function(CC) {
            CC(DC)
          }))).then(AC, KC)
        }
        LC((oC = oC.apply(CC, DC || [])).next())
      }))
    }

    function rC(CC, DC) {
      var lC, oC, aC, PC = {
          label: 0,
          sent: function() {
            if (1 & aC[0]) throw aC[1];
            return aC[1]
          },
          trys: [],
          ops: []
        },
        AC = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return AC.next = KC(0), AC.throw = KC(1), AC.return = KC(2), "function" === typeof Symbol && (AC[Symbol.iterator] = function() {
        return this
      }), AC;

      function KC(KC) {
        return function(LC) {
          return function(KC) {
            if (lC) throw new TypeError("Generator is already executing.");
            for (; AC && (AC = 0, KC[0] && (PC = 0)), PC;) try {
              if (lC = 1, oC && (aC = 2 & KC[0] ? oC.return : KC[0] ? oC.throw || ((aC = oC.return) && aC.call(oC), 0) : oC.next) && !(aC = aC.call(oC, KC[1])).done) return aC;
              switch (oC = 0, aC && (KC = [2 & KC[0], aC.value]), KC[0]) {
                case 0:
                case 1:
                  aC = KC;
                  break;
                case 4:
                  return PC.label++, {
                    value: KC[1],
                    done: !1
                  };
                case 5:
                  PC.label++, oC = KC[1], KC = [0];
                  continue;
                case 7:
                  KC = PC.ops.pop(), PC.trys.pop();
                  continue;
                default:
                  if (!(aC = (aC = PC.trys).length > 0 && aC[aC.length - 1]) && (6 === KC[0] || 2 === KC[0])) {
                    PC = 0;
                    continue
                  }
                  if (3 === KC[0] && (!aC || KC[1] > aC[0] && KC[1] < aC[3])) {
                    PC.label = KC[1];
                    break
                  }
                  if (6 === KC[0] && PC.label < aC[1]) {
                    PC.label = aC[1], aC = KC;
                    break
                  }
                  if (aC && PC.label < aC[2]) {
                    PC.label = aC[2], PC.ops.push(KC);
                    break
                  }
                  aC[2] && PC.ops.pop(), PC.trys.pop();
                  continue
              }
              KC = DC.call(CC, PC)
            } catch (LC) {
              KC = [6, LC], oC = 0
            } finally {
              lC = aC = 0
            }
            if (5 & KC[0]) throw KC[1];
            return {
              value: KC[0] ? KC[1] : void 0,
              done: !0
            }
          }([KC, LC])
        }
      }
    }
    var yC = Object.create ? function(CC, DC, lC, oC) {
      void 0 === oC && (oC = lC);
      var aC = Object.getOwnPropertyDescriptor(DC, lC);
      aC && !("get" in aC ? !DC.__esModule : aC.writable || aC.configurable) || (aC = {
        enumerable: !0,
        get: function() {
          return DC[lC]
        }
      }), Object.defineProperty(CC, oC, aC)
    } : function(CC, DC, lC, oC) {
      void 0 === oC && (oC = lC), CC[oC] = DC[lC]
    };

    function iC(CC, DC) {
      for (var lC in CC) "default" === lC || Object.prototype.hasOwnProperty.call(DC, lC) || yC(DC, CC, lC)
    }

    function XC(CC) {
      var DC = "function" === typeof Symbol && Symbol.iterator,
        lC = DC && CC[DC],
        oC = 0;
      if (lC) return lC.call(CC);
      if (CC && "number" === typeof CC.length) return {
        next: function() {
          return CC && oC >= CC.length && (CC = void 0), {
            value: CC && CC[oC++],
            done: !CC
          }
        }
      };
      throw new TypeError(DC ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function RC(CC, DC) {
      var lC = "function" === typeof Symbol && CC[Symbol.iterator];
      if (!lC) return CC;
      var oC, aC, PC = lC.call(CC),
        AC = [];
      try {
        for (;
          (void 0 === DC || DC-- > 0) && !(oC = PC.next()).done;) AC.push(oC.value)
      } catch (KC) {
        aC = {
          error: KC
        }
      } finally {
        try {
          oC && !oC.done && (lC = PC.return) && lC.call(PC)
        } finally {
          if (aC) throw aC.error
        }
      }
      return AC
    }

    function EC() {
      for (var CC = [], DC = 0; DC < arguments.length; DC++) CC = CC.concat(RC(arguments[DC]));
      return CC
    }

    function xC() {
      for (var CC = 0, DC = 0, lC = arguments.length; DC < lC; DC++) CC += arguments[DC].length;
      var oC = Array(CC),
        aC = 0;
      for (DC = 0; DC < lC; DC++)
        for (var PC = arguments[DC], AC = 0, KC = PC.length; AC < KC; AC++, aC++) oC[aC] = PC[AC];
      return oC
    }

    function nC(CC, DC, lC) {
      if (lC || 2 === arguments.length)
        for (var oC, aC = 0, PC = DC.length; aC < PC; aC++) !oC && aC in DC || (oC || (oC = Array.prototype.slice.call(DC, 0, aC)), oC[aC] = DC[aC]);
      return CC.concat(oC || Array.prototype.slice.call(DC))
    }

    function wC(CC) {
      return this instanceof wC ? (this.v = CC, this) : new wC(CC)
    }

    function uC(CC, DC, lC) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var oC, aC = lC.apply(CC, DC || []),
        PC = [];
      return oC = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), AC("next"), AC("throw"), AC("return", (function(CC) {
        return function(DC) {
          return Promise.resolve(DC).then(CC, vC)
        }
      })), oC[Symbol.asyncIterator] = function() {
        return this
      }, oC;

      function AC(CC, DC) {
        aC[CC] && (oC[CC] = function(DC) {
          return new Promise((function(lC, oC) {
            PC.push([CC, DC, lC, oC]) > 1 || KC(CC, DC)
          }))
        }, DC && (oC[CC] = DC(oC[CC])))
      }

      function KC(CC, DC) {
        try {
          (lC = aC[CC](DC)).value instanceof wC ? Promise.resolve(lC.value.v).then(LC, vC) : bC(PC[0][2], lC)
        } catch (oC) {
          bC(PC[0][3], oC)
        }
        var lC
      }

      function LC(CC) {
        KC("next", CC)
      }

      function vC(CC) {
        KC("throw", CC)
      }

      function bC(CC, DC) {
        CC(DC), PC.shift(), PC.length && KC(PC[0][0], PC[0][1])
      }
    }

    function jC(CC) {
      var DC, lC;
      return DC = {}, oC("next"), oC("throw", (function(CC) {
        throw CC
      })), oC("return"), DC[Symbol.iterator] = function() {
        return this
      }, DC;

      function oC(oC, aC) {
        DC[oC] = CC[oC] ? function(DC) {
          return (lC = !lC) ? {
            value: wC(CC[oC](DC)),
            done: !1
          } : aC ? aC(DC) : DC
        } : aC
      }
    }

    function SC(CC) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var DC, lC = CC[Symbol.asyncIterator];
      return lC ? lC.call(CC) : (CC = XC(CC), DC = {}, oC("next"), oC("throw"), oC("return"), DC[Symbol.asyncIterator] = function() {
        return this
      }, DC);

      function oC(lC) {
        DC[lC] = CC[lC] && function(DC) {
          return new Promise((function(oC, aC) {
            (function(CC, DC, lC, oC) {
              Promise.resolve(oC).then((function(DC) {
                CC({
                  value: DC,
                  done: lC
                })
              }), DC)
            })(oC, aC, (DC = CC[lC](DC)).done, DC.value)
          }))
        }
      }
    }

    function BC(CC, DC) {
      return Object.defineProperty ? Object.defineProperty(CC, "raw", {
        value: DC
      }) : CC.raw = DC, CC
    }
    var sC = Object.create ? function(CC, DC) {
        Object.defineProperty(CC, "default", {
          enumerable: !0,
          value: DC
        })
      } : function(CC, DC) {
        CC.default = DC
      },
      ZC = function(CC) {
        return ZC = Object.getOwnPropertyNames || function(CC) {
          var DC = [];
          for (var lC in CC) Object.prototype.hasOwnProperty.call(CC, lC) && (DC[DC.length] = lC);
          return DC
        }, ZC(CC)
      };

    function UC(CC) {
      if (CC && CC.__esModule) return CC;
      var DC = {};
      if (null != CC)
        for (var lC = ZC(CC), oC = 0; oC < lC.length; oC++) "default" !== lC[oC] && yC(DC, CC, lC[oC]);
      return sC(DC, CC), DC
    }

    function TC(CC) {
      return CC && CC.__esModule ? CC : {
        default: CC
      }
    }

    function dC(CC, DC, lC, oC) {
      if ("a" === lC && !oC) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof DC ? CC !== DC || !oC : !DC.has(CC)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === lC ? oC : "a" === lC ? oC.call(CC) : oC ? oC.value : DC.get(CC)
    }

    function MC(CC, DC, lC, oC, aC) {
      if ("m" === oC) throw new TypeError("Private method is not writable");
      if ("a" === oC && !aC) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof DC ? CC !== DC || !aC : !DC.has(CC)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === oC ? aC.call(CC, lC) : aC ? aC.value = lC : DC.set(CC, lC), lC
    }

    function IC(CC, DC) {
      if (null === DC || "object" !== typeof DC && "function" !== typeof DC) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof CC ? DC === CC : CC.has(DC)
    }

    function eC(CC, DC, lC) {
      if (null !== DC && void 0 !== DC) {
        if ("object" !== typeof DC && "function" !== typeof DC) throw new TypeError("Object expected.");
        var oC, aC;
        if (lC) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          oC = DC[Symbol.asyncDispose]
        }
        if (void 0 === oC) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          oC = DC[Symbol.dispose], lC && (aC = oC)
        }
        if ("function" !== typeof oC) throw new TypeError("Object not disposable.");
        aC && (oC = function() {
          try {
            aC.call(this)
          } catch (CC) {
            return Promise.reject(CC)
          }
        }), CC.stack.push({
          value: DC,
          dispose: oC,
          async: lC
        })
      } else lC && CC.stack.push({
        async: !0
      });
      return DC
    }
    var qC = "function" === typeof SuppressedError ? SuppressedError : function(CC, DC, lC) {
      var oC = new Error(lC);
      return oC.name = "SuppressedError", oC.error = CC, oC.suppressed = DC, oC
    };

    function tC(CC) {
      function DC(DC) {
        CC.error = CC.hasError ? new qC(DC, CC.error, "An error was suppressed during disposal.") : DC, CC.hasError = !0
      }
      var lC, oC = 0;
      return function aC() {
        for (; lC = CC.stack.pop();) try {
          if (!lC.async && 1 === oC) return oC = 0, CC.stack.push(lC), Promise.resolve().then(aC);
          if (lC.dispose) {
            var PC = lC.dispose.call(lC.value);
            if (lC.async) return oC |= 2, Promise.resolve(PC).then(aC, (function(CC) {
              return DC(CC), aC()
            }))
          } else oC |= 1
        } catch (AC) {
          DC(AC)
        }
        if (1 === oC) return CC.hasError ? Promise.reject(CC.error) : Promise.resolve();
        if (CC.hasError) throw CC.error
      }()
    }

    function FC(CC, DC) {
      return "string" === typeof CC && /^\.\.?\//.test(CC) ? CC.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(CC, lC, oC, aC, PC) {
        return lC ? DC ? ".jsx" : ".js" : !oC || aC && PC ? oC + aC + "." + PC.toLowerCase() + "js" : CC
      })) : CC
    }
    const JC = {
      __extends: aC,
      __assign: PC,
      __rest: AC,
      __decorate: KC,
      __param: LC,
      __esDecorate: vC,
      __runInitializers: bC,
      __propKey: cC,
      __setFunctionName: hC,
      __metadata: kC,
      __awaiter: QC,
      __generator: rC,
      __createBinding: yC,
      __exportStar: iC,
      __values: XC,
      __read: RC,
      __spread: EC,
      __spreadArrays: xC,
      __spreadArray: nC,
      __await: wC,
      __asyncGenerator: uC,
      __asyncDelegator: jC,
      __asyncValues: SC,
      __makeTemplateObject: BC,
      __importStar: UC,
      __importDefault: TC,
      __classPrivateFieldGet: dC,
      __classPrivateFieldSet: MC,
      __classPrivateFieldIn: IC,
      __addDisposableResource: eC,
      __disposeResources: tC,
      __rewriteRelativeImportExtension: FC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);