
jest.mock("../models/Job");

const Job = require("../models/Job");

const {
    getJobs,
    createJob,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

const mockResponse = () => {
    const res = {};

    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);

    return res;
};

describe("Job Controller Tests", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("Should get only logged-in user's jobs", async () => {
        const req = {
            user: { id: "user123" }
        };

        const res = mockResponse();

        Job.find.mockResolvedValue([
            { company: "Systems Limited" }
        ]);

        await getJobs(req, res);

        expect(Job.find).toHaveBeenCalledWith({
            user: "user123"
        });

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(
            expect.objectContaining({
                success: true,
                count: 1
            })
        );
    });

    test("Should create a job with valid input", async () => {
        const req = {
            user: { id: "user123" },
            body: {
                company: "Systems Limited",
                position: "MERN Developer",
                location: "Karachi",
                followUpDate: "2027-01-15"
            }
        };

        const res = mockResponse();

        Job.create.mockResolvedValue({
            company: "Systems Limited",
            position: "MERN Developer",
            user: "user123"
        });

        await createJob(req, res);

        expect(Job.create).toHaveBeenCalledWith(
            expect.objectContaining({
                company: "Systems Limited",
                position: "MERN Developer",
                user: "user123"
            })
        );

        expect(res.status).toHaveBeenCalledWith(201);
    });

    test("Should reject job creation when required fields are missing", async () => {
        const req = {
            user: { id: "user123" },
            body: {
                company: "Systems Limited"
            }
        };

        const res = mockResponse();

        await createJob(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(Job.create).not.toHaveBeenCalled();
    });

    test("Should prevent one user from updating another user's job", async () => {
        const req = {
            user: { id: "userB" },
            params: { id: "job123" },
            body: { status: "Offer" }
        };

        const res = mockResponse();

        Job.findOneAndUpdate.mockResolvedValue(null);

        await updateJob(req, res);

        expect(Job.findOneAndUpdate).toHaveBeenCalledWith(
            {
                _id: "job123",
                user: "userB",
                status: { $ne: "Rejected" }
            },
            { status: "Offer" },
            expect.objectContaining({
                new: true,
                runValidators: true
            })
        );

        expect(res.status).toHaveBeenCalledWith(404);
    });

    test("Should prevent editing a rejected application", async () => {
        const req = {
            user: { id: "user123" },
            params: { id: "job123" },
            body: { status: "Interview" }
        };

        const res = mockResponse();

        Job.findOneAndUpdate.mockResolvedValue(null);
        Job.findOne.mockResolvedValue({ status: "Rejected" });

        await updateJob(req, res);

        expect(res.status).toHaveBeenCalledWith(409);
        expect(res.json).toHaveBeenCalledWith({
            success: false,
            message: "Rejected applications cannot be edited"
        });
    });

    test("Should prevent one user from deleting another user's job", async () => {
        const req = {
            user: { id: "userB" },
            params: { id: "job123" }
        };

        const res = mockResponse();

        Job.findOneAndDelete.mockResolvedValue(null);

        await deleteJob(req, res);

        expect(Job.findOneAndDelete).toHaveBeenCalledWith({
            _id: "job123",
            user: "userB"
        });

        expect(res.status).toHaveBeenCalledWith(404);
    });

});
