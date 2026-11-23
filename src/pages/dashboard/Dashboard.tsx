import { Box, styled } from "@mui/material";
import Candidate from "./candidate/Candidate";
import Department from "./departments/Department";
import Distribution from "./distribution/Distribution";
import Recent from "./recent/Recent";
import Activity from "./activity/Activity";

const DashboardWrapper = styled(Box)({
  width: "100%",
  height: "100%",
  padding: "5px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
});

const Informations = styled(Box)(({ theme }) => ({
  width: "100%",
  flex: 1,
  display: "flex",
  gap: "10px",
  overflow: "hidden",
  minHeight: "350px",
  [theme.breakpoints.down("lg")]: {
    flexDirection: "column",
    minHeight: "fit-content",
  },
}));

const CandidateWrapper = styled(Box)(({ theme }) => ({
  flex: 1,
  overflow: "hidden",
  borderRadius: "18px",
  border: `1px solid ${theme.palette.divider}`,
  display: "flex",
}));

const DepartmentWrapper = styled(Box)({
  minHeight: "400px",
  flex: 1,
  overflow: "hidden",
  borderRadius: "18px",
});

const DistributionWrapper = styled(Box)({
  minHeight: "400px",
  flex: 1,
  overflow: "hidden",
  borderRadius: "18px",
});

const Stats = styled(Box)(({ theme }) => ({
  width: "100%",
  flex: 1,
  display: "flex",
  gap: "10px",
  maxHeight: "50vh",
  [theme.breakpoints.down("lg")]: {
    flexDirection: "column",
    minHeight: "fit-content",
  },
}));

const RecentWrapper = styled(Box)(({ theme }) => ({
  flex: 2,
  minWidth: 0,
  height: "100%",
  overflow: "hidden",
  borderRadius: "18px",
  [theme.breakpoints.down("lg")]: {
    maxHeight: "425px",
  },
}));

const ActivityWrapper = styled(Box)({
  flex: 1,
  minWidth: 0,
  height: "100%",
  overflow: "hidden",
  borderRadius: "18px",
});

export default function Dashboard() {
  return (
    <DashboardWrapper>
      <Informations>
        <CandidateWrapper>
          <Candidate />
        </CandidateWrapper>
        <DepartmentWrapper>
          <Department />
        </DepartmentWrapper>
        <DistributionWrapper>
          <Distribution />
        </DistributionWrapper>
      </Informations>
      <Stats>
        <RecentWrapper>
          <Recent />
        </RecentWrapper>
        <ActivityWrapper>
          <Activity />
        </ActivityWrapper>
      </Stats>
    </DashboardWrapper>
  );
}
