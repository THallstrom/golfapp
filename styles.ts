import { StyleSheet } from 'react-native';

// --- Colors ---
export const COLORS = {
  green: '#1a5c2e',
  greenLight: '#2d7a42',
  greenPale: '#e8f5ed',
  white: '#ffffff',
  gray: '#666',
  grayLight: '#f2f2f2',
  accent: '#f0b429',
};

// --- Styles ---
export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.grayLight },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 40 },

  header: {
    backgroundColor: COLORS.green,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { color: COLORS.white, fontSize: 20, fontWeight: '700' },
  clearBtn: { color: COLORS.accent, fontSize: 15 },

  activeCard: {
    backgroundColor: COLORS.green,
    margin: 16,
    borderRadius: 14,
    padding: 18,
  },
  activeLabel: { color: COLORS.accent, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  activeClub: { color: COLORS.white, fontSize: 28, fontWeight: '800', marginTop: 4, marginBottom: 14 },

  groupLabel: { color: '#a8d5b5', fontSize: 12, fontWeight: '600', marginBottom: 8 },
  btnRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  optBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#4a8c5e',
    alignItems: 'center',
  },
  optBtnOn: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  optBtnTxt: { color: COLORS.white, fontSize: 13, fontWeight: '600' },
  optBtnTxtOn: { color: '#1a1a1a' },

  hint: { color: '#a8d5b5', fontSize: 12, marginTop: 4, lineHeight: 18 },

  section: { marginHorizontal: 16, marginTop: 16 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: COLORS.gray, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 },

  clubGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  clubBtn: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: COLORS.green,
    minWidth: 80,
    alignItems: 'center',
  },
  clubBtnDisabled: { opacity: 0.5 },
  clubBtnTxt: { color: COLORS.green, fontWeight: '700', fontSize: 14 },

  finishBtn: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: COLORS.greenLight,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  finishBtnTxt: { color: COLORS.white, fontSize: 16, fontWeight: '700' },

  shotCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shotClub: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
  shotMeta: { fontSize: 13, color: COLORS.gray, marginTop: 2 },
  shotDist: { fontSize: 16, fontWeight: '800', color: COLORS.green },
});