export const id = 120;
export const ids = [120];
export const modules = {
  7145: (tt, pt, ht) => {
    ht.d(pt, {
      $: () => Gt,
      $b: () => nt,
      Ab: () => Vt,
      B: () => Bt,
      Bb: () => xt,
      E: () => bt,
      Eb: () => yt,
      G: () => Ut,
      H: () => Lt,
      Ib: () => gt,
      K: () => At,
      Mb: () => vt,
      N: () => Qt,
      Qb: () => Ft,
      R: () => tp,
      T: () => Tt,
      Ub: () => it,
      W: () => Ot,
      Wb: () => Xt,
      X: () => mt,
      Z: () => kt,
      Zb: () => lt,
      c: () => ot,
      db: () => Yt,
      dc: () => Ht,
      e: () => qt,
      g: () => St,
      gb: () => et,
      hc: () => Zt,
      ib: () => Kt,
      ic: () => Nt,
      jc: () => wt,
      k: () => It,
      lc: () => Ct,
      m: () => Et,
      mb: () => ft,
      pc: () => jt,
      q: () => rt,
      qb: () => st,
      qc: () => ct,
      rb: () => Wt,
      s: () => Mt,
      sb: () => ut,
      sc: () => Rt,
      ub: () => dt,
      w: () => zt,
      wc: () => Jt,
      yb: () => Pt,
      z: () => Dt
    });
    const Lt = 32,
      Rt = 33.333333333333336,
      At = {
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
      bt = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Ut = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Gt = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      et = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      kt = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      mt = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Tt = 14,
      Ot = {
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
      rt = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      ft = 8,
      Kt = 1,
      it = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      qt = 6,
      ot = 1,
      It = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Qt = {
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
      Yt = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Bt = {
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
      Dt = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Mt = 4,
      Ct = 4,
      jt = 65535,
      lt = {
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
      Xt = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      st = 88,
      dt = 0,
      Wt = 24,
      ut = 48,
      Pt = 80,
      gt = {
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
      Ft = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      nt = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      vt = {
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
      Zt = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      yt = 65535,
      Nt = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      wt = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      xt = 2,
      Ht = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Vt = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      ct = {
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
      zt = {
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
      Et = {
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
      St = 8,
      Jt = {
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
      tp = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7139: (tt, pt, ht) => {
    ht.d(pt, {
      $b: () => Lt.db,
      $c: () => Lt.Wb,
      A: () => Wt,
      Ab: () => hp,
      Bc: () => Lt.sb,
      Bd: () => mp,
      Cb: () => St,
      Cd: () => Zt,
      D: () => Kp,
      Dd: () => Nt,
      E: () => Jt,
      Ec: () => Lt.ub,
      Ed: () => vt,
      F: () => Lt.m,
      Fb: () => Lt.T,
      G: () => et,
      Gb: () => Lp,
      Ic: () => Lt.yb,
      Id: () => Ht,
      Jc: () => Lt.Eb,
      K: () => Lt.q,
      Kb: () => Ap,
      Kc: () => ip,
      Md: () => wt,
      N: () => pp,
      Nb: () => Lt.W,
      Nc: () => Op,
      O: () => Lt.s,
      Pb: () => Lt.$,
      Pc: () => Up,
      Qd: () => ct,
      R: () => Et,
      Sb: () => Rt.e,
      Sc: () => Lt.Ib,
      Sd: () => Vt,
      Tb: () => Mt,
      Tc: () => Lt.Mb,
      Ub: () => nt,
      V: () => Lt.B,
      Vd: () => kp,
      Wb: () => st,
      Wc: () => Lt.Qb,
      X: () => Lt.E,
      Z: () => Lt.G,
      Zc: () => tp,
      Zd: () => qp,
      _b: () => lt,
      _d: () => Qt,
      ab: () => mt,
      ad: () => Lt.Zb,
      cc: () => dt,
      ce: () => zt,
      db: () => ot,
      e: () => Rp,
      ed: () => Lt.$b,
      fc: () => Yt,
      g: () => Kt,
      gb: () => Lt.H,
      gc: () => ep,
      ge: () => gt,
      hb: () => Lt.K,
      i: () => ft,
      id: () => Lt.hc,
      ie: () => Pt,
      je: () => ut,
      k: () => Tp,
      kc: () => It,
      ke: () => Gt,
      l: () => Ct,
      lb: () => yt,
      md: () => Lt.ic,
      nc: () => rp,
      nd: () => Lt.jc,
      ob: () => Gp,
      od: () => Tt,
      oe: () => Ft,
      p: () => Dt,
      pb: () => kt,
      pd: () => jt,
      pe: () => op,
      qe: () => rt,
      rc: () => Rt.g,
      rd: () => Lt.lc,
      sc: () => qt,
      t: () => Lt.g,
      tb: () => Lt.N,
      ud: () => Lt.pc,
      v: () => fp,
      vc: () => bp,
      w: () => Xt,
      wd: () => Lt.sc,
      xb: () => xt,
      xc: () => Lt.qb,
      xd: () => At,
      yd: () => it,
      z: () => bt,
      zc: () => Lt.rb
    });
    var Lt = ht(7145),
      Rt = ht(3914);
    const At = Math.round(1e3 / Lt.sc),
      bt = 4,
      Ut = 2;

    function Gt() {
      return crypto.getRandomValues(new Uint32Array(Ut))
    }
    const et = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      kt = 16,
      mt = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      Tt = 3,
      Ot = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function rt(tt) {
      return (tt.nametagsHidden ? Bt.NametagsHidden : 0) | (tt.crouchToggle ? Bt.CrouchToggle : 0) | (tt.bhopDisabled ? Bt.BhopDisabled : 0) | (tt.disableBobbing ? Bt.DisableBobbing : 0) | (tt.hitFreezeOff ? Bt.HitFreezeOff : 0) | (tt.hitFreezeFull ? Bt.HitFreezeFull : 0) | (null !== tt.ezTowering ? Bt.EzTowering : 0) | ("jump" === tt.ezTowering ? Bt.EzTowerJump : 0) | (tt.ezBridging ? Bt.EzBridging : 0) | (tt.showChunkBorders ? Bt.ShowChunkBorders : 0) | (tt.touchWalk ? Bt.TouchWalk : 0) | (tt.edgeGuard ? Bt.EdgeGuard : 0) | (tt.edgeGuardLong ? Bt.EdgeGuardLong : 0)
    }
    const ft = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Kt = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      it = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      qt = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      ot = 5,
      It = 4294967295;

    function Qt(tt) {
      const pt = {
        off: 0,
        lit: Ot.CellLight,
        all: Ot.CellLight | Ot.CellLightUnlit
      } [tt.cellLight];
      return (tt.showFog ? Ot.ShowFog : 0) | (tt.lighting ? Ot.Lighting : 0) | (tt.chunkFade ? Ot.ChunkFade : 0) | pt
    }
    const Yt = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Bt = {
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
      Dt = {
        Release: 1,
        KeepTouches: 2
      },
      Mt = {
        Point: 1,
        Stamped: 2
      },
      Ct = {
        Add: 1,
        Clear: 2
      },
      jt = 1,
      lt = 8,
      Xt = 16777215,
      st = 4,
      dt = {
        Resume: 1
      },
      Wt = {
        Held: 1
      };

    function ut(tt, pt) {
      return (tt | pt << 8) >>> 0
    }

    function Pt(tt) {
      return 255 & tt
    }

    function gt(tt) {
      return tt >>> 8
    }

    function Ft(tt) {
      return tt + 3 & -4
    }
    const nt = 16777216,
      vt = 20;
    const Zt = 8,
      yt = 8,
      Nt = 16777216,
      wt = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      xt = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Ht = 16,
      Vt = {
        Lost: 0,
        Gone: 1
      },
      ct = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function zt(tt) {
      return tt === ct.WorldgenSeed || tt === ct.Generate
    }
    const Et = 4,
      St = 99,
      Jt = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      tp = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      pp = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      hp = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Lp = 12,
      Rp = 16,
      Ap = 4,
      bp = 12,
      Up = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Gp = 4,
      ep = 8,
      kp = 8,
      mp = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      Tp = {
        Crit: 1,
        HitSelf: 2
      },
      Op = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      rp = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      fp = 12,
      Kp = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      ip = 67108864;

    function qp(tt) {
      for (const [pt, ht] of Object.entries(Lt.m))
        if (ht === tt) return pt;
      return `Unknown${tt}`
    }

    function op(tt) {
      return {
        status: tt[Lt.K.Status],
        lastError: tt[Lt.K.LastError],
        lastErrorDetail: tt[Lt.K.LastErrorDetail],
        errorCount: tt[Lt.K.ErrorCount],
        frameIndex: tt[Lt.K.FrameIndex],
        tickIndex: tt[Lt.K.TickIndex],
        renderPending: tt[Lt.K.RenderPending],
        firstView: tt[Lt.K.FirstView],
        chunksCancelled: tt[Lt.K.ChunksCancelled]
      }
    }
  },
  7136: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      c: () => At,
      f: () => Rt
    });
    var Lt = ht(7139);

    function Rt(tt) {
      return "none" !== tt
    }

    function At(tt, pt) {
      if (!tt) return "none";
      switch (pt) {
        case Lt.Z.Drawn:
          return "drawn";
        case Lt.Z.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function bt(tt) {
      return "drawn" === tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);