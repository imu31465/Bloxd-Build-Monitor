export const id = 116;
export const ids = [116];
export const modules = {
  6612: (ss, ds, xs) => {
    xs.d(ds, {
      $b: () => cs,
      Ab: () => ns,
      Bb: () => ks,
      D: () => Rs,
      Eb: () => ms,
      F: () => Ys,
      Fb: () => As,
      Ib: () => ls,
      J: () => Xs,
      Kb: () => zs,
      Lb: () => is,
      N: () => fs,
      Nb: () => vs,
      O: () => Gs,
      Ob: () => Hs,
      S: () => gs,
      Sb: () => as,
      T: () => jj,
      Tb: () => Ps,
      Ub: () => os,
      V: () => Ks,
      Vb: () => Is,
      Wb: () => Qs,
      Y: () => ws,
      Z: () => Ns,
      Zb: () => Ws,
      bb: () => qs,
      bc: () => Ms,
      cc: () => Bs,
      db: () => rs,
      dc: () => sj,
      e: () => ps,
      f: () => Os,
      g: () => Ds,
      gb: () => es,
      j: () => us,
      kb: () => Es,
      lb: () => Fs,
      mb: () => Vs,
      n: () => hs,
      pb: () => Us,
      qb: () => ys,
      r: () => Ls,
      s: () => bs,
      sb: () => Zs,
      tb: () => Ts,
      w: () => ts,
      xb: () => Cs,
      z: () => Ss
    });
    const fs = 32,
      Bs = 33.333333333333336,
      Gs = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31
      },
      Ys = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Xs = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      rs = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Es = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      qs = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Ns = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Ks = 14,
      ws = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13
      },
      Ls = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      Vs = 8,
      Fs = 1,
      is = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      Os = 6,
      ps = 1,
      us = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      gs = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      es = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Rs = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      Ss = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      bs = 4,
      Ws = 4,
      cs = 65535,
      Hs = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      vs = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Us = 88,
      Ts = 0,
      ys = 24,
      Zs = 48,
      Cs = 80,
      As = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      zs = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      as = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      ls = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      os = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      ms = 65535,
      Is = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Qs = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      ks = 2,
      Ps = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      ns = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Ms = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      ts = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      hs = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      Ds = 8,
      sj = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      jj = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6603: (ss, ds, xs) => {
    xs.d(ds, {
      $: () => fs.J,
      $c: () => fs.Fb,
      A: () => Ys,
      Ab: () => ks,
      Ad: () => Ks,
      Cd: () => cs,
      Ce: () => rs,
      Dc: () => fs.qb,
      E: () => ys,
      Eb: () => xj,
      Ed: () => fs.Zb,
      Fe: () => zs,
      Gc: () => fs.sb,
      Hb: () => Ds,
      I: () => Vj,
      Id: () => fs.$b,
      Jb: () => fs.V,
      Je: () => Oj,
      K: () => sj,
      Kb: () => fj,
      Kc: () => fs.tb,
      Kd: () => fs.cc,
      Ld: () => Gs,
      Le: () => Ls,
      M: () => fs.n,
      Mb: () => Bj,
      Md: () => is,
      Nc: () => fs.xb,
      O: () => Es,
      Ob: () => fs.Y,
      Pd: () => qj,
      R: () => fs.r,
      Rc: () => fs.Eb,
      Sb: () => fs.db,
      Sc: () => Fj,
      T: () => dj,
      Tb: () => Bs.f,
      Td: () => os,
      U: () => fs.s,
      Uc: () => Kj,
      V: () => hs,
      Vb: () => bs,
      W: () => fs.D,
      Wd: () => Is,
      Xb: () => as,
      Yb: () => Us,
      Yc: () => Yj,
      Z: () => fs.F,
      _b: () => Hs,
      _d: () => ls,
      ad: () => fs.Ib,
      bb: () => Ns,
      be: () => Ps,
      cc: () => fs.gb,
      e: () => Jj,
      ed: () => fs.Kb,
      ee: () => Qs,
      fb: () => ps,
      fc: () => Ts,
      ge: () => Ms,
      h: () => Fs,
      hd: () => jj,
      i: () => Vs,
      id: () => fs.Nb,
      ie: () => ns,
      jb: () => fs.N,
      jc: () => es,
      je: () => Ej,
      k: () => Nj,
      kc: () => rj,
      mc: () => us,
      md: () => fs.Ob,
      nb: () => fs.O,
      ne: () => ij,
      o: () => Ws,
      pc: () => wj,
      pd: () => fs.Sb,
      rb: () => ms,
      rc: () => Bs.k,
      re: () => gs,
      s: () => Ss,
      sb: () => Xj,
      sd: () => fs.Ub,
      se: () => ts,
      td: () => fs.Vb,
      u: () => fs.g,
      ue: () => As,
      vb: () => qs,
      vc: () => Os,
      ve: () => Cs,
      wb: () => fs.S,
      xd: () => fs.Wb,
      y: () => Lj,
      yc: () => Gj,
      z: () => vs,
      zc: () => fs.pb,
      ze: () => Zs
    });
    var fs = xs(6612),
      Bs = xs(3820);
    const Gs = Math.round(1e3 / fs.cc),
      Ys = 4,
      Xs = 2;

    function rs() {
      return crypto.getRandomValues(new Uint32Array(Xs))
    }
    const Es = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      qs = 16,
      Ns = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      Ks = 3,
      ws = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Ls(ss) {
      return (ss.nametagsHidden ? Rs.NametagsHidden : 0) | (ss.crouchToggle ? Rs.CrouchToggle : 0) | (ss.bhopDisabled ? Rs.BhopDisabled : 0) | (ss.disableBobbing ? Rs.DisableBobbing : 0) | (ss.hitFreezeOff ? Rs.HitFreezeOff : 0) | (ss.hitFreezeFull ? Rs.HitFreezeFull : 0) | (null !== ss.ezTowering ? Rs.EzTowering : 0) | ("jump" === ss.ezTowering ? Rs.EzTowerJump : 0) | (ss.ezBridging ? Rs.EzBridging : 0) | (ss.showChunkBorders ? Rs.ShowChunkBorders : 0) | (ss.touchWalk ? Rs.TouchWalk : 0) | (ss.edgeGuard ? Rs.EdgeGuard : 0) | (ss.edgeGuardLong ? Rs.EdgeGuardLong : 0)
    }
    const Vs = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Fs = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      is = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      Os = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      ps = 5,
      us = 4294967295;

    function gs(ss) {
      const ds = {
        off: 0,
        lit: ws.CellLight,
        all: ws.CellLight | ws.CellLightUnlit
      } [ss.cellLight];
      return (ss.showFog ? ws.ShowFog : 0) | (ss.lighting ? ws.Lighting : 0) | (ss.chunkFade ? ws.ChunkFade : 0) | ds
    }
    const es = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Rs = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        HitFreezeOff: 2048,
        HitFreezeFull: 4096,
        All: 8191
      },
      Ss = {
        Release: 1,
        KeepTouches: 2
      },
      bs = {
        Point: 1,
        Stamped: 2
      },
      Ws = {
        Add: 1,
        Clear: 2
      },
      cs = 1,
      Hs = 8,
      vs = 16777215,
      Us = 4,
      Ts = {
        Resume: 1
      },
      ys = {
        Held: 1
      };

    function Zs(ss, ds) {
      return (ss | ds << 8) >>> 0
    }

    function Cs(ss) {
      return 255 & ss
    }

    function As(ss) {
      return ss >>> 8
    }

    function zs(ss) {
      return ss + 3 & -4
    }
    const as = 16777216,
      ls = 20;
    const os = 8,
      ms = 8,
      Is = 16777216,
      Qs = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      ks = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Ps = 16,
      ns = {
        Lost: 0,
        Gone: 1
      },
      Ms = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function ts(ss) {
      return ss === Ms.WorldgenSeed || ss === Ms.Generate
    }
    const hs = 4,
      Ds = 99,
      sj = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      jj = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      dj = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      xj = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      fj = 12,
      Jj = 16,
      Bj = 4,
      Gj = 12,
      Yj = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Xj = 4,
      rj = 8,
      Ej = 8,
      qj = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      Nj = {
        Crit: 1,
        HitSelf: 2
      },
      Kj = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      wj = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Lj = 12,
      Vj = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Fj = 67108864;

    function ij(ss) {
      for (const [ds, xs] of Object.entries(fs.n))
        if (xs === ss) return ds;
      return `Unknown${ss}`
    }

    function Oj(ss) {
      return {
        status: ss[fs.O.Status],
        lastError: ss[fs.O.LastError],
        lastErrorDetail: ss[fs.O.LastErrorDetail],
        errorCount: ss[fs.O.ErrorCount],
        frameIndex: ss[fs.O.FrameIndex],
        tickIndex: ss[fs.O.TickIndex],
        renderPending: ss[fs.O.RenderPending],
        firstView: ss[fs.O.FirstView],
        chunksCancelled: ss[fs.O.ChunksCancelled]
      }
    }
  },
  6595: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Gs,
      l: () => Bs
    });
    var fs = xs(6603);

    function Bs(ss) {
      return "none" !== ss
    }

    function Gs(ss, ds) {
      if (!ss) return "none";
      switch (ds) {
        case fs.$.Drawn:
          return "drawn";
        case fs.$.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Ys(ss) {
      return "drawn" === ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);