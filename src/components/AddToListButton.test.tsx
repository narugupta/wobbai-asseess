import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { AddToListButton } from "@/components/AddToListButton";
import { useSelectedProfilesStore } from "@/store/selectedProfiles";
import type { UserProfileSummary } from "@/types";

const profile: UserProfileSummary = {
  user_id: "1",
  username: "mrbeast",
  url: "https://youtube.com/mrbeast",
  picture: "",
  fullname: "MrBeast",
  is_verified: true,
  followers: 200_000_000,
  handle: "mrbeast",
};

beforeEach(() => {
  useSelectedProfilesStore.setState({ profiles: [] });
  localStorage.clear();
});

describe("AddToListButton", () => {
  it("adds the profile to the store when clicked", async () => {
    const user = userEvent.setup();
    render(<AddToListButton profile={profile} platform="youtube" />);

    await user.click(screen.getByRole("button", { name: /add mrbeast to selected list/i }));

    expect(useSelectedProfilesStore.getState().profiles).toHaveLength(1);
  });

  it("becomes disabled and shows 'Added' once selected", async () => {
    const user = userEvent.setup();
    render(<AddToListButton profile={profile} platform="youtube" />);

    const button = screen.getByRole("button", { name: /add mrbeast to selected list/i });
    await user.click(button);

    expect(screen.getByRole("button", { name: /already in your selected list/i })).toBeDisabled();
    expect(screen.getByText("Added")).toBeInTheDocument();
  });

  it("does not add a duplicate if clicked again", async () => {
    const user = userEvent.setup();
    render(<AddToListButton profile={profile} platform="youtube" />);

    const button = screen.getByRole("button", { name: /add mrbeast to selected list/i });
    await user.click(button);
    // Button is now disabled, but guard the store logic directly too.
    useSelectedProfilesStore.getState().addProfile(profile, "youtube");

    expect(useSelectedProfilesStore.getState().profiles).toHaveLength(1);
  });
});
