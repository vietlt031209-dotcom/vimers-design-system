# 30-Day Roadmap cho DS Owner

> Checklist từng ngày/tuần cho 4 tuần đầu. Realistic cho part-time owner (30-40% capacity).

---

## 📅 Tuần 1: Foundation (15-20h)

### Day 1-2: Setup repo
- [ ] Fork/copy monorepo template này lên GitHub org Vimers
- [ ] Tạo GitHub team `design-system` với owner là bạn
- [ ] Cài pnpm local: `npm install -g pnpm@9`
- [ ] `pnpm install` thành công
- [ ] `pnpm build` thành công trên máy local

### Day 3: GitHub Packages setup
- [ ] Tạo Personal Access Token với scope `write:packages`, `read:packages`
- [ ] Test publish thủ công: `pnpm --filter @vimers/design-tokens publish --dry-run`
- [ ] Commit `.github/workflows/ci.yml`
- [ ] Push lên GitHub, verify CI xanh

### Day 4-5: First publish
- [ ] `pnpm changeset` → add initial changeset "v0.1.0 foundation"
- [ ] Merge PR, CI tự publish `@vimers/design-tokens@0.1.0`
- [ ] Verify thấy package trong GitHub Packages tab
- [ ] Tương tự với `@vimers/vex-theme@0.1.0`

**End of week 1 deliverable:** 2 packages đã publish, README repo đầy đủ.

---

## 📅 Tuần 2: Pilot application (10-15h)

### Day 1-2: Chọn pilot app
- [ ] Meeting với tech lead của **Loyalty** (recommend) — explain strategy
- [ ] Confirm buy-in từ họ
- [ ] Nếu Loyalty không available, pick Portal (team nhỏ hơn CXM)

### Day 3-4: Apply vex-theme vào pilot
- [ ] Pair với 1 dev của pilot team
- [ ] Follow `MIGRATION_PLAYBOOK.md` Phase 1
- [ ] Verify: login page, dashboard, 1 list page đã đổi màu
- [ ] Commit PR vào branch của pilot app (chưa merge production)

### Day 5: QA & fix
- [ ] Spin staging environment với branch đó
- [ ] QA 10-15 screens đại diện
- [ ] Fix các chỗ hardcoded color trong pilot app
- [ ] Gather feedback từ dev team

**End of week 2 deliverable:** 1 app đã chạy Vimers theme trên staging, có screenshots để show sếp.

---

## 📅 Tuần 3: UI library & Storybook (15-20h)

### Day 1-2: Build `@vimers/ui-angular`
- [ ] Chạy `ng build @vimers/ui-angular` thành công
- [ ] Fix các TypeScript strict errors nếu có
- [ ] Publish `@vimers/ui-angular@0.1.0`

### Day 3-4: Setup Storybook
- [ ] `pnpm --filter @vimers/storybook exec storybook init`
- [ ] Tạo stories cho 6 components
- [ ] Deploy Storybook lên GitHub Pages (free) hoặc Netlify

### Day 5: Documentation
- [ ] Review lại README mỗi package
- [ ] Tạo 1 demo page trong pilot app dùng `@vimers/ui-angular`
- [ ] Video screencast 3-5 phút demo cho team khác

**End of week 3 deliverable:** Storybook public URL + `@vimers/ui-angular` installable.

---

## 📅 Tuần 4: Governance & DMS kickoff (10-15h)

### Day 1: Contribution process
- [ ] Finalize `CONTRIBUTING.md`
- [ ] Setup GitHub issue templates
- [ ] Tạo Slack channel `#vimers-design-system`
- [ ] Weekly office hours slot (ví dụ: Thứ 5, 15-16h)

### Day 2-3: DMS onboarding
- [ ] Meeting với DMS tech lead
- [ ] Workshop 1.5h: demo DS, giải thích philosophy, Q&A
- [ ] DMS team install packages vào project mới
- [ ] Agreement: DMS commit dùng DS, feedback loop hàng tuần

### Day 4: Communication
- [ ] Email thông báo toàn công ty: "Vimers DS v0.1 available"
- [ ] Kèm: Storybook URL, Slack channel, office hours
- [ ] Link tới MIGRATION_PLAYBOOK cho Portal/CXM khi họ ready

### Day 5: Retrospective
- [ ] Ghi lại: đã làm gì, tốn bao lâu, cái gì khó
- [ ] Update `STRATEGY.md` nếu cần adjust
- [ ] Plan 30 ngày tiếp theo

**End of week 4 deliverable:** DS có governance, có customer (DMS), có communication channel.

---

## 🎯 Success metrics sau 30 ngày

- [ ] 3 packages published, version 0.1.x
- [ ] 1 pilot app đang dùng theme trên staging/prod
- [ ] DMS team committed dùng DS
- [ ] ≥3 người trong công ty biết DS tồn tại và cách access
- [ ] Storybook URL share được
- [ ] DS owner (bạn) không burn out 🙂

---

## ⚠️ Red flags cần watch

Nếu thấy những dấu hiệu sau, pause và re-strategize:

- **Sau 2 tuần chưa publish được package nào** → simplify, bỏ qua CI tạm, publish manual
- **Pilot team resist apply theme** → không push. Tìm team khác.
- **Mỗi ngày lose 2-3h debug infra** → giảm scope (bỏ Storybook, bỏ Changesets, chỉ làm tokens + vex-theme)
- **Sếp không care** → schedule 1-1 với sếp, show ROI bằng con số cụ thể, không lý thuyết

---

## 💪 Motivation note

DS không phải dự án cá nhân. Nó là **platform** mà mọi team khác đứng trên. Nếu 30 ngày này làm đúng, 6 tháng sau bạn sẽ thấy 4 app Vimers mang cùng một DNA — và đó là thứ khó fake, khó mua, chỉ có thể build.

Chúc may mắn! 🚀
